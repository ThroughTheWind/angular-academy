import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const rootDir = process.cwd();
const modulesDir = path.join(rootDir, 'course', 'modules');
const requiredEntries = ['module.yaml', 'README.md', 'lessons', 'exercises', 'solutions', 'notes'];
const requiredNotesFiles = ['completion-checklist.md'];
const minimumMarkdownCounts = {
  lessons: 2,
  exercises: 1,
  solutions: 1,
  notes: 2,
};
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

async function countMarkdownFiles(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true });
  return entries.filter((entry) => entry.isFile() && entry.name.endsWith('.md')).length;
}

async function validateModule(modulePath, moduleName) {
  const issues = [];
  let configuredExerciseCount = null;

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

    const exerciseCountMatch = yamlText.match(/^exercise_count:\s*(\d+)$/m);
    if (exerciseCountMatch) {
      configuredExerciseCount = Number(exerciseCountMatch[1]);
    }
  } catch {
    issues.push(`${moduleName}: unable to read module.yaml`);
  }

  for (const contentDir of ['lessons', 'exercises', 'solutions', 'notes']) {
    const fullPath = path.join(modulePath, contentDir);
    try {
      const markdownCount = await countMarkdownFiles(fullPath);
      const minimumCount = minimumMarkdownCounts[contentDir] ?? 1;

      if (markdownCount < minimumCount) {
        issues.push(
          `${moduleName}: ${contentDir} must contain at least ${minimumCount} Markdown file(s)`,
        );
      }

      if (contentDir === 'exercises' && configuredExerciseCount !== null && markdownCount < configuredExerciseCount) {
        issues.push(
          `${moduleName}: exercises directory has ${markdownCount} Markdown file(s) but module.yaml declares exercise_count ${configuredExerciseCount}`,
        );
      }
    } catch {
      issues.push(`${moduleName}: unable to inspect ${contentDir}`);
    }
  }

  for (const noteFile of requiredNotesFiles) {
    try {
      await stat(path.join(modulePath, 'notes', noteFile));
    } catch {
      issues.push(`${moduleName}: notes is missing required file ${noteFile}`);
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