window.QuickTabPopup = {

  init: async function() {
    console.log('QuickTab popup initializing...');
    
    try {
      // Verify all dependencies are loaded
      if (!window.QuickTabBrowser) {
        throw new Error('QuickTabBrowser not loaded');
      }
      if (!window.QuickTabTemplates) {
        throw new Error('QuickTabTemplates not loaded');
      }
      if (!window.QuickTabStorage) {
        throw new Error('QuickTabStorage not loaded');
      }
      
      const browser = window.QuickTabBrowser;
      const templates = window.QuickTabTemplates;
      
      console.log('Getting URL detection setting...');
      const urlDetection = await browser.storage.get('urlDetection');
      console.log('URL detection:', urlDetection);
      
      const isEnabled = urlDetection === 'allUrls' || urlDetection === 'ticketUrls';
      const statusText = isEnabled ? 'Active' : 'Currently disabled';
      
      // Remove loading message
      const loading = document.getElementById('loading');
      if (loading) loading.remove();
      
      console.log('Rendering popup template...');
      templates.showPopup({ 
        urlDetection: urlDetection,
        statusText: statusText
      }, document.body);
      
      console.log('Setting up UI and bindings...');
      this.updateUIState(urlDetection);
      this.bindings();
      
      console.log('Popup initialization complete');
    } catch (error) {
      console.error('Popup init failed:', error);
      // Fallback - show basic content
      document.body.innerHTML = `
        <h1>QuickTab</h1>
        <div>Error loading popup: ${error.message}</div>
        <div>Check console for details.</div>
      `;
    }
  },
  
  updateUIState: function(urlDetection) {
    // Remove all enabled classes first
    const settingLinks = document.querySelectorAll('#settings-url-types li a');
    settingLinks.forEach(link => link.classList.remove('enabled'));
    
    // Add enabled class to the current option
    const currentLink = document.querySelector(`#settings-url-types li a[data-url-type="${urlDetection}"]`);
    if (currentLink) {
      currentLink.classList.add('enabled');
    }
    
    // Update the h1 class
    const h1 = document.querySelector('h1');
    if (h1) {
      h1.classList.remove('enabled');
      if (urlDetection === 'allUrls' || urlDetection === 'ticketUrls') {
        h1.classList.add('enabled');
      }
    }
  },

  bindings: function() {
    const browser = window.QuickTabBrowser;
    
    // Handle settings clicks
    const settingLinks = document.querySelectorAll('#settings-url-types li a');
    settingLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const urlType = link.getAttribute('data-url-type');
        this.setUrlDetection(urlType);
      });
    });

    // Handle help links
    const helpLink = document.querySelector('#settings-help-welcome');
    if (helpLink) {
      helpLink.addEventListener('click', (e) => {
        e.preventDefault();
        browser.openWelcome();
      });
    }

    const docsLink = document.querySelector('#settings-help-docs');
    if (docsLink) {
      docsLink.addEventListener('click', (e) => {
        e.preventDefault();
        browser.openTab('https://github.com/zendesk/quicktab');
      });
    }

    const feedbackLink = document.querySelector('#settings-help-feedback');
    if (feedbackLink) {
      feedbackLink.addEventListener('click', (e) => {
        e.preventDefault();
        browser.openTab('https://github.com/zendesk/quicktab/issues');
      });
    }

    const welcomeAgainLink = document.querySelector('#settings-help-welcome-again');
    if (welcomeAgainLink) {
      welcomeAgainLink.addEventListener('click', (e) => {
        e.preventDefault();
        browser.openWelcome();
      });
    }
  },

  setUrlDetection: async function(option) {
    try {
      const browser = window.QuickTabBrowser;
      await browser.storage.set('urlDetection', option);
      
      this.updateUIState(option);
      
      const isEnabled = option === 'allUrls' || option === 'ticketUrls';
      const statusText = isEnabled ? 'Active' : 'Currently disabled';
      
      const statusElement = document.querySelector('#app-status');
      if (statusElement) {
        statusElement.textContent = statusText;
      }
      
      // Update icon and close popup
      browser.pageAction.setIcon(isEnabled ? 'enabled' : 'disabled');
      this.closePopup();
    } catch (error) {
      console.error('Failed to update URL detection setting:', error);
    }
  },

  closePopup: function() {
    window.close();
  }
};
