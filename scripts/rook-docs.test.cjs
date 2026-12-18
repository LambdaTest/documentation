// Offline checks only: no real agent calls, account credentials, or credit spending.
// Run: node --test scripts/rook-docs.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const yaml = require('js-yaml');

const root = path.resolve(__dirname, '..');
const examples = path.join(root, 'static/resources/rook');
const read = (name) => fs.readFileSync(path.join(examples, name), 'utf8');
const clients = ['claude-code', 'codex', 'gemini-cli', 'copilot-cli', 'opencode', 'cursor-cli', 'antigravity-cli', 'vscode', 'windsurf', 'antigravity-ide'];
const ciPages = ['agent-assurance-ci-cd', 'rook-github-actions', 'rook-jenkins', 'rook-argocd'];
const pages = [...clients, 'coding-agents'].map(x => `rook-${x}`).concat(ciPages);
const setupPages = ['rook-installation', 'agent-assurance-quickstart', 'rook-environment-and-secrets'];
const referencePages = ['agent-assurance-command-reference', 'agent-assurance-troubleshooting'];

test.before(() => {
  // Fresh checkouts do not contain the ignored, generated Markdown exports.
  const generated = spawnSync(process.execPath, [
    path.join(root, 'scripts/generate-static-md.js'),
    ...[...pages, ...setupPages, ...referencePages].map(slug => path.join(root, 'docs', `${slug}.md`)),
  ], {cwd: root, encoding: 'utf8'});
  assert.equal(generated.status, 0, generated.stderr);
});

