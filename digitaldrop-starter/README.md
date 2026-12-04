# DigitalDrop — Whop app starter

This is a **UI + project scaffold**, not a production-ready digital delivery system yet. It deliberately does not unlock files until payment verification, tenant isolation, storage, and database persistence are implemented.

## Run locally
1. Install Node.js 20 or newer.
2. Extract this folder.
3. Run `npm install`
4. Copy `.env.example` to `.env.local`.
5. Run `npm run dev` and open http://localhost:3000.

## Create the Whop app (Sandbox first)
1. Sign in at https://sandbox.whop.com and create/open a test business.
2. Open the business dashboard → Developer → Apps → Create app.
3. Name it **DigitalDrop**.
4. Configure OAuth/redirect URLs only when adding the OAuth flow; use your deployed HTTPS callback URL.
5. Add the required app permissions only as needed. Never paste API keys into client-side code or commit `.env.local`.
6. Deploy this project to an HTTPS host (for example Vercel), then configure the app's production URL in the Whop developer dashboard.
7. Create a webhook for the deployed `/api/webhooks/whop` endpoint and subscribe to the payment-success event shown in the current Whop dashboard/API version.

## Important before public listing
A public multi-merchant app needs:
- Whop OAuth installation/authorization and per-install credentials or tokens.
- Verified Whop webhook signatures (using current official docs/SDK).
- A database with merchant, product, order, webhook-event and file records.
- Private object storage; files must never be stored in the public `/public` directory.
- Short-lived, single-purpose signed download links; optional expiry and download limits.
- Idempotent webhook processing and refund/chargeback handling.
- Merchant isolation: every query must be scoped to the installing Whop business.
- App Store listing, privacy policy, terms, support contact and any Whop review/approval requirements.

## Current status
- [x] Starter UI
- [x] Next.js app structure
- [x] Environment variable placeholders
- [x] Fail-closed webhook route placeholder
- [ ] Whop OAuth installation flow
- [ ] Signature verification
- [ ] Database + private file storage
- [ ] Upload dashboard
- [ ] Verified paid-order download page
- [ ] Refund/revocation flow
- [ ] App Store submission

## Official references
- Whop checkout/webhooks overview: https://whop.com/blog/integrate-checkout-api/
- Whop API and app API key concepts: https://whop.com/blog/how-to-use-the-whop-api/
- Whop developer app tutorial: https://whop.com/blog/build-a-linktree-clone/
