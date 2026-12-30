"use client";

import { CopyButton } from "@/components/social/CopyButton";
import {
  CAMPAIGN_DRAFT_STATUS_LABELS,
  CAMPAIGN_POST_WORKFLOW,
  campaignDraftsByCampaign,
  formatCampaignPost,
  type CampaignDraft,
} from "@/lib/social-hub-campaigns";

function platformLabel(platform: CampaignDraft["platform"]): string {
  if (platform === "meta") return "Meta (FB / IG)";
  if (platform === "x") return "X";
  return "LinkedIn";
}

export function CampaignDrafts() {
  const campaigns = campaignDraftsByCampaign();
  const readyCount = campaigns.reduce(
    (n, c) =>
      n +
      c.topics.reduce(
        (m, t) => m + t.drafts.filter((d) => d.status === "approved").length,
        0,
      ),
    0,
  );

  return (
    <section
      className="social-hub-section"
      aria-labelledby="social-campaign-heading"
    >
      <div className="content-section-head">
        <span className="content-kicker">Campaigns · ready to post</span>
        <h2 id="social-campaign-heading">Umrah & US holiday drafts</h2>
        <p>
          Copy-ready captions for Meta and LinkedIn.{" "}
          <span className="social-hub-edu-count">{readyCount} approved</span>{" "}
          drafts. Full packs also live in{" "}
          <code>content/social/umrah-season.md</code> and{" "}
          <code>content/social/us-holiday-inbound.md</code>.
        </p>
      </div>

      <ol className="social-hub-workflow social-hub-workflow--tight">
        {CAMPAIGN_POST_WORKFLOW.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      <div className="social-hub-edu-topics">
        {campaigns.map(({ campaign, topics }) => (
          <article key={campaign} className="social-hub-edu-topic">
            <h3>{campaign}</h3>
            {topics.map(({ topic, drafts }) => (
              <div key={topic} style={{ marginBottom: 20 }}>
                <h4 style={{ margin: "0 0 10px", fontSize: "1rem" }}>{topic}</h4>
                <div className="social-hub-grid social-hub-grid--edu">
                  {drafts.map((draft) => {
                    const full = formatCampaignPost(draft);
                    return (
                      <div
                        key={draft.id}
                        className="social-hub-card social-hub-card--copy"
                      >
                        <div className="social-hub-card__head">
                          <div>
                            <p className="social-hub-edu-platform">
                              {platformLabel(draft.platform)}
                            </p>
                            <span
                              className={`social-hub-status social-hub-status--${draft.status}`}
                            >
                              {CAMPAIGN_DRAFT_STATUS_LABELS[draft.status]}
                            </span>
                          </div>
                          <CopyButton
                            text={full}
                            label={
                              draft.status === "approved"
                                ? "Copy to post"
                                : "Copy draft"
                            }
                          />
                        </div>
                        <p className="social-hub-edu-hook">{draft.hook}</p>
                        <pre className="social-hub-copy">{full}</pre>
                        {draft.imageHint ? (
                          <p className="social-hub-edu-notes">
                            Image hint: <code>{draft.imageHint}</code>
                          </p>
                        ) : null}
                        {draft.notes ? (
                          <p className="social-hub-edu-notes">{draft.notes}</p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}
