import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { buildCapabilityCatalog, getCapability } from '../src/capability-catalog.js';
import { installedSkillPath } from '../src/skill-presentation.js';
import { initWorkspace } from '../src/open-vibecoding.js';
import { updateOpenPrdAgentIntegration } from '../src/agent-integration.js';

const skill = 'open-vibecoding-ui-copywriting';
const entry = installedSkillPath(skill);

test('UI copywriting is internal and available for design, implementation and review', () => {
  const catalog = buildCapabilityCatalog();
  const capability = getCapability(catalog, 'ui-copywriting');
  assert.equal(capability?.userFacing, false);
  assert.equal(capability.skill, skill);
  for (const caller of ['interaction-review', 'visual-direction-review', 'visual-implementation',
    'feature-implementation', 'ui-interaction-review', 'acceptance-verification']) {
    assert.ok(getCapability(catalog, caller).uses.includes(capability.id), caller);
  }
});

test('install and update expose the UI guide once and restore missing guidance without losing project instructions', async t => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'ovc-ui-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const options = { tools: 'all', enableUserCodexConfig: false, openprdHome: path.join(root, 'registry') };
  const agents = path.join(root, 'AGENTS.md');
  await fs.writeFile(agents, '# Project conventions\n');
  const { agentIntegration } = await initWorkspace(root, options);
  assert.equal(agentIntegration.ok, true, agentIntegration.doctor.errors.join('\n'));
  assert.equal(entry, '.agents/internal-skills/' + skill + '/SKILL.md');
  const read = name => fs.readFile(path.join(root, installedSkillPath('open-vibecoding-' + name)), 'utf8');
  const original = await read('ui-copywriting');
  assert.match(original, /副标题.*句号/);
  await fs.unlink(path.join(root, entry));
  assert.equal((await updateOpenPrdAgentIntegration(root, options)).ok, true);
  assert.equal(await read('ui-copywriting'), original);
  const guidance = await fs.readFile(agents, 'utf8');
  assert.match(guidance, /# Project conventions/);
  assert.equal(guidance.split(entry).length, 2);
  for (const caller of ['router', 'public-content-boundary', 'interaction-design', 'visual-direction-review',
    'frontend-design', 'feature-implementation', 'ui-interaction-review', 'acceptance-verification']) {
    assert.ok((await read(caller)).includes(skill), caller);
  }
  await assert.rejects(fs.access(path.join(root, '.agents/skills', skill)), { code: 'ENOENT' });
});
