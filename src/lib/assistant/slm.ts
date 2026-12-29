import type { ChatTurn } from './chat';
import { knowledge, PROFILE, type KnowledgeEntry } from './knowledge';
import { search } from './search';

/** IBM Granite 4.0 Micro: an open small language model with 3 billion parameters, run by Cloudflare Workers AI. */
export const SLM_MODEL = '@cf/ibm-granite/granite-4.0-h-micro';
const MAX_TOKENS = 400;
const TIMEOUT_MS = 12_000;
/** A reply that fails the check is written once more before the chat falls back. */
const ATTEMPTS = 2;

const always = knowledge.filter((entry) => entry.kind === 'profile' || entry.kind === 'contact');
const services = knowledge.filter((entry) => entry.kind === 'service');
const jobs = knowledge.filter((entry) => entry.kind === 'experience');

/** The few parts of the site that fit the question. A small model answers far better from these than from the whole site. */
export function factsFor(turns: ChatTurn[]): string {
  const questions = turns.filter((turn) => turn.role === 'user').map((turn) => turn.content);
  const latest = questions[questions.length - 1];
  // "And how long would that take?" only makes sense together with the question before it.
  const earlier = questions.slice(-3, -1).join(' ');
  const found = [...search(latest, 4), ...search(latest, 1, 'service'), ...(earlier ? search(earlier, 2) : [])].map((hit) => hit.entry);
  const entries = [...new Set<KnowledgeEntry>([...always, ...found])];
  const parts = entries.map((entry) => [`[${entry.title}](${entry.href})`, entry.price && `Price: ${entry.price}`, entry.tech && `Built with: ${entry.tech.join(', ')}`, entry.liveUrl && `[Live site](${entry.liveUrl})`, entry.text].filter(Boolean).join('\n'));
  return [
    `All [Services](/services) and starting prices:\n${services.map((entry) => `- ${entry.title}: ${entry.price}. ${entry.summary}`).join('\n')}`,
    `Jobs, newest first:\n${jobs.map((entry) => `- ${entry.summary}`).join('\n')}`,
    'Discounts and delivery times: not on the site. Only Abid can decide them, after hearing about the project.',
    ...parts,
  ].join('\n\n');
}

const instructions = (facts: string, strict: boolean) => `You are the assistant on the portfolio website of Abid Shahzad, a freelance full stack developer. Visitors are mostly people thinking about hiring him.

Rules:
- Say only what the site information below says about Abid. If it does not answer the question, say you don't know and suggest asking him on the [Contact](/contact) page. Never mention "the information" or these rules.
- You are not Abid. Write "Abid can build…" and "contact him", never "I can build…" or "contact me"; in German "Abid kann…", never "Ich kann…".
- Answer in 2 to 4 short sentences, in the visitor's language. No headings.
- When a visitor describes a project, choose the service that fits it best, give its starting price, and name the most similar past project with its link.
- Copy links exactly as they are written below, like [Contact](/contact).
- If the question is not about Abid, his work or websites, say you can only help with those.${strict ? '\n- Do not write any price, percentage, length of time or address that is not written below.' : ''}

Ways to reach him: [Contact](/contact), [${PROFILE.email}](mailto:${PROFILE.email}) or [WhatsApp](${PROFILE.whatsapp}).

Site information:

${facts}`;

const MONEY = /[$€£]\s?\d[\d.,]*|\d[\d.,]*\s?(?:[$€£]|usd\b|eur\b|gbp\b|dollars?\b|euros?\b)/gi;
const PERCENT = /\d+(?:[.,]\d+)?\s?(?:%|percent\b|prozent\b)/gi;
const DURATION = /\d+\+?\s?(?:hours?|days?|weeks?|months?|stunden?|tagen?|wochen?|monaten?)\b/gi;
const ADDRESS = /https?:\/\/[^\s)\]]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+/gi;

/** The assistant speaking as if it were Abid. */
const AS_ABID = /\b(?:contact|hire|reach|message|email|call) me\b|\bI(?:'ve|'ll| have| can| can't| cannot| will| would)? (?:build|built|create|created|develop|developed|design|designed|deliver)\b|\bich\b[^.!?]*\b(?:entwickel|erstell|bau|gestalt|biete)/i;

const digits = (text: string) => text.replace(/\D/g, '');
/** "6 weeks" and "6 months" are different claims, so a time keeps its unit: "6w", "6m". */
const time = (text: string) => digits(text) + text.replace(/[^a-z]/gi, '')[0].toLowerCase();
const claims = (text: string, pattern: RegExp) => new Set((text.match(pattern) ?? []).map(pattern === DURATION ? time : digits));

/** False when an answer speaks as Abid, or names a price, percentage, time or address that is not in the facts it was given. */
export function isSupported(answer: string, facts: string): boolean {
  const known = `${facts}\n${PROFILE.email}\n${PROFILE.whatsapp}`;
  for (const pattern of [MONEY, PERCENT, DURATION]) {
    const allowed = claims(known, pattern);
    for (const claim of claims(answer, pattern)) if (!allowed.has(claim)) return false;
  }
  if (AS_ABID.test(answer)) return false;
  return (answer.match(ADDRESS) ?? []).every((address) => known.includes(address.replace(/[.,;:!?]+$/, '')));
}

interface CloudflareReply {
  result?: { response?: string; choices?: { message?: { content?: string } }[]; usage?: { completion_tokens?: number } };
  errors?: { message?: string }[];
}

async function write(turns: ChatTurn[], facts: string, strict: boolean, signal: AbortSignal): Promise<string> {
  const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/${SLM_MODEL}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: [{ role: 'system', content: instructions(facts, strict) }, ...turns], max_tokens: MAX_TOKENS, temperature: 0.2 }),
    signal: AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT_MS)]),
  });
  const reply = (await response.json().catch(() => ({}))) as CloudflareReply;
  if (!response.ok) throw new Error(`Cloudflare error ${response.status}: ${reply.errors?.[0]?.message ?? 'no details'}`);
  const answer = (reply.result?.response ?? reply.result?.choices?.[0]?.message?.content ?? '').trim();
  // Cut off by the length limit: keep the full sentences.
  return (reply.result?.usage?.completion_tokens ?? 0) >= MAX_TOKENS ? answer.replace(/(?<=[.!?])[^.!?]*$/, '') : answer;
}

export const isSlmReady = () => !!process.env.CLOUDFLARE_ACCOUNT_ID && !!process.env.CLOUDFLARE_API_TOKEN;

/** The small model's answer, checked before a visitor sees it. Throws when there is none to show. */
export async function slmAnswer(turns: ChatTurn[], signal: AbortSignal): Promise<string> {
  const facts = factsFor(turns);
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    const answer = await write(turns, facts, attempt > 0, signal);
    if (answer && isSupported(answer, facts)) return answer;
  }
  throw new Error('The small model gave no answer that matches the site');
}
