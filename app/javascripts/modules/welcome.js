window.QuickTabWelcome = {
  init: function() {
    console.log('QuickTab welcome initializing...');
    
    try {
      if (!window.QuickTabTemplates) {
        throw new Error('QuickTabTemplates not loaded');
      }
      if (!window.QuickTabBrowser) {
        throw new Error('QuickTabBrowser not loaded');
      }
      
      const templates = window.QuickTabTemplates;
      console.log('Rendering welcome template...');
      templates.showWelcome(document.body);
      
      console.log('Setting up welcome bindings...');
      this.bindings();
      
      console.log('Welcome initialization complete');
    } catch (error) {
      console.error('Welcome init failed:', error);
      // Fallback content
      document.body.innerHTML = `
        <div style="padding: 20px; font-family: Arial, sans-serif;">
          <h1>Welcome to QuickTab!</h1>
          <p>Error loading welcome page: ${error.message}</p>
          <p>The extension should still work normally.</p>
        </div>
      `;
    }
  },

  bindings: function() {
    const browser = window.QuickTabBrowser;
    const allowedDomains = ['zendesk.com', 'github.com'];
    
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const href = link.getAttribute('href');
        if (!href) return;
        
        try {
          const url = new URL(href);
          
          // Only allow HTTPS (except localhost for development)
          if (url.protocol !== 'https:' && url.hostname !== 'localhost') {
            console.warn('Blocked non-HTTPS URL:', href);
            return;
          }
          
          // Check if domain is allowed
          const isAllowed = allowedDomains.some(domain => 
            url.hostname === domain || url.hostname.endsWith('.' + domain)
          );
          
          if (isAllowed) {
            browser.openTab(href);
          } else {
            console.warn('Blocked URL from non-allowed domain:', href);
          }
          
        } catch (error) {
          console.error('Invalid URL format:', href);
        }
      });
    });
  }
};