"use client";

import { useEffect } from "react";
import { trackPurchase } from "@/lib/google-tag";

type Props = {
  transactionId?: string | null;
  value?: number | null;
  currency?: string | null;
  itemId?: string | null;
  itemName?: string | null;
};

/**
 * Fires purchase once per transaction id when order is known.
 * Prefer a real order number; fall back to payment/session id.
 */
export function PurchaseBeacon({
  transactionId,
  value,
  currency = "USD",
  itemId,
  itemName,
}: Props) {
  useEffect(() => {
    const id = transactionId?.trim();
    if (!id) return;
    // Allow $0 (100% promo / complimentary QA) so Ads Purchase still fires.
    if (!(typeof value === "number" && Number.isFinite(value) && value >= 0)) {
      return;
    }

    trackPurchase({
      transactionId: id,
      value,
      currency: currency || "USD",
      items:
        itemId || itemName
          ? [
              {
                item_id: itemId ?? undefined,
                item_name: itemName ?? undefined,
                price: value,
              },
            ]
          : undefined,
    });
  }, [transactionId, value, currency, itemId, itemName]);

  return null;
}
