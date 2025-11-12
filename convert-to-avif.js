const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function convertToAvif() {
  const images = [
    { input: 'public/optimized/17.webp', output: 'public/optimized/17.avif' },
    { input: 'public/optimized/10.webp', output: 'public/optimized/10.avif' },
  ];

  for (const img of images) {
    try {
      const info = await sharp(img.input)
        .avif({ quality: 70, effort: 6 })
        .toFile(img.output);

      const inputSize = fs.statSync(img.input).size;
      const outputSize = info.size;
      const reduction = ((1 - outputSize / inputSize) * 100).toFixed(2);

      console.log(`✓ ${path.basename(img.input)} -> ${path.basename(img.output)}`);
      console.log(`  Input: ${(inputSize / 1024).toFixed(2)}KB`);
      console.log(`  Output: ${(outputSize / 1024).toFixed(2)}KB`);
      console.log(`  Reduction: ${reduction}%\n`);
    } catch (error) {
      console.error(`✗ Failed to convert ${img.input}:`, error.message);
    }
  }
}

convertToAvif();
