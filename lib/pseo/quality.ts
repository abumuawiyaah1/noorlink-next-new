import { PSEO_HUB_NOTES, type PseoHubNote } from "@/lib/pseo/hub-notes";
import type { PseoDestination } from "@/lib/pseo/types";

/**
 * Quality gate for pSEO hubs. A hub is indexable only when it has its own
 * hub-specific copy. This is the main protection against thin or scaled
 * content: templated pages without unique text should stay noindex.
 *
 * Thresholds are intentionally above “empty stub” levels so Wave G cannot
 * ship formulaic notes that look scaled to Google.
 */
export const PSEO_QUALITY = {
  /**
   * Minimum English words across intro + tips + hub notes.
   * Raise toward 200+ as notes thicken; scaffold bans matter more than length.
   */
  minUniqueWords: 150,
  /** Minimum word count for each hub-note field. */
  minNoteFieldWords: 25,
  /** Max 5-gram overlap between any two hubs' intro+notes (quality script). */
  maxShingleOverlap: 0.15,
} as const;

/** Openings that create a scaled-content fingerprint across hubs. */
export const PSEO_BANNED_NOTE_PATTERNS: RegExp[] = [
  /plans for .+ use partner networks such as/i,
  /travel esim plans for .+ (run on|are built around|use) partner networks/i,
  /install the esim before boarding/i,
];

function countWords(text: string | undefined): number {
  return (text ?? "").trim().split(/\s+/).filter(Boolean).length;
}

/** Detect copy-paste padding inside a single field (repeated 5-grams). */
export function noteFieldSelfDuplicationRatio(text: string): number {
  const w = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (w.length < 12) return 0;
  const seen = new Map<string, number>();
  let dupes = 0;
  let total = 0;
  for (let i = 0; i + 5 <= w.length; i++) {
    const g = w.slice(i, i + 5).join(" ");
    total++;
    const n = (seen.get(g) ?? 0) + 1;
    seen.set(g, n);
    if (n > 1) dupes++;
  }
  return total ? dupes / total : 0;
}

export function getHubNote(slug: string): PseoHubNote | null {
  return PSEO_HUB_NOTES[slug.trim().toLowerCase()] ?? null;
}

/** English words that are unique to this hub (not shared template chrome). */
export function getHubUniqueWordCount(dest: PseoDestination): number {
  const en = dest.locales.en;
  const note = getHubNote(dest.slug);
  return (
    countWords(en.intro) +
    countWords(en.roamingTip) +
    countWords(dest.apnNotes) +
    countWords(note?.arrival) +
    countWords(note?.coverage) +
    countWords(note?.planning)
  );
}

export type PseoHubQualityResult = {
  slug: string;
  indexable: boolean;
  uniqueWords: number;
  reasons: string[];
};

export function checkPseoHubQuality(dest: PseoDestination): PseoHubQualityResult {
  const reasons: string[] = [];
  const note = getHubNote(dest.slug);
  if (!note) {
    reasons.push("no hub-specific notes");
  } else {
    for (const field of ["arrival", "coverage", "planning"] as const) {
      if (countWords(note[field]) < PSEO_QUALITY.minNoteFieldWords) {
        reasons.push(`${field} note too short`);
      }
      if (noteFieldSelfDuplicationRatio(note[field]) > 0.15) {
        reasons.push(`${field} note has repeated padding`);
      }
      for (const pattern of PSEO_BANNED_NOTE_PATTERNS) {
        if (pattern.test(note[field])) {
          reasons.push(`${field} uses banned scaled scaffold`);
          break;
        }
      }
    }
  }
  const uniqueWords = getHubUniqueWordCount(dest);
  if (uniqueWords < PSEO_QUALITY.minUniqueWords) {
    reasons.push(
      `only ${uniqueWords} unique words (min ${PSEO_QUALITY.minUniqueWords})`,
    );
  }
  return {
    slug: dest.slug,
    indexable: dest.isIndexed && reasons.length === 0,
    uniqueWords,
    reasons,
  };
}

/** True only when the hub is marked indexed AND passes the quality gate. */
export function isPseoIndexable(dest: PseoDestination): boolean {
  return checkPseoHubQuality(dest).indexable;
}
