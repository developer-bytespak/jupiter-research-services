# JRS Website — Content Verification & Outstanding Items

This file lists every unresolved inconsistency carried over from the source
audit (`audit-notes.md`), the conservative display value chosen for the live UI,
and the copy corrections that were applied. **Nothing here was silently
"fixed."** Legal pages retain their original wording verbatim; only site chrome
and marketing copy use the normalized display values below.

_Last updated by the revamp implementation. Requires client sign-off before
production launch._

---

## 1. Legal entity name — "LLC" vs "Inc"

- **Source conflict:** brand appears as "Jupiter Research Services LLC" and
  "Jupiter Research Services Inc" in different places (legal pages use "Inc").
- **UI decision:** site chrome (header, footer, metadata, JSON-LD) uses the
  neutral **"Jupiter Research Services"** with no legal suffix.
- **Legal pages:** left **verbatim** with "Inc" wording.
- **Action needed:** confirm the approved legal + display entity name.

## 2. Domain / email — `jrsInc.com` vs `jrsllc.com`

- **Source conflict:** legal pages reference `www.jrsInc.com`,
  `project@jrsInc.com`, `projects@jrsInc.com`; the live site and main contact use
  `jrsllc.com` and `projects@jrsllc.com`.
- **UI decision:** all site chrome/contact uses **`www.jrsllc.com`** and
  **`projects@jrsllc.com`**.
- **Legal pages:** the `jrsInc.com` / `project@jrsInc.com` references are left
  **verbatim** inside Terms, Privacy and Cookie pages.
- **Action needed:** confirm the correct production domain and email addresses,
  then reconcile the legal text.

## 3. Phone formatting — `+1 848 (248) 1611` vs `+848 248 1611`

- **Source conflict:** contact page shows `+1 848 (248) 1611`; cookie page shows
  `+848 248 1611`.
- **UI decision:** site chrome uses **`+1 848 248 1611`** (tel: `+18482481611`).
- **Legal pages:** the cookie page keeps its original `+848 248 1611` verbatim.
- **Action needed:** confirm the correct dialing number and format.

## 4. USA address postcode

- Displayed consistently as **`3 Kellogg Ct., Unit 10, Edison, NJ 08831`**.
- **Action needed:** verify the postcode (08831) before publishing.

## 5. India address — with / without "C/6"

- **Source conflict:** sometimes includes the "C/6" prefix, sometimes omits it.
- **UI decision:** the fuller, more-specified version is used everywhere:
  **`C/6 Anand Mangal III, Ambawadi, Ahmedabad 380 007, Gujarat, India`**.
- **Action needed:** confirm the correct address.

## 6. "Clinical Trial Management Services" navigation mismatch

- **Source issue:** the nav label "Clinical Trial Management Services" resolved
  to the "Clinical Trial Ancillary Supply" page.
- **Decision:** the **accurate label "Clinical Trial Ancillary Supply"** is used
  in navigation and routing (`/services/clinical-trial-ancillary-supply`). No
  separate management-services page was invented.
- **Action needed:** confirm this is acceptable, or supply distinct content for a
  separate "Clinical Trial Management Services" page.

## 7. Career, Resources, FAQs — no source content

- No reliable dedicated copy for **Career**, **Resources** or **FAQs** was
  exposed in the audit.
- **Decision:** these routes exist (`/career`, `/resources`, `/faq`) and are
  linked from nav/footer, but render a restrained **"content coming soon /
  contact us"** state via the `ComingSoon` component. **No content, vacancies,
  team claims or FAQs were invented.**
- **Action needed:** supply real content, or confirm these should be removed.

## 8. Terms & Conditions — conflicting revision dates

- The Terms page states **"Last modified Dec 16, 2023"** and also **"last revised
  on July 10, 2018."**
- **Decision:** both statements are preserved **verbatim** (the "Dec 16, 2023"
  line shows as the page's effective marker; the "July 10, 2018" sentence remains
  inside the body).
- **Action needed:** legal review to reconcile the dates.

## 9. Global Market Access — unverified scale claims

- The source contains large claims: **"over 15 years of experience," "100+
  programs," "50+ countries," "1,100+ employees," "14 offices,"** "industry's
  largest team."
- **Decision:** these are preserved **verbatim within the flowing body copy** on
  the Global Market Access page. They were deliberately **not** promoted into
  large hero stat tiles, so the site does not amplify unverified figures.
  Homepage stats use only source-grounded facts (founded 2010; USA·UK·Germany·
  China·India; 2-continent warehouse network; GDP-standard facilities).
- **Action needed:** verify every figure before publishing.

## 10. Watermarked / temporary reference imagery

All supplied images are marked in `asset-manifest.csv` as **"review
ownership/licensing and visible watermark status before production."** They are
used as temporary reference assets and **must be replaced with properly licensed,
clean files before production.** In particular:

- `images/home/About_Us_JRS.png` — homepage About infographic that **embeds the
  old JRS logo/branding**; recommend replacing with an on-brand graphic.
- `images/home/Our_Network_JRS.png` — network globe illustration.
- All `images/about/*`, `images/standards/*`, `images/services/*`,
  `images/csr/people.png`, `images/global-market-access/*` — treat as stock
  reference until licensing is confirmed; do not remove or conceal any watermark.
- `images/global-market-access/pratik-shah.png` — the supplied file is a
  **neutral silhouette avatar** (no real-person likeness). It is used as-is; no
  likeness of any named person was generated or altered. Replace with an approved
  portrait when available.

There is **no standalone JRS logo asset** in the package, so the site uses a
clean typographic wordmark + planet/orbit mark (`components/Logo.tsx`). Swap in
the official logo when provided.

---

## Marketing-copy corrections applied (meaning unchanged)

Only obvious spelling/grammar errors in ordinary marketing copy were corrected.
No factual meaning, numbers, names, addresses, legal statements or claims were
altered. Notable corrections:

| Source | Corrected to |
| --- | --- |
| "specialty grugs" | "specialty drugs" |
| "laboratory equipments" | "laboratory equipment" |
| "help you switching from clinical…" | "help you switch from clinical…" |
| "continuously strenghthen" | "continuously strengthen" |
| "DSCSA Guidelinea" | "DSCSA guidelines" |
| "to completement & strengthen" | "to complement and strengthen" |
| "Warp Around Label" | "Wrap-around label" |
| "investigations medicinal products" | "investigational medicinal products" |
| "requests a page form the server" (cookie) | "requests a page from the server" |
| "information about or Terms of Use" (cookie) | "information about our Terms of Use" |
| "don't have track users" (privacy) | left verbatim (legal page) |

Legal pages (Terms, Privacy, Cookie) were **not** substantively rewritten — only
minor formatting/typography for web readability; entity names, domains, dates and
contact details inside them are preserved exactly as supplied.
