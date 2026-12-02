# StonePlus Landing Page

StonePlus's concrete-design website, built with Next.js 16 and React 19.

## Development

Install dependencies and start the local server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` to validate changes. Run `npm run start` to serve a production build.

## Vercel Production mode

Set `UNDER_CONSTRUCTION_ENABLED=true` **only for the Production environment** in Vercel to redirect site pages to `/em-desenvolvimento`. Local and Preview deployments remain available. The development page is accessible while the variable is enabled and returns a 404 when disabled; API routes and static assets remain accessible.

Remove or disable the variable and redeploy when the site is ready to go live.
