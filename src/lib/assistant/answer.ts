import { knowledge, type EntryKind, type KnowledgeEntry } from './knowledge';
import { search, tokenize } from './search';

export interface AssistantLink {
  label: string;
  href: string;
}

export interface InstantAnswer {
  text: string;
  links: AssistantLink[];
  /** The pages a searched answer came from; empty for a fixed answer. */
  context: KnowledgeEntry[];
}

export const SUGGESTIONS = [
  'What services do you offer?',
  'How much does a WordPress site cost?',
  'Show me Next.js projects',
  'How do I contact Abid?',
];

const MAX_LISTED = 4;

const byKind = (kind: EntryKind) => knowledge.filter((entry) => entry.kind === kind);
const contact = knowledge.find((entry) => entry.id === 'contact') as KnowledgeEntry;

const linkTo = (entry: KnowledgeEntry): AssistantLink => ({ label: entry.title, href: entry.href });

function uniqueLinks(links: AssistantLink[]): AssistantLink[] {
  return links.filter((link, index) => links.findIndex((other) => other.href === link.href) === index);
}

const final = (text: string, links: AssistantLink[] = []): InstantAnswer => ({ text, links: uniqueLinks(links), context: [] });

const GREETING = /^\s*(hi|hello|hey|hiya|salam|assalam\S*|good (morning|afternoon|evening))\b[\s\w,]{0,15}[!.?]*\s*$/i;
const THANKS = /^\s*(thanks|thank you|thx|great|ok|okay|cool)\b[\s\w,]{0,15}[!.]*\s*$/i;
const PRICE = /\b(price|prices|pricing|cost|costs|rate|rates|charge|charges|budget|how much|fee|fees|expensive|cheap)\b/i;
const CONTACT = /\b(contact|e-?mail|whatsapp|phone|reach|hire|hiring|get in touch|available|availability|book a call|linkedin)\b/i;
const PROJECTS = /\b(projects?|portfolio|case stud(y|ies)|examples?|clients?|built|sites you)\b/i;
const WORK_HISTORY = /\b(where (does|do|did|has|have|is) (he|you|abid) (currently )?work\w*|current (job|role|employer)|work (history|experience)|jobs?|career|employers?|jinnbyte|thebeehost)\b/i;
/** "Can you…", "Do you…": the visitor wants to know what Abid can do for them. */
const CAN_YOU = /^\s*(can|could|do|does|would|will) (you|he|abid)\b/i;
const SERVICES = /\b(services?|offer|what can (you|he|abid) do|help me with)\b/i;

/** Words that only say what kind of thing is wanted, so they do not narrow a list down. */
const LIST_WORDS = new Set(tokenize('project projects portfolio case study studies example examples client clients built build work service services offer help price pricing cost costs rate rates charge budget much fee fees website site sites make made create expensive cheap best top list all other more kind type'));

/** Entries of one kind that match what the question names, or null when it names nothing in particular. */
function matching(kind: EntryKind, question: string): KnowledgeEntry[] | null {
  const topic = tokenize(question).filter((word) => !LIST_WORDS.has(word));
  if (!topic.length) return null;
  return search(topic.join(' '), knowledge.length)
    .map((hit) => hit.entry)
    .filter((entry) => entry.kind === kind);
}

function priceAnswer(question: string): InstantAnswer {
  const found = matching('service', question);
  // Prices are always quoted from the data, never written by the model.
  const listed = (found?.length ? found.slice(0, 3) : byKind('service')).filter((entry) => entry.price);
  const lines = listed.map((entry) => `• ${entry.title}: ${entry.price?.replace(/^Starting at/, 'from')}`);
  return final(`Here are Abid's starting prices:\n${lines.join('\n')}\nThe final price depends on your project, so send him the details for a quote.`, [
    { label: 'Services', href: '/services' },
    { label: 'Get a quote', href: '/contact' },
  ]);
}

function projectsAnswer(question: string): InstantAnswer | null {
  const all = byKind('project');
  const words = tokenize(question).filter((word) => !LIST_WORDS.has(word));
  if (!words.length) {
    const listed = all.slice(0, MAX_LISTED);
    return final(`Abid has ${all.length} projects on this site. A few of them:\n${listed.map((entry) => `• ${entry.title}`).join('\n')}`, [...listed.map(linkTo), { label: 'All projects', href: '/projects' }]);
  }
  // A technology must really be in the project's stack; anything else goes through the normal search.
  const byTech = all.filter((entry) => {
    const stack = new Set(tokenize([...(entry.tech ?? []), ...entry.keywords].join(' ')));
    return words.every((word) => stack.has(word));
  });
  if (!byTech.length) return null;
  const listed = byTech.slice(0, MAX_LISTED);
  const heading = byTech.length === 1 ? 'I found 1 matching project:' : `I found ${byTech.length} matching projects${byTech.length > listed.length ? ', including' : ''}:`;
  return final(`${heading}\n${listed.map((entry) => `• ${entry.title}`).join('\n')}`, [...listed.map(linkTo), { label: 'All projects', href: '/projects' }]);
}

/** The backup answer, built only from site content: used without internet or when the live assistant is not available. */
export function answerFromSite(question: string): InstantAnswer {
  if (GREETING.test(question)) return final("Hi! I'm the assistant on Abid's site. Ask me about his services, prices, projects or experience.");
  if (THANKS.test(question)) return final('Happy to help. Ask me anything else about Abid’s work.');
  if (PRICE.test(question)) return priceAnswer(question);
  if (PROJECTS.test(question)) {
    const listed = projectsAnswer(question);
    if (listed) return listed;
  }
  if (WORK_HISTORY.test(question)) {
    return final(`Abid's work history:\n${byKind('experience').map((entry) => `• ${entry.summary}`).join('\n')}`, [{ label: 'About Abid', href: '/about' }]);
  }
  if (CONTACT.test(question)) return final(`${contact.summary} He is open to freelance projects and full-time roles.`, [linkTo(contact)]);
  if (SERVICES.test(question) && matching('service', question) === null) {
    return final(`Abid offers:\n${byKind('service').map((entry) => `• ${entry.title}`).join('\n')}`, [{ label: 'Services', href: '/services' }, { label: 'Contact', href: '/contact' }]);
  }

  const hits = search(question, 3, CAN_YOU.test(question) ? 'service' : undefined);
  if (!hits.length) {
    return final("I couldn't find that on this site. I can answer questions about Abid's services, prices, projects and experience, or you can ask him directly.", [linkTo(contact)]);
  }
  // Drop weak matches so one shared word does not pull in an unrelated page.
  const strong = hits.filter((hit) => hit.score >= hits[0].score * 0.6).map((hit) => hit.entry);
  const text = strong.length === 1 ? strong[0].summary : strong.map((entry) => `• ${entry.summary.startsWith(entry.title) ? '' : `${entry.title}: `}${entry.summary}`).join('\n');
  return { text, links: uniqueLinks(strong.map(linkTo)), context: strong };
}
