import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const sourceDirectories = ['app', 'components', 'assets', 'scripts'];
const checkedExtensions = new Set(['.ts', '.tsx', '.js', '.mjs', '.css']);

function collectFiles(directory) {
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  return entries.flatMap(entry => {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) return collectFiles(target);
    return checkedExtensions.has(path.extname(entry.name)) ? [target] : [];
  });
}

test('projekt nie zawiera pionowych animacji ani blokujacych przejsc widokow', () => {
  const forbidden = [
    /translateY\s*\(/,
    /(?:^|[\s"'`])-?translate-y-/,
    /\byPercent\s*:/,
    /(?<![\p{L}\p{N}_])y\s*:/u,
    /\.rotation\.y\s*=/,
    /\.position\.y\s*=/,
    /\bscaleY\s*:/,
    /scale-y-/,
    /<AnimatePresence/,
    /\bexit\s*=/,
    /mode=["']wait["']/,
    /delayChildren|staggerChildren/,
    /static-page-curtain|data-page-transition|navigateWithCurtain/,
  ];

  const failures = [];
  for (const directory of sourceDirectories) {
    const absoluteDirectory = path.join(root, directory);
    for (const file of collectFiles(absoluteDirectory)) {
      const source = fs.readFileSync(file, 'utf8');
      for (const pattern of forbidden) {
        if (pattern.test(source)) failures.push(`${path.relative(root, file)}: ${pattern}`);
      }
    }
  }

  assert.deepEqual(failures, []);
});
