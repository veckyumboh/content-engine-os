import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { ENGINE_ROOT, REPO_ROOT, findBinary, findBrowserExecutable, parseArgs, remotionBin } from './env.mjs';

function runRemotion(args) {
  const res = spawnSync(process.execPath, [remotionBin(), ...args], {
    cwd: ENGINE_ROOT,
    stdio: 'inherit',
  });
  if (res.status !== 0) {
    process.exit(res.status || 1);
  }
}

function main() {
  const { positionals, flags } = parseArgs(process.argv.slice(2));
  const compId = positionals[0];
  const slug = positionals[1] || (compId ? compId.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase() : '');

  if (!compId) {
    console.error('Usage: npm run qa -- <CompositionId> [slug] [--frames 60,240,540,900,1140,1380]');
    process.exit(2);
  }

  const browser = findBrowserExecutable();
  if (!browser) {
    console.error('Chrome/Edge not found. Run `npm run doctor` for details.');
    process.exit(1);
  }
  const ffmpeg = findBinary('ffmpeg');
  if (!ffmpeg) {
    console.error('FFmpeg not found in PATH. Run `npm run doctor` for details.');
    process.exit(1);
  }

  // Derive 6 evenly spaced frames from timings JSON if available, else default checkpoints
  let frames = [90, 300, 600, 900, 1150, 1380];
  if (flags.frames) {
    frames = String(flags.frames).split(',').map((n) => Math.max(0, Number(n.trim())));
  } else {
    const timingsPath = path.join(ENGINE_ROOT, 'src', 'episodes', `${slug}.timings.json`);
    if (fs.existsSync(timingsPath)) {
      const timings = JSON.parse(fs.readFileSync(timingsPath, 'utf8'));
      const totalFrames = Math.max(60, Math.ceil((timings.durationSec + 0.5) * 30));
      const ratios = [0.08, 0.24, 0.44, 0.62, 0.78, 0.92];
      frames = ratios.map((r) => Math.round(totalFrames * r));
    }
  }

  const qaDir = path.join(REPO_ROOT, 'tasks', 'what-if', slug, 'qa-stills');
  fs.mkdirSync(qaDir, { recursive: true });

  console.log(`\n=== What If Fast QA (${compId}) ===`);
  console.log(`Browser : ${browser.path}`);
  console.log(`Frames  : ${frames.join(', ')}\n`);

  frames.forEach((f, idx) => {
    const outFile = path.join(qaDir, `still-${String(idx + 1).padStart(2, '0')}.png`);
    runRemotion([
      'still',
      compId,
      outFile,
      `--frame=${f}`,
      `--browser-executable=${browser.path}`,
    ]);
  });

  const sheetPath = path.join(REPO_ROOT, 'tasks', 'what-if', slug, 'qa-sheet.png');
  execFileSync(
    ffmpeg.path,
    [
      '-y', '-loglevel', 'error',
      '-i', path.join(qaDir, 'still-%02d.png'),
      '-filter_complex', 'scale=360:640,tile=3x2:padding=12:margin=12:color=0x0d0e11',
      sheetPath,
    ],
    { stdio: 'inherit' },
  );

  console.log(`\nQA Contact Sheet ready -> ${sheetPath}\n`);
}

main();
