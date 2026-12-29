# Rivas Martinez Cleaning Services — Website

A modern, responsive, SEO-ready website for **Rivas Martinez Cleaning Services** in Houston, Texas.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Fonts:** Cormorant Garamond & Plus Jakarta Sans via `next/font/google`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables (Optional)

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (used for Open Graph, `sitemap.xml`, `robots.txt`, and JSON-LD). |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional verified business email address to enable the `mailto:` button after form validation. |

## Important Notes Before Launch
- See [`RESEARCH.md`](./RESEARCH.md) for verified business facts vs. items requiring confirmation from the business owner (hours, ZIP code, exact service list, email, social links, insurance/history claims).
- The quote request form validates client-side and prepares a formatted quote summary to share/copy or call directly. To receive submissions automatically, connect a backend route or form service (e.g., Resend, Formspree, or Vercel Function).
- Images in `public/images/` are editorial interior photographs generated specifically for this layout so no other cleaning company's branding or photos are used.
