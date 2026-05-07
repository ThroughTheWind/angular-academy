import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const rootDir = process.cwd();
const markdownRoots = [
  path.join(rootDir, 'docs'),
  path.join(rootDir, 'course', 'modules'),
];

async function collectMarkdownFiles(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectMarkdownFiles(fullPath)));
      continue;
    }

    if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(fullPath);
    }
  }

  return files;
}

function isLocalLink(target) {
  return !/^[a-z]+:/i.test(target) && !target.startsWith('#');
}

async function main() {
  const issues = [];
  const files = [];

  for (const markdownRoot of markdownRoots) {
    files.push(...(await collectMarkdownFiles(markdownRoot)));
  }

  for (const filePath of files) {
    const relativeFilePath = path.relative(rootDir, filePath);
    const source = await import('node:fs/promises').then(({ readFile }) => readFile(filePath, 'utf8'));
    const matches = source.matchAll(/\[[^\]]*\]\(([^)]+)\)/g);

    for (const match of matches) {
      const target = match[1]?.trim();
      if (!target || !isLocalLink(target)) {
        continue;
      }

      const [targetPath] = target.split('#');
      if (!targetPath) {
        continue;
      }

      const resolvedTarget = path.resolve(path.dirname(filePath), targetPath);
      try {
        await stat(resolvedTarget);
      } catch {
        issues.push(`${relativeFilePath}: broken local link target ${target}`);
      }
    }
  }

  if (issues.length > 0) {
    console.error('Link validation failed:');
    for (const issue of issues) {
      console.error(`- ${issue}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(`Validated local markdown links across ${files.length} file(s).`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});