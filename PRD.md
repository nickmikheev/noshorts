# Product Requirements Document (PRD)

## Hide Shorts on YouTube - Firefox Extension

### Overview
A minimal Firefox extension that automatically hides YouTube Shorts content and other specified UI elements without any user configuration or interface.

### Target Website
- **Primary**: YouTube (www.youtube.com)

### Features

#### Core Functionality
- Automatically inject CSS rules on YouTube pages to hide specified elements
- Works immediately upon page load
- **Enable/Disable Control**: Toggle blocking on/off via extension popup
- **Rule Statistics**: Display trigger count for each blocking rule in popup UI

#### Elements to Hide
- YouTube Shorts sections (homepage, sidebar, channel pages)
- Additional divs identified by custom CSS selectors:
  - `ytd-reel-shelf-renderer` (Shorts shelf on homepage)
  - `ytd-rich-section-renderer` (Rich sections containing Shorts)
  - `[is-short]` attribute elements
  - Shorts navigation items in sidebar

#### Technical Specifications

**Manifest Version**: 3 (Modern Firefox API)

**Architecture**:
- Content script (`content.js`) that runs on YouTube pages
- CSS injection for element hiding
- Background service worker for state management and statistics
- Popup UI for toggle control and rule statistics

**Permissions Required**:
- `activeTab` (to inject content scripts)
- `storage` (to persist toggle state and statistics)
- Host permission for `*://www.youtube.com/*`

**Implementation Approach**:
```javascript
// content.js - runs on all YouTube pages
const hideSelectors = [
  'ytd-reel-shelf-renderer',
  'ytd-rich-section-renderer:has(ytd-reel-shelf-renderer)',
  '[is-short]',
  'a[href*="/shorts/"]'
];

const style = document.createElement('style');
style.textContent = hideSelectors.map(s => `${s} { display: none !important; }`).join('\n');
document.head.appendChild(style);
```

**Popup UI Features**:
- Toggle switch to enable/disable blocking globally
- List of all blocking rules with trigger counters
- Real-time statistics showing how many times each rule was matched
- Counters persist across browser sessions via storage API

### User Experience

#### Installation Flow
1. User installs extension from Firefox Add-ons
2. Extension activates immediately
3. No configuration required - works out of the box
4. YouTube Shorts are hidden on next page visit
5. Optional: User can access popup via toolbar icon to view statistics

#### Behavior
- Extension runs on all YouTube pages
- Elements are hidden via CSS (immediate, no flicker)
- Extension toolbar icon provides access to popup UI
- Clicking icon opens control panel with toggle and statistics
- Toggle allows temporary disable/enable of blocking
- Rule counters increment each time an element is matched

### Browser Compatibility
- **Minimum Firefox Version**: 109+ (supports Manifest V3)
- **Tested On**: Latest stable Firefox release

### Security & Privacy
- No data collection
- No external network requests
- No storage of user data
- Open source code for transparency

### Success Criteria
- [ ] Shorts sections hidden on YouTube homepage
- [ ] Shorts hidden in sidebar navigation
- [ ] Shorts hidden on channel pages
- [ ] Popup UI provides enable/disable toggle
- [ ] Popup UI displays trigger count for each rule
- [ ] Statistics persist across browser sessions
- [ ] No performance impact on page load
- [ ] Extension works immediately after installation

---

### Future Considerations (Out of Scope)
- User customization of hidden elements (add/remove rules)
- Support for other websites
- Analytics or telemetry
- Settings sync across devices
- Reset statistics button

### Appendix: File Structure
```
hide-shorts-on-youtube/
├── manifest.json
├── background.js
├── content.js
├── popup.html
├── popup.js
├── popup.css
└── icons/
    ├── icon-48.png
    └── icon-96.png
```
