import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const rootDir = process.cwd();
const modulesDir = path.join(rootDir, 'course', 'modules');
const appsDir = path.join(rootDir, 'apps');
const exercisesDir = path.join(rootDir, 'exercises');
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
  'exercise_count',
  'checkpoint',
];
const requiredTradeoffCoverage = {
  '11-change-detection': [
    {
      description: 'default strategy versus OnPush tradeoff',
      patterns: [/\bdefault\b/iu, /\bOnPush\b/iu],
    },
    {
      description: 'identity tracking and render-boundary reasoning',
      patterns: [/\bidentity\b/iu, /\bboundar(?:y|ies)\b/iu],
    },
    {
      description: 'template work versus derived-state placement',
      patterns: [/\btemplate\b/iu, /\bderived\b/iu],
    },
  ],
  '12-rxjs-foundations': [
    {
      description: 'template consumption versus imperative subscription ownership',
      patterns: [/\bAsyncPipe\b/u, /imperative subscription/iu],
    },
    {
      description: 'cancellation and latest-intent stream rules',
      patterns: [/\bswitchMap\b/u, /latest intent/iu],
    },
    {
      description: 'subscription lifetime and teardown discipline',
      patterns: [/\bteardown\b/iu, /\bownership\b/iu],
    },
  ],
  '13-rxjs-advanced': [
    {
      description: 'flattening strategy comparison',
      patterns: [/\bswitchMap\b/u, /\bconcatMap\b/u, /\bexhaustMap\b/u, /\bmergeMap\b/u],
    },
    {
      description: 'concurrency rules such as latest-wins, queueing, and parallel work',
      patterns: [/latest-wins/iu, /queue/iu, /parallel/iu],
    },
    {
      description: 'error handling, retry, and recovery boundaries',
      patterns: [/\bretry\b/iu, /\bboundar(?:y|ies)\b/iu],
    },
  ],
  '14-signals-and-rxjs-interop': [
    {
      description: 'signals for local and derived state',
      patterns: [/\bsignal(?:s)?\b/iu, /\blocal\b/iu, /\bderived\b/iu],
    },
    {
      description: 'RxJS for external async workflows',
      patterns: [/\bRxJS\b/u, /external async/iu],
    },
    {
      description: 'stable interop boundaries using Angular interop helpers',
      patterns: [/\btoSignal\b/u, /\btoObservable\b/u, /\bboundar(?:y|ies)\b/iu],
    },
    {
      description: 'computed values versus effects',
      patterns: [/\bcomputed\b/iu, /\beffect(?:s)?\b/iu],
    },
  ],
  '15-performance': [
    {
      description: 'profiling before optimization',
      patterns: [/\bprofil/iu, /\bevidence\b/iu],
    },
    {
      description: 'render-cost versus shipped-code reasoning',
      patterns: [/\brender\b/iu, /\bbundle\b/iu],
    },
    {
      description: 'lazy loading or deferred rendering tradeoffs',
      patterns: [/\blazy\b/iu, /\bdefer(?:red|ring)?\b/iu],
    },
  ],
};
const requiredRunnableExerciseLinks = {
  '02-components-and-templates': ['01-components'],
  '03-bindings-and-control-flow': ['01-components'],
  '04-styling-and-ui-structure': ['01-components'],
  '06-dependency-injection-and-services': ['02-services'],
  '07-http-and-data-access': ['03-http'],
  '08-forms': ['04-forms'],
  '09-routing': ['05-routing'],
  '16-angular-testing-foundations': ['06-testing'],
  '17-end-to-end-and-quality-automation': ['07-end-to-end'],
  '18-accessibility-and-ux-quality': ['08-accessibility'],
  '19-ssr-prerender-and-hydration': ['09-ssr'],
};

function toPosixPath(filePath) {
  return filePath.split(path.sep).join('/');
}

function extractYamlScalar(yamlText, key) {
  const match = yamlText.match(new RegExp(`^${key}:\s*(.+)$`, 'm'));
  return match ? match[1].trim() : null;
}

function extractYamlList(yamlText, key) {
  const lines = yamlText.split(/\r?\n/u);
  const keyPattern = new RegExp(`^${key}:\s*$`);
  const startIndex = lines.findIndex((line) => keyPattern.test(line));

  if (startIndex === -1) {
    return [];
  }

  const values = [];

  for (let index = startIndex + 1; index < lines.length; index += 1) {
    const line = lines[index];

    if (/^\S/u.test(line)) {
      break;
    }

    if (line.trim() === '') {
      continue;
    }

    const itemMatch = line.match(/^\s*-\s+(.+)$/u);
    if (!itemMatch) {
      break;
    }

    values.push(itemMatch[1].trim());
  }

  return values;
}

async function countMarkdownFiles(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true });
  return entries.filter((entry) => entry.isFile() && entry.name.endsWith('.md')).length;
}

