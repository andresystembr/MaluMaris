const https = require('https');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const OUTPUT = path.join(__dirname, 'narration.mp3');
const TMP = path.join(__dirname, '.tmp-tts');

const segments = [
  { text: 'Seu Voto!', pitch: 1.08, speed: 1.05, pause: 400 },
  { text: 'Escolha seu lado no espectro político.', pitch: 1.02, speed: 0.95, pause: 300 },
  { text: 'Doe via Pix.', pitch: 1.05, speed: 1.0, pause: 200 },
  { text: 'Cada real é um voto!', pitch: 1.1, speed: 1.05, pause: 400 },
  { text: 'Qual espectro vai dominar?', pitch: 1.06, speed: 0.92, pause: 300 },
  { text: 'Acesse seuvoto ponto digital!', pitch: 1.04, speed: 1.0, pause: 0 },
];

function downloadTTS(text) {
  return new Promise((resolve, reject) => {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=pt-BR&q=${encodeURIComponent(text)}`;
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode === 302 || res.statusCode === 301) {
        https.get(res.headers.location, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res2) => {
          const chunks = [];
          res2.on('data', c => chunks.push(c));
          res2.on('end', () => resolve(Buffer.concat(chunks)));
          res2.on('error', reject);
        }).on('error', reject);
        return;
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
      res.on('error', reject);
    }).on('error', reject);
  });
}

async function generate() {
  if (!fs.existsSync(TMP)) fs.mkdirSync(TMP, { recursive: true });

  const processedFiles = [];

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    console.log(`Generating segment ${i + 1}/${segments.length}: "${seg.text}"`);

    const rawFile = path.join(TMP, `raw_${i}.mp3`);
    const procFile = path.join(TMP, `proc_${i}.mp3`);

    const audio = await downloadTTS(seg.text);
    fs.writeFileSync(rawFile, audio);

    const sampleRate = Math.round(24000 * seg.pitch);
    const tempo = seg.speed;

    execSync(`ffmpeg -y -i "${rawFile}" -af "asetrate=${sampleRate},aresample=24000,atempo=${tempo},aecho=0.8:0.75:30:0.3" -ar 24000 -ac 1 "${procFile}" 2>/dev/null`);

    processedFiles.push(procFile);

    if (seg.pause > 0) {
      const silFile = path.join(TMP, `sil_${i}.mp3`);
      const silDur = seg.pause / 1000;
      execSync(`ffmpeg -y -f lavfi -i anullsrc=r=24000:cl=mono -t ${silDur} -c:a libmp3lame "${silFile}" 2>/dev/null`);
      processedFiles.push(silFile);
    }
  }

  const listFile = path.join(TMP, 'concat.txt');
  const listContent = processedFiles.map(f => `file '${f}'`).join('\n');
  fs.writeFileSync(listFile, listContent);

  execSync(`ffmpeg -y -f concat -safe 0 -i "${listFile}" -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 24000 -ac 1 "${OUTPUT}" 2>/dev/null`);

  const size = fs.statSync(OUTPUT).size;
  console.log(`Saved ${OUTPUT} (${(size / 1024).toFixed(0)}KB)`);

  fs.rmSync(TMP, { recursive: true, force: true });
}

generate().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
