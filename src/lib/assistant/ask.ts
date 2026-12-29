import { type ChatTurn, recentTurns } from './chat';

/** Give up when nothing arrives for this long, so the visitor gets the site's own answer instead. */
const SILENCE_MS = 25_000;

/** Asks the server and passes on the whole answer so far each time more of it arrives. Throws when there is none. */
export async function askServer(turns: ChatTurn[], onText: (answer: string) => void): Promise<void> {
  const stop = new AbortController();
  let timer = setTimeout(() => stop.abort(), SILENCE_MS);
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: recentTurns(turns) }),
      signal: stop.signal,
    });
    if (!response.ok || !response.body) throw new Error(`Assistant replied ${response.status}`);
    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
    let answer = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      clearTimeout(timer);
      timer = setTimeout(() => stop.abort(), SILENCE_MS);
      answer += value;
      onText(answer);
    }
    if (!answer.trim()) throw new Error('Assistant gave an empty answer');
  } finally {
    clearTimeout(timer);
  }
}
