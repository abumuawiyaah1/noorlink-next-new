import {
  GIFTED_OUTREACH_TEMPLATE_IDS,
  canOfferGiftedEsimForContact,
} from "@/lib/outreach-vetting";
import type {
  OutreachCompetitorVettingPolicy,
  OutreachContact,
} from "@/lib/outreach-types";

export function assertGiftedOutreachAllowed(
  contact: OutreachContact,
  templateId: string | undefined,
  policy: OutreachCompetitorVettingPolicy,
): void {
  if (!templateId || !GIFTED_OUTREACH_TEMPLATE_IDS.has(templateId)) return;

  const check = canOfferGiftedEsimForContact(contact, policy);
  if (!check.ok) {
    throw new Error(
      `Gifted outreach blocked (${check.risk}): ${check.message}`,
    );
  }
}