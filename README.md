# TEDDY-XMD-ULTRA Pairing Website

A Vite + React pairing-code frontend with a Vercel serverless proxy.

## Deploy to Vercel

1. Upload this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. The included `api/pair.js` serverless function proxies requests to the existing pairing API.

Optional environment variable:
- `PAIR_API_URL` — defaults to `https://pair-teddyxmd-504253b8bbeb.herokuapp.com/pair`.

## Local development

```bash
npm install
npm run dev
```

The `/api/pair` endpoint is a Vercel function and is not provided by the Vite dev server. For a full local test, deploy to Vercel or use the Vercel CLI (`vercel dev`).

## Important

The site depends on the existing upstream pairing API being online and returning JSON with a `code` field. The proxy keeps browser requests same-origin; it cannot fix downtime or failures inside the upstream service. Add rate limiting or CAPTCHA at the edge before exposing this publicly at high traffic.
