/**
 * Hide Shorts on YouTube - Content Script
 * Automatically hides YouTube Shorts content
 */

(function() {
  'use strict';

  let isEnabled = true;
  let stats = {};
  let initialized = false;

  // CSS selectors for elements to hide
  const hideSelectors = [
    // Shorts shelf on homepage
    { selector: 'ytd-reel-shelf-renderer', key: 'ytd-reel-shelf-renderer' },
    // Rich sections containing Shorts
    { selector: 'ytd-rich-section-renderer:has(ytd-reel-shelf-renderer)', key: 'ytd-rich-section-renderer' },
    // Rich shelf renderer with is-shorts attribute
    { selector: 'ytd-rich-shelf-renderer[is-shorts]', key: 'ytd-rich-shelf-renderer' },
    // Elements marked as shorts
    { selector: '[is-short]', key: '[is-short]' },
    // Shorts links
    { selector: 'a[href*="/shorts/"]', key: 'a[href*="/shorts/"]' },
    // Sidebar navigation to Shorts
    { selector: '#endpoint[title="Shorts"]', key: '#endpoint[title="Shorts"]' },
    // Alternative Shorts selectors
    { selector: 'ytd-guide-entry-renderer:has(a[href="/shorts"])', key: 'ytd-guide-entry-renderer' },
    { selector: 'ytd-mini-guide-entry-renderer:has(a[href="/shorts"])', key: 'ytd-mini-guide-entry-renderer' },
    // Shorts tab on channel pages
    { selector: 'tp-yt-paper-tab:has(a[href*="/shorts"])', key: 'tp-yt-paper-tab' },
    // Shorts section in search results
    { selector: 'ytd-video-renderer:has(a[href*="/shorts/"])', key: 'ytd-video-renderer' }
  ];

  // Initialize stats from storage
  async function loadSettings() {
    const result = await chrome.storage.local.get(['enabled', 'stats']);
    isEnabled = result.enabled !== false;
    stats = result.stats || {};
    initialized = true;
    
    if (isEnabled) {
      injectStyles();
      startCounting();
    }
  }

  // Save stats to storage
  async function saveStats() {
    await chrome.storage.local.set({ stats });
  }

  // Create style element
  function injectStyles() {
    const styleId = 'hide-shorts-on-youtube-styles';
    
    // Check if already injected
    if (document.getElementById(styleId)) {
      return;
    }

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = hideSelectors
      .map(({ selector }) => `${selector} { display: none !important; }`)
      .join('\n');
    
    // Try to inject into head, or wait for it to be available
    if (document.head) {
      document.head.appendChild(style);
    } else {
      // If head doesn't exist yet, wait for it
      const observer = new MutationObserver((mutations, obs) => {
        if (document.head) {
          document.head.appendChild(style);
          obs.disconnect();
        }
      });
      observer.observe(document.documentElement, { childList: true });
    }
  }

  // Remove style element
  function removeStyles() {
    const style = document.getElementById('hide-shorts-on-youtube-styles');
    if (style) {
      style.remove();
    }
  }

  // Start counting hidden elements
  function startCounting() {
    // Count existing elements
    countElements();

    // Watch for new elements
    setupCountingObserver();
  }

  // Count elements for each selector
  function countElements() {
    if (!isEnabled) return;

    let statsChanged = false;

    hideSelectors.forEach(({ selector, key }) => {
      try {
        const elements = document.querySelectorAll(selector);
        const count = elements.length;
        
        if (count > 0) {
          stats[key] = (stats[key] || 0) + count;
          statsChanged = true;
        }
      } catch (e) {
        // Invalid selector or other error
      }
    });

    if (statsChanged) {
      saveStats();
    }
  }

  // Setup observer to count new elements as they appear
  let countingObserver = null;

  function setupCountingObserver() {
    if (countingObserver) return;

    countingObserver = new MutationObserver((mutations) => {
      if (!isEnabled) return;

      let shouldCount = false;
      
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length > 0) {
          shouldCount = true;
        }
      });

      if (shouldCount) {
        // Debounce counting
        clearTimeout(window.countingTimeout);
        window.countingTimeout = setTimeout(countElements, 100);
      }

      // Re-inject styles if they were removed
      if (isEnabled && !document.getElementById('hide-shorts-on-youtube-styles')) {
        injectStyles();
      }
    });

    countingObserver.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }

  // Handle messages from popup
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'TOGGLE_ENABLED') {
      isEnabled = message.enabled;
      if (isEnabled) {
        injectStyles();
        startCounting();
      } else {
        removeStyles();
      }
      sendResponse({ success: true });
    } else if (message.type === 'RESET_STATS') {
      stats = {};
      saveStats();
      sendResponse({ success: true });
    }
    return true;
  });

  // Initialize
  loadSettings();
})();
