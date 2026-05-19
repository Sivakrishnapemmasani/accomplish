import { writeFileSync } from 'fs';
import Jimp from 'jimp';
import pngToIco from 'png-to-ico';

const inputPath = 'C:/Users/pemma/.gemini/antigravity/brain/838ff0fe-8896-43da-9424-a279637163a7/media__1779103417198.png';

async function generateIcons() {
  console.log('Loading image...');
  const img = await Jimp.read(inputPath);
  
  // The image is 1024x360 with a white background. The icon is in the center.
  // We crop a 360x360 square from the middle (X starts at 332).
  console.log('Cropping the center 360x360 square...');
  img.crop(332, 0, 360, 360);
  
  // Make the exact white background color (255, 255, 253) transparent
  img.scan(0, 0, img.bitmap.width, img.bitmap.height, function(x, y, idx) {
    const r = this.bitmap.data[idx + 0];
    const g = this.bitmap.data[idx + 1];
    const b = this.bitmap.data[idx + 2];
    if (r >= 250 && g >= 250 && b >= 250) {
      this.bitmap.data[idx + 3] = 0; // Alpha = 0
    }
  });
  
  console.log('Saving PNGs...');
  await img.writeAsync('apps/web/public/assets/accomplish-icon.png');
  await img.writeAsync('apps/web/public/assets/accomplish-favicon.png');
  await img.writeAsync('apps/desktop/resources/icon.png');
  
  // Re-read for ICO to ensure buffer is correct
  const icoImg = await Jimp.read('apps/desktop/resources/icon.png');
  
  console.log('Generating ICO...');
  const buf = await icoImg.getBufferAsync(Jimp.MIME_PNG);
  const ico = await pngToIco(buf);
  writeFileSync('apps/desktop/resources/icon.ico', ico);
  
  console.log('Done!');
}

generateIcons().catch(console.error);
