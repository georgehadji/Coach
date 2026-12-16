// Renders scripts/og.html to public/og.jpg (Greek) and public/og-en.jpg with headless Chrome, then compresses with sharp.
// Run: node scripts/og.mjs  (set CHROME to the browser binary if it is not in the default place)
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { rmSync } from 'node:fs';
import sharp from 'sharp';

const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const page = pathToFileURL(resolve('scripts/og.html')).href;
for (const [query, out] of [['', 'public/og'], ['?lang=en', 'public/og-en']]) {
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=3000',
    `--screenshot=${resolve(out + '.png')}`, page + query,
  ], { stdio: 'ignore' });
  await sharp(out + '.png').jpeg({ quality: 86, mozjpeg: true }).toFile(out + '.jpg');
  rmSync(out + '.png');
  console.log('wrote', out + '.jpg');
}
