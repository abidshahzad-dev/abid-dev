import { readTurns } from '@/lib/assistant/chat';
import { isSlmReady, slmAnswer } from '@/lib/assistant/slm';

export const maxDuration = 30;

// Kept in memory, so per server instance: it slows abuse down. Cloudflare's free daily limit is the real cap.
const LIMITS = [
  { windowMs: 60_000, max: 8 },
  { windowMs: 24 * 60 * 60_000, max: 80 },
];
const recentRequests = new Map<string, number[]>();

function isAllowed(ip: string): boolean {
  const now = Date.now();
  const longest = Math.max(...LIMITS.map((limit) => limit.windowMs));
  if (recentRequests.size > 5000) {
    for (const [key, times] of recentRequests) if (now - times[times.length - 1] > longest) recentRequests.delete(key);
  }
  const times = (recentRequests.get(ip) ?? []).filter((time) => now - time < longest);
  if (LIMITS.some(({ windowMs, max }) => times.filter((time) => now - time < windowMs).length >= max)) return false;
  recentRequests.set(ip, [...times, now]);
  return true;
}

const fail = (status: number, error: string) => Response.json({ error }, { status });

/** Only this site's own pages may use the assistant, not other websites. */
function isSameSite(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get('host');
  } catch {
    return false;
  }
}

/** Answers a visitor's question with the small model, as plain text. */
export async function POST(request: Request) {
  if (!isSlmReady()) return fail(503, 'The assistant is not set up.');
  if (!isSameSite(request)) return fail(403, 'Not allowed.');
  const turns = readTurns(await request.json().catch(() => null));
  if (!turns) return fail(400, 'Send a question.');
  if (!isAllowed(request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown')) return fail(429, 'Too many questions. Please try again later.');

  try {
    const answer = await slmAnswer(turns, request.signal);
    return new Response(answer, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Assistant:', error instanceof Error ? error.message : error);
    return fail(502, 'The assistant could not answer.');
  }
}
