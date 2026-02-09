const fs = require('fs');
const path = require('path');
const { ZipFile } = require('./youtube-ui-cleaner/node_modules/yazl');

// Read version from manifest
const manifest = JSON.parse(fs.readFileSync('youtube-ui-cleaner/manifest.json', 'utf8'));
const version = manifest.version;
const outputFile = `_release/youtube-ui-cleaner-${version}.zip`;

console.log(`Packaging youtube-ui-cleaner v${version}...`);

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
zipfile.addFile('youtube-ui-cleaner/manifest.json', 'manifest.json');

// Add content.js
zipfile.addFile('youtube-ui-cleaner/content.js', 'content.js');

// Add popup files
zipfile.addFile('youtube-ui-cleaner/popup/popup.html', 'popup/popup.html');
zipfile.addFile('youtube-ui-cleaner/popup/popup.css', 'popup/popup.css');
zipfile.addFile('youtube-ui-cleaner/popup/popup.js', 'popup/popup.js');

// Add icons
zipfile.addFile('youtube-ui-cleaner/icons/icon-48.png', 'icons/icon-48.png');
zipfile.addFile('youtube-ui-cleaner/icons/icon-96.png', 'icons/icon-96.png');

zipfile.end();

output.on('close', () => {
  console.log(`Created: ${outputFile}`);
  const stats = fs.statSync(outputFile);
  console.log(`Size: ${(stats.size / 1024).toFixed(2)} KB`);
});
