import sharp from 'sharp';
import { readdirSync, statSync } from 'fs';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const publicImagesDir = join(__dirname, '..', 'public', 'images');

async function convertToWebP(filePath, quality = 80) {
  const ext = extname(filePath).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) return null;

  const webpPath = filePath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  const originalStat = statSync(filePath);

  await sharp(filePath)
    .webp({ quality })
    .toFile(webpPath);

  const newStat = statSync(webpPath);
  const savings = ((originalStat.size - newStat.size) / originalStat.size * 100).toFixed(1);
  const origMB = (originalStat.size / 1024 / 1024).toFixed(2);
  const newKB = (newStat.size / 1024).toFixed(0);
  
  console.log(`✅ ${basename(filePath)}`);
  console.log(`   ${origMB} MB → ${newKB} KB (hemat ${savings}%)`);
  return webpPath;
}

async function processDirectory(dir) {
  const entries = readdirSync(dir);
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      await processDirectory(fullPath);
    } else {
      await convertToWebP(fullPath);
    }
  }
}

console.log('🚀 Mulai konversi gambar ke WebP...\n');
await processDirectory(publicImagesDir);
console.log('\n✨ Selesai! Semua gambar sudah dikonversi ke WebP.');
