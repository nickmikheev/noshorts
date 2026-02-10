const fs = require('fs');
const path = require('path');
const { ZipFile } = require('./hide-shorts-on-youtube/node_modules/yazl');

// Read version from manifest
const manifest = JSON.parse(fs.readFileSync('hide-shorts-on-youtube/manifest.json', 'utf8'));
const version = manifest.version;
const outputFile = `_release/hide-shorts-on-youtube-${version}.zip`;

console.log(`Packaging hide-shorts-on-youtube v${version}...`);

// Ensure _release directory exists
const releaseDir = path.dirname(outputFile);
if (!fs.existsSync(releaseDir)) {
  fs.mkdirSync(releaseDir, { recursive: true });
}

// Remove existing zip file if it exists
if (fs.existsSync(outputFile)) {
  fs.unlinkSync(outputFile);
}

const zipfile = new ZipFile();
const output = fs.createWriteStream(outputFile);

zipfile.outputStream.pipe(output);

// Add manifest.json
zipfile.addFile('hide-shorts-on-youtube/manifest.json', 'manifest.json');

// Add content.js
zipfile.addFile('hide-shorts-on-youtube/content.js', 'content.js');

// Add popup files
zipfile.addFile('hide-shorts-on-youtube/popup/popup.html', 'popup/popup.html');
zipfile.addFile('hide-shorts-on-youtube/popup/popup.css', 'popup/popup.css');
zipfile.addFile('hide-shorts-on-youtube/popup/popup.js', 'popup/popup.js');

// Add icons
zipfile.addFile('hide-shorts-on-youtube/icons/icon-48.png', 'icons/icon-48.png');
zipfile.addFile('hide-shorts-on-youtube/icons/icon-96.png', 'icons/icon-96.png');

zipfile.end();

output.on('close', () => {
  console.log(`Created: ${outputFile}`);
  const stats = fs.statSync(outputFile);
  console.log(`Size: ${(stats.size / 1024).toFixed(2)} KB`);
});
