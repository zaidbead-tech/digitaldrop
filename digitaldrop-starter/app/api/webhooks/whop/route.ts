import { NextResponse } from "next/server";

/**
 * SECURITY NOTE:
 * This endpoint is intentionally fail-closed. Do not unlock downloads from an
 * unverified browser redirect or an unsigned webhook.
 *
 * Next implementation step:
 * 1) Verify Whop's webhook signature using the current official Whop SDK/docs.
 * 2) Confirm the event is payment.succeeded.
 * 3) Resolve the merchant + product + order from trusted server-side records.
 * 4) Store the event ID for idempotency (webhooks can be retried).
 * 5) Mark the order paid, then issue a short-lived signed download URL.
 */
export async function POST() {
  return NextResponse.json(
    { ok: false, message: "Webhook verification and fulfillment are not configured yet." },
    { status: 501 }
  );
}
