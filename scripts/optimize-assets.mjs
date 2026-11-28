// Optimize oversized public images in-place using sharp so initial page load
// and reveal stay lightweight while keeping 2x Retina sharpness.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();

async function optimizePng(relPath, { width, height, palette = true, quality = 92 }) {
  const fullPath = path.join(ROOT, relPath);
  const input = await fs.readFile(fullPath);
  const meta = await sharp(input).metadata();

  // Guard against re-compressing an already-optimized file unnecessarily
  if (meta.format === 'png' && meta.width <= width && input.length < 150_000) {
    console.log(`SKIP ${relPath}: already optimized (${meta.width}x${meta.height}, ${input.length} B)`);
    return;
  }

  let pipeline = sharp(input).resize(width, height ?? null, {
    fit: height ? 'cover' : 'inside',
    withoutEnlargement: true,
  });

  pipeline = pipeline.png({
    palette,
    quality,
    compressionLevel: 9,
    effort: 10,
  });

  const output = await pipeline.toBuffer();
  await fs.writeFile(fullPath, output);
  const outMeta = await sharp(output).metadata();
  console.log(
    `OK   ${relPath}: ${input.length} B (${meta.format} ${meta.width}x${meta.height}) -> ${output.length} B (${outMeta.format} ${outMeta.width}x${outMeta.height})`
  );
}

await optimizePng('public/assets/bismillah.png', { width: 520, quality: 92 });
await optimizePng('public/assets/seal.png', { width: 180, height: 180, quality: 95 });
