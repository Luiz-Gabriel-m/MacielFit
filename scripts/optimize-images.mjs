import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, 'src', 'assets');
const PUBLIC_IMAGES_DIR = path.join(ROOT, 'public', 'images');

const TARGETS = [
  { input: 'gym-hero.jpg', output: 'gym-hero.webp', width: 1280, height: 720, quality: 78 },
  { input: 'gym-musculacao.jpg', output: 'gym-musculacao.webp', width: 960, height: 720, quality: 80 },
  { input: 'gym-cardio.jpg', output: 'gym-cardio.webp', width: 960, height: 720, quality: 80 },
  { input: 'gym-studio.jpg', output: 'gym-studio.webp', width: 960, height: 720, quality: 80 },
  { input: 'gym-runners.jpg', output: 'gym-runners.webp', width: 960, height: 720, quality: 80 },
];

async function run() {
  let beforeBytes = 0;
  let afterBytes = 0;

  for (const item of TARGETS) {
    const srcPath = path.join(ASSETS_DIR, item.input);
    const outPath = path.join(ASSETS_DIR, item.output);

    try {
      const statBefore = await fs.stat(srcPath);
      beforeBytes += statBefore.size;

      await sharp(srcPath)
        .resize(item.width, item.height, { fit: 'cover', position: 'center' })
        .webp({ quality: item.quality, effort: 5 })
        .toFile(outPath);

      const statAfter = await fs.stat(outPath);
      afterBytes += statAfter.size;

      console.log(
        `${item.input} (${(statBefore.size / 1024).toFixed(1)} KB) -> ${item.output} (${(statAfter.size / 1024).toFixed(1)} KB)`
      );
    } catch (err) {
      console.error(`Failed converting ${item.input}:`, err.message);
      process.exitCode = 1;
    }
  }

  // Generate 1200x630 Open Graph preview card image for WhatsApp, Meta & Twitter
  await fs.mkdir(PUBLIC_IMAGES_DIR, { recursive: true });
  const ogSource = path.join(ASSETS_DIR, 'gym-hero.jpg');
  const ogOut = path.join(PUBLIC_IMAGES_DIR, 'og-macielfit.jpg');
  await sharp(ogSource)
    .resize(1200, 630, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(ogOut);

  const ogStat = await fs.stat(ogOut);
  console.log(`Generated public/images/og-macielfit.jpg (${(ogStat.size / 1024).toFixed(1)} KB)`);

  // Also optimize public/images/logo.png to WebP alternative while keeping PNG for favicon compatibility
  const logoPng = path.join(PUBLIC_IMAGES_DIR, 'logo.png');
  const logoWebp = path.join(PUBLIC_IMAGES_DIR, 'logo.webp');
  await sharp(logoPng).resize(192, 192, { fit: 'contain' }).webp({ quality: 86 }).toFile(logoWebp);

  const savedPct = beforeBytes > 0 ? (((beforeBytes - afterBytes) / beforeBytes) * 100).toFixed(1) : '0';
  console.log(
    `Total media savings: ${(beforeBytes / 1024).toFixed(1)} KB -> ${(afterBytes / 1024).toFixed(1)} KB (-${savedPct}%)`
  );
}

run();
