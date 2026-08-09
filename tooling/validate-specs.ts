import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const activeSpecs = join(root, 'specs', 'active');
const changes = join(root, 'changes');
const errors: string[] = [];
const specIds = new Set(
  existsSync(activeSpecs)
    ? readdirSync(activeSpecs)
        .filter((file) => file.endsWith('.md'))
        .map((file) => file.replace(/\.md$/, ''))
    : [],
);

if (existsSync(changes)) {
  for (const entry of readdirSync(changes, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === 'template') continue;
    const plan = join(changes, entry.name, 'plan.md');
    if (!existsSync(plan)) {
      errors.push(`changes/${entry.name} is missing plan.md`);
      continue;
    }
    const match = /^spec:\s*([a-z0-9-]+)\s*$/m.exec(readFileSync(plan, 'utf8'));
    if (!match || !specIds.has(match[1])) {
      errors.push(`changes/${entry.name}/plan.md must link an active spec`);
    }
  }
}

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join('\n'));
  process.exit(1);
}

console.log('Specification metadata is valid.');
