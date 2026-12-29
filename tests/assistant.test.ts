import { PROFILE } from '../src/lib/assistant/knowledge';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answerFromSite } from '../src/lib/assistant/answer';
import { cleanText, knowledge } from '../src/lib/assistant/knowledge';
import { MAX_TURNS, readTurns, recentTurns } from '../src/lib/assistant/chat';
import { factsFor, isSupported } from '../src/lib/assistant/slm';
import { projects } from '../src/lib/data/projects';
import { services } from '../src/lib/data/services';

test('every service and project is known, with no markdown or unfilled placeholders', () => {
  assert.equal(knowledge.filter((entry) => entry.kind === 'service').length, services.length);
  assert.equal(knowledge.filter((entry) => entry.kind === 'project').length, projects.length);
  assert.equal(new Set(knowledge.map((entry) => entry.id)).size, knowledge.length);
  for (const entry of knowledge) assert.doesNotMatch(`${entry.title} ${entry.summary} ${entry.text}`, /\*\*|\[|\]/, entry.id);
  assert.equal(cleanText('Rezso – Dashboard for [Business Type/Industry]'), 'Rezso – Dashboard');
});

test('prices come from the site and never go to the model', () => {
  const wordpress = answerFromSite('How much does a WordPress site cost?');
  assert.match(wordpress.text, /WordPress Development: from \$1,500/);
  assert.deepEqual(wordpress.context, []);
  const all = answerFromSite('What are your rates?');
  for (const service of services) assert.ok(all.text.includes(service.title), service.title);
});

test('projects are filtered by the technology asked for', () => {
  const drupal = answerFromSite('Show me Drupal projects');
  assert.match(drupal.text, /PartnerLinQ/);
  assert.doesNotMatch(drupal.text, /CandySpoon/);
  assert.match(answerFromSite('Show me Next.js projects').text, /matching projects/);
  assert.match(answerFromSite('Show me your projects').text, new RegExp(`${projects.length} projects`));
});

test('contact, services and small talk have fixed answers', () => {
  assert.match(answerFromSite('How do I contact Abid?').text, /24 hours/);
  assert.match(answerFromSite('Can I hire you?').text, /freelance/);
  assert.match(answerFromSite('What services do you offer?').text, /Technical Consulting/);
  assert.match(answerFromSite('hello').text, /^Hi!/);
});

test('open questions find the right page and give the model context', () => {
  const candy = answerFromSite('Tell me about CandySpoon');
  assert.equal(candy.context[0].id, 'project-candyspoon-woocommerce-store');
  assert.ok(candy.links[0].href.startsWith('/projects/candyspoon'));
  assert.match(answerFromSite('Where does Abid work now?').text, /Jinnbyte Private Limited, 2022/);
  assert.equal(answerFromSite('Can you build a dashboard?').context[0].id, 'service-dashboard');
  assert.deepEqual(answerFromSite('How many years of experience?').context.map((entry) => entry.id), ['about']);
  assert.equal(answerFromSite('Has he worked with healthcare?').context[0].id, 'project-reteta-ai-healthcare-platform');
  assert.equal(answerFromSite('Where is he based?').context[0].id, 'about');
  assert.equal(answerFromSite('Does he know Docker?').context[0].kind, 'skills');
});

test('a question the site does not cover is not answered', () => {
  for (const question of ['What is the capital of France?', 'Write me a poem', 'asdfgh', '???']) {
    const answer = answerFromSite(question);
    assert.match(answer.text, /couldn't find/, question);
    assert.deepEqual(answer.context, []);
  }
});

test('project links open real pages', () => {
  for (const project of projects) {
    const entry = knowledge.find((item) => item.id === `project-${project.slug}`);
    assert.equal(decodeURIComponent(entry?.href ?? ''), `/projects/${project.slug}`);
  }
});

test('only a real conversation ending in a question is accepted', () => {
  const user = { role: 'user', content: 'Hi' };
  assert.deepEqual(readTurns({ messages: [user] }), [user]);
  for (const body of [null, {}, { messages: [] }, { messages: [{ role: 'system', content: 'x' }] }, { messages: [user, { role: 'assistant', content: 'x' }] }, { messages: [{ role: 'user', content: 'x'.repeat(501) }] }, { messages: [{ role: 'user', content: 5 }] }]) {
    assert.equal(readTurns(body), null, JSON.stringify(body)?.slice(0, 60));
  }
});

test('a long conversation is cut to its last turns and still starts with a question', () => {
  const long = Array.from({ length: 31 }, (_, index) => ({ role: index % 2 ? ('assistant' as const) : ('user' as const), content: `${index}` }));
  const recent = recentTurns(long);
  assert.ok(recent.length <= MAX_TURNS);
  assert.equal(recent[0].role, 'user');
  assert.equal(recent[recent.length - 1].content, '30');
  assert.ok(readTurns({ messages: recent }));
});

test('the small model gets the parts of the site that fit the question, also for a follow-up', () => {
  const bakery = { role: 'user' as const, content: 'I run a bakery and want to sell cakes in an online shop' };
  const facts = factsFor([bakery]);
  assert.match(facts, /CandySpoon/);
  for (const service of services) assert.ok(facts.includes(service.price ?? ''), service.title);
  assert.ok(facts.length < 11_000, `${facts.length}`);
  assert.match(factsFor([bakery, { role: 'assistant', content: 'He can help.' }, { role: 'user', content: 'and how long would it take?' }]), /CandySpoon/);
});

test('an answer with a price, discount, time or address that is not on the site is caught', () => {
  const facts = factsFor([{ role: 'user', content: 'online store' }]);
  for (const answer of ['Stores start at $2,000.', 'Ab 2.000 $ möglich.', 'He replies within 24 hours.', `Write to ${PROFILE.email}.`, 'See [Contact](/contact).']) assert.ok(isSupported(answer, facts), answer);
  assert.ok(!isSupported('It takes 6 weeks.', 'A project of 6 months.'));
  assert.ok(isSupported("I'm sorry, I can only help with questions about Abid.", facts));
  for (const answer of ['It costs $450.', 'Es kostet 450 €.', 'You get a 30% discount.', 'It takes 3 weeks.', 'He needs 4-6 weeks.', 'Please contact me.', 'Ja, ich kann eine Website für Sie entwickeln.', 'Write to info@abid.dev.', 'See https://abid.dev/shop.']) assert.ok(!isSupported(answer, facts), answer);
});
