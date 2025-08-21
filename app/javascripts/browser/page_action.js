window.QuickTabPageAction = {
  show: function(tabId) {
    try {
      chrome.action.enable(tabId);
    } catch (error) {
      console.error('Failed to enable action for tab:', tabId, error);
    }
  },

  setIcon: async function(option) {
    const icon = '/images/icons/icon38-' + option + '.png';

    try {
      const openTabs = await chrome.tabs.query({ url: '*://*.zendesk.com/agent/*' });
      
      // Batch icon updates with error handling
      const iconPromises = openTabs.map(tab => 
        chrome.action.setIcon({ tabId: tab.id, path: icon }).catch(err => 
          console.warn(`Failed to set icon for tab ${tab.id}:`, err)
        )
      );
      
      await Promise.allSettled(iconPromises);
    } catch (error) {
      console.error('Failed to update icons:', error);
    }
  }
};
