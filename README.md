# Jupiter Research Services (JRS) Website

A premium, responsive marketing site for Jupiter Research Services — a global
clinical-trial supply and pharmaceutical services company.

Built with **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS** and
**Framer Motion**.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also type-checks)
npm run start    # serve the production build
```

## Content

All page copy and structure live in [`data/siteData.ts`](data/siteData.ts):
site info, navigation, hero panels, the eight services (data-driven), Who We Are
content, Global Market Access, footer link groups and the legal pages.

## Contact form email (SMTP)

The contact forms POST to `app/api/forms/submit/route.ts`, which sends email via
SMTP using `nodemailer`. Copy `.env.example` to `.env.local` (or set the vars in
Netlify) and provide real SMTP credentials. Without them the API returns a
`send_failed` response and the form shows its call/email fallback.

## Notes

See `CONTENT_VERIFICATION.md` for outstanding client-verification items (legal
entity name, domains, phone formatting, unverified scale claims, and reference
imagery that must be replaced with licensed assets before production).
