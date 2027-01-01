# Critical site events (backend)

Operational failures from checkout and fulfillment are written to **Supabase `ops_event_log`** and shown in admin.

| Where | URL |
| --- | --- |
| Critical stream | [api.noorlink.co/admin/event-log?view=critical](https://api.noorlink.co/admin/event-log?view=critical) |
| Full log | `/admin/event-log` |
| Runbook (repo) | `noorlink-automation` → `docs/CRITICAL-EVENTS-RUNBOOK.md` |

**Types:** `checkout_failed`, `checkout_order_failed`, `payment_intent_failed`, `fulfillment_failed`, `topup_checkout_failed`, `topup_payment_intent_failed`, plus `security_*`.

**Customer impact:** only `fulfillment_failed` (paid, no QR) is usually urgent — fix wallet/map, then re-fulfill in admin or via `scripts/fulfill_order.py`.