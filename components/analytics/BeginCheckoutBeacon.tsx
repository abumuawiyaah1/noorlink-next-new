"use client";

import { useEffect } from "react";
import { trackBeginCheckout } from "@/lib/google-tag";

type Props = {
  value?: number;
  currency?: string;
  itemId?: string | null;
  itemName?: string | null;
  /** When false, do not fire (e.g. missing package). */
  enabled?: boolean;
};

/** Fires begin_checkout once when the checkout funnel is entered with a plan. */
export function BeginCheckoutBeacon({
  value,
  currency = "USD",
  itemId,
  itemName,
  enabled = true,
}: Props) {
  useEffect(() => {
    if (!enabled) return;
    if (!(typeof value === "number" && value > 0) && !itemId) return;

    trackBeginCheckout({
      value: typeof value === "number" && value > 0 ? value : undefined,
      currency,
      items:
        itemId || itemName
          ? [
              {
                item_id: itemId ?? undefined,
                item_name: itemName ?? undefined,
                price: typeof value === "number" ? value : undefined,
              },
            ]
          : undefined,
    });
  }, [enabled, value, currency, itemId, itemName]);

  return null;
}
