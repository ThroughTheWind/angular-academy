import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const rootDir = process.cwd();
const modulesDir = path.join(rootDir, 'course', 'modules');
const requiredEntries = ['module.yaml', 'README.md', 'lessons', 'exercises', 'solutions', 'notes'];
const requiredYamlKeys = [
  'id',
  'title',
  'phase',
  'level',
  'status',
  'prerequisites',
  'outcomes',
  'topics',
  'lessons',
  'exercise_count'
];

async function directoryHasMarkdownFiles(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true });
  return entries.some((entry) => entry.isFile() && entry.name.endsWith('.md'));
}

async function validateModule(modulePath, moduleName) {
  const issues = [];

  for (const entry of requiredEntries) {
    try {
      await stat(path.join(modulePath, entry));
    } catch {
      issues.push(`${moduleName}: missing ${entry}`);
    }
  }

  const yamlPath = path.join(modulePath, 'module.yaml');

  try {
    const yamlText = await readFile(yamlPath, 'utf8');
    for (const key of requiredYamlKeys) {
      const keyPattern = new RegExp(`^${key}:`, 'm');
      if (!keyPattern.test(yamlText)) {
        issues.push(`${moduleName}: module.yaml is missing key ${key}`);
      }
    }
  } catch {
    issues.push(`${moduleName}: unable to read module.yaml`);
  }

  for (const contentDir of ['lessons', 'exercises', 'solutions', 'notes']) {
    const fullPath = path.join(modulePath, contentDir);
    try {
      const hasMarkdown = await directoryHasMarkdownFiles(fullPath);
      if (!hasMarkdown) {
        issues.push(`${moduleName}: ${contentDir} must contain at least one Markdown file`);
      }
    } catch {
      issues.push(`${moduleName}: unable to inspect ${contentDir}`);
    }
  }

  return issues;
}

async function main() {
  const moduleEntries = await readdir(modulesDir, { withFileTypes: true });
  const moduleDirs = moduleEntries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
    .map((entry) => entry.name)
    .sort();

  if (moduleDirs.length === 0) {
    console.error('No course modules found.');
    process.exitCode = 1;
    return;
  }

  const issues = [];

  for (const moduleName of moduleDirs) {
    const modulePath = path.join(modulesDir, moduleName);
    issues.push(...(await validateModule(modulePath, moduleName)));
  }

  if (issues.length > 0) {
    console.error('Course validation failed:');
    for (const issue of issues) {
      console.error(`- ${issue}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(`Validated ${moduleDirs.length} module(s) successfully.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});