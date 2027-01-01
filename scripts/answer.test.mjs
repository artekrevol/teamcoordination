import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';

async function run({ permission = 'write', labels = ['ws:hub'], comments = [], claude = [], secret = 'k' } = {}) {
  const calls = [], prompts = [], queue = [...claude];
  const server = http.createServer(async (req, res) => {
    let raw = ''; for await (const c of req) raw += c;
    const send = (s, o) => { res.writeHead(s, { 'Content-Type': 'application/json' }); res.end(s === 204 ? '' : JSON.stringify(o)); };
    if (req.url === '/v1/messages') { prompts.push(JSON.parse(raw)); const [s, o] = queue.shift(); return send(s, o); }
    if (req.method !== 'GET') { calls.push([req.method, decodeURIComponent(req.url.replace('/repos/o/r', '')), raw && JSON.parse(raw)]); return send(200, {}); }
    if (req.url.includes('/permission')) return send(200, { permission });
    if (req.url.includes('/comments')) return send(200, comments);
    return send(200, { number: 5, title: 'T', body: 'B', user: { login: 'a' }, comments: comments.length, labels: labels.map(name => ({ name })) });
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const at = `http://127.0.0.1:${server.address().port}`;
  const child = spawn(process.execPath, ['scripts/answer.mjs'], { env: { PATH: process.env.PATH, GITHUB_REPOSITORY: 'o/r', ISSUE_NUMBER: '5', ACTOR: 'a', GH_TOKEN: 't', ANTHROPIC_API_KEY: secret, CLAUDE_API_URL: at, GITHUB_API_URL: at, RETRY_MS: '1' } });
  let log = ''; child.stdout.on('data', d => { log += d; }); child.stderr.on('data', d => { log += d; });
  const code = await new Promise(r => child.on('close', r)); server.close();
  return { code, log, calls, prompts };
}
const ok = o => [200, { model: 'm', stop_reason: 'end_turn', usage: {}, content: [{ type: 'thinking', thinking: '' }, { type: 'text', text: JSON.stringify(o) }] }];

test('replies, sets only allowed labels, and reads only its own workstream', async () => {
  const r = await run({ labels: ['ws:hub', 'status:needs-info'], claude: [ok({ reply: 'Hello', add_labels: ['status:answered', 'made-up'], remove_labels: ['status:needs-info', 'ws:rv'] })] });
  assert.equal(r.code, 0, r.log);
  assert.deepEqual(r.calls, [['POST', '/issues/5/comments', { body: 'Hello' }], ['POST', '/issues/5/labels', { labels: ['status:answered'] }], ['DELETE', '/issues/5/labels/status:needs-info', '']]);
  assert.match(r.prompts[0].system, /docs\/hub-agent-context\.md/); assert.doesNotMatch(r.prompts[0].system, /<file path="docs\/rv/);
});
test('with no workstream label it reads both sets of docs', async () => {
  const r = await run({ labels: [], claude: [ok({ reply: 'x', add_labels: ['ws:rv'], remove_labels: [] })] });
  assert.match(r.prompts[0].system, /<file path="docs\/rv\.md/); assert.match(r.prompts[0].system, /<file path="docs\/hub\.md/);
});
test('people without write access cannot spend credits', async () => { const r = await run({ permission: 'read' }); assert.equal(r.code, 0); assert.equal(r.prompts.length + r.calls.length, 0); });
test('a refused key or no credit is stated in the log and not retried', async () => {
  const r = await run({ claude: [[400, { error: { message: 'Your credit balance is too low' } }]] });
  assert.equal(r.code, 1); assert.match(r.log, /::error::.*credit balance is too low/); assert.equal(r.prompts.length, 1); assert.equal(r.calls.length, 0);
});
test('a busy API is tried again', async () => { const r = await run({ claude: [[529, {}], ok({ reply: 'x', add_labels: [], remove_labels: [] })] }); assert.equal(r.code, 0, r.log); assert.equal(r.prompts.length, 2); });
test('a cut-off answer is never posted', async () => { const r = await run({ claude: [[200, { stop_reason: 'max_tokens', content: [] }]] }); assert.equal(r.code, 1); assert.equal(r.calls.length, 0); });
