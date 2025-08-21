// Service Worker for QuickTab extension
// Handles tab navigation and management for Zendesk agent URLs

let urlDetection = 'allUrls';

// URL matching patterns
const URL_PATTERNS = {
  LOTUS_ROUTE: /^https?:\/\/(.*).zendesk.com\/agent\/(?!chat|voice)\#?\/?(.*)$/,
  TICKET_ROUTE: /^https?:\/\/(.*).zendesk.com\/(?:agent\/tickets|tickets|twickets|requests|hc\/requests)\#?\/?(.*)$/,
  RESTRICTED_ROUTE: /^https?:\/\/(.*).zendesk.com\/(agent\/(chat|talk|admin\/voice)\/?(.*)|tickets\/\d*\/print)/
};

// Initialize extension on install/update
chrome.runtime.onInstalled.addListener(async (details) => {
  try {
    const result = await chrome.storage.local.get(['urlDetection']);
    if (!result.urlDetection) {
      await chrome.storage.local.set({urlDetection: 'allUrls'});
      urlDetection = 'allUrls';
    } else {
      urlDetection = result.urlDetection;
    }
    
    // Add page action to existing Zendesk tabs
    const openTabs = await chrome.tabs.query({url: '*://*.zendesk.com/agent/*'});
    openTabs.forEach(tab => addPageAction(tab.id));
    
    // Show welcome page on first install
    if (details.reason === 'install') {
      chrome.tabs.create({url: chrome.runtime.getURL('welcome.html')});
    }
  } catch (error) {
    console.error('Extension initialization failed:', error);
  }
});

// Listen for navigation events on Zendesk URLs
chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  handleNavigation(details);
}, {url: [{hostSuffix: 'zendesk.com'}]});

chrome.webNavigation.onCommitted.addListener((details) => {
  handleNavigation(details);
}, {url: [{hostSuffix: 'zendesk.com'}]});

// Add page action when DOM content loads on agent URLs
chrome.webNavigation.onDOMContentLoaded.addListener((details) => {
  addPageAction(details.tabId);
}, {url: [{urlContains: 'zendesk.com/agent'}]});

// Handle navigation to Zendesk URLs
async function handleNavigation(navDetails) {
  try {
    const result = await chrome.storage.local.get(['urlDetection']);
    const detectionMode = result.urlDetection || 'allUrls';
    
    const urlMatches = extractMatches(navDetails.url, detectionMode);
    
    if (detectionMode !== 'noUrls' && urlMatches) {
      const tabDetails = {
        id: navDetails.tabId,
        url: navDetails.url,
        routeDetails: urlMatches
      };
      await openRouteInZendesk(tabDetails);
    }
  } catch (error) {
    console.error('Navigation handling failed:', error);
  }
}

// Add page action to tab
async function addPageAction(tabId) {
  try {
    const result = await chrome.storage.local.get(['urlDetection']);
    const detectionMode = result.urlDetection || 'allUrls';
    const iconState = (detectionMode !== 'noUrls') ? 'enabled' : 'disabled';
    
    chrome.action.enable(tabId);
    await setActionIcon(iconState);
  } catch (error) {
    console.error('Failed to add page action:', error);
  }
}

// Set action icon for all agent tabs  
async function setActionIcon(option) {
  const icon = `/images/icons/icon38-${option}.png`;
  
  try {
    const openTabs = await chrome.tabs.query({url: '*://*.zendesk.com/agent/*'});
    
    // Batch icon updates with error handling
    const iconPromises = openTabs.map(tab => 
      chrome.action.setIcon({tabId: tab.id, path: icon}).catch(err => 
        console.warn(`Failed to set icon for tab ${tab.id}:`, err)
      )
    );
    
    await Promise.allSettled(iconPromises);
  } catch (error) {
    console.error('Failed to update icons:', error);
  }
}

// Extract URL matches based on detection mode
function extractMatches(url, urlDetection) {
  const lotusUrlMatches = getLotusUrlMatches(url);
  const ticketUrlMatches = getTicketUrlMatches(url);
  const restrictedMatches = checkForRestrictedMatches(url);
  
  if (!restrictedMatches) {
    if (ticketUrlMatches) {
      return ticketUrlMatches;
    } else if (lotusUrlMatches && (urlDetection === 'allUrls')) {
      return lotusUrlMatches;
    }
  }
  
  return null;
}

function getLotusUrlMatches(navUrl) {
  const matchZendeskUrl = navUrl.match(URL_PATTERNS.LOTUS_ROUTE);
  
  if (matchZendeskUrl) {
    return {
      subdomain: matchZendeskUrl[1],
      path: '/' + matchZendeskUrl[2].replace('#/', '')
    };
  }
  
  return null;
}

function getTicketUrlMatches(navUrl) {
  const matchTicketUrl = navUrl.match(URL_PATTERNS.TICKET_ROUTE);
  
  if (matchTicketUrl) {
    return {
      subdomain: matchTicketUrl[1],
      path: '/tickets/' + matchTicketUrl[2].replace('#/', '')
    };
  }
  
  return null;
}

function checkForRestrictedMatches(navUrl) {
  return navUrl.match(URL_PATTERNS.RESTRICTED_ROUTE) ? true : false;
}

// Open route in existing Zendesk tab or current tab
async function openRouteInZendesk(tab) {
  const subdomain = tab.routeDetails.subdomain;
  const route = tab.routeDetails.path;
  
  const openTabs = await chrome.tabs.query({url: `*://${subdomain}.zendesk.com/agent/*`});
  
  for (const lotusTab of openTabs) {
    if (lotusTab.id !== tab.id && lotusTab.url.match(URL_PATTERNS.LOTUS_ROUTE)) {
      // Update the existing tab with new route
      await updateLotusRoute(lotusTab.id, route);
      
      // Focus the existing tab
      await chrome.tabs.update(lotusTab.id, {active: true});
      await chrome.windows.update(lotusTab.windowId, {focused: true});
      
      // Close the new tab
      chrome.tabs.remove(tab.id);
      
      break;
    }
  }
}

// Update Lotus route via content script
async function updateLotusRoute(lotusTabId, route) {
  // Basic route validation - only allow safe characters
  const cleanRoute = route.replace(/[^a-zA-Z0-9\/\?\&=\#\-_\.]/g, '');
  if (!cleanRoute || cleanRoute !== route) {
    console.error('Invalid route blocked:', route);
    return;
  }
  
  const message = {target: "route", memo: {hash: cleanRoute}};
  
  try {
    await chrome.scripting.executeScript({
      target: {tabId: lotusTabId},
      func: postMessageToPage,
      args: [message]
    });
  } catch (error) {
    console.error('Failed to execute script:', error);
  }
}

// Function to be injected into the page - must be defined separately for CSP compliance
function postMessageToPage(message) {
  // Only send messages on Zendesk domains
  if (!window.location.hostname.endsWith('.zendesk.com')) {
    console.error('Invalid domain for message passing');
    return;
  }
  
  // Use specific origin instead of wildcard
  window.postMessage(JSON.stringify(message), window.location.origin);
}
