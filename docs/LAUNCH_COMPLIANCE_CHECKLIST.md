# Launch compliance checklist (drafting/audit help, not legal advice)

> **Status: EpicStay is a demo site, not a real business.** The legal pages are
> worded as demo notices (no entity, address, tax ID or contact email; payments in
> Stripe test mode). Everything below about entity details, taxes, refunds and lawyer
> review only matters if you turn this into a real service. Then: put the real details
> in `lib/legal.ts` and the pages, remove the demo notice, and get a lawyer to review.

Audited: https://epicstay.vercel.app and this repo, December 4, 2026.
Items marked **LAWYER** need a qualified lawyer in the markets you sell in.

## A. Blockers (fix before taking real money or real users)

| # | Finding | Status |
|---|---------|--------|
| 1 | **Clerk is a development instance** (`picked-anemone-76.clerk.accounts.dev`, `pk_test_`). Dev instances are not for production and show a "development mode" banner. | **You**: create a Clerk production instance, set live keys in Vercel, configure the production domain. |
| 2 | **Stripe is in test mode** (`pk_test_`). | **You**: switch to live keys only after business verification. |
| 3 | **Guest personal data was sent to every visitor.** The public page `/hotel-details/:id` passed full booking rows (name, email, user id, payment id, price) to the browser. | **Fixed** in this branch (`actions/getBookings.ts`, with a regression test). |
| 4 | **No privacy policy, terms, cookie policy or refund policy**, no footer. | **Added** as demo notices in this branch. For a real launch: add business details, **LAWYER** review, replace the demo notice. |
| 5 | **No way to delete personal data.** | **Added** `/data-requests` and `DELETE /api/account` (tests included). |
| 6 | **No consent at checkout or sign-up.** | **Added** a required terms/refund/privacy checkbox before "Pay Now", and a notice on sign-up. Also enable Clerk's *Legal consent* option (Clerk dashboard, User & Authentication, Legal) with your Terms/Privacy URLs. |
| 7 | **Direct page loads redirected to the home page** (`LocationFilter` ran on every route). This would have hidden the new legal pages from anyone opening a link or search result. | **Fixed** in this branch. |

## B. Decisions only you can make

- (Real launch only) Legal entity name, registration number, address, contact and privacy emails, tax/VAT ID, governing law.
- **Are you the seller or only an intermediary?** Today payments go to your own Stripe account for rooms owned by other hotels. That makes you the party taking the money. **LAWYER**: merchant-of-record or marketplace rules, payouts to hotels (Stripe Connect), who refunds, travel-agent licensing, package-travel rules.
- Cancellation window and refund percentages (`/refunds` has bracketed defaults).
- **Taxes and fees.** The site shows nightly price x nights and nothing else. Decide whether VAT, occupancy or tourist taxes are included, added, or paid at the hotel, then state it in the price breakdown. Hidden or late-added fees are a common enforcement target.
- Retention periods (privacy policy section 5). Suggested: auto-delete unpaid bookings after about 30 days.

## C. Laws that may apply (depends where you operate and where guests/hotels are) — **LAWYER**

- **EU/EEA & UK**: GDPR / UK GDPR (privacy notice, rights, transfers, processors); ePrivacy (cookies); Consumer Rights Directive (price transparency, withdrawal exemption for dated accommodation must be disclosed); Digital Services Act (online marketplaces: trader traceability for hotel owners); European Accessibility Act (e-commerce services, in force since June 2025).
- **United States**: CCPA/CPRA and other state privacy laws (notice, deletion; you do not sell/share data today); ADA (website accessibility claims are common); FTC rules on fake reviews and hidden fees; state "junk fee" laws (e.g. California) for lodging prices; CAN-SPAM if you add marketing email; state lodging-tax rules.
- **Israel**: Protection of Privacy Law, including Amendment 13 (in force August 2025: database obligations, rights, security); web accessibility regulations (Equal Rights for Persons with Disabilities, Reg. 35, based on IS 5568 / WCAG); Consumer Protection Law (price display, cancellation of transactions); Spam law (opt-in for marketing).
- **Payments**: you stay out of PCI scope because card data goes straight to Stripe's hosted fields. Keep it that way.
- **Images and brands**: see section F.

## D. Data minimization, analytics, trackers, embeds

Nothing optional is loaded: **no analytics, no tracking pixels, no ads, no social embeds, no iframes, no third-party scripts** (checked in code and on the live homepage). Third parties that touch data:

