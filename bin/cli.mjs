#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMPLATE_ROOT = fs.realpathSync(path.resolve(__dirname, '..'));

const pkg = JSON.parse(
  fs.readFileSync(path.join(TEMPLATE_ROOT, 'package.json'), 'utf8')
);

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('-')));
const positional = args.filter((a) => !a.startsWith('-'));
const command = positional[0] || 'init';

const c = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  red: '\x1b[31m',
};

function printHelp() {
  console.log(`
${c.bold}afs${c.reset} v${pkg.version} — Agentic Fullstack Skills CLI

${c.bold}Usage:${c.reset}
  afs init [options]     Initialize .agents/ and AGENTS.md in the current folder
  afs update [options]   Update skills, rules, and AGENTS.md (keeps blueprint intact)
  afs status             Check template installation status in the current folder
  afs --help, -h         Show this help message
  afs --version, -v      Show version

${c.bold}Options:${c.reset}
  --force                Overwrite existing files (including blueprint on init)
  --no-blueprint         Skip copying .agents/blueprint/ during init
  --with-blueprint       Add missing blueprint template files during update
  --with-github          Copy .github/ templates (PR template) if missing

${c.bold}Typical workflow:${c.reset}
  cd my-project
  afs init
  agy                    # Then run /init (new project) or /onboard (existing)
`);
}

function isSameDir(dirA, dirB) {
  try {
    return fs.realpathSync(dirA).toLowerCase() === fs.realpathSync(dirB).toLowerCase();
  } catch {
    return false;
  }
}

/**
 * Recursively copy directory contents.
 * @param {string} srcDir
 * @param {string} destDir
 * @param {{ overwrite: boolean }} opts
 * @returns {{ created: number, updated: number, skipped: number }}
 */
function copyDir(srcDir, destDir, opts) {
  const stats = { created: 0, updated: 0, skipped: 0 };
  if (!fs.existsSync(srcDir)) return stats;

  fs.mkdirSync(destDir, { recursive: true });
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      const sub = copyDir(srcPath, destPath, opts);
      stats.created += sub.created;
      stats.updated += sub.updated;
      stats.skipped += sub.skipped;
    } else if (entry.isFile()) {
      const exists = fs.existsSync(destPath);
      if (exists && !opts.overwrite) {
        stats.skipped += 1;
      } else {
        fs.copyFileSync(srcPath, destPath);
        if (exists) {
          stats.updated += 1;
        } else {
          stats.created += 1;
        }
      }
    }
  }

  return stats;
}

function copySingleFile(srcPath, destPath, opts) {
  const stats = { created: 0, updated: 0, skipped: 0 };
  if (!fs.existsSync(srcPath)) return stats;

  const exists = fs.existsSync(destPath);
  if (exists && !opts.overwrite) {
    stats.skipped += 1;
  } else {
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.copyFileSync(srcPath, destPath);
    if (exists) {
      stats.updated += 1;
    } else {
      stats.created += 1;
    }
  }
  return stats;
}

function mergeStats(...list) {
  return list.reduce(
    (acc, s) => ({
      created: acc.created + s.created,
      updated: acc.updated + s.updated,
      skipped: acc.skipped + s.skipped,
    }),
    { created: 0, updated: 0, skipped: 0 }
  );
}

function listSkillNames(rootDir) {
  const skillsDir = path.join(rootDir, '.agents', 'skills');
  if (!fs.existsSync(skillsDir)) return [];
  return fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(skillsDir, d.name, 'SKILL.md')))
    .map((d) => d.name)
    .sort();
}

