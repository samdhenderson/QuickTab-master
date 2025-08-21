// Add page action to agent URLs - all other navigation handled by service worker
chrome.webNavigation.onDOMContentLoaded.addListener(function(details) {
  if (window.QuickTabBrowser) {
    window.QuickTabBrowser.addPageAction(details.tabId);
  }
}, { url: [ { urlContains: 'zendesk.com/agent' } ] });
