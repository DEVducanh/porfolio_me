# Frontend Developer Portfolio

A responsive portfolio for Nguyễn Đức Anh, built with Next.js App Router, TypeScript, CSS, and Motion. Portfolio content is kept separately in `src/data/portfolio.ts`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
src/
├── app/                 # App Router page, layout, and global styles
├── components/          # Reusable UI and reveal animation
└── data/                # Profile, skills, strengths, and project content
```

Update profile and CV content in `src/data/portfolio.ts`. The project list is paginated with animated transitions. The BitBid Farcaster app, OneChain corporate site, and Game Management CMS use supplied screenshots from `public/images/`; the QR ordering project preview is a CSS illustration.

## Contact form email

The contact form sends inquiries through [Resend](https://resend.com/) to `nguyenanh191025@gmail.com`. Configure the API key server-side in `.env.local` for local development and in your deployment environment:

```env
RESEND_API_KEY=re_...
```

Without `RESEND_FROM_EMAIL`, the form uses Resend's `onboarding@resend.dev` sender for testing. Resend restricts this sender to verified recipient addresses. For general use, verify a sending domain in Resend and configure `RESEND_FROM_EMAIL=Portfolio <contact@your-verified-domain.com>`. Keep `RESEND_API_KEY` private and never expose it as a `NEXT_PUBLIC_` variable.
