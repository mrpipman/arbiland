// BetFlow Extension Popup Script

class BetFlowPopup {
  constructor() {
    this.init();
  }

  async init() {
    // Initialize UI elements
    this.setupEventListeners();
    
    // Check current tab and connection status
    await this.checkCurrentTab();
    await this.checkConnection();
    await this.loadMarketInfo();
    
    // Show main content
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
  }

  setupEventListeners() {
    document.getElementById('quick-bet-btn').addEventListener('click', () => {
      this.handleQuickBet();
    });
    
    document.getElementById('sync-btn').addEventListener('click', () => {
      this.syncMarketData();
    });
    
    document.getElementById('open-app-btn').addEventListener('click', () => {
      chrome.tabs.create({ url: 'https://betflow.replit.app/dashboard' });
    });
    
    document.getElementById('settings-btn').addEventListener('click', () => {
      chrome.tabs.create({ url: chrome.runtime.getURL('options.html') });
    });
  }

  async checkCurrentTab() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      const url = new URL(tab.url);
      const hostname = url.hostname;
      
      let siteName = 'Unknown Site';
      
      if (hostname.includes('bet365')) siteName = 'Bet365';
      else if (hostname.includes('williamhill')) siteName = 'William Hill';
      else if (hostname.includes('pinnacle')) siteName = 'Pinnacle';
      else if (hostname.includes('betfair')) siteName = 'Betfair';
      else if (hostname.includes('betway')) siteName = 'Betway';
      
      document.getElementById('current-site').textContent = siteName;
      
      // Enable quick bet button if on supported site
      const quickBetBtn = document.getElementById('quick-bet-btn');
      if (siteName !== 'Unknown Site') {
        quickBetBtn.disabled = false;
        quickBetBtn.textContent = `Analyze ${siteName} Market`;
      }
      
    } catch (error) {
      console.error('Failed to check current tab:', error);
    }
  }

  async checkConnection() {
    try {
      const response = await fetch('https://betflow.replit.app/api/get_surebets');
      
      if (response.ok) {
        const data = await response.json();
        
        document.getElementById('connection-status').textContent = 'Connected';
        document.getElementById('connection-indicator').className = 'status-indicator online';
        document.getElementById('active-surebets').textContent = data.surebets?.length || 0;
      } else {
        throw new Error('API not available');
      }
    } catch (error) {
      document.getElementById('connection-status').textContent = 'Offline';
      document.getElementById('connection-indicator').className = 'status-indicator offline';
      document.getElementById('active-surebets').textContent = '-';
    }
  }

  async loadMarketInfo() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      const response = await chrome.tabs.sendMessage(tab.id, {
        action: 'GET_MARKET_INFO'
      });
      
      if (response && response.success && response.data) {
        this.displayMarketInfo(response.data);
      }
    } catch (error) {
      console.log('No market info available (content script may not be loaded)');
    }
  }

  displayMarketInfo(marketInfo) {
    document.getElementById('market-title').textContent = 'Market Detected';
    document.getElementById('market-event').textContent = `Event: ${marketInfo.eventName}`;
    document.getElementById('market-bookmaker').textContent = `Bookmaker: ${marketInfo.bookmaker}`;
    
    const oddsList = document.getElementById('odds-list');
    oddsList.innerHTML = '';
    
    marketInfo.odds.forEach((odds, index) => {
      const oddsItem = document.createElement('div');
      oddsItem.className = 'odds-item';
      oddsItem.textContent = odds;
      oddsList.appendChild(oddsItem);
    });
    
    document.getElementById('market-info').classList.remove('hidden');
  }

  async handleQuickBet() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      // Get market info from content script
      const response = await chrome.tabs.sendMessage(tab.id, {
        action: 'GET_MARKET_INFO'
      });
      
      if (response && response.success && response.data) {
        // Open BetFlow with market data
        const params = new URLSearchParams({
          bookmaker: response.data.bookmaker,
          event: response.data.eventName,
          odds: response.data.odds.join(','),
          source: 'extension'
        });
        
        const betFlowUrl = `https://betflow.replit.app/scanner?${params.toString()}`;
        chrome.tabs.create({ url: betFlowUrl });
      } else {
        // Just open the scanner page
        chrome.tabs.create({ url: 'https://betflow.replit.app/scanner' });
      }
    } catch (error) {
      console.error('Quick bet failed:', error);
      // Fallback to opening scanner
      chrome.tabs.create({ url: 'https://betflow.replit.app/scanner' });
    }
  }

  async syncMarketData() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      const response = await chrome.tabs.sendMessage(tab.id, {
        action: 'GET_MARKET_INFO'
      });
      
      if (response && response.success && response.data) {
        // Send to BetFlow API
        const syncResponse = await fetch('https://betflow.replit.app/api/extension-sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'market_data',
            data: response.data
          })
        });
        
        if (syncResponse.ok) {
          this.showMessage('Market data synced successfully!', 'success');
        } else {
          this.showMessage('Sync failed - please try again', 'error');
        }
      } else {
        this.showMessage('No market data to sync', 'warning');
      }
    } catch (error) {
      this.showMessage('Sync error - check connection', 'error');
    }
  }

  showMessage(text, type = 'info') {
    // Create and show temporary message
    const message = document.createElement('div');
    message.style.cssText = `
      position: fixed;
      top: 10px;
      left: 10px;
      right: 10px;
      padding: 8px 12px;
      border-radius: 4px;
      font-size: 12px;
      text-align: center;
      z-index: 1000;
      ${type === 'success' ? 'background: #10b981; color: white;' : ''}
      ${type === 'error' ? 'background: #ef4444; color: white;' : ''}
      ${type === 'warning' ? 'background: #f59e0b; color: white;' : ''}
      ${type === 'info' ? 'background: #3b82f6; color: white;' : ''}
    `;
    message.textContent = text;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
      message.remove();
    }, 3000);
  }
}

// Initialize popup when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new BetFlowPopup();
});