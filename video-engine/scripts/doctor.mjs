import fs from 'node:fs';
import path from 'node:path';
import { ENGINE_ROOT, findBinary, findBrowserExecutable, remotionBin } from './env.mjs';

const checks = [];
let ok = true;

function report(name, pass, detail) {
  checks.push({ name, pass, detail });
  if (!pass) ok = false;
  const tag = pass ? 'PASS' : 'FAIL';
  console.log(`  [${tag}] ${name.padEnd(20)} ${detail}`);
}

console.log('\n=== What If Video Engine — Doctor ===\n');

const nodeMajor = Number(process.versions.node.split('.')[0]);
report('Node.js', nodeMajor >= 18, `v${process.versions.node} (need >= 18)`);

const browser = findBrowserExecutable();
report('Browser', Boolean(browser), browser ? `${browser.path} (${browser.source})` : 'Not found (install Chrome/Edge or set CHROME_PATH)');

const ffmpeg = findBinary('ffmpeg');
report('FFmpeg', Boolean(ffmpeg), ffmpeg ? `${ffmpeg.path} (${ffmpeg.source})` : 'Not found in PATH (install FFmpeg)');

const ffprobe = findBinary('ffprobe');
report('FFprobe', Boolean(ffprobe), ffprobe ? `${ffprobe.path} (${ffprobe.source})` : 'Not found in PATH');

const remotion = remotionBin();
report('Remotion CLI', fs.existsSync(remotion), fs.existsSync(remotion) ? remotion : 'Run npm install inside video-engine/');

const fontPkgs = ['@fontsource/fraunces', '@fontsource/instrument-serif', '@fontsource/dm-sans'];
const missingFonts = fontPkgs.filter((pkg) => !fs.existsSync(path.join(ENGINE_ROOT, 'node_modules', ...pkg.split('/'))));
report('Offline Fonts', missingFonts.length === 0, missingFonts.length === 0 ? fontPkgs.join(', ') : `Missing: ${missingFonts.join(', ')}`);

console.log(`\nOverall: ${ok ? 'READY' : 'NEEDS SETUP'}\n`);
process.exit(ok ? 0 : 1);