| Service | Role | Disclosed in |
|---------|------|--------------|
| Clerk | sign-in, user records, cookies | Privacy, Cookies |
| Stripe | payments, fraud cookies (checkout page only) | Privacy, Cookies |
| Neon | database | Privacy |
| Vercel | hosting and logs | Privacy |
| UploadThing (`utfs.io`) | hotel image storage/CDN | Privacy |
| Google Fonts (via `next/font`) | self-hosted at build time, no request to Google at runtime | not needed |

Because only strictly necessary storage is used, **a cookie *consent* banner is not required**; an informational notice is shown (`components/CookieNotice.tsx`). If you ever add analytics or marketing tags, replace it with a real opt-in banner that blocks those tags until consent. Re-check cookie names and lifetimes on the live site before launch.

Collected and why: name and email (booking contact; the hotel needs them), dates/room/price (the service), payment status and payment reference (reconciliation). Card data is never stored by you.

Recommended, not changed (needs your call):
- `AddressElement` asks for a full billing address. Ask Stripe whether you need it; if not, remove it and let the payment form collect only what each payment method requires.
- The browser keeps the Stripe `clientSecret` in local storage (`BookRoom`, zustand persist). Consider `sessionStorage` or not persisting it.
- `app/api/uploadthing/core.ts` logs user ids and file URLs to server logs; remove or reduce.
- Hotel owners can see guest name and email in My Bookings; this is disclosed, keep it limited to that.
- Record the time and version of terms accepted at checkout (needs a new column on `Booking`; not added because it needs a `prisma db push`).
- No account data export tool; `/data-requests` points to an email address. Add a self-service export if volume grows.

## E. Accessibility (WCAG 2.1 AA target)

Done in this branch:
- Hotel cards were clickable `div`s, unreachable by keyboard. The title is now a real link.
- Icon-only amenity icons now have text alternatives; decorative icons are hidden from screen readers.
- Logo is a real link (the logo image is decorative, the text is visible). Menu button, search box and Country/State/City selects now have labels.
- Hotel images have descriptive alt text ("Photo of ...").
- Skip-to-content link; one `<main>` landmark; footer navigation labelled.
- Low-contrast status text (teal/rose 500 on white, below 4.5:1) darkened for light mode.
- Fixed user-visible typo "Restarunt".

Still to do (manual, ideally with a screen reader and an automated tool such as axe or Lighthouse):
- Date picker calendar: test keyboard operation and focus order in the popover.
- Hotel/room forms: confirm every field has a visible label and errors are announced.
- Check contrast of the muted text on the grey `secondary` background and of the amber draft banner.
- Publish an accessibility statement if you target the EU or Israel. **LAWYER**
- Hotel owners type "Wheelchair accessible" themselves; the terms make them responsible for accuracy.

## F. Claims, dark patterns, content, licences

- No fake testimonials, ratings, awards, "best price" or scarcity claims were found in the code. Keep it that way.
- Removed an unsupported claim: "served breakfast each day at 8 AM" (the hotel decides). Replaced with a neutral line.
- Added "This is the total you will be charged now, in USD" beside the price.
- No countdown timers, pre-ticked boxes or hidden opt-ins were found. The new terms checkbox is unticked by default.
- **Live listings include "Hilton Hotel" and "Queen of Sheba Hotel"** (and test data). A listing that uses a real brand's name or photos without permission risks trademark and copyright claims. Remove demo/test hotels before launch, and only list hotels whose owners agree.
- **Images**: hotel photos are uploaded by users. Terms now require upload rights, but you need a takedown process (contact email in Terms section 7). Any photo you downloaded from the web for testing (for example the Royal Beach test image) must not go to production.
- **Fonts and icons**: Inter (SIL OFL, free to use), `lucide-react` (ISC), `react-icons` (mixed licences, each set permissive; keep attribution files if you ship them), shadcn/ui and Radix (MIT). The logo (`public/logo.png`): confirm you own it. `public/next.svg` and `public/vercel.svg` are unused starter files; delete them.
- The footer shows only "© year EpicStay · Demo site". Add business details if this becomes real.

## G. Before launch, in order

1. Clerk production instance and live Stripe keys (section A1, A2).
2. Add real business details in `lib/legal.ts` and the pages; LAWYER review of `/privacy`, `/terms`, `/cookies`, `/refunds`; remove the demo notice.
3. Delete demo/test data from the production database.
4. Run Lighthouse/axe, fix what they flag, and test with keyboard only.
5. Re-check cookies on the live site and update `/cookies`.
6. Enable Clerk legal consent; test sign-up, booking, refund and account deletion once on live (using a test account).
