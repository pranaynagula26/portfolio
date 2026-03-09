## Pranay Reddy — Developer Portfolio

Modern, engineering-focused portfolio built with **React (Next.js App Router)**, **Tailwind CSS**, and **Framer Motion**.

### Key pages
- `/`: single-page portfolio (sections + interactive diagrams)
- `/projects`: project case studies
- `/notes`: system design notes
- `/resume`: resume download route (expects `public/resume.pdf`)

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Customize content
- **Links + projects + tech stack**: `src/lib/site.ts`
- **Home page**: `src/app/page.tsx`
- **SEO metadata**: `src/app/layout.tsx`

### Resume download
Place your PDF at:
- `public/resume.pdf`

### Site URL (SEO + sitemap)
Set the deployment URL for correct canonical/sitemap links:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

You can add this in Vercel Project Settings → Environment Variables.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
