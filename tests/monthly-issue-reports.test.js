const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const yaml = require('js-yaml');

const AsyncFunction = (async () => {}).constructor;
const detail = 'Run `npm test`\n"quoted"\tC:\\temp\\file ${notJavaScript}';
const hugo = JSON.stringify({
  currentVersion: '0.150.0', latestVersion: '0.152.0', updateAvailable: true,
  versionBehind: { type: 'minor', count: 2 }, detail,
});
const deps = JSON.stringify({ summary: { hasSecurityIssues: true, highIssues: 1 }, detail });

// Resolve only the step outputs and literal choices used by these scripts.
function render(source, outputs) {
  return source.replace(/\$\{\{ steps\.([\w-]+)\.outputs\.(\w+)(?: == 'true' && '([^']*)' \|\| '([^']*)')? \}\}/g,
    (_, id, key, yes, no) => {
      const value = outputs[id][key];
      assert.ok(value !== undefined, `Missing ${id}.${key}`);
      return yes === undefined ? value : (value === 'true' ? yes : no);
    });
}

for (const job of ['check-hugo-version', 'security-check']) {
  test(`${job} preserves Markdown and JSON on creation and repeat runs`, async t => {
    const file = path.join(__dirname, '..', '.github', 'workflows', job + '.yml');
    const { steps } = yaml.load(fs.readFileSync(file, 'utf8')).jobs[job];
    const combined = job === 'security-check';
    const cwd = process.cwd();
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'monthly-report-'));
    t.after(() => {
      process.chdir(cwd);
      fs.rmSync(dir, { recursive: true, force: true });
    });
    process.chdir(dir);
    fs.writeFileSync('hugo-status.json', hugo + '\n');
    if (combined) fs.writeFileSync('deps-status.json', deps + '\n');

    const outputs = {};
    for (const step of steps.filter(s => s.id?.startsWith('parse-'))) {
      fs.writeFileSync('outputs', '');
      execFileSync('bash', ['-ec', step.run], { env: { ...process.env, GITHUB_OUTPUT: 'outputs' } });
      outputs[step.id] = Object.fromEntries(fs.readFileSync('outputs', 'utf8').trim().split('\n').map(line => {
        assert.match(line, /^\w+=/);
        return line.split(/=(.*)/s);
      }));
    }

    const generate = steps.find(s => s.name === 'Generate report');
    assert.doesNotMatch(generate.run, /GITHUB_OUTPUT/);
    execFileSync('bash', ['-ec', render(generate.run, outputs)]);
    const report = fs.readFileSync('report.md', 'utf8');
    assert.match(report, /\n\n### 📊 Quick Summary\n\n\|/);
    assert.ok(report.includes('`0.150.0`'));
    if (!combined) assert.ok(report.includes('2 minor version(s) behind'));
    for (const json of combined ? [hugo, deps] : [hugo]) {
      assert.ok(report.includes('```json\n' + json + '\n```\n\n</details>'));
    }

    const issue = steps.find(s => s.name === 'Create or update issue');
    const script = render(issue.with.script, outputs);
    assert.ok(!script.includes('${{'));
    const run = new AsyncFunction('require', 'github', 'context', script);
    const context = { repo: { owner: 'test', repo: 'fixture' } };
    const created = [];
    const comments = [];
    const updates = [];
    const issues = {
      listForRepo: () => ({ data: created }),
      create: request => created.push({ ...request, number: 42 }),
      createComment: request => comments.push(request),
      update: request => updates.push(request),
    };
    await run(require, { rest: { issues } }, context);
    await run(require, { rest: { issues } }, context);
    assert.equal(created.length, 1);
    const { body, labels } = created[0];
    assert.deepEqual(labels, combined ? ['security-check', 'security'] : ['hugo-version-check', 'maintenance']);
    assert.ok(body.startsWith('**QUICK SUMMARY FOR EMAIL:**\n\n'));
    assert.ok(body.endsWith('\n---\n\n' + report));
    assert.deepEqual(comments, [{ ...context.repo, issue_number: 42, body }]);
    assert.deepEqual(updates, []);

    // A previous severity or Hugo version should refresh the same issue.
    const title = created[0].title;
    created[0].title = combined ? 'Monthly Security & Dependency Check' : 'Hugo Update Available - 0.151.0';
    await run(require, { rest: { issues } }, context);
    assert.equal(created.length, 1);
    assert.deepEqual(comments[1], { ...context.repo, issue_number: 42, body });
    assert.deepEqual(updates, [{ ...context.repo, issue_number: 42, title, ...(combined ? { labels } : {}) }]);
  });
}
