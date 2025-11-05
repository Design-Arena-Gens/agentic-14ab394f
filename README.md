## StratumIQ · Autonomous Mining Intelligence Landing Page

StratumIQ is a high-impact marketing site for an AI platform that orchestrates autonomous mining operations. The one-page experience highlights executive-ready metrics, feature pillars, operational workflow, testimonials, FAQs, and a call-to-action for enterprise demos.

Built with:

- [Next.js App Router](https://nextjs.org/docs/app) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) with gradient-rich theming
- [lucide-react](https://lucide.dev/) iconography

## Local Development

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the site. Edits to files in `src/app` hot-reload instantly.

## Production Build

```bash
npm run build
npm start
```

## Deployment

The project is optimized for Vercel. Deploy using:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-14ab394f
```

After deployment, verify with:

```bash
curl https://agentic-14ab394f.vercel.app
```

## Structure

- `src/app/page.tsx` – landing page sections and content
- `src/app/globals.css` – global theme overrides
- `public/` – static assets

Customize copy or branding by editing `page.tsx` sections and Tailwind classes.