function runInit(targetDir) {
  const force = flags.has('--force');
  const skipBlueprint = flags.has('--no-blueprint');

  const skillsStats = copyDir(
    path.join(TEMPLATE_ROOT, '.agents', 'skills'),
    path.join(targetDir, '.agents', 'skills'),
    { overwrite: force }
  );

  const rulesStats = copyDir(
    path.join(TEMPLATE_ROOT, '.agents', 'rules'),
    path.join(targetDir, '.agents', 'rules'),
    { overwrite: force }
  );

  const blueprintStats = skipBlueprint
    ? { created: 0, updated: 0, skipped: 0 }
    : copyDir(
        path.join(TEMPLATE_ROOT, '.agents', 'blueprint'),
        path.join(targetDir, '.agents', 'blueprint'),
        { overwrite: force }
      );

  const agentsMdStats = copySingleFile(
    path.join(TEMPLATE_ROOT, 'AGENTS.md'),
    path.join(targetDir, 'AGENTS.md'),
    { overwrite: force }
  );

  const githubStats = flags.has('--with-github')
    ? copyDir(
        path.join(TEMPLATE_ROOT, '.github'),
        path.join(targetDir, '.github'),
        { overwrite: force }
      )
    : { created: 0, updated: 0, skipped: 0 };

  const total = mergeStats(skillsStats, rulesStats, blueprintStats, agentsMdStats, githubStats);

  console.log(`\n${c.green}${c.bold}✓ Project initialized with Agentic Fullstack Skills${c.reset}`);
  console.log(`${c.dim}  Target:   ${targetDir}${c.reset}`);
  console.log(`${c.dim}  Template: ${TEMPLATE_ROOT}${c.reset}\n`);
  console.log(`  Created:  ${c.green}${total.created}${c.reset} file(s)`);
  if (total.updated > 0) {
    console.log(`  Updated:  ${c.cyan}${total.updated}${c.reset} file(s)`);
  }
  if (total.skipped > 0) {
    console.log(`  Skipped:  ${c.yellow}${total.skipped}${c.reset} existing file(s) (use --force to overwrite)`);
  }

  console.log(`\n${c.bold}Next steps:${c.reset}`);
  console.log(`  1. Run ${c.cyan}agy${c.reset}`);
  console.log(`  2. New project:      type ${c.cyan}/init${c.reset}`);
  console.log(`     Existing project: type ${c.cyan}/onboard${c.reset}\n`);
}

