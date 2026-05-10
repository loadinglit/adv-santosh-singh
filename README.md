# Adv. Santosh Singh — Website

Next.js 16 + Tailwind + shadcn-style UI primitives + framer-motion. Sarvam-style warm cream palette with oxblood accent and a light/dark toggle.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

---

## Contact form (FormSubmit)

The Contact form posts to **https://formsubmit.co/ajax/santoshs_1975@yahoo.com**.

**Activation — one-time only**:

1. Deploy the site.
2. Submit the form once (any test data).
3. **Santosh sir will receive a confirmation email from FormSubmit.** He must click the **Activate** link in that email.
4. After that, every form submission lands in his inbox automatically — no API keys, no backend, no Yahoo-side setup.

To change recipient or add CC, edit `FORM_ENDPOINT` in `components/Contact.tsx` and the FormSubmit hidden inputs (`_subject`, `_template`, `_cc`, etc.).

Spam protection: the form has a hidden `_honey` honeypot. To enable CAPTCHA, set `_captcha` to `"true"`.

---

## Deployment — Vercel (recommended, free)

1. Push the repo to GitHub.
2. Visit https://vercel.com/new and import the repo.
3. **Framework**: Next.js (auto-detected). **Build command**: `next build`. No env-vars required to launch.
4. (Optional) After first deploy, set:
   - `NEXT_PUBLIC_SITE_URL` = your final domain, e.g. `https://advsantoshsingh.in`
5. Add a custom domain in Vercel → Settings → Domains. Vercel auto-issues HTTPS.

---

## SEO — what's already done

- **Title / description** — set in `app/layout.tsx`, India-locale targeted.
- **Open Graph + Twitter cards** — full meta with `/photo.png`.
- **Structured data (JSON-LD)** — `LegalService` + `Person` schema injected into `<head>`. Drives Google's right-side knowledge panel.
- **Sitemap** — `/sitemap.xml` via `app/sitemap.ts`.
- **Robots** — `/robots.txt` via `app/robots.ts`.
- **Canonical URL** — `alternates.canonical: "/"`.
- **Semantic markup** — `<main>`, `<section id>`, `<header>`, `<footer>`.
- **Performance** — Next 16 Turbopack + static rendering; targets 95+ Lighthouse.

## What you still need to do for "Adv Santosh Singh" → top of Google

1. **Buy a domain**. Recommended: `advsantoshsingh.in` or `santoshsingh.law`. Set `NEXT_PUBLIC_SITE_URL` to the final domain in Vercel.
2. **Google Search Console** (free):
   - https://search.google.com/search-console
   - Add property → domain method → add the TXT DNS record.
   - Submit `https://your-domain/sitemap.xml`.
   - Use **URL Inspection → Request Indexing** for the homepage. Indexing takes 2–14 days.
3. **Google Business Profile** (free, biggest single SEO lever for a local advocate):
   - https://www.google.com/business/
   - Category: *Lawyer* / *Legal services*. Address: chambers (Bombay City Civil Court, Kala Ghoda). Hours: Mon–Sat 10–18.
   - Get 5–10 client reviews — drives the "Local Pack" placement that beats organic results.
4. **Bing Webmaster Tools** (free):
   - https://www.bing.com/webmasters → import from Search Console. Powers ChatGPT/Copilot citations.
5. **Backlinks** — list the practice on:
   - LinkedIn → "Featured" → website link
   - LawRato, Lawyered, Vakilsearch advocate listings
   - M.V. Kini & Co. team page (if they're willing to link back)
   - Any Bar Council member directory

## Replacing the testimonials & media mentions

Open `components/Testimonials.tsx`. The arrays `testimonials` and `mediaMentions` at the top are placeholders.

> **Important**: do not publish unverified press claims on the live site. For each `mediaMention` entry, paste the actual outlet name, headline, date, and a canonical article URL in `href`. If the article is no longer online, archive it via `https://web.archive.org/save/<url>` first and link to the archive copy.

For the 2011 NSP case mentioned: web search did not surface an article. Please share the outlet name + URL (or a scan of the clipping) and I'll wire it up.

---

## Project structure

```
app/
  layout.tsx        ← Metadata, fonts, JSON-LD
  page.tsx          ← Section composition
  sitemap.ts        ← /sitemap.xml
  robots.ts         ← /robots.txt
  globals.css       ← Tailwind + HSL design tokens
components/
  Navbar / Hero / About / PracticeAreas / Experience / Testimonials / Contact / Footer
  theme-provider.tsx
  ui/               ← Button, Card, Badge, Accordion, Input, ThemeToggle, SectionHeading
lib/
  utils.ts          ← cn() helper
public/
  photo.png
```

## Easy edits

| What to change | Where |
|---|---|
| Phone / Email | `components/Contact.tsx`, `Hero.tsx`, `Navbar.tsx`, `Footer.tsx` |
| Practice areas | `components/PracticeAreas.tsx` — `areas` array |
| Timeline | `components/Experience.tsx` — `timeline` array |
| About + MV Kini text | `components/About.tsx` |
| Hero stats | `components/Hero.tsx` — `stats` array |
| Photo | Replace `public/photo.png` (1200×1200 ideal) |
| Colours | `app/globals.css` — HSL tokens |
| Default theme | `app/layout.tsx` — `defaultTheme="light"` |

---

## Contact

- Phone: +91 93253 92211
- Email: santoshs_1975@yahoo.com
- LinkedIn: https://www.linkedin.com/in/santosh-singh-8450b521/
- Court: Bombay City Civil Court, Fort, Mumbai
