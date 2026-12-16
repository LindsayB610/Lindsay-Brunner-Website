const ts = require('typescript');
const fs = require('fs');
const path = require('path');
const {
  assert,
  read,
  report,
  root,
} = require('./ai-chat-exporter-test-utils');

const failures = [];
const EXPORTER_PACKAGES = ['chatgpt-thread-exporter', 'claude-thread-exporter'];

console.log('🚧 Checking AI Chat Exporter bundle boundaries...');

const packageJson = JSON.parse(read('package.json'));
const packageLock = JSON.parse(read('package-lock.json'));
const chatgptDependency = packageJson.dependencies?.['chatgpt-thread-exporter'];
const chatgptResolved = packageLock.packages?.['node_modules/chatgpt-thread-exporter']?.resolved;
assert(
  /^github:LindsayB610\/chatgpt-thread-exporter#[a-f0-9]{40}$/.test(chatgptDependency || '') &&
    chatgptResolved?.endsWith(`#${chatgptDependency.split('#')[1]}`) &&
    packageLock.packages?.['']?.dependencies?.['chatgpt-thread-exporter'] === chatgptDependency,
  'ChatGPT exporter must stay pinned to the same exact revision in manifest and lockfile',
  failures,
);
const claudeDependency = packageJson.dependencies?.['claude-thread-exporter'];
const claudeLockDependency = packageLock.packages?.['']?.dependencies?.['claude-thread-exporter'];
const claudePackageLock = packageLock.packages?.['node_modules/claude-thread-exporter'];
const claudeResolved = claudePackageLock?.resolved;
const claudeGithubResolution = typeof claudeResolved === 'string' &&
  /^git\+(?:https:\/\/github\.com\/|ssh:\/\/git@github\.com\/)LindsayB610\/claude-thread-exporter\.git#/.test(claudeResolved);

assert(
  typeof claudeDependency === 'string' &&
    claudeDependency.startsWith('git+https://github.com/LindsayB610/claude-thread-exporter.git#'),
  'package.json should pin claude-thread-exporter to a GitHub dependency, not a local file path',
  failures,
);
assert(
  claudeLockDependency === claudeDependency,
  'package-lock root dependency should match the package.json Claude exporter dependency',
  failures,
);
assert(
  claudeGithubResolution,
  'package-lock should resolve claude-thread-exporter from GitHub, not a local file path',
  failures,
);
assert(
  !packageLock.packages?.['../claude-thread-exporter'],
  'package-lock should not contain a sibling-folder claude-thread-exporter package entry',
  failures,
);

function listFiles(relativeDir) {
  const absoluteDir = path.join(root, relativeDir);
  if (!fs.existsSync(absoluteDir)) return [];

  const files = [];
  function walk(currentDir) {
    for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
      const absoluteEntry = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        walk(absoluteEntry);
      } else {
        files.push(path.relative(root, absoluteEntry));
      }
    }
  }

  walk(absoluteDir);
  return files.sort();
}

function exporterPackage(id) {
  const normalized = id.replaceAll('\\', '/').split(/[?#]/)[0];
  const name = normalized.split('/node_modules/').pop().split('/')[0];
  return EXPORTER_PACKAGES.includes(name) ? name : undefined;
}

// Check module specifiers, including require() calls that Vite may leave intact.
// The Claude snapshot command legitimately contains the package name as text.
function checkImports(file, code, errors) {
  for (const { fileName } of ts.preProcessFile(code, true, true).importedFiles) {
    if (exporterPackage(fileName)) errors.push(`${file} should not import ${fileName}`);
  }
}

for (const file of ['vite.config.ts', ...listFiles('src/react')]) {
  if (/\.[cm]?[jt]sx?$/.test(file)) checkImports(file, read(file), failures);
}

// Vite retains module IDs even when minification erases package names.
// Include lazy chunks and dependencies reached through shared helpers.
async function checkBuild(build, config, errors) {
  await build({
    ...config,
    logLevel: 'error',
    build: { write: false, minify: true, ...config.build },
    plugins: [{
      name: 'check-browser-exporter-dependencies',
      generateBundle(_, bundle) {
        const ids = [...this.getModuleIds()];
        if (config.root) {
          assert(ids.some(id => id.endsWith('/src/react/ai-chat-exporter.tsx')),
            'The production graph must include the AI Chat Exporter entry', errors);
        }
        for (const id of ids) {
          if (exporterPackage(id)) errors.push(`Browser graph includes ${id}`);
        }
        for (const output of Object.values(bundle)) {
          if (output.type === 'chunk') checkImports(output.fileName, output.code, errors);
        }
      },
    }, ...(config.plugins || [])],
  });
}

async function main() {
  const { build } = await import('vite');
  const errors = [];
  checkImports('command.js', 'console.log("claude-thread-exporter --claude-url")', errors);
  checkImports('direct.js', 'import "chatgpt-thread-exporter"', errors);
  checkImports('lazy.js', 'import("claude-thread-exporter/snapshot")', errors);
  checkImports('common.js', 'require("chatgpt-thread-exporter/cli")', errors);
  assert(errors.length === 3 && !errors.some(error => error.includes('command.js')),
    'Only actual exporter imports should fail the source check', failures);

  // Use synthetic dependencies so the regression test never runs a server CLI.
  const modules = {
    entry: 'import "helper"; console.log("claude-thread-exporter --claude-url")',
    helper: 'import "/node_modules/chatgpt-thread-exporter/index.js"; import("/node_modules/claude-thread-exporter/snapshot.js")',
    '/node_modules/chatgpt-thread-exporter/index.js': 'console.log(1)',
    '/node_modules/claude-thread-exporter/snapshot.js': 'console.log(2)',
  };
  const leaks = [];
  await checkBuild(build, {
    configFile: false,
    publicDir: false,
    build: { rollupOptions: { input: 'entry' } },
    plugins: [{
      name: 'fixture-modules',
      resolveId(id) { if (Object.hasOwn(modules, id)) return id; },
      load(id) { return modules[id]; },
    }],
  }, leaks);
  for (const name of EXPORTER_PACKAGES) {
    assert(leaks.some(error => error.includes(`/node_modules/${name}/`)),
      `Minified transitive dependency on ${name} went undetected`, failures);
  }

  await checkBuild(build, { root }, failures);
  report(failures, '✅ AI Chat Exporter bundle boundaries passed.');
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
