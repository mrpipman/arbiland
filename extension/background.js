// BetFlow Extension Background Service Worker

class BetFlowBackground {
  constructor() {
    this.init();
  }

  init() {
    // Set up event listeners
    chrome.runtime.onInstalled.addListener(() => {
      this.onInstalled();
    });

    chrome.action.onClicked.addListener((tab) => {
      this.onActionClicked(tab);
    });

    chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
      this.onTabUpdated(tabId, changeInfo, tab);
    });

    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      this.handleMessage(request, sender, sendResponse);
      return true; // Keep channel open for async response
    });

    // Set up periodic SureBet checking
    this.setupPeriodicChecks();
  }

  onInstalled() {
    console.log('[BetFlow] Extension installed');
    
    // Set default settings
    chrome.storage.sync.set({
      autoNotifications: true,
      minProfitThreshold: 2.0,
      supportedBookmakers: ['bet365', 'williamhill', 'pinnacle', 'betfair'],
      autoPlaceBets: false
    });

    // Show welcome notification
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon48.png',
      title: 'BetFlow Extension Installed',
      message: 'Visit supported bookmaker sites to start finding SureBets!'
    });
  }

  onActionClicked(tab) {
    // Default action is to open popup, but this handles cases where popup is disabled
    chrome.tabs.create({ url: 'https://betflow.replit.app/dashboard' });
  }

  onTabUpdated(tabId, changeInfo, tab) {
    if (changeInfo.status === 'complete' && tab.url) {
      this.checkIfBookmakerSite(tab);
    }
  }

  checkIfBookmakerSite(tab) {
    const supportedSites = [
      'bet365.com',
      'williamhill.com',
      'pinnacle.com',
      'betfair.com',
      'betway.com'
    ];

    const hostname = new URL(tab.url).hostname;
    const isSupported = supportedSites.some(site => hostname.includes(site));

    if (isSupported) {
      // Update badge to show this is a supported site
      chrome.action.setBadgeText({
        tabId: tab.id,
        text: '✓'
      });
      
      chrome.action.setBadgeBackgroundColor({
        tabId: tab.id,
        color: '#10b981'
      });

      // Inject content script if not already present
      this.ensureContentScript(tab.id);
    } else {
      // Clear badge for non-supported sites
      chrome.action.setBadgeText({
        tabId: tab.id,
        text: ''
      });
    }
  }

  async ensureContentScript(tabId) {
    try {
      // Check if content script is already injected
      const results = await chrome.scripting.executeScript({
        target: { tabId },
        func: () => !!window.betFlowExtension
      });

      if (!results[0]?.result) {
        // Content script not present, inject it
        await chrome.scripting.executeScript({
          target: { tabId },
          files: ['content.js']
        });

        await chrome.scripting.insertCSS({
          target: { tabId },
          files: ['content.css']
        });
      }
    } catch (error) {
      console.error('[BetFlow] Failed to inject content script:', error);
    }
  }

  setupPeriodicChecks() {
    // Check for new SureBets every 2 minutes
    setInterval(() => {
      this.checkForSureBets();
    }, 120000);

    // Initial check
    setTimeout(() => this.checkForSureBets(), 5000);
  }

  async checkForSureBets() {
    try {
      const settings = await chrome.storage.sync.get([
        'autoNotifications',
        'minProfitThreshold'
      ]);

      if (!settings.autoNotifications) return;

      const response = await fetch('https://betflow.replit.app/api/get_surebets');
      
      if (response.ok) {
        const data = await response.json();
        const surebets = data.surebets || [];
        
        // Filter by profit threshold
        const filteredSurebets = surebets.filter(surebet => 
          surebet.profitMargin >= (settings.minProfitThreshold || 2.0)
        );

        if (filteredSurebets.length > 0) {
          this.showSureBetNotification(filteredSurebets[0]);
          this.updateBadgeWithCount(filteredSurebets.length);
        }
      }
    } catch (error) {
      console.error('[BetFlow] Failed to check SureBets:', error);
    }
  }

  showSureBetNotification(surebet) {
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon48.png',
      title: `🚀 New SureBet: ${surebet.profitMargin}% profit`,
      message: `${surebet.sport}: ${surebet.eventName}\nExpires: ${new Date(surebet.expiresAt).toLocaleTimeString()}`,
      buttons: [
        { title: 'Open BetFlow' },
        { title: 'Dismiss' }
      ]
    }, (notificationId) => {
      // Store surebet data for button click handling
      chrome.storage.local.set({
        [`notification_${notificationId}`]: surebet
      });
    });
  }

  updateBadgeWithCount(count) {
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach(tab => {
        if (this.isSupportedBookmakerSite(tab.url)) {
          chrome.action.setBadgeText({
            tabId: tab.id,
            text: count.toString()
          });
          
          chrome.action.setBadgeBackgroundColor({
            tabId: tab.id,
            color: '#ef4444'
          });
        }
      });
    });
  }

  isSupportedBookmakerSite(url) {
    if (!url) return false;
    
    const supportedSites = [
      'bet365.com',
      'williamhill.com', 
      'pinnacle.com',
      'betfair.com',
      'betway.com'
    ];

    const hostname = new URL(url).hostname;
    return supportedSites.some(site => hostname.includes(site));
  }

  async handleMessage(request, sender, sendResponse) {
    console.log('[BetFlow Background] Received message:', request);

    switch (request.action) {
      case 'GET_SUREBETS':
        try {
          const response = await fetch('https://betflow.replit.app/api/get_surebets');
          const data = await response.json();
          sendResponse({ success: true, data });
        } catch (error) {
          sendResponse({ success: false, error: error.message });
        }
        break;

      case 'PLACE_BET':
        this.handleBetPlacement(request.data, sendResponse);
        break;

      case 'SYNC_MARKET_DATA':
        try {
          const response = await fetch('https://betflow.replit.app/api/extension-sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(request.data)
          });
          
          const result = await response.json();
          sendResponse({ success: response.ok, data: result });
        } catch (error) {
          sendResponse({ success: false, error: error.message });
        }
        break;

      case 'UPDATE_SETTINGS':
        chrome.storage.sync.set(request.settings, () => {
          sendResponse({ success: true });
        });
        break;

      case 'GET_SETTINGS':
        chrome.storage.sync.get(null, (settings) => {
          sendResponse({ success: true, settings });
        });
        break;

      default:
        sendResponse({ success: false, error: 'Unknown action' });
    }
  }

  async handleBetPlacement(betData, sendResponse) {
    try {
      // Get current active tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      // Send bet placement message to content script
      const response = await chrome.tabs.sendMessage(tab.id, {
        action: 'PLACE_BET',
        data: betData
      });
      
      sendResponse(response);
    } catch (error) {
      sendResponse({ success: false, error: error.message });
    }
  }
}

// Handle notification button clicks
chrome.notifications.onButtonClicked.addListener(async (notificationId, buttonIndex) => {
  if (buttonIndex === 0) {
    // Open BetFlow button clicked
    const result = await chrome.storage.local.get(`notification_${notificationId}`);
    const surebet = result[`notification_${notificationId}`];
    
    if (surebet) {
      const url = `https://betflow.replit.app/scanner?surebet=${surebet.id}`;
      chrome.tabs.create({ url });
    } else {
      chrome.tabs.create({ url: 'https://betflow.replit.app/dashboard' });
    }
  }
  
  // Clear notification data
  chrome.storage.local.remove(`notification_${notificationId}`);
  chrome.notifications.clear(notificationId);
});

// Initialize background script
const betFlowBackground = new BetFlowBackground();