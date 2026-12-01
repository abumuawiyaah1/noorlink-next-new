import { PSEO_HUB_NOTES, type PseoHubNote } from "@/lib/pseo/hub-notes";
import type { PseoDestination } from "@/lib/pseo/types";

/**
 * Quality gate for pSEO hubs. A hub is indexable only when it has its own
 * hub-specific copy. This is the main protection against thin or scaled
 * content: templated pages without unique text should stay noindex.
 */
export const PSEO_QUALITY = {
  /** Minimum unique English words (intro + tips + hub notes). */
  minUniqueWords: 150,
  /** Minimum word count for each hub-note field. */
  minNoteFieldWords: 25,
} as const;

function countWords(text: string | undefined): number {
  return (text ?? "").trim().split(/\s+/).filter(Boolean).length;
}

export function getHubNote(slug: string): PseoHubNote | null {
  return PSEO_HUB_NOTES[slug.trim().toLowerCase()] ?? null;
}

/** English words that are unique to this hub (not shared template copy). */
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
    }
  }
  const uniqueWords = getHubUniqueWordCount(dest);
  if (uniqueWords < PSEO_QUALITY.minUniqueWords) {
    reasons.push(`only ${uniqueWords} unique words (min ${PSEO_QUALITY.minUniqueWords})`);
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
