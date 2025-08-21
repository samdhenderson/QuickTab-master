window.QuickTabExtension = {
  getUrl: function(file) {
    return chrome.runtime.getURL(file);
  }
};
