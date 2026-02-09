document.addEventListener('DOMContentLoaded', async () => {
  const toggle = document.getElementById('enabled-toggle');
  const statusText = document.getElementById('status-text');
  const statsList = document.getElementById('stats-list');
  const totalCountEl = document.getElementById('total-count');
  const resetBtn = document.getElementById('reset-btn');

  const ruleNames = {
    'ytd-reel-shelf-renderer': 'Shorts Shelf',
    'ytd-rich-section-renderer': 'Rich Sections',
    'ytd-rich-shelf-renderer': 'Rich Shorts Shelf',
    '[is-short]': 'Short Videos',
    'a[href*="/shorts/"]': 'Shorts Links',
    '#endpoint[title="Shorts"]': 'Sidebar Shorts Button',
    'ytd-guide-entry-renderer': 'Guide Shorts Entry',
    'ytd-mini-guide-entry-renderer': 'Mini Guide Shorts',
    'tp-yt-paper-tab': 'Channel Shorts Tab',
    'ytd-video-renderer': 'Search Results'
  };

  // Load settings
  const result = await chrome.storage.local.get(['enabled', 'stats']);
  const enabled = result.enabled !== false;
  const stats = result.stats || {};

  toggle.checked = enabled;
  updateStatusText(enabled);

  // Update stats display
  updateStatsDisplay(stats);

  // Toggle handler
  toggle.addEventListener('change', async () => {
    const isEnabled = toggle.checked;
    await chrome.storage.local.set({ enabled: isEnabled });
    updateStatusText(isEnabled);

    // Send message to content script
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.url && tab.url.includes('youtube.com')) {
      chrome.tabs.sendMessage(tab.id, { type: 'TOGGLE_ENABLED', enabled: isEnabled });
    }
  });

  // Reset handler
  resetBtn.addEventListener('click', async () => {
    await chrome.storage.local.set({ stats: {} });
    updateStatsDisplay({});

    // Send reset message to content script
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.url && tab.url.includes('youtube.com')) {
      chrome.tabs.sendMessage(tab.id, { type: 'RESET_STATS' });
    }
  });

  function updateStatusText(enabled) {
    statusText.textContent = enabled ? 'Enabled' : 'Disabled';
    statusText.classList.toggle('disabled', !enabled);
  }

  function updateStatsDisplay(stats) {
    let total = 0;
    const entries = Object.entries(stats).filter(([_, count]) => count > 0);

    if (entries.length === 0) {
      statsList.innerHTML = '<div class="empty-state">No elements hidden yet</div>';
    } else {
      statsList.innerHTML = entries.map(([rule, count]) => {
        total += count;
        const name = ruleNames[rule] || rule;
        return `
          <div class="stat-item">
            <span class="stat-name">${name}</span>
            <span class="stat-count">${count}</span>
          </div>
        `;
      }).join('');
    }

    totalCountEl.textContent = total;
  }
});
