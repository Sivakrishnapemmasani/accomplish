import Jimp from 'jimp';

const inputPath = 'C:/Users/pemma/.gemini/antigravity/brain/838ff0fe-8896-43da-9424-a279637163a7/media__1779103417198.png';

async function checkImage() {
  const img = await Jimp.read(inputPath);
  
  const width = img.bitmap.width;
  const height = img.bitmap.height;
  
  console.log(`Image is ${width}x${height}`);
  
  // Check the color of the top-left pixel
  const topLeftColor = img.getPixelColor(0, 0);
  console.log(`Top-left pixel color (RGBA): ${Jimp.intToRGBA(topLeftColor).r}, ${Jimp.intToRGBA(topLeftColor).g}, ${Jimp.intToRGBA(topLeftColor).b}, ${Jimp.intToRGBA(topLeftColor).a}`);
  
  // Scan the middle row to find where the non-white/non-transparent pixels start
  const midY = Math.floor(height / 2);
  let startX = -1;
  let endX = -1;
  
  for (let x = 0; x < width; x++) {
    const color = img.getPixelColor(x, midY);
    const rgba = Jimp.intToRGBA(color);
    // If it's not white (r>250, g>250, b>250) and not transparent
    if ((rgba.r < 250 || rgba.g < 250 || rgba.b < 250) && rgba.a > 0) {
      if (startX === -1) startX = x;
      endX = x;
    }
  }
  
  console.log(`Actual icon horizontally spans from x=${startX} to x=${endX} (width: ${endX - startX + 1})`);
}

checkImage().catch(console.error);
