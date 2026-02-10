const fs = require('fs');
const PNG = require('pngjs').PNG;

function createIcon(size, filename) {
  const png = new PNG({
    width: size,
    height: size,
    filterType: -1
  });

  // Fill with red background (RGB: 255, 0, 0)
  for (let y = 0; y < png.height; y++) {
    for (let x = 0; x < png.width; x++) {
      const idx = (png.width * y + x) << 2;
      
      // Red background
      png.data[idx] = 255;     // R
      png.data[idx + 1] = 0;   // G
      png.data[idx + 2] = 0;   // B
      png.data[idx + 3] = 255; // A (fully opaque)
      
      // White square in the middle (40% padding)
      const padding = Math.floor(size * 0.2);
      if (x >= padding && x < size - padding && y >= padding && y < size - padding) {
        png.data[idx] = 255;     // R
        png.data[idx + 1] = 255; // G
        png.data[idx + 2] = 255; // B
      }
    }
  }

  const buffer = PNG.sync.write(png);
  fs.writeFileSync(filename, buffer);
  console.log(`Created ${filename}`);
}

// Create icons
createIcon(48, 'icons/icon-48.png');
createIcon(96, 'icons/icon-96.png');

console.log('All icons created successfully!');
