// Storage utilities for Chrome extension
window.QuickTabStorage = {
  // Get storage value - always async
  get: async function(key) {
    try {
      const result = await chrome.storage.local.get([key]);
      return result[key] || this._getDefault(key);
    } catch (error) {
      console.error('Storage get failed:', error);
      return this._getDefault(key);
    }
  },
  
  _getDefault: function(key) {
    switch(key) {
      case 'urlDetection':
        return 'allUrls';
      default:
        return null;
    }
  },

  // Set storage value - always async
  set: async function(key, value) {
    try {
      if (value) {
        await chrome.storage.local.set({[key]: value});
      } else {
        await chrome.storage.local.remove(key);
      }
      return true;
    } catch (error) {
      console.error('Storage set failed:', error);
      return false;
    }
  },

  // Clear all storage
  drop: async function() {
    try {
      await chrome.storage.local.clear();
      return true;
    } catch (error) {
      console.error('Storage clear failed:', error);
      return false;
    }
  },

  // Ensure default settings exist
  sanitize: async function() {
    try {
      const result = await chrome.storage.local.get(['urlDetection']);
      if (!result.urlDetection) {
        await chrome.storage.local.set({urlDetection: 'allUrls'});
      }
    } catch (error) {
      console.error('Storage sanitize failed:', error);
    }
  }
};