function cleanupLegacySkills(targetDir) {
  const targetSkillsDir = path.join(targetDir, '.agents', 'skills');
  if (!fs.existsSync(targetSkillsDir)) return 0;

  const templateSkills = new Set(listSkillNames(TEMPLATE_ROOT));
  const legacyAliases = new Set(['plan', 'app-plan', 'memory', 'app-memory']);
  let removed = 0;

  for (const entry of fs.readdirSync(targetSkillsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const isLegacyPrefixed =
      entry.name.startsWith('app-') && templateSkills.has(entry.name.slice(4));
    if (isLegacyPrefixed || legacyAliases.has(entry.name)) {
      fs.rmSync(path.join(targetSkillsDir, entry.name), { recursive: true, force: true });
      removed += 1;
    }
  }

  return removed;
}

function runUpdate(targetDir) {
  const withBlueprint = flags.has('--with-blueprint');

  const skillsStats = copyDir(
    path.join(TEMPLATE_ROOT, '.agents', 'skills'),
    path.join(targetDir, '.agents', 'skills'),
    { overwrite: true }
  );

  const removedLegacy = cleanupLegacySkills(targetDir);

  const rulesStats = copyDir(
    path.join(TEMPLATE_ROOT, '.agents', 'rules'),
    path.join(targetDir, '.agents', 'rules'),
    { overwrite: true }
  );

  const agentsMdStats = copySingleFile(
    path.join(TEMPLATE_ROOT, 'AGENTS.md'),
    path.join(targetDir, 'AGENTS.md'),
    { overwrite: true }
  );

  const blueprintStats = withBlueprint
    ? copyDir(
        path.join(TEMPLATE_ROOT, '.agents', 'blueprint'),
        path.join(targetDir, '.agents', 'blueprint'),
        { overwrite: false }
      )
    : { created: 0, updated: 0, skipped: 0 };

  const githubStats = flags.has('--with-github')
    ? copyDir(
        path.join(TEMPLATE_ROOT, '.github'),
        path.join(targetDir, '.github'),
        { overwrite: false }
      )
    : { created: 0, updated: 0, skipped: 0 };

  const total = mergeStats(skillsStats, rulesStats, blueprintStats, agentsMdStats, githubStats);

  console.log(`\n${c.green}${c.bold}✓ Updated skills, rules, and AGENTS.md${c.reset}`);
  console.log(`  Created:   ${c.green}${total.created}${c.reset} file(s)`);
  console.log(`  Updated:   ${c.cyan}${total.updated}${c.reset} file(s)`);
  if (removedLegacy > 0) {
    console.log(`  Migrated:  ${c.yellow}${removedLegacy}${c.reset} legacy app-* skill folder(s) removed`);
  }
  if (withBlueprint) {
    console.log(`  Blueprint: added ${blueprintStats.created} missing file(s), kept existing untouched`);
  } else {
    console.log(`  Blueprint: ${c.dim}untouched (.agents/blueprint/)${c.reset}`);
  }
  console.log('');
}

function runStatus(targetDir) {
  const templateSkills = listSkillNames(TEMPLATE_ROOT);
  const projectSkills = listSkillNames(targetDir);
  const missingSkills = templateSkills.filter((s) => !projectSkills.includes(s));

  const hasAgentsMd = fs.existsSync(path.join(targetDir, 'AGENTS.md'));
  const hasRules = fs.existsSync(path.join(targetDir, '.agents', 'rules'));
  const hasBlueprint = fs.existsSync(path.join(targetDir, '.agents', 'blueprint'));

  const ok = `${c.green}✓${c.reset}`;
  const miss = `${c.red}✗${c.reset}`;

  console.log(`\n${c.bold}afs status${c.reset} ${c.dim}(${targetDir})${c.reset}\n`);
  console.log(`  ${hasAgentsMd ? ok : miss} AGENTS.md`);
  console.log(`  ${hasRules ? ok : miss} .agents/rules/`);
  console.log(`  ${hasBlueprint ? ok : miss} .agents/blueprint/`);
  console.log(
    `  ${projectSkills.length === templateSkills.length ? ok : c.yellow + '!' + c.reset} .agents/skills/ (${projectSkills.length}/${templateSkills.length} template skills)`
  );

  if (missingSkills.length > 0 && projectSkills.length > 0) {
    console.log(`\n  ${c.yellow}Missing skills:${c.reset} ${missingSkills.join(', ')}`);
    console.log(`  Run ${c.cyan}afs update${c.reset} to sync.`);
  } else if (projectSkills.length === 0) {
    console.log(`\n  Not initialized yet. Run ${c.cyan}afs init${c.reset} to set up this folder.`);
  }
  console.log('');
}

// Entrypoint
if (flags.has('--help') || flags.has('-h') || command === 'help') {
  printHelp();
  process.exit(0);
}

if (flags.has('--version') || flags.has('-v') || command === 'version') {
  console.log(`afs v${pkg.version}`);
  process.exit(0);
}

const targetDir = process.cwd();

if ((command === 'init' || command === 'update') && isSameDir(targetDir, TEMPLATE_ROOT)) {
  console.error(
    `${c.red}Error:${c.reset} You are currently inside the template repository itself (${TEMPLATE_ROOT}).\n` +
      `Change to a project directory first, then run ${c.cyan}afs ${command}${c.reset}.`
  );
  process.exit(1);
}

switch (command) {
  case 'init':
    runInit(targetDir);
    break;
  case 'update':
    runUpdate(targetDir);
    break;
  case 'status':
    runStatus(targetDir);
    break;
  default:
    console.error(`${c.red}Unknown command:${c.reset} ${command}`);
    printHelp();
    process.exit(1);
}
