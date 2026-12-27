# CreativHands Admin — foundation

This is a separate admin application and Cloudflare Worker API. It does not change the existing public Next.js website.

## Current milestone
- Responsive admin interface foundation.
- D1 schema for enquiries / CRM.
- Worker endpoints for authenticated identity, overview metrics, lead listing, creation and status updates.
- Cloudflare Access JWT validation with an explicit administrator email allowlist.

## Administrator
- Allowed identity: `admin@getcreativnow.com.ng`
- The mailbox password is NOT the dashboard password. Cloudflare Access provides a separate email one-time PIN login.

## Deploy prerequisites
1. A Cloudflare account with Workers, D1 and Access enabled.
2. Create a D1 database and update `wrangler.toml` with its database ID.
3. Set Worker secrets / vars: `CF_ACCESS_TEAM_DOMAIN` (for example `your-team.cloudflareaccess.com`) and `CF_ACCESS_AUD` (the Access application's AUD tag). Set `ADMIN_EMAIL` to the administrator address.
4. Protect the admin application hostname with a Cloudflare Access email allowlist for the administrator address.
5. Deploy the Worker and frontend. Do not publish the frontend as a public GitHub Pages route.
6. Run `schema.sql` against D1.

## Local development
- API: install Wrangler and run `npx wrangler dev` from this folder.
- UI: `cd client && npm install && npm run dev`; set `VITE_API_BASE` to the local Worker URL if it differs from the default same-origin `/api`.

## Important deployment boundary
This commit is source code only. It does not create Cloudflare resources, set secrets, configure Access, or publish a live dashboard. Those steps require access to the owner's Cloudflare account and confirmation of the DNS approach. Keep the current GO54 MX / SPF / DKIM / DMARC records intact until GO54 confirms the correct SPF configuration.
