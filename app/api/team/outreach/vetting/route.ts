import { NextResponse } from "next/server";
import { requireSocialHubAuthFromRequest } from "@/lib/social-hub-auth";
import {
  getOutreachCompetitorVettingPolicy,
  refreshOutreachCompetitorVettingPolicy,
} from "@/lib/outreach-storage";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = await requireSocialHubAuthFromRequest(request);
  if (denied) return denied;

  const policy = await getOutreachCompetitorVettingPolicy();
  return NextResponse.json({ competitorVetting: policy, manifestVersion: 2 });
}

/** Re-sync policy rules from code defaults (brand lists, steps). */
export async function POST(request: Request) {
  const denied = await requireSocialHubAuthFromRequest(request);
  if (denied) return denied;

  const manifest = await refreshOutreachCompetitorVettingPolicy();
  return NextResponse.json({
    ok: true,
    competitorVetting: manifest.competitorVetting,
    contactCount: manifest.contacts.length,
  });
}