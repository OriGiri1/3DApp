This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Cloudflare

The app runs as a Cloudflare Worker through the [OpenNext adapter](https://opennext.js.org/cloudflare) (`wrangler.jsonc`, `open-next.config.ts`). Pages is not used: it cannot run the `/api/*` routes.

**From GitHub (recommended).** Cloudflare dashboard → Workers & Pages → Create → Import a repository → pick this repo, then set:

- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`
- Settings → Variables and Secrets (type *Secret*): `GROQ_API_KEY`, `OPENROUTER_API_KEY` (optional backup), `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION`

Every push to `main` then redeploys.

**From your PC.** `npx wrangler login`, then `npm run deploy`. On Windows run it in WSL or turn on Developer Mode: the build creates symlinks that Windows blocks otherwise. A local build copies the keys from `.env.local` into the Worker's server code; prefer `npx wrangler secret put <NAME>`.

`npm run preview` runs the built Worker locally on http://localhost:8787.

The Edge TTS backup (`msedge-tts`) is not expected to work on Workers; Azure Speech serves TTS there, and the browser voice is the last fallback.
