# TEDDY-XMD-ULTRA Pairing Portal

A Vite + React website for the existing TEDDY-XMD-ULTRA pairing service. It provides two selectable methods:
- Pair code: `https://pair-teddyxmd-504253b8bbeb.herokuapp.com/pair`
- QR code: `https://pair-teddyxmd-504253b8bbeb.herokuapp.com/qr`

The selected service page is shown in an embedded frame, with an **Open in new tab** fallback in case the service blocks embedding.

## Deploy to Vercel

1. Upload this project to a GitHub repository.
2. In Vercel, import the repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

## Local development

```bash
npm install
npm run dev
```

The pairing and QR generation are handled by the existing Heroku service. This frontend does not store WhatsApp numbers or session credentials.
