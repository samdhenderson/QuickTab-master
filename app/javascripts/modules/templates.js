window.QuickTabTemplates = {
  // Simple template system for popup
  showPopup: function(context, element) {
    const urlDetection = context.urlDetection || 'allUrls';
    const statusText = context.statusText || 'Active';
    
    const html = `
      <h1 class="${(urlDetection === 'allUrls' || urlDetection === 'ticketUrls') ? 'enabled' : ''}">
        QuickTab
      </h1>
      <div id="app-status">
        ${statusText}
      </div>
      <div id="settings-url-types">
        <ul>
          <li>
            <a href="#" data-url-type="allUrls" class="${urlDetection === 'allUrls' ? 'enabled' : ''}">
              All URLs
            </a>
          </li>
          <li>
            <a href="#" data-url-type="ticketUrls" class="${urlDetection === 'ticketUrls' ? 'enabled' : ''}">
              Ticket URLs Only
            </a>
          </li>
          <li>
            <a href="#" data-url-type="noUrls" class="${urlDetection === 'noUrls' ? 'enabled' : ''}">
              Disabled
            </a>
          </li>
        </ul>
      </div>
      <div id="settings-help">
        <ul>
          <li>
            <a href="#" id="settings-help-welcome">Need some help?</a>
          </li>
          <li>
            <a href="#" id="settings-help-docs">Read the documentation</a>
          </li>
          <li>
            <a href="#" id="settings-help-feedback">Give beta feedback</a>
          </li>
          <li>
            <a href="#" id="settings-help-welcome-again">See welcome screen again</a>
          </li>
        </ul>
      </div>
    `;
    
    element.innerHTML = html;
  },

  showWelcome: function(element) {
    const html = `
      <div class="welcome-container">
        <div class="header">
          <h1>Welcome to QuickTab!</h1>
          <p>Modernized browser tab management for Zendesk agents</p>
        </div>
        
        <div class="features">
          <h2>How it works:</h2>
          <ul>
            <li>Detects when you navigate to Zendesk agent or ticket URLs</li>
            <li>Redirects navigation to your existing agent tab instead of opening new tabs</li>
            <li>Keeps your workspace clean and organized</li>
          </ul>
        </div>

        <div class="faq">
          <div class="faq-item">
            <h3>What does this do again?</h3>
            <p>So you have a browser tab with the Zendesk agent interface already opened. When you click a link - a ticket or user link for example - this extension will ensure the link is opened in that same browser tab.</p>
          </div>
          
          <div class="faq-item">
            <h3>Can I still open links in a new browser tab?</h3>
            <p>You can disable the extension temporarily. Just go to your agent interface, and in your URL bar you should see the QuickTab icon.</p>
          </div>
          
          <div class="faq-item">
            <h3>Would that cause me to lose work?</h3>
            <p>No. The extension talks directly to the interface, telling it where you would like to navigate. The interface will keep all your work safe.</p>
          </div>
          
          <div class="faq-item">
            <h3>What links does this work for?</h3>
            <p>Any agent link, which is any link with /agent after the domain. Tickets, users, views and even admin pages.</p>
          </div>
        </div>

        <div class="rework-info">
          <h2>🔧 What's New in the Rework?</h2>
          <p>This extension has been completely modernized with Manifest V3 for improved security, performance, and future Chrome compatibility. All original functionality preserved with enhanced reliability.</p>
        </div>
        
        <div class="settings-info">
          <p>Click the QuickTab icon in any Zendesk agent tab to configure settings.</p>
        </div>
      </div>
    `;
    
    element.innerHTML = html;
  }
};
