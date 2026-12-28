import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answerFromSite } from '../src/lib/assistant/answer';
import { cleanText, knowledge } from '../src/lib/assistant/knowledge';
import { buildMessages, completeSentences, isGrounded } from '../src/lib/assistant/prompt';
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

test('a model reply is only shown when it sticks to the page', () => {
  const question = 'Tell me about CandySpoon';
  const { context } = answerFromSite(question);
  const ok = (answer: string) => isGrounded(answer, question, context);
  assert.ok(ok('Abid built a WooCommerce site for CandySpoon, a premium sweets and confectionery brand.'));
  assert.ok(!ok("I'm delighted to share my knowledge about CandySpoon, developed by Abid."), 'speaks as Abid');
  assert.ok(!ok('CandySpoon won international awards and doubled quarterly turnover for its founders.'), 'invented claims');
  assert.ok(!ok('Abid built CandySpoon for $4,321.'), 'invented figure');
  assert.ok(!ok('Abid built CandySpoon, write to sales@example.com.'), 'invented address');
  assert.ok(!ok('  '));
});

test('a reply cut off mid-sentence keeps only its full sentences', () => {
  assert.equal(completeSentences('Abid built it in Next.js. It is designed to be user'), 'Abid built it in Next.js.');
  assert.equal(completeSentences('It is designed to be'), '');
});

test('the prompt stays short and carries the question', () => {
  const question = 'Tell me about dashboards';
  const messages = buildMessages(question, answerFromSite(question).context);
  assert.ok(messages[messages.length - 1].content.endsWith(question));
  assert.ok(messages.reduce((sum, message) => sum + message.content.length, 0) < 1800);
});
