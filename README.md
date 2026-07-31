# BAUWER — company website

Next.js 15 (App Router) + TypeScript + Tailwind + next-intl (LV/EN/RU) + Sanity + Resend.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000/lv](http://localhost:3000/lv).

## Stack notes

- UI strings: `messages/{lv,en,ru}.json`
- Company NAP / map: `lib/seo/site-config.ts`
- Design tokens: `tailwind.config.ts` + `app/globals.css`
- Contact API: `app/api/contact/route.ts` (needs `RESEND_API_KEY`)
- CMS schemas: `sanity/schemaTypes/` — set Sanity project IDs in `.env.local`
- Rules for AI: `.cursorrules`
