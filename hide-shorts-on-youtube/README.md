# Hide Shorts on YouTube

A minimal Firefox extension that automatically hides YouTube Shorts content without any configuration required.

## Features

- **Automatic hiding**: Instantly hides YouTube Shorts on page load
- **No configuration**: Works immediately after installation
- **Enable/Disable Toggle**: Control blocking via popup UI
- **Rule Statistics**: View trigger counts for each blocking rule
- **Lightweight**: Minimal impact on browser performance
- **Privacy-focused**: No data collection, no external requests

## What Gets Hidden

- Shorts shelf on YouTube homepage
- Shorts in sidebar navigation
- Shorts tab on channel pages
- Shorts in search results
- All links to `/shorts/` URLs

## Installation

### From Source (Developer Mode)

1. Download or clone this repository
2. Open Firefox and navigate to `about:debugging`
3. Click "This Firefox" → "Load Temporary Add-on"
4. Select the `manifest.json` file from the `hide-shorts-on-youtube` folder

### From Firefox Add-ons (Coming Soon)

The extension will be available on the Firefox Add-ons marketplace.

## How It Works

The extension injects CSS rules into YouTube pages to hide elements containing Shorts content. It uses:

- CSS selectors to target Shorts-specific elements
- MutationObserver to handle YouTube's dynamic (SPA) navigation
- No JavaScript manipulation of DOM elements

## Popup UI

Click the extension icon in the toolbar to access:

- **Toggle Switch**: Enable or disable Shorts blocking
- **Rule Statistics**: See how many times each blocking rule was triggered
- **Real-time Counters**: Statistics persist across browser sessions

## Technical Details

- **Manifest Version**: 3 (Modern Firefox API)
- **Permissions**: `activeTab`, `storage`, and YouTube host permission
- **Content Script**: Runs on all YouTube pages
- **Background Script**: Service worker for state management
- **Popup UI**: Toggle control and rule statistics
- **File Size**: ~2KB (excluding icons)

## Browser Compatibility

- Firefox 109+ (Manifest V3 support required)

## Privacy

This extension does not collect, store, or transmit any user data. See [PRIVACY.md](PRIVACY.md) for details.

## Development

### Project Structure

```
hide-shorts-on-youtube/
├── manifest.json      # Extension manifest
├── background.js      # Service worker for state management
├── content.js         # Content script with hiding logic
├── popup.html         # Popup UI (toggle & statistics)
├── popup.js           # Popup UI logic
├── popup.css          # Popup UI styles
├── icons/             # Extension icons
│   ├── icon-48.png
│   └── icon-96.png
├── create-icons.js    # Icon generation script
├── create-zip.js      # Packaging script
├── package.sh         # Alternative packaging script
└── PRIVACY.md         # Privacy policy
```

### Building

```bash
node create-zip.js
```

This creates `hide-shorts-on-youtube-1.0.0.zip` ready for submission to Firefox Add-ons.

## License

MIT License - Feel free to use, modify, and distribute.

## Contributing

Contributions are welcome! Please ensure any changes maintain the extension's minimalist philosophy.

## Support

For issues or questions, please open an issue on the project repository.