async function readMarkdownFiles(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true });
  const markdownFiles = entries.filter((entry) => entry.isFile() && entry.name.endsWith('.md'));

  return Promise.all(
    markdownFiles.map((entry) => readFile(path.join(dirPath, entry.name), 'utf8')),
  );
}

async function validateTradeoffCoverage(modulePath, moduleName) {
  const coverageRules = requiredTradeoffCoverage[moduleName];

  if (!coverageRules) {
    return [];
  }

  const markdownSections = [];

  try {
    markdownSections.push(await readFile(path.join(modulePath, 'README.md'), 'utf8'));
  } catch {
    return [`${moduleName}: unable to read README.md for tradeoff validation`];
  }

  for (const contentDir of ['lessons', 'exercises', 'solutions', 'notes']) {
    try {
      markdownSections.push(...(await readMarkdownFiles(path.join(modulePath, contentDir))));
    } catch {
      return [`${moduleName}: unable to inspect ${contentDir} for tradeoff validation`];
    }
  }

  const combinedMarkdown = markdownSections.join('\n');
  const issues = [];

  for (const coverageRule of coverageRules) {
    const hasCoverage = coverageRule.patterns.every((pattern) => pattern.test(combinedMarkdown));

    if (!hasCoverage) {
      issues.push(
        `${moduleName}: missing required tradeoff coverage for ${coverageRule.description}`,
      );
    }
  }

  return issues;
}

async function validateRunnableExerciseLinks(
  modulePath,
  moduleName,
  availableExerciseSets,
) {
  const expectedExerciseSets = requiredRunnableExerciseLinks[moduleName];

  if (!expectedExerciseSets) {
    return [];
  }

  let readmeText;

  try {
    readmeText = await readFile(path.join(modulePath, 'README.md'), 'utf8');
  } catch {
    return [`${moduleName}: unable to read README.md for runnable exercise link validation`];
  }

  const issues = [];

  for (const exerciseSetName of expectedExerciseSets) {
    if (!availableExerciseSets.has(exerciseSetName)) {
      issues.push(
        `${moduleName}: validator expects runnable exercise set ${exerciseSetName} but it does not exist under exercises/`,
      );
      continue;
    }

    const relativeExerciseReadmePath = toPosixPath(
      path.relative(modulePath, path.join(exercisesDir, exerciseSetName, 'README.md')),
    );

    if (!readmeText.includes(`](${relativeExerciseReadmePath})`)) {
      issues.push(
        `${moduleName}: README.md must link runnable exercise set ${relativeExerciseReadmePath}`,
      );
    }
  }

  return issues;
}

async function validateModule(
  modulePath,
  moduleName,
  moduleIndexByName,
  availableCheckpoints,
  availableExerciseSets,
) {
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

    const prerequisites = extractYamlList(yamlText, 'prerequisites');
    const checkpoint = extractYamlScalar(yamlText, 'checkpoint');
    const currentIndex = moduleIndexByName.get(moduleName);

    if (new Set(prerequisites).size !== prerequisites.length) {
      issues.push(`${moduleName}: prerequisites contains duplicate entries`);
    }

    for (const prerequisite of prerequisites) {
      const prerequisiteIndex = moduleIndexByName.get(prerequisite);

      if (prerequisiteIndex === undefined) {
        issues.push(`${moduleName}: prerequisite ${prerequisite} does not match an existing module`);
        continue;
      }

      if (prerequisiteIndex >= currentIndex) {
        issues.push(`${moduleName}: prerequisite ${prerequisite} must reference an earlier module`);
      }
    }

    if (checkpoint && checkpoint !== 'none' && !availableCheckpoints.has(checkpoint)) {
      issues.push(`${moduleName}: checkpoint ${checkpoint} does not match an existing app under apps/`);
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

  issues.push(...(await validateTradeoffCoverage(modulePath, moduleName)));
  issues.push(...(await validateRunnableExerciseLinks(modulePath, moduleName, availableExerciseSets)));

  return issues;
}

async function main() {
  const moduleEntries = await readdir(modulesDir, { withFileTypes: true });
  const appEntries = await readdir(appsDir, { withFileTypes: true });
  const moduleDirs = moduleEntries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
    .map((entry) => entry.name)
    .sort();
  const moduleIndexByName = new Map(moduleDirs.map((moduleName, index) => [moduleName, index]));
  const availableCheckpoints = new Set(
    appEntries.filter((entry) => entry.isDirectory()).map((entry) => entry.name),
  );
  const exerciseEntries = await readdir(exercisesDir, { withFileTypes: true });
  const availableExerciseSets = new Set(
    exerciseEntries.filter((entry) => entry.isDirectory()).map((entry) => entry.name),
  );

  if (moduleDirs.length === 0) {
    console.error('No course modules found.');
    process.exitCode = 1;
    return;
  }

  const issues = [];

  for (const moduleName of moduleDirs) {
    const modulePath = path.join(modulesDir, moduleName);
    issues.push(
      ...(await validateModule(
        modulePath,
        moduleName,
        moduleIndexByName,
        availableCheckpoints,
        availableExerciseSets,
      )),
    );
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