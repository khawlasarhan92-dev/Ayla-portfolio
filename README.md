# Ayla Portfolio

## Run locally

```sh
npm install
npm run dev
```

## Deploy to Cloudflare Workers

This project exports as a static site into `out/`. Wrangler deploys that directory using `wrangler.jsonc`.

1. Authenticate Wrangler with `npx wrangler login`.
2. Build and deploy with `npm run build` followed by `npx wrangler deploy`.

In Cloudflare Workers Builds, use `npm run build` as the build command and `npx wrangler deploy` as the deploy command.
