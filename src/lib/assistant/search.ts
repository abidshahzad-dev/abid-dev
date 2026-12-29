import { knowledge, type EntryKind, type KnowledgeEntry } from './knowledge';

/** Words that say nothing about the topic. The whole site is about Abid, so his name is one of them. */
const STOP_WORDS = new Set(
  'abid shahzad where worked now how many a an and any are as at be been by can could did do does for from had has have he his him how i in is it its me my of on or our please show tell that the their them there these they this to was we were what when which will with would you your about give some want need like'.split(' ')
);

/** Different words visitors use for the same thing. */
const SYNONYMS: Record<string, string> = {
  nextjs: 'next',
  reactjs: 'react',
  ts: 'typescript',
  js: 'javascript',
  wp: 'wordpress',
  woo: 'woocommerce',
  shop: 'store',
  sell: 'store',
  buy: 'store',
  order: 'store',
  ecommerce: 'store',
  commerce: 'store',
  speed: 'performance',
  slow: 'performance',
  fast: 'performance',
  optimise: 'performance',
  optimize: 'performance',
  optimization: 'performance',
  dental: 'dentist',
  football: 'soccer',
};

function normalise(word: string): string {
  const singular = word.length > 3 && word.endsWith('s') && !word.endsWith('ss') && !/(js|css|wordpress)$/.test(word) ? word.slice(0, -1) : word;
  return SYNONYMS[singular] ?? singular;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\be-commerce\b/g, 'ecommerce')
    .replace(/\b(next|react|node)\.js\b/g, '$1')
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word))
    .map(normalise);
}

export interface SearchHit {
  entry: KnowledgeEntry;
  score: number;
}

const TITLE_WEIGHT = 4;
const KEYWORD_WEIGHT = 2;
/** With no title or keyword match, this share of the question's words must be on the page for it to count. */
const MIN_COVERAGE = 0.6;
const PREFERRED_BOOST = 1.6;
const K1 = 1.2;
const B = 0.6;

const indexed = knowledge.map((entry) => {
  const counts = new Map<string, number>();
  const add = (words: string[], weight: number) => {
    for (const word of words) counts.set(word, (counts.get(word) ?? 0) + weight);
  };
  add(tokenize(entry.title), TITLE_WEIGHT);
  add(tokenize(entry.keywords.join(' ')), KEYWORD_WEIGHT);
  add(tokenize(entry.text), 1);
  const topics = new Set([...tokenize(entry.title), ...tokenize(entry.keywords.join(' '))]);
  return { entry, counts, topics, length: [...counts.values()].reduce((sum, count) => sum + count, 0) };
});

const averageLength = indexed.reduce((sum, item) => sum + item.length, 0) / indexed.length;

const documentFrequency = new Map<string, number>();
for (const { counts } of indexed) for (const word of counts.keys()) documentFrequency.set(word, (documentFrequency.get(word) ?? 0) + 1);

/** BM25 ranking over the site content; an empty list means the site says nothing about the question. */
export function search(question: string, limit = 3, prefer?: EntryKind): SearchHit[] {
  const words = [...new Set(tokenize(question))];
  return indexed
    .map(({ entry, counts, topics, length }) => {
      let score = 0;
      let matched = 0;
      for (const word of words) {
        const count = counts.get(word);
        if (!count) continue;
        matched += 1;
        const seenIn = documentFrequency.get(word) ?? 0;
        const rarity = Math.log(1 + (indexed.length - seenIn + 0.5) / (seenIn + 0.5));
        score += (rarity * count * (K1 + 1)) / (count + K1 * (1 - B + (B * length) / averageLength));
      }
      // One stray word in a long text ("capital" in an investor's page) is not an answer.
      const relevant = words.some((word) => topics.has(word)) || matched / words.length >= MIN_COVERAGE;
      return { entry, score: relevant ? score * (entry.kind === prefer ? PREFERRED_BOOST : 1) : 0 };
    })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
