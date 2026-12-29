import { Fragment } from 'react';
import Link from 'next/link';
import { knowledge, PROFILE } from '@/lib/assistant/knowledge';

const PAGES = new Set(['/', '/projects', ...knowledge.map((entry) => entry.href)]);
const OUTSIDE = new Set<string>([`mailto:${PROFILE.email}`, PROFILE.whatsapp, PROFILE.linkedin, PROFILE.github, ...knowledge.flatMap((entry) => entry.liveUrl ?? [])]);

const linkStyle = 'font-medium text-indigo-600 dark:text-indigo-300 underline underline-offset-2';

/** Shows an answer with its **bold** words and [links](/page). Only addresses the site itself knows become links. */
export function AnswerText({ text }: { text: string }) {
  return text.split(/(\*\*[^*\n]+\*\*|\[[^\]\n]+\]\([^)\s]+\)|https?:\/\/[^\s)]*[^\s).,;:!?])/).map((part, index) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={index}>{bold[1]}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/) ?? (/^https?:/.test(part) ? [part, part, part] : null);
    if (!link) return <Fragment key={index}>{part}</Fragment>;
    const [, label, href] = link;
    if (PAGES.has(href)) return <Link key={index} href={href} className={linkStyle}>{label}</Link>;
    if (OUTSIDE.has(href)) return <a key={index} href={href} target="_blank" rel="noopener noreferrer" className={linkStyle}>{label}</a>;
    return <Fragment key={index}>{label}</Fragment>;
  });
}
