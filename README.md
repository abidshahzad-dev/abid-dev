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

The chat button on every page answers questions about services, prices, projects and experience.

- **Instant answers** (default) are found in the site's own content, `src/lib/data`, and need no download.
- **AI answers** are optional. When a visitor turns them on, a small language model (SmolLM2-360M-Instruct, 270–390 MB) is downloaded from Hugging Face and runs in their browser. Questions are not sent to a server and no API key is needed.

Prices and contact details never go through the model. A model reply that speaks in the first person, or says things that are not on the page it was given, is dropped and the instant answer is shown instead.

| File in `src/lib/assistant` | What it does |
| --- | --- |
| `knowledge.ts` | Collects the site content. Profile and contact facts are written here: keep them in step with the About and Contact pages. |
| `search.ts`, `answer.ts` | Finds the right content and writes the instant answer |
| `prompt.ts` | The prompt, and the check on what the model writes |
| `model.worker.ts`, `model-protocol.ts` | Runs the model; `MODEL_ID` picks which one |

Run the tests with `npm test`.
