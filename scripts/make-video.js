// One narration track feeds both the podcast and YouTube.
// npm run make-video -- <audio> <picture> <out.mp4> [drawing...]   (needs ffmpeg)
// Drawings are the reveal: they share the last part of the audio, SECONDS each (default 5).
import { spawnSync } from 'node:child_process'

const [audio, picture, out, ...drawings] = process.argv.slice(2)
const fail = (m) => { console.error(m); process.exit(1) }
if (!out) fail('Usage: npm run make-video -- <audio> <picture> <out.mp4> [drawing...]')
const each = Number(process.env.SECONDS_PER_DRAWING || 5)
const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', audio], { encoding: 'utf8' })
const length = Number(probe.stdout)
if (!length) fail(`Cannot read the length of ${audio}`)
const first = length - each * drawings.length
if (first <= 0) fail('The audio is too short for that many drawings')

const pictures = [picture, ...drawings]
const inputs = pictures.flatMap((p, i) => ['-loop', '1', '-framerate', '2', '-t', String(i ? each : first), '-i', p])
const fit = 'scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p'
const filter = pictures.map((_, i) => `[${i}:v]${fit}[v${i}]`).join(';') +
  `;${pictures.map((_, i) => `[v${i}]`).join('')}concat=n=${pictures.length}:v=1:a=0[v]`
const r = spawnSync('ffmpeg', ['-y', ...inputs, '-i', audio, '-filter_complex', filter,
  '-map', '[v]', '-map', `${pictures.length}:a`,
  '-c:v', 'libx264', '-tune', 'stillimage', '-c:a', 'aac', '-b:a', '192k', '-shortest', out], { stdio: 'inherit' })
process.exit(r.status ?? 1)
