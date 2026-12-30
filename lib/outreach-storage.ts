import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { OUTREACH_SEED_CONTACTS } from "@/lib/outreach-seed";
import {
  defaultOutreachCompetitorVettingPolicy,
  vettingForHandle,
} from "@/lib/outreach-vetting";
import type { OutreachSeedRow } from "@/lib/outreach-seed";
import type {
  CompetitorVetRisk,
  OutreachContact,
  OutreachManifest,
  OutreachManifestV1,
} from "@/lib/outreach-types";

const MANIFEST_KEY = "_meta/outreach-contacts.json";
const LOCAL_ROOT = path.join(process.cwd(), ".data", "outreach");
const LOCAL_MANIFEST = path.join(LOCAL_ROOT, "contacts.json");

function emptyManifest(): OutreachManifest {
  return {
    version: 2,
    competitorVetting: defaultOutreachCompetitorVettingPolicy(),
    contacts: [],
  };
}

function nowIso(): string {
  return new Date().toISOString();
}

function sortContacts(contacts: OutreachContact[]): OutreachContact[] {
  return [...contacts].sort(
    (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
  );
}

function competitorFieldsFromSeed(
  row: OutreachSeedRow,
): Pick<
  OutreachContact,
  | "competitorVet"
  | "competitorVetAt"
  | "competitorVetEvidence"
  | "competitorBrandsFound"
> {
  const fromRow = row.competitorVet;
  if (fromRow) {
    return {
      competitorVet: fromRow,
      competitorVetAt: row.competitorVetAt ?? "",
      competitorVetEvidence: row.competitorVetEvidence ?? "",
      competitorBrandsFound: row.competitorBrandsFound ?? [],
    };
  }
  const known = row.handle ? vettingForHandle(row.handle) : undefined;
  if (known) {
    return {
      competitorVet: known.risk,
      competitorVetAt: known.checkedAt ?? "",
      competitorVetEvidence: known.evidence ?? "",
      competitorBrandsFound: [],
    };
  }
  return {
    competitorVet: "unknown",
    competitorVetAt: "",
    competitorVetEvidence: "",
    competitorBrandsFound: [],
  };
}

function upgradeManifest(raw: unknown): OutreachManifest {
  if (!raw || typeof raw !== "object") return emptyManifest();

  const base = raw as OutreachManifest | OutreachManifestV1;

  if (base.version === 2 && "competitorVetting" in base && "contacts" in base) {
    const m = base as OutreachManifest;
    return {
      version: 2,
      competitorVetting: {
        ...defaultOutreachCompetitorVettingPolicy(),
        ...m.competitorVetting,
        brands: m.competitorVetting.brands?.length
          ? m.competitorVetting.brands
          : defaultOutreachCompetitorVettingPolicy().brands,
      },
      contacts: m.contacts.map((c) => normalizeContact(c)),
    };
  }

  if (base.version === 1 && "contacts" in base) {
    const v1 = base as OutreachManifestV1;
    return {
      version: 2,
      competitorVetting: defaultOutreachCompetitorVettingPolicy(),
      contacts: v1.contacts.map((c) => normalizeContact(c)),
    };
  }

  return emptyManifest();
}

async function getR2Bucket(): Promise<R2Bucket | null> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    return (env as { SOCIAL_ASSETS?: R2Bucket }).SOCIAL_ASSETS ?? null;
  } catch {
    return null;
  }
}

async function ensureLocalDir(): Promise<void> {
  await mkdir(LOCAL_ROOT, { recursive: true });
}

async function readLocalManifest(): Promise<OutreachManifest> {
  await ensureLocalDir();
  try {
    const raw = await readFile(LOCAL_MANIFEST, "utf8");
    return upgradeManifest(JSON.parse(raw));
  } catch {
    return emptyManifest();
  }
}

async function writeLocalManifest(manifest: OutreachManifest): Promise<void> {
  await ensureLocalDir();
  await writeFile(LOCAL_MANIFEST, JSON.stringify(manifest, null, 2), "utf8");
}

async function readManifest(): Promise<OutreachManifest> {
  const bucket = await getR2Bucket();
  if (!bucket) return readLocalManifest();

  const object = await bucket.get(MANIFEST_KEY);
  if (!object) return emptyManifest();
  return upgradeManifest(await object.json());
}

async function writeManifest(manifest: OutreachManifest): Promise<void> {
  const bucket = await getR2Bucket();
  const body = JSON.stringify(
    {
      version: 2 as const,
      competitorVetting: manifest.competitorVetting,
      contacts: manifest.contacts,
    },
    null,
    2,
  );
  if (!bucket) {
    await writeLocalManifest(manifest);
    return;
  }
  await bucket.put(MANIFEST_KEY, body, {
    httpMetadata: { contentType: "application/json" },
  });
}

function parseCompetitorVet(value: unknown): CompetitorVetRisk {
  if (
    value === "clear" ||
    value === "unknown" ||
    value === "caution" ||
    value === "blocked"
  ) {
    return value;
  }
  return "unknown";
}

