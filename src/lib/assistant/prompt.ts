import type { KnowledgeEntry } from './knowledge';
import { tokenize } from './search';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

/** Keeps the prompt short: a small model reads slowly, and wanders when given too much. */
const MAX_FACTS_CHARS = 700;

const ask = (facts: string, question: string) => `Facts: ${facts}\n\nQuestion: ${question}`;

/** Only the best match is given to the model; mixing pages is where a small model gets things wrong. */
export function buildMessages(question: string, context: KnowledgeEntry[]): ChatMessage[] {
  const [best] = context;
  return [
    {
      role: 'system',
      content:
        'You answer questions about Abid, a frontend developer. Reply with one or two short sentences. Use only words and details from the facts. Always call him "Abid" or "he". Never say "I" or "we".',
    },
    // One worked example steers a model this small better than more instructions do.
    { role: 'user', content: ask('Bakery Site: Built a WordPress site for a bakery in Lahore with online orders and a gallery.', 'What is the bakery site?') },
    { role: 'assistant', content: 'Abid built a WordPress site for a bakery in Lahore. It has online orders and a gallery.' },
    { role: 'user', content: ask(`${best.title}: ${best.text.slice(0, MAX_FACTS_CHARS)}`, question.slice(0, 300)) },
  ];
}

/** Drops a last sentence that was cut off by the length limit. */
export function completeSentences(answer: string): string {
  return answer.trim().match(/^[\s\S]*[.!?](?=\s|$)/)?.[0] ?? '';
}

const FIRST_PERSON = /\b(I|I'm|I've|I'd|I'll|me|my|we|we're|we've|our|us)\b/i;

/** Ordinary words an answer may use that make no claim of their own. */
const PLAIN_WORDS = new Set(
  tokenize('yes also including include includes such using used use uses both well over more than who works work working worked built build builds building offers offer provides provide helps help knows know skills skilled experience experienced developer developed created designed made client website site project services through while based make faster improve can')
);

/** The share of an answer's words that may be missing from the facts. */
const MAX_UNKNOWN_SHARE = 0.15;

const numbersIn = (text: string) => text.replace(/(\d),(?=\d{3})/g, '$1').match(/\d+(?:\.\d+)?/g) ?? [];

/**
 * Small models embellish and invent. A reply is only shown when it speaks about Abid rather than as him, and when its
 * figures, addresses and nearly all of its words come from the page it was given.
 */
export function isGrounded(answer: string, question: string, context: KnowledgeEntry[]): boolean {
  const words = tokenize(answer);
  if (!words.length || !context.length || FIRST_PERSON.test(answer)) return false;
  const [best] = context;
  const facts = `${best.title} ${best.text}`;
  const known = new Set(numbersIn(facts));
  if (numbersIn(answer).some((number) => !known.has(number))) return false;
  const addresses = answer.match(/https?:\/\/\S+|www\.\S+|\S+@\S+\.\w+/gi) ?? [];
  if (addresses.some((address) => !facts.includes(address.replace(/[.,)]+$/, '')))) return false;
  // Compared by their first letters, so "optimized" matches "optimization".
  const stem = (word: string) => word.slice(0, 5);
  const allowed = new Set(tokenize(`${facts} ${question}`).map(stem));
  const unknown = words.filter((word) => !PLAIN_WORDS.has(word) && !allowed.has(stem(word)));
  return unknown.length / words.length <= MAX_UNKNOWN_SHARE;
}
