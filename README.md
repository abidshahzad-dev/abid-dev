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

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Site assistant

The chat button on every page answers visitors' questions with a small language model (SLM): IBM Granite 4.0 Micro, 3 billion parameters, open under Apache 2.0, run by Cloudflare Workers AI.

1. The browser sends the question and the recent messages to `/api/chat`.
2. A search over the site's content picks the few parts that fit the question.
3. The model writes an answer from those parts only.
4. The answer is checked: a price, percentage, time or address that is not on the site, or an answer that speaks as if it were Abid, is written once more, and never shown if it fails again.

Without a key, without internet, or when the free limit is used up, the chat shows a quick answer found by the search instead.

### Setup

Set these on the server only: in Vercel under **Settings → Environment Variables** (then redeploy), and in `.env.local` for local work. Never put them in a `NEXT_PUBLIC_` variable.

| Variable | Value |
| --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Shown in the Cloudflare dashboard under Workers AI |
| `CLOUDFLARE_API_TOKEN` | A Workers AI API token (Workers AI Read and Edit) |

### Files

| File | What it does |
| --- | --- |
| `src/app/api/chat/route.ts` | Checks the request and limits how often one visitor can ask |
| `src/lib/assistant/slm.ts` | The small model: what it is given, its rules, and the check on its answers |
| `src/lib/assistant/knowledge.ts` | Collects the site content. Profile and contact facts are written here: keep them in step with the About and Contact pages |
| `src/lib/assistant/answer.ts`, `search.ts` | The search and the quick answers |

Run the tests with `npm test`.

## Offline copy

`npm run build` also writes `public/sw.js`, which saves the whole site on a visitor's device after a first visit. It saves every page in the sitemap. See `next.config.ts`, `scripts/build-offline.mjs` and `scripts/service-worker.js`.
