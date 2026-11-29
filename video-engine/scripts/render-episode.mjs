import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { ENGINE_ROOT, REPO_ROOT, findBinary, findBrowserExecutable, parseArgs, remotionBin } from './env.mjs';

function main() {
  const { positionals, flags } = parseArgs(process.argv.slice(2));
  const compId = positionals[0];
  const slug = positionals[1] || (compId ? compId.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase() : '');

  if (!compId) {
    console.error('Usage: npm run render:episode -- <CompositionId> [slug] [--no-verify]');
    process.exit(2);
  }

  const browser = findBrowserExecutable();
  if (!browser) {
    console.error('Chrome/Edge not found. Run `npm run doctor` for details.');
    process.exit(1);
  }

  const outDir = path.join(REPO_ROOT, 'hasil', 'what-if', slug);
  const taskDir = path.join(REPO_ROOT, 'tasks', 'what-if', slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(taskDir, { recursive: true });

  const outMp4 = flags.out ? path.resolve(flags.out) : path.join(outDir, 'video.mp4');

  console.log(`\n=== What If Render (${compId}) ===`);
  console.log(`Browser : ${browser.path}`);
  console.log(`Output  : ${outMp4}\n`);

  const res = spawnSync(
    process.execPath,
    [remotionBin(), 'render', compId, outMp4, `--browser-executable=${browser.path}`],
    {
      cwd: ENGINE_ROOT,
      stdio: 'inherit',
    },
  );
  if (res.status !== 0) {
    process.exit(res.status || 1);
  }

  const ffprobe = findBinary('ffprobe');
  let durationSec = 30;
  if (ffprobe) {
    const probeOut = execFileSync(
      ffprobe.path,
      [
        '-v', 'error',
        '-show_entries', 'stream=codec_type,codec_name,width,height,r_frame_rate,duration',
        '-of', 'default=noprint_wrappers=1',
        outMp4,
      ],
      { encoding: 'utf8' },
    );
    console.log('\n--- FFprobe Verification ---');
    console.log(probeOut.trim());
    const m = probeOut.match(/duration=([\d.]+)/);
    if (m) durationSec = Number(m[1]);
  }

  const ffmpeg = findBinary('ffmpeg');
  if (ffmpeg && !flags['no-verify']) {
    const verifyPath = path.join(taskDir, 'verify-sheet.png');
    const step = Math.max(0.5, durationSec / 6);
    execFileSync(
      ffmpeg.path,
      [
        '-y', '-loglevel', 'error',
        '-i', outMp4,
        '-vf', `fps=1/${step.toFixed(4)},scale=360:640,tile=3x2:padding=12:margin=12:color=0x0d0e11`,
        '-frames:v', '1',
        verifyPath,
      ],
      { stdio: 'inherit' },
    );
    console.log(`\nVerify sheet -> ${verifyPath}`);
  }

  console.log(`\nDone -> ${outMp4}\n`);
}

main();