function parseBrandsFound(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((v): v is string => typeof v === "string")
    .map((s) => s.trim())
    .filter(Boolean);
}

function normalizeContact(
  input: Partial<OutreachContact>,
  existing?: OutreachContact,
): OutreachContact {
  const stamp = nowIso();
  const handle = (input.handle ?? existing?.handle ?? "").trim();
  const known =
    input.competitorVet === undefined &&
    existing?.competitorVet === undefined &&
    handle
      ? vettingForHandle(handle)
      : undefined;

  return {
    id: existing?.id ?? input.id ?? randomUUID(),
    name: (input.name ?? existing?.name ?? "").trim(),
    handle,
    email: (input.email ?? existing?.email ?? "").trim().toLowerCase(),
    platform: input.platform ?? existing?.platform ?? "instagram",
    profileUrl: (input.profileUrl ?? existing?.profileUrl ?? "").trim(),
    contentUrl: (input.contentUrl ?? existing?.contentUrl ?? "").trim(),
    wave: input.wave ?? existing?.wave ?? "search",
    status: input.status ?? existing?.status ?? "to_contact",
    messageSent: input.messageSent ?? existing?.messageSent ?? "",
    promoCode: (input.promoCode ?? existing?.promoCode ?? "").trim(),
    notes: input.notes ?? existing?.notes ?? "",
    contactedAt: input.contactedAt ?? existing?.contactedAt ?? "",
    repliedAt: input.repliedAt ?? existing?.repliedAt ?? "",
    lastEmailAt: input.lastEmailAt ?? existing?.lastEmailAt ?? "",
    lastEmailSubject:
      input.lastEmailSubject ?? existing?.lastEmailSubject ?? "",
    competitorVet: parseCompetitorVet(
      input.competitorVet ?? existing?.competitorVet ?? known?.risk,
    ),
    competitorVetAt:
      input.competitorVetAt ??
      existing?.competitorVetAt ??
      known?.checkedAt ??
      "",
    competitorVetEvidence:
      input.competitorVetEvidence ??
      existing?.competitorVetEvidence ??
      known?.evidence ??
      "",
    competitorBrandsFound:
      input.competitorBrandsFound !== undefined
        ? parseBrandsFound(input.competitorBrandsFound)
        : (existing?.competitorBrandsFound ?? []),
    createdAt: existing?.createdAt ?? stamp,
    updatedAt: stamp,
  };
}

export async function getOutreachCompetitorVettingPolicy() {
  const manifest = await readManifest();
  return manifest.competitorVetting;
}

export async function refreshOutreachCompetitorVettingPolicy(): Promise<OutreachManifest> {
  const manifest = await readManifest();
  manifest.competitorVetting = defaultOutreachCompetitorVettingPolicy();
  await writeManifest(manifest);
  return manifest;
}

export async function listOutreachContacts(): Promise<OutreachContact[]> {
  const manifest = await readManifest();
  return sortContacts(manifest.contacts);
}

export async function readOutreachManifest(): Promise<OutreachManifest> {
  return readManifest();
}

export async function createOutreachContact(
  input: Partial<OutreachContact>,
): Promise<OutreachContact> {
  const manifest = await readManifest();
  const contact = normalizeContact(input);
  if (!contact.name) {
    throw new Error("Name is required.");
  }
  manifest.contacts.push(contact);
  await writeManifest(manifest);
  return contact;
}

export async function updateOutreachContact(
  id: string,
  input: Partial<OutreachContact>,
): Promise<OutreachContact> {
  const manifest = await readManifest();
  const index = manifest.contacts.findIndex((c) => c.id === id);
  if (index < 0) throw new Error("Contact not found.");
  const updated = normalizeContact(input, manifest.contacts[index]);
  manifest.contacts[index] = updated;
  await writeManifest(manifest);
  return updated;
}

export async function getOutreachContactById(
  id: string,
): Promise<OutreachContact | null> {
  const manifest = await readManifest();
  return manifest.contacts.find((c) => c.id === id) ?? null;
}

export async function deleteOutreachContact(id: string): Promise<void> {
  const manifest = await readManifest();
  const next = manifest.contacts.filter((c) => c.id !== id);
  if (next.length === manifest.contacts.length) {
    throw new Error("Contact not found.");
  }
  await writeManifest({ ...manifest, contacts: next });
}

function outreachSeedKey(row: {
  email?: string;
  profileUrl?: string;
  name?: string;
  handle?: string;
}): string {
  const email = row.email?.trim().toLowerCase();
  if (email) return `e:${email}`;
  const url = row.profileUrl?.trim().toLowerCase();
  if (url) return `u:${url}`;
  return `n:${(row.name ?? "").trim().toLowerCase()}|${(row.handle ?? "").trim().toLowerCase()}`;
}

