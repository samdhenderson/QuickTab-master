window.QuickTabBrowser = {

  // Lazy getters to ensure modules are loaded
  get tabs() { return window.QuickTabTabs; },
  get pageAction() { return window.QuickTabPageAction; },
  get i18n() { return window.QuickTabI18n; },
  get storage() { return window.QuickTabStorage; },
  get extension() { return window.QuickTabExtension; },

  // Add page action to tab with current detection mode
  addPageAction: async function(tabId) {
    try {
      const detectionMode = await this.storage.get('urlDetection');
      const iconState = (detectionMode !== 'noUrls') ? 'enabled' : 'disabled';
      
      this.pageAction.show(tabId);
      this.pageAction.setIcon(iconState);
    } catch (error) {
      console.error('Failed to add page action:', error);
    }
  },

  openWelcome: function() {
    const welcomeUrl = this.extension.getUrl('welcome.html');
    this.tabs.create(welcomeUrl);
  },

  openTab: function(url) {
    this.tabs.create(url);
  }

};
