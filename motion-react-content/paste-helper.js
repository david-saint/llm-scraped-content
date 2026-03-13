#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Define all files starting from index 15
const FILES = [
  // 4. motion-values/ (8 files: 15-22)
  { index: 15, folder: '4. motion-values', file: 'overview.md' },
  { index: 16, folder: '4. motion-values', file: 'useMotionTemplate.md' },
  { index: 17, folder: '4. motion-values', file: 'useMotionValueEvent.md' },
  { index: 18, folder: '4. motion-values', file: 'useScroll.md' },
  { index: 19, folder: '4. motion-values', file: 'useSpring.md' },
  { index: 20, folder: '4. motion-values', file: 'useTime.md' },
  { index: 21, folder: '4. motion-values', file: 'useTransform.md' },
  { index: 22, folder: '4. motion-values', file: 'useVelocity.md' },

  // 5. hooks/ (6 files: 23-28)
  { index: 23, folder: '5. hooks', file: 'useAnimate.md' },
  { index: 24, folder: '5. hooks', file: 'useAnimationFrame.md' },
  { index: 25, folder: '5. hooks', file: 'useDragControls.md' },
  { index: 26, folder: '5. hooks', file: 'useInView.md' },
  { index: 27, folder: '5. hooks', file: 'usePageInView.md' },
  { index: 28, folder: '5. hooks', file: 'useReducedMotion.md' },

  // 6. integrations/ (5 files: 29-33)
  { index: 29, folder: '6. integrations', file: 'framer.md' },
  { index: 30, folder: '6. integrations', file: 'figma.md' },
  { index: 31, folder: '6. integrations', file: 'tailwind-css.md' },
  { index: 32, folder: '6. integrations', file: 'base-ui.md' },
  { index: 33, folder: '6. integrations', file: 'radix.md' },

  // 7. guides/ (4 files: 34-37)
  { index: 34, folder: '7. guides', file: 'installation.md' },
  { index: 35, folder: '7. guides', file: 'upgrade-guide.md' },
  { index: 36, folder: '7. guides', file: 'accessibility.md' },
  { index: 37, folder: '7. guides', file: 'reduce-bundle-size.md' },
];

const BASE_DIR = __dirname;

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function getFileName(entry) {
  return `${entry.index}-${entry.file}`;
}

function getFilePath(entry) {
  return path.join(BASE_DIR, entry.folder, getFileName(entry));
}

function clearScreen() {
  process.stdout.write('\x1Bc');
}

async function collectInput() {
  return new Promise((resolve) => {
    // Reopen terminal for reading (allows multiple reads after Ctrl+D)
    const ttyStream = fs.createReadStream('/dev/tty', { encoding: 'utf8' });

    const rl = readline.createInterface({
      input: ttyStream,
      output: process.stdout,
      terminal: false
    });

    let content = '';

    rl.on('line', (line) => {
      content += line + '\n';
    });

    rl.on('close', () => {
      ttyStream.destroy();
      resolve(content.trimEnd());
    });
  });
}

async function processFile(entry) {
  const filePath = getFilePath(entry);
  const folderPath = path.join(BASE_DIR, entry.folder);
  const fileName = getFileName(entry);

  clearScreen();
  console.log('='.repeat(60));
  console.log(`[${entry.index}/37] ${entry.folder}/${fileName}`);
  console.log('='.repeat(60));
  console.log('\nPaste content, then press Ctrl+D on a new line to save\n');

  if (fs.existsSync(filePath)) {
    console.log('File already exists. Skipping in 2 seconds...');
    await new Promise(r => setTimeout(r, 2000));
    return { saved: false, skipped: true };
  }

  const content = await collectInput();

  if (!content.trim()) {
    console.log('\nNo content provided. Stopping.');
    return { saved: false, skipped: false, stop: true };
  }

  ensureDir(folderPath);
  fs.writeFileSync(filePath, content + '\n', 'utf8');
  console.log(`\n✓ Saved: ${entry.folder}/${fileName}`);

  return { saved: true };
}

async function main() {
  const startIndex = parseInt(process.argv[2], 10) || 16;

  const filesToProcess = FILES.filter(f => f.index >= startIndex);

  if (filesToProcess.length === 0) {
    console.log('All files have been processed!');
    return;
  }

  for (const entry of filesToProcess) {
    const result = await processFile(entry);

    if (result.stop) {
      console.log(`\nResume with: node paste-helper.js ${entry.index}`);
      break;
    }

    if (result.saved) {
      // Brief pause to show success message
      await new Promise(r => setTimeout(r, 1000));
    }
  }

  // Check if we finished all files
  const lastProcessed = filesToProcess[filesToProcess.length - 1];
  if (lastProcessed && lastProcessed.index === 37) {
    clearScreen();
    console.log('='.repeat(60));
    console.log('  All files have been processed!');
    console.log('='.repeat(60));
  }
}

main().catch(console.error);