/** Empty CRM → full seed. Existing CRM → append missing + patch known outreach progress from seed. */
export async function seedOutreachContactsIfEmpty(): Promise<{
  seeded: boolean;
  merged: number;
  patched: number;
  count: number;
  policyVersion: string;
}> {
  let manifest = await readManifest();
  const policyFresh = defaultOutreachCompetitorVettingPolicy();
  manifest.competitorVetting = {
    ...policyFresh,
    updatedAt: nowIso(),
  };
  const stamp = nowIso();

  if (manifest.contacts.length === 0) {
    const contacts = OUTREACH_SEED_CONTACTS.map((row) =>
      normalizeContact({
        ...row,
        ...competitorFieldsFromSeed(row),
        createdAt: stamp,
        updatedAt: stamp,
      }),
    );
    manifest = { version: 2, competitorVetting: manifest.competitorVetting, contacts };
    await writeManifest(manifest);
    return {
      seeded: true,
      merged: contacts.length,
      patched: 0,
      count: contacts.length,
      policyVersion: manifest.competitorVetting.updatedAt,
    };
  }

  const byKey = new Map(
    manifest.contacts.map((c) => [outreachSeedKey(c), c] as const),
  );
  let merged = 0;
  let patched = 0;

  for (const row of OUTREACH_SEED_CONTACTS) {
    const key = outreachSeedKey(row);
    const existing = byKey.get(key);
    if (!existing) {
      const byUrl = row.profileUrl.trim()
        ? manifest.contacts.find(
            (c) =>
              c.profileUrl.trim().toLowerCase() ===
              row.profileUrl.trim().toLowerCase(),
          )
        : undefined;
      if (byUrl) {
        const next = applySeedProgress(byUrl, row, stamp);
        if (next) {
          const idx = manifest.contacts.findIndex((c) => c.id === byUrl.id);
          manifest.contacts[idx] = next;
          patched += 1;
        }
        continue;
      }
      const contact = normalizeContact({
        ...row,
        ...competitorFieldsFromSeed(row),
        createdAt: stamp,
        updatedAt: stamp,
      });
      manifest.contacts.push(contact);
      byKey.set(key, contact);
      merged += 1;
      continue;
    }

    const next = applySeedProgress(existing, row, stamp);
    if (next) {
      const idx = manifest.contacts.findIndex((c) => c.id === existing.id);
      manifest.contacts[idx] = next;
      byKey.set(key, next);
      patched += 1;
    }
  }

  await writeManifest(manifest);

  return {
    seeded: false,
    merged,
    patched,
    count: manifest.contacts.length,
    policyVersion: manifest.competitorVetting.updatedAt,
  };
}

/** Copy email / messaged status / notes / competitor vet from seed onto an existing contact when seed is ahead. */
function applySeedProgress(
  existing: OutreachContact,
  seed: OutreachSeedRow,
  stamp: string,
): OutreachContact | null {
  let changed = false;
  const patch: Partial<OutreachContact> = {};

  if (seed.email.trim() && !existing.email.trim()) {
    patch.email = seed.email.trim();
    changed = true;
  }
  if (
    seed.name.trim() &&
    seed.name.trim() !== existing.name.trim() &&
    (existing.name.includes("Naima") ||
      seed.status === "messaged" ||
      seed.email.trim())
  ) {
    patch.name = seed.name.trim();
    changed = true;
  }
  if (
    (seed.status === "messaged" || seed.status === "closed") &&
    (existing.status === "to_contact" ||
      (seed.status === "closed" && existing.status !== "closed"))
  ) {
    patch.status = seed.status;
    patch.messageSent = seed.messageSent || existing.messageSent;
    patch.contactedAt = seed.contactedAt || stamp;
    patch.lastEmailAt = seed.lastEmailAt || existing.lastEmailAt;
    patch.lastEmailSubject =
      seed.lastEmailSubject || existing.lastEmailSubject;
    changed = true;
  }
  if (
    seed.notes.trim() &&
    seed.notes.trim() !== existing.notes.trim() &&
    (seed.status === "messaged" ||
      seed.status === "closed" ||
      seed.notes.includes("EMAIL SENT") ||
      seed.notes.includes("DM SENT") ||
      seed.notes.includes("IG genuine comment") ||
      seed.notes.includes("IG private") ||
      seed.notes.includes("Substitute") ||
      seed.notes.includes("competitor_vet"))
  ) {
    patch.notes = seed.notes.trim();
    changed = true;
  }

  const seedCompetitor = competitorFieldsFromSeed(seed);
  if (
    seed.competitorVet &&
    (existing.competitorVet === "unknown" ||
      seed.competitorVet === "blocked" ||
      seed.competitorVet === "clear")
  ) {
    if (existing.competitorVet !== seed.competitorVet) {
      patch.competitorVet = seedCompetitor.competitorVet;
      changed = true;
    }
    if (
      seedCompetitor.competitorVetEvidence &&
      seedCompetitor.competitorVetEvidence !== existing.competitorVetEvidence
    ) {
      patch.competitorVetEvidence = seedCompetitor.competitorVetEvidence;
      changed = true;
    }
    if (
      seedCompetitor.competitorVetAt &&
      !existing.competitorVetAt
    ) {
      patch.competitorVetAt = seedCompetitor.competitorVetAt;
      changed = true;
    }
  }

  if (!changed) return null;
  return normalizeContact(patch, existing);
}