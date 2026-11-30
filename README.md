# Success Solution Expert

Local Experts. Fast Solutions.

A proposed Florida-first home services referral marketplace, expanding to Georgia. Independent qualified businesses accept flexible jobs for lockouts, door repairs, plumbing and handyman services. Customers request service, providers quote and perform work, and customers approve payment. Proposed configurable commission starts at 50% of eligible labor, excluding materials, subject to legal review.

## Current status
Static responsive evaluation prototype; booking and partner forms are local demonstrations only. No live dispatch, customer data storage or payments.

## Run locally
Open `index.html` or run `python -m http.server 8000` and visit http://localhost:8000.

## Cloud staging
Import this repository into Vercel, select Other framework, root directory `.`, no build command, output directory `.`. Alternatively import into Netlify with no build command and publish directory `.`. Use a staging URL and fictional data only. No secrets are required. Hosting account authorization and actual deployment remain manual steps.

## Evaluation checklist
- Check mobile and desktop layouts, navigation and service selection.
- Submit fictional booking and partner forms; verify demo confirmations and no network submission.
- Check keyboard navigation, labels, contrast and browser console.
- Confirm no claims of live availability or guaranteed arrival times.

## Roadmap
1. Customer requests, provider onboarding, admin dashboard and manual dispatch.
2. Supabase/PostgreSQL authentication and role-based access, provider license and insurance verification, audit logs.
3. Location matching, notifications, quotes, job status and reviews.
4. Stripe Connect test mode, configurable commissions, payouts, refunds and reconciliation.
5. Security and legal review before production; Florida and Georgia licensing, referral fees, worker classification, privacy and authorized property access must be verified. Never store raw card data or secrets in Git.

Proposed production stack: Next.js, TypeScript, Supabase, Stripe Connect, Twilio, maps API and Vercel. These are not implemented yet.
