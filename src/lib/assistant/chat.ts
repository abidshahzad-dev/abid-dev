/** Shared by the chat window and the server route, so both keep to the same limits. */
export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export const MAX_QUESTION = 500;
/** Earlier messages sent along, so follow-up questions make sense without the cost growing for ever. */
export const MAX_TURNS = 12;
const MAX_ANSWER = 4000;

/** The last turns, starting with a question, as the API needs. */
export function recentTurns(turns: ChatTurn[]): ChatTurn[] {
  const recent = turns.slice(-MAX_TURNS).map((turn) => ({ role: turn.role, content: turn.content.slice(0, turn.role === 'user' ? MAX_QUESTION : MAX_ANSWER) }));
  const first = recent.findIndex((turn) => turn.role === 'user');
  return first === -1 ? [] : recent.slice(first);
}

/** Checks a request body from outside; null when it is not a conversation ending in a question. */
export function readTurns(body: unknown): ChatTurn[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || !messages.length || messages.length > MAX_TURNS) return null;
  const turns: ChatTurn[] = [];
  for (const message of messages as Partial<ChatTurn>[]) {
    if (message?.role !== 'user' && message?.role !== 'assistant') return null;
    if (typeof message.content !== 'string' || !message.content.trim()) return null;
    if (message.content.length > (message.role === 'user' ? MAX_QUESTION : MAX_ANSWER)) return null;
    turns.push({ role: message.role, content: message.content });
  }
  return turns[0].role === 'user' && turns[turns.length - 1].role === 'user' ? turns : null;
}