test('public installation examples use the current Homebrew tap and include native Windows setup', () => {
  const install = fs.readFileSync(path.join(root, 'docs/rook-installation.md'), 'utf8');
  const quickstart = fs.readFileSync(path.join(root, 'docs/agent-assurance-quickstart.md'), 'utf8');
  assert.match(install, /https:\/\/github\.com\/LambdaTest\/homebrew-rook\/blob\/main\/Formula\/rook\.rb/);
  const installBash = [...install.matchAll(/```bash\n([\s\S]*?)\n```/g)].map(m => m[1]).join('\n');
  assert.match(installBash, /brew install lambdatest\/rook\/rook/);
  assert.doesNotMatch(installBash, /brew tap LambdaTest\/rook https:\/\/github\.com\/LambdaTest\/rook\.git/);
  assert.match(install, /npm\.cmd install -g @testmuai\/rook\b/);
  assert.match(install, /npm\.cmd install -g "@testmuai\/rook@<version>"/);
  // Quickstart links to the installation page and contains no installation commands.
  assert.match(quickstart, /\/support\/docs\/rook-installation\//);
  const quickstartBash = [...quickstart.matchAll(/```bash\n([\s\S]*?)\n```/g)].map(m => m[1]).join('\n');
  assert.doesNotMatch(quickstartBash, /brew install|npm install -g/);
  assert.match(install, /\{#windows\}/);
  assert.match(install, /\{#windows-wsl\}/);
  assert.match(install, /Get-Command rook\.cmd/);
  assert.match(install, /npm\.cmd prefix -g/);
  assert.match(install, /rook\.cmd ui --local --no-open/);
  assert.match(install, /There is no public `install\.ps1`/);
  assert.match(install, /POSIX shell script, not `rook\.exe` or `rook\.cmd`/);
});

test('PowerShell setup examples survive Markdown export and avoid Bash-only commands', () => {
  for (const slug of setupPages) {
    const doc = fs.readFileSync(path.join(root, 'docs', `${slug}.md`), 'utf8');
    const exported = fs.readFileSync(path.join(root, 'static/docs', `${slug}.md`), 'utf8');
    const blocks = [...doc.matchAll(/```powershell\n([\s\S]*?)\n```/g)];
    assert.ok(blocks.length > 0, `${slug}: PowerShell examples exist`);
    for (const [block, code] of blocks) {
      assert.ok(exported.includes(block), `${slug}: PowerShell code preserved`);
      assert.doesNotMatch(code, /\bexport\s|command -v|curl -fs|\|\s*bash|Set-ExecutionPolicy|Invoke-Expression/);
    }
  }
});

test('all integration pages have valid frontmatter, navigation, images, and local links', () => {
  const sidebar = JSON.stringify(require('../sidebars.js').AgentAssuranceSidebar);
  for (const slug of pages) {
    const doc = fs.readFileSync(path.join(root, 'docs', `${slug}.md`), 'utf8');
    const fm = yaml.load(doc.match(/^---\n([\s\S]*?)\n---/)[1]);
    assert.equal(fm.id, slug);
    assert.equal(fm.slug, `${slug}/`);
    assert.ok(sidebar.includes(`"${slug}"`), `${slug} is navigable`);
    for (const [, target] of doc.matchAll(/\]\(\/support\/docs\/([^/#)]+)\/?(?:#[^)]*)?\)/g)) {
      assert.ok(fs.existsSync(path.join(root, 'docs', `${target}.md`)), `${slug}: ${target}`);
    }
    for (const [, resource] of doc.matchAll(/\]\((?:pathname:\/\/)?\/support\/resources\/rook\/([^)]*)\)/g)) {
      assert.ok(fs.existsSync(path.join(examples, resource)), `${slug}: ${resource}`);
      // The CDN redirects extensionless paths to a trailing-slash URL that 404s.
      assert.match(resource, /\.\w+$/, `${slug}: ${resource} needs a file extension to download`);
    }
    for (const [, image] of doc.matchAll(/src=\{require\('([^']+)'\)/g)) {
      assert.ok(fs.existsSync(path.resolve(root, 'docs', image)), `${slug}: ${image}`);
    }
    if (clients.map(c => `rook-${c}`).includes(slug)) {
      assert.match(doc, /\/support\/docs\/rook-coding-agents\//, `${slug}: tool page links to hub`);
    }
    assert.doesNotMatch(doc, /stage-rook\.lambdatestinternal/);
  }
});

test('every coding-client guide includes a complete prompt-first workflow and skill action coverage', () => {
  // The hub page carries the full shared workflow and all guided skill actions.
  const hub = fs.readFileSync(path.join(root, 'docs/rook-coding-agents.md'), 'utf8');
  const workflow = hub.slice(hub.indexOf('## Test Your Agent Through Prompts'));
  assert.match(workflow, /coding assistant's chat, not in a terminal/);
  for (const step of ['1. Check Readiness', '2. Select and Understand the Agent',
    '3. Create or Repair a Profile from a Description', '4. Generate and Review Scenarios',
    '5. Run Only the Reviewed Scope', '6. Read Evidence and Open the Right UI']) {
    assert.ok(workflow.includes(`### ${step}`), `hub: ${step}`);
  }
  const prompts = [...workflow.matchAll(/```text\n([\s\S]*?)\n```/g)].map(m => m[1]);
  assert.ok(prompts.length >= 6, 'hub: copyable prompts for all six steps');
  assert.doesNotMatch(workflow, /```(?:bash|sh|powershell)\n/, 'hub: no manual CLI sequence after setup');
  assert.doesNotMatch(prompts.join('\n'), /^rook (?:run|report|profile|generate|explore|ui) /m);
  assert.match(workflow, /prepare, open, execute, close, and collect; Rook owns judging/);
  assert.match(workflow, /reply-only goal/);
  assert.match(workflow, /replace the entire sentence.*local-only; do not sync or publish/);
  assert.match(workflow, /not a hard spending cap/);
  assert.match(workflow, /Do not retry or run paid RCA automatically/);
  assert.match(workflow, /not an older default report/);
  assert.match(workflow, /https:\/\/rook\.lambdatest\.com\/projects/);
  assert.match(workflow, /\{#guided-skill-actions\}/);
  for (const action of ['Refresh changed features', 'Broaden test coverage', 'Curate the suite',
    'Choose a filtered run', 'Manage target credentials', 'Connect MCP tools',
    'Disconnect an MCP server', 'Repair a broken connection', 'Resume interrupted work',
    'Wait for delayed evidence', 'Explain saved results', 'Compare two runs',
    'Request root-cause analysis', 'Find the next step', 'Prepare a support report',
    'Review an update', 'Add CI/CD']) {
    assert.ok(workflow.includes(`| ${action} |`), `hub: ${action}`);
  }
  assert.match(workflow, /skill-installer\/skills\/references/);
  // Each tool-specific page links to the shared workflow and has an install step and check.
  for (const client of clients) {
    const doc = fs.readFileSync(path.join(root, 'docs', `rook-${client}.md`), 'utf8');
    assert.match(doc, /\/support\/docs\/rook-coding-agents\/#test-your-agent-through-a-prompt/, `${client}: links to shared workflow`);
    assert.match(doc, /## What is the same in every tool/, `${client}: shared-workflow pointer`);
    assert.match(doc, /## Check it worked/, `${client}: check section`);
    // Tool pages must not duplicate the shared stage prompts.
    assert.doesNotMatch(doc, /prepare, open, execute, close, and collect; Rook owns judging/, `${client}: no duplicate hub text`);
  }
});

test('CI guides lead with assistant prompts while preserving deterministic runner execution', () => {
  // Hub page carries the full prompt-led setup, gate script, and safeguards.
  const hub = fs.readFileSync(path.join(root, 'docs/agent-assurance-ci-cd.md'), 'utf8');
  assert.match(hub, /\{#prompt-led-setup\}/);
  assert.match(hub, /assistant authors and reviews the pipeline; the runner executes Rook CLI commands/);
  assert.match(hub, /synthetic/);
  assert.match(hub, /strict (?:release|verdict) policy/);
  const hubPrompts = [...hub.matchAll(/```text\n([\s\S]*?)\n```/g)]
    .filter(m => /rook skill|^(?:Review|Validate) /im.test(m[1]));
  assert.ok(hubPrompts.length >= 1, 'ci-cd: guided setup and review prompts');
  // Note: in the new format the setup prompt lives after the gate script section.
  const hubPromptText = hubPrompts.map(m => m[1]).join('\n');
  assert.match(hubPromptText, /Do not (?:build or )?push/);
  assert.match(hubPromptText, /without (?:invoking the agent or CI|contacting the target or starting CI)/);
  assert.match(hub, /Do not (?:weaken|rerun)/);
  assert.match(hub, /https:\/\/github\.com\/LambdaTest\/rook\/blob\/main\/skill-installer\/skills\/references\/ci\.md/);
  assert.match(hub, /\{#gate-script\}/);
  assert.match(hub, /Keep discovery and scenario generation outside the release gate/);
  // The full gate script is embedded verbatim in the hub page.
  const ciSh = fs.readFileSync(path.join(root, 'static/resources/rook/rook-ci.sh'), 'utf8');
  assert.ok(hub.includes(ciSh.trim()), 'ci-cd: rook-ci.sh embedded verbatim');
  // Platform pages link to the hub's prompt-led setup and gate script sections.
  for (const slug of ciPages.filter(s => s !== 'agent-assurance-ci-cd')) {
    const doc = fs.readFileSync(path.join(root, 'docs', `${slug}.md`), 'utf8');
    assert.match(doc, /agent-assurance-ci-cd\/#prompt-led-setup/, `${slug}: links to hub prompt setup`);
    assert.match(doc, /agent-assurance-ci-cd\/#gate-script/, `${slug}: links to hub gate script`);
    assert.match(doc, /## Check it worked/, `${slug}: check section`);
  }
});

test('hosted review directions use Profiles and the evidence drawer, not the retired Insights route', () => {
  const ui = fs.readFileSync(path.join(root, 'docs/rook-web-ui.md'), 'utf8');
  const profiles = fs.readFileSync(path.join(root, 'docs/rook-profiles-and-hooks.md'), 'utf8');
  const evidence = fs.readFileSync(path.join(root, 'docs/agent-assurance-results-and-evidence.md'), 'utf8');
  assert.match(ui, /\*\*Summary\*\*, \*\*Versions\*\*, \*\*Profiles\*\*, \*\*Features\*\*, \*\*Scenarios\*\*, and \*\*Runs\*\*/);
  assert.doesNotMatch(ui, /## Insights|your agent → Insights|rook-web-insights\.png/);
  assert.match(ui, /\{#insights\}/, 'old coverage links still resolve');
  assert.match(profiles, /agent's \*\*Profiles\*\* tab/);
  assert.doesNotMatch(profiles, /On \*\*Summary → Profiles\*\*/);
  assert.match(evidence, /\*\*View evidence\*\* in the \*\*Evidence\*\* panel to open (?:its|the) drawer/);
  assert.match(ui, /rook-web-profiles\.png/);
  assert.match(ui, /rook-web-result-criteria\.png/);
  assert.match(ui, /\*\*Expand all\*\*/);
  assert.match(ui, /not measured execution time/);
  // The redesigned local viewer intentionally displays inline YAML; the hosted UI uses a dialog.
  const hostedUi = ui.slice(ui.indexOf('## Open the Right Environment'));
  const hostedProfiles = profiles.slice(profiles.indexOf('### Hosted Web UI:'));
  assert.doesNotMatch(hostedUi + hostedProfiles, /YAML.*inline|specification inline|earlier side-by-side layout/);
});

test('local UI guide covers the tabbed viewer and keeps the earlier-layout section apart', () => {
  const ui = fs.readFileSync(path.join(root, 'docs/rook-web-ui.md'), 'utf8');
  const local = ui.split('### If You Still Have the Earlier Local UI')[0];
  assert.match(local, /\*\*Summary\*\*, \*\*Profiles\*\*, \*\*Features\*\*, \*\*Scenarios\*\*, and \*\*Runs\*\*/);
  assert.match(local, /no local Versions tab/);
  assert.match(ui, /The Profiles tab shows the phase list/);
  assert.match(local, /\*\*View evidence\*\* in the \*\*Evidence\*\* panel to open (?:its|the) drawer/);
  assert.match(local, /`snapshot\.yaml` stays on disk and is not listed here/);
  assert.match(ui, /\{#earlier-local-ui\}/);
  assert.match(ui, /different examples, not two views of the same execution/);
  for (const name of ['agents', 'agent', 'profiles', 'features', 'feature', 'scenarios', 'scenario', 'runs', 'run', 'result', 'response', 'evidence']) {
    assert.ok(local.includes(`rook-local-${name}.png`), `local screenshot: ${name}`);
  }
  assert.doesNotMatch(local, /scroll to \*\*files\*\*|no hosted filter bar|\*\*upstream\*\* panel/i);
});

test('all Rook screenshot references exist and dimensions match the PNG files', () => {
  for (const file of fs.readdirSync(path.join(root, 'docs')).filter(name => /^(rook-|agent-assurance-).*\.md$/.test(name))) {
    const doc = fs.readFileSync(path.join(root, 'docs', file), 'utf8');
    assert.doesNotMatch(doc, /images\/rook\/rook-(?:terminal|browser)-[^'"\s]+/, `${file}: no retired terminal or browser captures`);
    for (const [tag, relative] of doc.matchAll(/<img\b[^>]*src=\{require\('([^']*images\/rook\/[^']+\.png)'\)[^>]*>/g)) {
      const png = fs.readFileSync(path.resolve(root, 'docs', relative));
      assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${file}: valid PNG`);
      const width = png.readUInt32BE(16);
      const height = png.readUInt32BE(20);
      assert.match(tag, /width="\d+" height="\d+"/, `${file}: reserve image space before lazy loading`);
      assert.equal(Number(tag.match(/width="(\d+)"/)[1]), width, `${file}: ${relative} width`);
      assert.equal(Number(tag.match(/height="(\d+)"/)[1]), height, `${file}: ${relative} height`);
      if (relative.includes('/rook-local-')) assert.deepEqual([width, height], [1440, 900], `${relative}: viewport capture`);
    }
  }
});

test('overview and every workflow guide show inline TUI captures alongside both browser UIs', () => {
  const captures = {
    'agent-assurance-overview': 'guides/rook-tui-get-started.png',
    'agent-assurance-connect-and-explore-agents': 'guides/rook-tui-agent-picker.png',
    'rook-profiles-and-hooks': 'guides/rook-tui-profile-picker.png',
    'agent-assurance-scenarios': 'guides/rook-tui-scenarios.png',
    'agent-assurance-run-tests': 'guides/rook-tui-run-progress.png',
    'agent-assurance-results-and-evidence': 'guides/rook-tui-report.png',
    'rook-web-ui': 'guides/rook-tui-local-ui.png',
  };
  for (const [slug, capture] of Object.entries(captures)) {
    const doc = fs.readFileSync(path.join(root, 'docs', `${slug}.md`), 'utf8');
    assert.ok(doc.includes(`images/rook/${capture}`), `${slug}: current TUI capture`);
    assert.match(doc, /Launch `rook`/, `${slug}: explains how to enter the TUI`);
    assert.match(doc, /rook-local-/);
    assert.match(doc, /rook-web-/);
    assert.doesNotMatch(doc, /<details>|View (?:the )?TUI/, `${slug}: no screenshot view selector`);
  }
  const run = fs.readFileSync(path.join(root, 'docs/agent-assurance-run-tests.md'), 'utf8');
  assert.match(run, /rook-tui-run-plan\.png/);
  assert.match(run, /not a fixed credit quote/);
  for (const slug of Object.keys(captures).filter(s => s !== 'rook-web-ui')) {
    const doc = fs.readFileSync(path.join(root, 'docs', `${slug}.md`), 'utf8');
    assert.match(doc, /\/support\/docs\/rook-web-ui\//, `${slug}: links to UI guide`);
  }
});

test('installation and quickstart lead into the interactive TUI with actual workflow checkpoints', () => {
  const install = fs.readFileSync(path.join(root, 'docs/rook-installation.md'), 'utf8');
  const quickstart = fs.readFileSync(path.join(root, 'docs/agent-assurance-quickstart.md'), 'utf8');
  assert.match(install, /\{#start-the-interactive-tui\}/);
  assert.match(install, /rook-tui-get-started\.png/);
  assert.match(install, /NO_COLOR/);
  assert.match(install, /arrow keys and Enter/);
  // Quickstart is now headless: numbered steps with bash blocks and Expect checkpoints.
  assert.doesNotMatch(quickstart, /\*\*Rook 0\.1\.11\*\*/);
  assert.match(quickstart, /What this cannot tell you/);
  assert.match(quickstart, /\{#test-your-first-agent\}/);
  assert.match(quickstart, /\{#continue-after-your-first-test\}/);
  assert.match(quickstart, /## The whole thing as one script/);
  assert.match(quickstart, /set -euo pipefail/);
  const stepCount = (quickstart.match(/^### \d+\./gm) || []).length;
  const expectCount = (quickstart.match(/^\*\*Expect:\*\*/gm) || []).length;
  assert.ok(stepCount > 0, 'quickstart: has numbered steps');
  assert.ok(expectCount >= stepCount, 'quickstart: every step has an Expect checkpoint');
  assert.doesNotMatch(quickstart, /<details>|View (?:the )?TUI/);
});

test('supporting workflow pages show real checkpoints with honest scope and permission explanations', () => {
  const captures = {
    'agent-assurance-connect-and-explore-agents': 'explore-confirm',
    'rook-profiles-and-hooks': 'profile-verified',
    'agent-assurance-scenarios': 'generate-plan',
    'rook-features': 'profile-authoring',
    'agent-assurance-mcp': 'mcp-list',
    'rook-environment-and-secrets': 'env-values',
    'rook-permissions-and-safety': 'profile-authoring',
    'rook-workspace-files': 'sync',
  };
  for (const [slug, image] of Object.entries(captures)) {
    const doc = fs.readFileSync(path.join(root, 'docs', `${slug}.md`), 'utf8');
    assert.ok(doc.includes(`rook-tui-${image}.png`), `${slug}: actual checkpoint`);
  }
  const permissions = fs.readFileSync(path.join(root, 'docs/rook-permissions-and-safety.md'), 'utf8');
  assert.match(permissions, /for this run without writing a disk grant/);
  const env = fs.readFileSync(path.join(root, 'docs/rook-environment-and-secrets.md'), 'utf8');
  assert.match(env, /DEMO_LABEL/);
  assert.match(env, /prefix and suffix/);
});

test('CLI Reference documents the public baseline, interactive screenshots, and approved saved-run RCA', () => {
  const doc = fs.readFileSync(path.join(root, 'docs/agent-assurance-command-reference.md'), 'utf8');
  assert.match(doc, /\*\*Applies to\*\* \| The current Rook release\. Check yours with `rook --version`\. \|/);
  assert.match(doc, /\{#exit-codes\}/);
  assert.match(doc, /\{#root-cause-analysis\}/);
  assert.match(doc, /rook report <run-id> --rca/);
  assert.match(doc, /approve the additional Agent Assurance credit use/);
  assert.match(doc, /not a second RCA request/);
  assert.match(doc, /Do not edit the agent or retry/);
  assert.match(doc, /changed or unknown version can require fresh paid analysis/);
  assert.match(doc, /without executing that suggestion/);
  assert.match(doc, /--workspace/);
  assert.match(doc, /--from/);
  assert.match(doc, /rook doctor --session/);
  assert.match(doc, /installation-changing command, not a read-only version check/);
  assert.match(doc, /only stdio and http connections execute/);
  assert.match(doc, /can emit text even when they accept/);
  assert.doesNotMatch(doc, /rook-terminal-home\.png|View the (?:CLI|interactive).*screenshot|<details>/, 'screenshots appear inline without a view selector');
  // Each command keeps the anchor it had before the rewrite, so existing links from other
  // pages, the CLI and the web still land on the command.
  for (const name of 'rook rook-ask guide help docs clear exit login auth rook-whoami logout plan project explore agent profile generate scenarios migrate status sync run runs rook-report ui env mcp doctor update export budget new'.split(' ')) {
    assert.ok(doc.includes(`{#${name}}`), `${name}: command section keeps its {#${name}} anchor`);
  }
  const exported = fs.readFileSync(path.join(root, 'static/docs/agent-assurance-command-reference.md'), 'utf8');
  for (const [, code] of doc.matchAll(/^[ \t]*```(?:bash|text|powershell)\n([\s\S]*?)\n[ \t]*```/gm)) {
    for (const line of code.trim().split('\n').filter(line => line.trim())) {
      assert.ok(exported.includes(line.trim()), `Reference example survives Markdown export: ${line.trim()}`);
    }
  }
});

test('Troubleshooting covers current Windows, scenario, RCA, and support recovery paths', () => {
  const doc = fs.readFileSync(path.join(root, 'docs/agent-assurance-troubleshooting.md'), 'utf8');
  assert.match(doc, /\*\*Applies to\*\* \| The current Rook release\. Check yours with `rook --version`\. \|/);
  assert.match(doc, /rook\.cmd --version/);
  assert.match(doc, /npm\.cmd prefix -g/);
  assert.match(doc, /non_functional.*are coming soon and are excluded from runs/);
  assert.match(doc, /\{#rca-troubleshooting\}/);
  assert.match(doc, /command-reference\/#root-cause-analysis/);
  assert.match(doc, /identity is authenticated/);
  assert.match(doc, /rook-reference-doctor\.png/);
  assert.doesNotMatch(doc, /rook-terminal-(?:doctor|scenarios)\.png/);
  assert.match(doc, /\{#support-report\}/);
  assert.match(doc, /Export creates a local bundle; it does not upload it/);
  assert.match(doc, /Do not change credentials/);
  const exported = fs.readFileSync(path.join(root, 'static/docs/agent-assurance-troubleshooting.md'), 'utf8');
  const powershell = doc.match(/```powershell\n[\s\S]*?\n```/)[0];
  assert.ok(exported.includes(powershell), 'Windows diagnostic snippet is preserved');
});

test('Reference pages retain sidebar entries, valid links, and dimensioned screenshots for both UIs and the TUI', () => {
  const sidebar = JSON.stringify(require('../sidebars.js').AgentAssuranceSidebar);
  for (const slug of referencePages) {
    const doc = fs.readFileSync(path.join(root, 'docs', `${slug}.md`), 'utf8');
    const fm = yaml.load(doc.match(/^---\n([\s\S]*?)\n---/)[1]);
    assert.equal(fm.id, slug);
    assert.ok(sidebar.includes(`"${slug}"`), `${slug}: existing sidebar entry`);
    assert.match(doc, /rook-local-/);
    assert.match(doc, /rook-web-/);
    assert.doesNotMatch(doc, /stage-rook\.lambdatestinternal/);
    const ids = [...doc.matchAll(/\{#([^}]+)\}/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, `${slug}: unique explicit anchors`);
    for (const [, target] of doc.matchAll(/\]\(\/support\/docs\/([^/#)]+)\/?(?:#[^)]*)?\)/g)) {
      assert.ok(fs.existsSync(path.join(root, 'docs', `${target}.md`)), `${slug}: ${target}`);
    }
    for (const [tag, rel] of doc.matchAll(/<img\b[^>]*src=\{require\('([^']+\.png)'\)[^>]*>/g)) {
      const png = fs.readFileSync(path.resolve(root, 'docs', rel));
      assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${rel}: valid PNG`);
      assert.match(tag, /width="\d+" height="\d+"/, `${rel}: reserve space before loading`);
      assert.equal(Number(tag.match(/width="(\d+)"/)[1]), png.readUInt32BE(16), rel);
      assert.equal(Number(tag.match(/height="(\d+)"/)[1]), png.readUInt32BE(20), rel);
    }
  }
});

test('downloadable platform examples match the displayed code exactly', () => {
  for (const [slug, file, language] of [
    ['rook-github-actions', 'github-actions.yml', 'yaml'],
    ['rook-jenkins', 'Jenkinsfile.groovy', 'groovy'],
    ['rook-argocd', 'rook.Dockerfile', 'dockerfile'],
    ['rook-argocd', 'argocd-job.yaml', 'yaml'],
  ]) {
    const doc = fs.readFileSync(path.join(root, 'docs', `${slug}.md`), 'utf8');
    assert.ok(doc.includes('```' + language + '\n' + read(file).trim() + '\n```'), file);
  }
});

test('Bash snippets parse and Markdown exports preserve their code fences', () => {
  for (const slug of pages) {
    const doc = fs.readFileSync(path.join(root, 'docs', `${slug}.md`), 'utf8');
    const exported = fs.readFileSync(path.join(root, 'static/docs', `${slug}.md`), 'utf8');
    assert.doesNotMatch(exported, /\]\(pathname:\/\//, 'Markdown download links are portable');
    for (const [, resource] of doc.matchAll(/\]\(pathname:\/\/\/support\/resources\/rook\/([^)]*)\)/g)) {
      // The generate script may convert pathname:// to a relative path or a canonical URL.
      assert.ok(
        exported.includes(`/support/resources/rook/${resource})`),
        `${slug}: pathname resource preserved in export: ${resource}`
      );
    }
    for (const [block, language, content] of doc.matchAll(/```([\w]+)\n([\s\S]*?)\n```/g)) {
      assert.ok(exported.includes(block), `${slug}: ${language} block preserved in Markdown export`);
      if (language === 'bash') {
        // The common CLI reference uses angle-bracket IDs, not literal redirections.
        const syntaxInput = content.replace(/<(?:project|agent)-id>/g, 'REPLACE_ID');
        const result = spawnSync('/bin/bash', ['-n'], {input: syntaxInput, encoding: 'utf8'});
        assert.equal(result.status, 0, `${slug}: ${result.stderr}`);
      }
    }
  }
});

test('Antigravity guides distinguish CLI and IDE discovery from Gemini installer support', () => {
  const cli = fs.readFileSync(path.join(root, 'docs/rook-antigravity-cli.md'), 'utf8');
  const ide = fs.readFileSync(path.join(root, 'docs/rook-antigravity-ide.md'), 'utf8');
  const hub = fs.readFileSync(path.join(root, 'docs/rook-coding-agents.md'), 'utf8');
  for (const [slug, doc] of [['cli', cli], ['ide', ide]]) {
    assert.ok(hub.includes(`/support/docs/rook-antigravity-${slug}/`));
    assert.match(doc, /not a named target of `@testmuai\/rook-skill`/);
    assert.match(doc, /\.agents\/skills\/rook\/SKILL\.md/);
    assert.match(doc, /https:\/\/antigravity\.google\/docs\/skills/);
    assert.match(doc, /live end-to-end/);
    assert.doesNotMatch(doc, /npx[^\n]*--agent antigravity/);
  }
  assert.match(cli, /```bash\nagy\n```/);
  assert.match(cli, /enter `\/skills`/);
  assert.match(cli, /\/rook Inspect/);
  assert.match(cli, /rook-antigravity-ide/);
  assert.match(ide, /\*\*Customizations\*\*/);
  assert.match(ide, /rook-antigravity-cli/);
});

for (const surface of ['cli', 'ide']) {
  test(`Antigravity ${surface} copy preserves the full bundle and refuses existing destinations`, t => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rook-antigravity-doc-test-'));
    t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
    const source = path.join(dir, 'public-source');
    const bundle = path.join(source, 'skill-installer/skills');
    fs.mkdirSync(path.join(bundle, 'references'), {recursive: true});
    fs.writeFileSync(path.join(bundle, 'SKILL.md'), 'fixture skill\n');
    fs.writeFileSync(path.join(bundle, 'references/profiles.md'), 'fixture profiles\n');
    const bin = path.join(dir, 'bin');
    fs.mkdirSync(bin);
    // Only simulate fetching the public source; never call GitHub or a live assistant.
    fs.writeFileSync(path.join(bin, 'git'), `#!/bin/bash
set -eu
printf '%s\\n' "$*" >> "$MOCK_GIT_CALLS"
case "$1" in
  clone)
    test "$2" = --filter=blob:none
    test "$3" = https://github.com/LambdaTest/rook.git
    cp -R "$MOCK_SKILL_SOURCE" "$4"
    ;;
  *) exit 99 ;;
esac
`, {mode: 0o700});
    const workspace = path.join(dir, 'agent repository');
    const temp = path.join(dir, 'temp');
    fs.mkdirSync(workspace);
    fs.mkdirSync(temp);
    const calls = path.join(dir, 'git-calls.txt');
    const doc = fs.readFileSync(path.join(root, `docs/rook-antigravity-${surface}.md`), 'utf8');
    const snippet = [...doc.matchAll(/```bash\n([\s\S]*?)\n```/g)]
      .map(match => match[1]).find(block => block.includes('git clone'));
    assert.ok(snippet, 'manual installation example exists');
    const runCopy = () => spawnSync('/bin/bash', ['-c', snippet], {
      cwd: workspace, encoding: 'utf8', timeout: 10000,
      env: {...process.env, PATH: `${bin}:${process.env.PATH}`, TMPDIR: temp,
        MOCK_SKILL_SOURCE: source, MOCK_GIT_CALLS: calls},
    });
    const result = runCopy();
    assert.equal(result.status, 0, result.stderr);
    const destination = path.join(workspace, '.agents/skills/rook');
    assert.equal(fs.readFileSync(path.join(destination, 'SKILL.md'), 'utf8'), 'fixture skill\n');
    assert.equal(fs.readFileSync(path.join(destination, 'references/profiles.md'), 'utf8'), 'fixture profiles\n');
    const firstCalls = fs.readFileSync(calls, 'utf8');
    for (const type of ['directory', 'file', 'dangling symlink']) {
      fs.rmSync(destination, {recursive: true, force: true});
      if (type === 'directory') {
        fs.mkdirSync(destination);
        fs.writeFileSync(path.join(destination, 'custom.md'), 'user change\n');
      } else if (type === 'file') {
        fs.writeFileSync(destination, 'user change\n');
      } else {
        fs.symlinkSync(path.join(dir, 'missing-skill'), destination);
      }
      const refused = runCopy();
      assert.notEqual(refused.status, 0, type);
      assert.match(refused.stderr, /nothing was overwritten/);
      assert.equal(fs.readFileSync(calls, 'utf8'), firstCalls, 'refuse before cloning again');
      if (type === 'directory') {
        assert.equal(fs.readFileSync(path.join(destination, 'custom.md'), 'utf8'), 'user change\n');
      } else if (type === 'file') {
        assert.equal(fs.readFileSync(destination, 'utf8'), 'user change\n');
      } else {
        assert.equal(fs.readlinkSync(destination), path.join(dir, 'missing-skill'));
      }
    }
  });
}

test('GitHub and Argo YAML preserve credential, artifact, and hook safeguards', () => {
  const workflow = yaml.load(read('github-actions.yml'));
  assert.deepEqual(Object.keys(workflow.on), ['workflow_dispatch']);
  assert.equal(workflow.permissions.contents, 'read');
  const job = workflow.jobs.assurance;
  assert.equal(job.environment, 'rook-assurance');
  assert.match(job.if, /refs\/heads\/main/);
  assert.equal(job.steps.find(s => s.uses?.startsWith('actions/checkout')).with['persist-credentials'], false);
  assert.equal(job.steps.find(s => s.uses?.startsWith('actions/upload-artifact')).if, 'always()');
  assert.equal(job.steps.find(s => s.uses?.startsWith('actions/upload-artifact')).with.path, 'rook-results/');
  const argo = yaml.load(read('argocd-job.yaml'));
  assert.equal(argo.metadata.annotations['argocd.argoproj.io/hook'], 'PostSync');
  assert.equal(argo.spec.backoffLimit, 0);
  assert.equal(argo.spec.template.spec.automountServiceAccountToken, false);
  assert.ok(argo.spec.template.spec.volumes.some(v => v.persistentVolumeClaim));
  const environment = argo.spec.template.spec.containers[0].env;
  for (const name of ['LT_USERNAME', 'LT_ACCESS_KEY', 'AGENT_TOKEN']) {
    assert.ok(environment.find(v => v.name === name).valueFrom.secretKeyRef);
  }
});

const goodReport = () => ({run_id: 'run-1', dir: '.testmuai/rook/projects/project-1/agents/agent-1/runs/run-1', report: {
  run_id: 'run-1', totals: {planned: 3, executed: 3, passed: 3, failed: 0, unverifiable: 0, unjudged: 0, not_run: 0, unrunnable: 0}, clusters: [],
}});
const goodRun = () => ({ok: true, halted: false, run_id: 'run-1', report: {totals: goodReport().report.totals}});

function runGate(t, {run = goodRun(), report = goodReport(), runExit = 0, env = {}, rawRun, syncExit = 0, folder = 'project-1'} = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rook-gate-test-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  const bin = path.join(dir, 'bin');
  fs.mkdirSync(bin);
  const runDir = path.join(dir, `.testmuai/rook/projects/${folder}/agents/agent-1/runs/run-1`);
  fs.mkdirSync(runDir, {recursive: true});
  fs.writeFileSync(path.join(runDir, 'verdict.yaml'), 'fixture: true\n');
  fs.writeFileSync(path.join(dir, 'mock-run.json'), rawRun ?? JSON.stringify(run));
  fs.writeFileSync(path.join(dir, 'mock-report.json'), JSON.stringify(report));
  fs.writeFileSync(path.join(bin, 'rook'), `#!/bin/bash
printf '%s\\n' "$*" >> "$MOCK_DIR/calls.txt"
case "$1" in
  run) cat "$MOCK_DIR/mock-run.json"; exit "$MOCK_RUN_EXIT" ;;
  report) cat "$MOCK_DIR/mock-report.json" ;;
  sync) exit "$MOCK_SYNC_EXIT" ;;
  *) exit 0 ;;
esac
`, {mode: 0o700});
  const result = spawnSync('/bin/bash', [path.join(examples, 'rook-ci.sh')], {
    cwd: dir, encoding: 'utf8', timeout: 10000,
    env: {PATH: `${bin}:${process.env.PATH}`, LT_USERNAME: 'test-only', LT_ACCESS_KEY: 'test-only',
      ROOK_HOME: path.join(dir, 'isolated-home'), ROOK_PROJECT_ID: 'project-1', ROOK_AGENT_ID: 'agent-1',
      ROOK_PROFILE: 'staging', ROOK_SCENARIO_IDS: 'SC-001,SC-004,SC-014',
      MOCK_DIR: dir, MOCK_RUN_EXIT: String(runExit), MOCK_SYNC_EXIT: String(syncExit), ...env},
  });
  assert.equal(result.error, undefined);
  return {...result, dir};
}

test('gate finds a project folder named <project-name>--<project-id>', t => {
  const result = runGate(t, {folder: 'refund-desk--project-1'});
  assert.equal(result.status, 0, result.stderr);
  assert.ok(fs.existsSync(path.join(result.dir, 'rook-results/evidence.tar.gz')));
});

test('gate passes a complete suite, fetches its exact report, and archives evidence', t => {
  const result = runGate(t);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Rook release gate passed/);
  assert.ok(fs.existsSync(path.join(result.dir, 'rook-results/evidence.tar.gz')));
  const calls = fs.readFileSync(path.join(result.dir, 'calls.txt'), 'utf8');
  assert.match(calls, /report run-1 --json/);
  assert.doesNotMatch(calls, /explore|generate|--yes|--test/);
});

for (const [name, change] of [
  ['failed verdict', r => {r.report.totals.failed = 1; r.report.totals.passed = 2;}],
  ['unable to verify', r => {r.report.totals.unverifiable = 1; r.report.totals.passed = 2;}],
  ['unjudged scenario', r => {r.report.totals.unjudged = 1; r.report.totals.passed = 2;}],
  ['not run', r => {r.report.totals.not_run = 1; r.report.totals.executed = 2; r.report.totals.passed = 2;}],
  ['unrunnable gap', r => {r.report.totals.unrunnable = 1;}],
  ['missing counts', r => {delete r.report.totals.failed;}],
  ['string counts', r => {r.report.totals.passed = '3';}],
  ['wrong run ID', r => {r.run_id = 'older-run';}],
  ['wrong nested run ID', r => {r.report.run_id = 'older-run';}],
  ['unexpected suite size', r => {r.report.totals.planned = 2; r.report.totals.executed = 2; r.report.totals.passed = 2;}],
  ['compromised evidence', r => {r.report.clusters = [{kind: 'compromised'}];}],
]) {
  test(`gate blocks ${name} despite process exit zero`, t => {
    const report = goodReport(); change(report);
    const result = runGate(t, {report});
    assert.notEqual(result.status, 0, result.stdout);
    assert.ok(fs.existsSync(path.join(result.dir, 'rook-results/evidence.tar.gz')));
  });
}

for (const [name, options] of [
  ['halted run', {run: {...goodRun(), halted: true}}],
  ['declined run', {run: {...goodRun(), discarded: 'declined'}}],
  ['refused run', {run: {...goodRun(), discarded: 'refused'}, runExit: 1}],
  ['missing run ID', {run: {ok: true, halted: false, report: {}}}],
  ['empty JSON', {rawRun: ''}],
  ['malformed JSON', {rawRun: 'not json'}],
  ['nonzero run exit', {runExit: 3}],
  ['sync failure', {syncExit: 1}],
  ['duplicate scenario IDs', {env: {ROOK_SCENARIO_IDS: 'SC-001,SC-001'}}],
  ['missing credentials', {env: {LT_ACCESS_KEY: ''}}],
]) {
  test(`gate rejects ${name}`, t => {
    const result = runGate(t, options);
    assert.notEqual(result.status, 0);
    const calls = fs.existsSync(path.join(result.dir, 'calls.txt')) ? fs.readFileSync(path.join(result.dir, 'calls.txt'), 'utf8') : '';
    assert.doesNotMatch(calls, /report /, 'must not fall back to an old/default report');
  });
}

test('gate reads the report of a run that exits 2 and stays blocked', t => {
  const report = goodReport(); report.report.totals.failed = 1; report.report.totals.passed = 2;
  const result = runGate(t, {report, runExit: 2});
  assert.notEqual(result.status, 0, result.stdout);
  assert.match(result.stdout, /Fail: 1/);
  assert.match(fs.readFileSync(path.join(result.dir, 'calls.txt'), 'utf8'), /report run-1 --json/);
  assert.ok(fs.existsSync(path.join(result.dir, 'rook-results/evidence.tar.gz')));
});

test('a run that exits 2 never passes the gate', t => {
  const result = runGate(t, {runExit: 2});
  assert.notEqual(result.status, 0, result.stdout);
  assert.doesNotMatch(result.stdout, /Rook release gate passed/);
});

test('newline-separated grants remain literal tool rules', t => {
  const result = runGate(t, {env: {ROOK_ALLOW_RULES: 'bash(npm test)\nhttp(https://test.example/api)'}});
  assert.equal(result.status, 0, result.stderr);
  assert.match(fs.readFileSync(path.join(result.dir, 'calls.txt'), 'utf8'), /--allow bash\(npm test\) --allow http\(https:\/\/test.example\/api\)/);
});

test('reusing an output directory fails before executing a second run', t => {
  const result = runGate(t);
  assert.equal(result.status, 0);
  const repeated = runGate(t, {env: {ROOK_RESULTS_DIR: path.join(result.dir, 'rook-results')}});
  assert.notEqual(repeated.status, 0);
  assert.equal(fs.existsSync(path.join(repeated.dir, 'calls.txt')), false);
});

test('Markdown exports keep code indentation, inline placeholders, and no JSON-LD for every Rook page', () => {
  const rookPages = fs.readdirSync(path.join(root, 'docs'))
    .filter(f => /^(rook-|agent-assurance-)[\w-]*\.md$/.test(f))
    .map(f => f.replace(/\.md$/, ''));
  const generated = spawnSync(process.execPath, [
    path.join(root, 'scripts/generate-static-md.js'),
    ...rookPages.map(slug => path.join(root, 'docs', `${slug}.md`)),
  ], {cwd: root, encoding: 'utf8'});
  assert.equal(generated.status, 0, generated.stderr);

  for (const slug of rookPages) {
    const doc = fs.readFileSync(path.join(root, 'docs', `${slug}.md`), 'utf8');
    const exported = fs.readFileSync(path.join(root, 'static/docs', `${slug}.md`), 'utf8');

    // Fenced YAML in the export parses to the same value as in the source.
    const source = [...doc.matchAll(/^([ \t]*)```ya?ml\n([\s\S]*?)\n\1```/gm)]
      .map(([, indent, code]) => code.split('\n').map(l => l.startsWith(indent) ? l.slice(indent.length) : l).join('\n'));
    const out = [...exported.matchAll(/^```ya?ml\n([\s\S]*?)\n```/gm)].map(m => m[1]);
    assert.equal(out.length, source.length, `${slug}: every YAML block is exported`);
    source.forEach((code, i) => {
      assert.deepEqual(yaml.load(out[i]), yaml.load(code), `${slug}: YAML block ${i + 1} keeps its structure`);
    });

    // Inline <placeholders> inside backticks survive tag stripping.
    for (const [span] of doc.matchAll(/`[^`\n]*<[a-z][\w-]*>[^`\n]*`/g)) {
      assert.ok(exported.includes(span), `${slug}: inline code preserved: ${span}`);
    }
    assert.doesNotMatch(exported, /--run  --|`rook (?:report|profile show) `/, `${slug}: no emptied placeholders`);

    // Tilde-fenced syntax blocks keep their <arguments> too.
    for (const [block] of doc.matchAll(/^~~~[\s\S]*?^~~~$/gm)) {
      assert.ok(exported.includes(block), `${slug}: tilde-fenced block preserved: ${block.split('\n')[1]}`);
    }

    // Structured-data scripts never leak into the agent-facing export.
    assert.doesNotMatch(exported, /dateModified|"@context"|\}\)\s*\}\}/, `${slug}: no JSON-LD in export`);
  }
});

test('every Rook page follows the agent-first format', () => {
  const slugs = fs.readdirSync(path.join(root, 'docs'))
    .filter(f => /^(rook-|agent-assurance-).*\.md$/.test(f))
    .map(f => f.replace(/\.md$/, ''));
  const pages = Object.fromEntries(slugs.map(slug => [slug, fs.readFileSync(path.join(root, 'docs', `${slug}.md`), 'utf8')]));

  // Docusaurus heading slug: lower-case, drop punctuation, spaces to hyphens.
  const slugify = text => text.toLowerCase()
    .replace(/`/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s+/g, '-');
  const anchorsOf = doc => {
    const ids = new Set();
    const body = doc.replace(/^[ \t]*```[\s\S]*?^[ \t]*```/gm, '');
    for (const [, text] of body.matchAll(/^#{1,6}\s+(.*)$/gm)) {
      const explicit = text.match(/\{#([\w-]+)\}\s*$/);
      ids.add(explicit ? explicit[1] : slugify(text));
    }
    for (const [, id] of doc.matchAll(/\b(?:id|name)="([\w-]+)"/g)) ids.add(id);
    return ids;
  };
  const anchors = Object.fromEntries(slugs.map(slug => [slug, anchorsOf(pages[slug])]));

  const problems = [];
  for (const slug of slugs) {
    const doc = pages[slug];
    const front = (doc.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [, ''])[1];
    let meta = {};
    try { meta = yaml.load(front) || {}; } catch (error) { problems.push(`${slug}: front matter is not valid YAML (${error.reason})`); }
    if (meta.id !== slug) problems.push(`${slug}: front matter id must stay "${slug}"`);
    if (meta.slug !== undefined && String(meta.slug).replace(/^\/|\/$/g, '') !== slug) problems.push(`${slug}: front matter slug must stay "${slug}/"`);

    if (!doc.includes('| **Applies to** | The current Rook release. Check yours with `rook --version`. |')) problems.push(`${slug}: no version-free "Applies to" row`);
    const body = doc.split(/^## Changes by version/m)[0];
    // Pages carry no pinned release: one mention is allowed where an upgrade section names the release that changed the scenario format.
    const versionMentions = (body.match(/(?<![\d.])0\.\d+\.\d+(?![\d.])/g) || []).length;
    const allowedMentions = ['agent-assurance-ci-cd', 'rook-installation', 'agent-assurance-scenarios'].includes(slug) ? 1 : 0;
    if (versionMentions > allowedMentions) problems.push(`${slug}: ${versionMentions} version numbers before Changes by version (allowed ${allowedMentions})`);
    if (/\b[0-9a-f]{40}\b/.test(doc)) problems.push(`${slug}: pinned commit hash`);
    if (/\b[Ss]ince 0\.1\.\d/.test(body)) problems.push(`${slug}: "since 0.1.x" before Changes by version`);
    if (/tested with Rook 0\.1\./i.test(doc)) problems.push(`${slug}: "tested with Rook 0.1.x" stamp`);
    if (/^[ \t]*~~~/m.test(doc)) problems.push(`${slug}: tilde code fence`);
    if (/\battack scenarios?\b/i.test(doc)) problems.push(`${slug}: says "attack scenario"; the format says "adversarial scenario"`);

    // Every bash block parses. Placeholders inside bash blocks are quoted ("<run-id>").
    for (const [, indent, code] of doc.matchAll(/^([ \t]*)```bash\n([\s\S]*?)\n[ \t]*```/gm)) {
      const script = code.split('\n').map(line => line.startsWith(indent) ? line.slice(indent.length) : line).join('\n');
      const result = spawnSync('/bin/bash', ['-n'], {input: script, encoding: 'utf8'});
      if (result.status !== 0) problems.push(`${slug}: a bash block does not parse: ${result.stderr.trim().split('\n')[0]} | starts: ${script.split('\n')[0].slice(0, 60)}`);
    }

    const prose = doc.replace(/^[ \t]*```[\s\S]*?^[ \t]*```/gm, '');
    for (const [, target, anchor] of prose.matchAll(/\]\(\/support\/docs\/([\w-]+)\/?(?:#([\w-]+))?\)/g)) {
      if (!pages[target]) {
        if (/^(rook-|agent-assurance-)/.test(target)) problems.push(`${slug}: links to a page that does not exist: /support/docs/${target}/`);
        continue;
      }
      if (anchor && !anchors[target].has(anchor)) problems.push(`${slug}: broken anchor /support/docs/${target}/#${anchor}`);
    }
    for (const [, anchor] of prose.matchAll(/\]\(#([\w-]+)\)/g)) {
      if (!anchors[slug].has(anchor)) problems.push(`${slug}: broken in-page anchor #${anchor}`);
    }
  }
  assert.deepEqual(problems, [], `format problems:\n${problems.join('\n')}`);
});
