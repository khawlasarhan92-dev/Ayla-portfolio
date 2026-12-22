# Ayla Portfolio

## Run locally

```sh
npm install
npm run dev
```

## Deploy to Cloudflare Pages

This project exports as a static site into `out/`.

1. Authenticate Wrangler with `npx wrangler login`.
2. Create the Pages project once: `npx wrangler pages project create ayla-portfolio`.
3. Build and deploy with `npm run build` followed by `npx wrangler pages deploy out --project-name=ayla-portfolio`.

The deployed site will be available at `https://ayla-portfolio.pages.dev`.
