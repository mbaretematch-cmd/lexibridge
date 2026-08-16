const fs = require('fs');
const path = require('path');

const OUTPUT_FILE = 'project_code_dump.txt';

// Directories and files to ignore
const IGNORED_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.vscode']);
const IGNORED_FILES = new Set(['package-lock.json', OUTPUT_FILE, 'dump.cjs', 'dump.js', '.DS_Store']);

// Allowed extensions
const ALLOWED_EXTENSIONS = new Set([
  '.ts', '.tsx', '.js', '.jsx', '.css', '.html', '.json', '.sql', '.md', '.env'
]);

function getFileTree(dir, prefix = '') {
  let output = '';
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  const filtered = entries.filter(entry => {
    if (entry.isDirectory()) return !IGNORED_DIRS.has(entry.name);
    return !IGNORED_FILES.has(entry.name);
  });

  filtered.forEach((entry, index) => {
    const isLast = index === filtered.length - 1;
    const connector = isLast ? '└── ' : '├── ';
    output += `${prefix}${connector}${entry.name}\n`;

    if (entry.isDirectory()) {
      const newPrefix = prefix + (isLast ? '    ' : '│   ');
      output += getFileTree(path.join(dir, entry.name), newPrefix);
    }
  });

  return output;
}

function getAllFiles(dir, fileList = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) {
        getAllFiles(fullPath, fileList);
      }
    } else {
      if (!IGNORED_FILES.has(entry.name)) {
        const ext = path.extname(entry.name).toLowerCase();
        if (ALLOWED_EXTENSIONS.has(ext) || entry.name.startsWith('.env')) {
          fileList.push(fullPath);
        }
      }
    }
  }

  return fileList;
}

function generateDump() {
  const rootDir = process.cwd();
  let dumpContent = '';

  dumpContent += '==============================================================================\n';
  dumpContent += 'PROJECT REPOSITORY DUMP: LEXIBRIDGE\n';
  dumpContent += `GENERATED AT: ${new Date().toISOString()}\n`;
  dumpContent += '==============================================================================\n\n';

  dumpContent += '------------------------------------------------------------------------------\n';
  dumpContent += 'DIRECTORY STRUCTURE\n';
  dumpContent += '------------------------------------------------------------------------------\n';
  dumpContent += `lexibridge/\n${getFileTree(rootDir)}\n\n`;

  const files = getAllFiles(rootDir);

  for (const filePath of files) {
    const relativePath = path.relative(rootDir, filePath).replace(/\\/g, '/');
    dumpContent += '==============================================================================\n';
    dumpContent += `FILE: ${relativePath}\n`;
    dumpContent += '==============================================================================\n';

    try {
      const content = fs.readFileSync(filePath, 'utf8');
      dumpContent += content + '\n\n';
    } catch (err) {
      dumpContent += `[ERROR READING FILE: ${err.message}]\n\n`;
    }
  }

  fs.writeFileSync(OUTPUT_FILE, dumpContent, 'utf8');
  console.log(`\n Project dump successfully generated: ${OUTPUT_FILE}`);
}

generateDump();