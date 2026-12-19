import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { initWorkspace } from '../src/open-vibecoding.js';
import { doctorOpenPrdAgentIntegration, updateOpenPrdAgentIntegration } from '../src/agent-integration.js';
import { installedSkillPath } from '../src/skill-presentation.js';

const skills = fileURLToPath(new URL('../skills/', import.meta.url));
const reference = 'references/decision-cases.json';
const index = 'open-vibecoding-best-practices/references/practice-index.md';
const fields = ['id', 'when', 'method', 'counterexample', 'verify', 'boundary'];

function validate(entries, owner, owners) {
  assert.ok(Array.isArray(entries) && entries.length, owner);
  for (const entry of entries) {
    assert.deepEqual(Object.keys(entry).sort(), [...fields].sort(), owner);
    for (const field of fields) {
      assert.equal(typeof entry[field], 'string', owner + ' ' + field);
      assert.ok(entry[field].trim(), owner + ' ' + field);
    }
    assert.match(entry.id, /^[a-z][a-z0-9-]*$/);
    assert.ok(!owners.has(entry.id), 'duplicate case ' + entry.id);
    owners.set(entry.id, owner);
  }
}

async function sources() {
  const owners = new Map();
  const books = new Map();
  for (const name of await fs.readdir(skills)) {
    if (!name.startsWith('open-vibecoding-')) continue;
    const dir = path.join(skills, name);
    const guide = await fs.readFile(path.join(dir, 'SKILL.md'), 'utf8');
    const raw = await fs.readFile(path.join(dir, reference), 'utf8').catch(error => {
      if (error.code !== 'ENOENT') throw error;
      return null;
    });
    assert.equal(guide.includes('](' + reference + ')'), raw !== null, name + ' reference link');
    if (raw === null) continue;
    const book = JSON.parse(raw);
    validate(book.cases, name, owners);
    books.set(name, book);
  }
  assert.ok(books.size, 'no decision cases discovered');
  const catalog = await fs.readFile(path.join(skills, index), 'utf8');
  const listed = [...catalog.matchAll(/\| `(open-vibecoding-[a-z0-9-]+)` \| `([a-z0-9-]+)` \|$/gm)];
  assert.deepEqual(listed.map(([, owner, id]) => [id, owner]).sort(), [...owners].sort());
  return books;
}

test('decision cases are indexed once, linked, installed and repairable', async t => {
  const books = await sources();
  const root = await fs.mkdtemp(path.join(await fs.realpath(os.tmpdir()), 'ovc-cases-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const options = { tools: 'all', enableUserCodexConfig: false, openprdHome: path.join(root, 'registry') };
  await initWorkspace(root, options);
  const paths = [];
  for (const [owner, book] of books) {
    const entry = installedSkillPath(owner);
    const file = path.join(root, path.dirname(entry), reference);
    assert.ok((await fs.readFile(path.join(root, entry), 'utf8')).includes('](' + reference + ')'), owner);
    const { $comment, ...installed } = JSON.parse(await fs.readFile(file, 'utf8'));
    assert.ok($comment.includes('source=' + owner + ':reference:decision-cases.json'));
    assert.deepEqual(installed, book, owner);
    paths.push(file);
  }
  const original = await fs.readFile(paths[0], 'utf8');
  await fs.unlink(paths[0]);
  const broken = await doctorOpenPrdAgentIntegration(root, options);
  assert.ok(broken.drift.errors.includes(path.relative(root, paths[0]).split(path.sep).join('/') + ': missing'));
  const updated = await updateOpenPrdAgentIntegration(root, options);
  assert.ok(updated.ok, JSON.stringify(updated.doctor.errors));
  assert.equal(await fs.readFile(paths[0], 'utf8'), original);
});

test('UI guidance covers the three independent rule groups and five acceptance risks', async () => {
  const groups = [
    ['ui-copywriting', ['句号', '关闭', '对象', '术语', '时间', '去向', '用户', '重复']],
    ['visual-refinement', ['卡片', '品牌色', '状态', '居中', '可读', '空状态', '主题', '组件']],
    ['interaction-design', ['滚动', '焦点', '加载', '刷新', '可逆', '横向', '公式', '浮层']],
  ];
  for (const [index, [owner, topics]] of groups.entries()) {
    const text = await fs.readFile(path.join(skills, 'open-vibecoding-' + owner, 'SKILL.md'), 'utf8');
    const rows = [...text.matchAll(/^\| (\d{2}) \| (.+)$/gm)];
    assert.deepEqual(rows.map(row => Number(row[1])), topics.map((_, i) => index * 8 + i + 1), owner);
    topics.forEach((topic, i) => assert.ok(rows[i][2].includes(topic), owner + ' ' + topic));
    if (index === 0) assert.match(rows[0][2], /副标题.*句号.*问号.*正文/);
  }
  const cases = (await sources()).get('open-vibecoding-test-strategy').cases;
  for (const id of ['media-preview', 'password-visibility', 'comparable-periods', 'recommendation-evidence', 'brand-motion']) {
    assert.ok(cases.some(entry => entry.id === id), id);
  }
});
