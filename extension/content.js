// BetFlow Chrome Extension - Content Script
// Handles bet placement automation and UI injection

class BetFlowExtension {
  constructor() {
    this.bookmakerConfig = {
      'bet365.com': {
        name: 'Bet365',
        betslipSelector: '.bet-slip, .betslip',
        betInputSelector: 'input[data-testid="stake-input"], .bet-amount-input',
        placeBetSelector: '.place-bet-button, .bet-button',
        betUrlTemplate: 'https://www.bet365.com/#/MB/M/{marketId}/O/{selectionId}/',
        detectBetslip: () => document.querySelector('.bet-slip, .betslip') !== null
      },
      'williamhill.com': {
        name: 'William Hill',
        betslipSelector: '.betslip, .bet-slip-container',
        betInputSelector: '.stake-input, input[name="stake"]',
        placeBetSelector: '.place-bet, .submit-bet',
        betUrlTemplate: 'https://sports.williamhill.com/betting/en-gb/{sport}/{eventId}/{selectionId}',
        detectBetslip: () => document.querySelector('.betslip') !== null
      },
      'pinnacle.com': {
        name: 'Pinnacle',
        betslipSelector: '.betslip, .bet-slip',
        betInputSelector: '.bet-amount, input[placeholder*="stake"]',
        placeBetSelector: '.place-bets, .submit-bet',
        betUrlTemplate: 'https://www.pinnacle.com/en/betting/{sport}/{eventId}/{selectionId}',
        detectBetslip: () => document.querySelector('.betslip') !== null
      },
      'betfair.com': {
        name: 'Betfair',
        betslipSelector: '.betslip-container, .my-bets',
        betInputSelector: '.stake-input, input[data-cy="stake"]',
        placeBetSelector: '.place-bet, .bet-button',
        betUrlTemplate: 'https://www.betfair.com/exchange/plus/{sport}/{eventId}/{selectionId}',
        detectBetslip: () => document.querySelector('.betslip-container') !== null
      },
      'betway.com': {
        name: 'Betway',
        betslipSelector: '.betslip, .bet-slip-container',
        betInputSelector: '.stake-input, input[name="stake"]', 
        placeBetSelector: '.place-bet, .bet-place-button',
        betUrlTemplate: 'https://betway.com/en-gb/sports/{sport}/{eventId}/{selectionId}',
        detectBetslip: () => document.querySelector('.betslip') !== null
      }
    };
    
    this.currentBookmaker = this.detectBookmaker();
    this.authenticatedUser = null;
    this.currentBetData = null;
    this.init();
  }

  detectBookmaker() {
    const hostname = window.location.hostname;
    for (const [domain, config] of Object.entries(this.bookmakerConfig)) {
      if (hostname.includes(domain.split('.')[0])) {
        return config;
      }
    }
    return null;
  }

  init() {
    if (!this.currentBookmaker) return;
    
    console.log(`[BetFlow] Initializing for ${this.currentBookmaker.name}`);
    
    // Inject BetFlow UI
    this.injectBetFlowUI();
    
    // Listen for messages from popup/background
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      this.handleMessage(request, sender, sendResponse);
      return true; // Keep channel open for async response
    });
    
    // Monitor page changes for SPA navigation
    this.observePageChanges();
    
    // Auto-detect betslip changes
    this.monitorBetslip();
    
    // Intercept Place Bet clicks for direct betslip navigation
    this.interceptPlaceBetClicks();
  }

  injectBetFlowUI() {
    if (document.getElementById('betflow-widget')) return;
    
    const widget = document.createElement('div');
    widget.id = 'betflow-widget';
    widget.innerHTML = `
      <div class="betflow-container">
        <div class="betflow-header">
          <img src="${chrome.runtime.getURL('icons/icon32.png')}" alt="BetFlow" />
          <span>BetFlow Assistant</span>
          <button id="betflow-toggle">−</button>
        </div>
        <div class="betflow-content">
          <div class="betflow-status">
            <span class="status-indicator offline"></span>
            <span class="status-text">Connecting...</span>
          </div>
          <div class="betflow-actions">
            <button id="betflow-quick-bet" class="btn-primary" disabled>
              Quick Bet
            </button>
            <button id="betflow-sync" class="btn-secondary">
              Sync with App
            </button>
          </div>
          <div class="betflow-info">
            <div class="info-item">
              <span class="label">Bookmaker:</span>
              <span class="value">${this.currentBookmaker.name}</span>
            </div>
            <div class="info-item" id="current-odds" style="display: none;">
              <span class="label">Current Odds:</span>
              <span class="value odds-value">-</span>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(widget);
    
    // Add event listeners
    this.setupWidgetEvents();
    
    // Check connection status
    this.checkConnectionStatus();
  }

  setupWidgetEvents() {
    const toggle = document.getElementById('betflow-toggle');
    const content = document.querySelector('.betflow-content');
    const quickBet = document.getElementById('betflow-quick-bet');
    const sync = document.getElementById('betflow-sync');
    
    toggle?.addEventListener('click', () => {
      const isCollapsed = content.style.display === 'none';
      content.style.display = isCollapsed ? 'block' : 'none';
      toggle.textContent = isCollapsed ? '−' : '+';
    });
    
    quickBet?.addEventListener('click', () => {
      this.handleQuickBet();
    });
    
    sync?.addEventListener('click', () => {
      this.syncWithApp();
    });
  }

  async checkConnectionStatus() {
    try {
      const response = await fetch('https://betflow.replit.app/api/get_surebets', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        this.updateStatus('online', 'Connected to BetFlow');
        document.getElementById('betflow-quick-bet').disabled = false;
      } else {
        this.updateStatus('offline', 'BetFlow unavailable');
      }
    } catch (error) {
      this.updateStatus('offline', 'Connection failed');
      console.error('[BetFlow] Connection check failed:', error);
    }
  }

  updateStatus(status, text) {
    const indicator = document.querySelector('.status-indicator');
    const statusText = document.querySelector('.status-text');
    
    if (indicator && statusText) {
      indicator.className = `status-indicator ${status}`;
      statusText.textContent = text;
    }
  }

  async handleQuickBet() {
    try {
      // Get current page odds/market info
      const marketInfo = this.extractMarketInfo();
      
      if (!marketInfo) {
        this.showNotification('No betting market detected on this page', 'warning');
        return;
      }
      
      // Open BetFlow app with pre-filled bet details
      const betUrl = this.generateBetUrl(marketInfo);
      window.open(betUrl, '_blank');
      
      this.showNotification('Opening BetFlow for stake calculation...', 'success');
    } catch (error) {
      this.showNotification('Failed to initiate quick bet', 'error');
      console.error('[BetFlow] Quick bet error:', error);
    }
  }

  extractMarketInfo() {
    // Extract betting information from current page
    const url = window.location.href;
    const title = document.title;
    
    // Look for odds elements (bookmaker-specific selectors)
    let odds = null;
    let eventName = null;
    let market = null;
    
    if (this.currentBookmaker.name === 'Bet365') {
      const oddsElements = document.querySelectorAll('.gl-MarketGroupButton_Odds, .od');
      odds = Array.from(oddsElements).map(el => el.textContent.trim()).filter(o => o.match(/^\d+\.\d+$/));
      
      const eventElement = document.querySelector('.rcl-MarketHeaderLabel-isEven, .cm-MarketHeaderLabel');
      eventName = eventElement?.textContent.trim();
      
    } else if (this.currentBookmaker.name === 'William Hill') {
      const oddsElements = document.querySelectorAll('.betbutton__odd, .btn-odds');
      odds = Array.from(oddsElements).map(el => el.textContent.trim()).filter(o => o.match(/^\d+\.\d+$/));
      
      const eventElement = document.querySelector('.sp-o-market__title, .event-name');
      eventName = eventElement?.textContent.trim();
      
    } else if (this.currentBookmaker.name === 'Pinnacle') {
      const oddsElements = document.querySelectorAll('.bet-price, .odds-value');
      odds = Array.from(oddsElements).map(el => el.textContent.trim()).filter(o => o.match(/^\d+\.\d+$/));
      
      const eventElement = document.querySelector('.event-row-participant, .game-name');
      eventName = eventElement?.textContent.trim();
    }
    
    if (!odds?.length || !eventName) return null;
    
    return {
      bookmaker: this.currentBookmaker.name,
      eventName,
      odds: odds.slice(0, 3), // Take first 3 odds found
      market: 'Match Winner', // Default market type
      url,
      timestamp: new Date().toISOString()
    };
  }

  generateBetUrl(marketInfo) {
    const params = new URLSearchParams({
      bookmaker: marketInfo.bookmaker,
      event: marketInfo.eventName,
      odds: marketInfo.odds.join(','),
      market: marketInfo.market,
      source: 'extension'
    });
    
    return `https://betflow.replit.app/scanner?${params.toString()}`;
  }

  async syncWithApp() {
    try {
      const marketInfo = this.extractMarketInfo();
      
      if (marketInfo) {
        // Send market data to BetFlow app
        const response = await fetch('https://betflow.replit.app/api/extension-sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'market_data',
            data: marketInfo
          })
        });
        
        if (response.ok) {
          this.showNotification('Market data synced with BetFlow', 'success');
        } else {
          this.showNotification('Sync failed - please try again', 'error');
        }
      } else {
        this.showNotification('No market data to sync', 'warning');
      }
    } catch (error) {
      this.showNotification('Sync error - check connection', 'error');
      console.error('[BetFlow] Sync error:', error);
    }
  }

  async placeBet(betDetails) {
    try {
      console.log(`[BetFlow] Placing bet:`, betDetails);
      
      // Navigate to bet URL if needed
      if (betDetails.directUrl && window.location.href !== betDetails.directUrl) {
        window.location.href = betDetails.directUrl;
        return { success: false, message: 'Navigating to bet page...' };
      }
      
      // Wait for page to load
      await this.waitForElement(this.currentBookmaker.betslipSelector, 5000);
      
      // Fill stake amount
      const stakeInput = document.querySelector(this.currentBookmaker.betInputSelector);
      if (stakeInput) {
        stakeInput.value = betDetails.stake.toString();
        stakeInput.dispatchEvent(new Event('input', { bubbles: true }));
        stakeInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
      
      // Show confirmation dialog
      const confirmed = confirm(`Place bet of ${betDetails.stake} on ${betDetails.selection} @ ${betDetails.odds}?`);
      
      if (confirmed && betDetails.autoPlace) {
        const placeBetButton = document.querySelector(this.currentBookmaker.placeBetSelector);
        if (placeBetButton && !placeBetButton.disabled) {
          placeBetButton.click();
          return { success: true, message: 'Bet placed successfully' };
        } else {
          return { success: false, message: 'Place bet button not available' };
        }
      }
      
      return { success: true, message: 'Bet prepared - manual confirmation required' };
      
    } catch (error) {
      console.error('[BetFlow] Bet placement error:', error);
      return { success: false, message: error.message };
    }
  }

  waitForElement(selector, timeout = 5000) {
    return new Promise((resolve, reject) => {
      const element = document.querySelector(selector);
      if (element) {
        resolve(element);
        return;
      }
      
      const observer = new MutationObserver((mutations, obs) => {
        const element = document.querySelector(selector);
        if (element) {
          obs.disconnect();
          resolve(element);
        }
      });
      
      observer.observe(document, { childList: true, subtree: true });
      
      setTimeout(() => {
        observer.disconnect();
        reject(new Error(`Element ${selector} not found within ${timeout}ms`));
      }, timeout);
    });
  }

  handleMessage(request, sender, sendResponse) {
    console.log('[BetFlow] Received message:', request);
    
    switch (request.action) {
      case 'GET_MARKET_INFO':
        const marketInfo = this.extractMarketInfo();
        sendResponse({ success: true, data: marketInfo });
        break;
        
      case 'PLACE_BET':
        this.placeBet(request.data)
          .then(result => sendResponse(result))
          .catch(error => sendResponse({ success: false, message: error.message }));
        break;
        
      case 'UPDATE_ODDS':
        this.updateOddsDisplay(request.data);
        sendResponse({ success: true });
        break;
        
      case 'NAVIGATE_TO_BET':
        const betUrl = this.currentBookmaker.betUrlTemplate
          .replace('{marketId}', request.data.marketId)
          .replace('{oddId}', request.data.oddId)
          .replace('{eventId}', request.data.eventId)
          .replace('{sport}', request.data.sport);
        
        window.location.href = betUrl;
        sendResponse({ success: true, url: betUrl });
        break;
        
      default:
        sendResponse({ success: false, message: 'Unknown action' });
    }
  }

  updateOddsDisplay(oddsData) {
    const oddsInfo = document.getElementById('current-odds');
    const oddsValue = document.querySelector('.odds-value');
    
    if (oddsData && oddsValue) {
      oddsValue.textContent = oddsData.odds;
      oddsInfo.style.display = 'block';
    }
  }

  observePageChanges() {
    let lastUrl = window.location.href;
    
    const observer = new MutationObserver(() => {
      if (window.location.href !== lastUrl) {
        lastUrl = window.location.href;
        console.log('[BetFlow] Page navigation detected');
        
        // Re-extract market info on navigation
        setTimeout(() => {
          const marketInfo = this.extractMarketInfo();
          if (marketInfo) {
            this.updateOddsDisplay({ odds: marketInfo.odds[0] });
          }
        }, 1000);
      }
    });
    
    observer.observe(document, { childList: true, subtree: true });
  }

  monitorBetslip() {
    const checkBetslip = () => {
      const hasBetslip = this.currentBookmaker.detectBetslip();
      const quickBetBtn = document.getElementById('betflow-quick-bet');
      
      if (quickBetBtn) {
        quickBetBtn.textContent = hasBetslip ? 'Process Betslip' : 'Quick Bet';
      }
    };
    
    // Check every 2 seconds
    setInterval(checkBetslip, 2000);
  }

  showNotification(message, type = 'info') {
    // Create temporary notification
    const notification = document.createElement('div');
    notification.className = `betflow-notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }

  // NEW: Intercept Place Bet clicks for direct betslip navigation
  interceptPlaceBetClicks() {
    if (!this.currentBookmaker) return;

    console.log(`[BetFlow] Setting up Place Bet interception for ${this.currentBookmaker.name}`);

    // Create observer for dynamically added buttons
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            this.setupPlaceBetListeners(node);
          }
        });
      });
    });

    // Start observing
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Setup listeners for existing buttons
    this.setupPlaceBetListeners(document);
  }

  setupPlaceBetListeners(container) {
    if (!this.currentBookmaker) return;

    const placeBetButtons = container.querySelectorAll(this.currentBookmaker.placeBetSelector);
    
    placeBetButtons.forEach(button => {
      // Skip if already has listener
      if (button.dataset.betflowIntercepted) return;
      
      button.dataset.betflowIntercepted = 'true';
      
      // Add click event listener
      button.addEventListener('click', (event) => {
        this.handlePlaceBetClick(event, button);
      }, { capture: true }); // Capture phase to intercept before other handlers
    });
  }

  async handlePlaceBetClick(event, button) {
    console.log('[BetFlow] Place Bet button clicked, intercepting...');
    
    try {
      // Extract bet data from the clicked element
      const betData = this.extractBetDataFromElement(button);
      
      if (!betData) {
        console.warn('[BetFlow] Could not extract bet data, allowing normal click');
        return; // Let normal click proceed
      }

      // Check user authentication
      const isAuthenticated = await this.checkUserAuthentication();
      
      if (!isAuthenticated) {
        // Prevent default click behavior
        event.preventDefault();
        event.stopPropagation();
        
        // Show login modal
        this.showLoginModal(betData);
        return;
      }

      // Prevent default click behavior
      event.preventDefault();
      event.stopPropagation();

      // Navigate directly to betslip
      await this.navigateToDirectBetslip(betData);
      
    } catch (error) {
      console.error('[BetFlow] Error handling Place Bet click:', error);
      // Let normal click proceed on error
    }
  }

  extractBetDataFromElement(button) {
    try {
      // Navigate up DOM to find betting context
      let container = button.closest('.bet-button-container, .market-outcome, .selection, .bet-cell, .odds-button') || button.parentElement;
      
      // Extract selection ID and market data
      const selectionId = this.extractSelectionId(container, button);
      const marketId = this.extractMarketId(container);
      const eventId = this.extractEventId();
      const sport = this.extractSport();
      const odds = this.extractOddsFromContainer(container);
      
      if (!selectionId) {
        console.warn('[BetFlow] Could not extract selection ID');
        return null;
      }

      return {
        selectionId,
        marketId,
        eventId,
        sport,
        odds,
        bookmaker: this.currentBookmaker.name,
        timestamp: Date.now()
      };
      
    } catch (error) {
      console.error('[BetFlow] Error extracting bet data:', error);
      return null;
    }
  }

  extractSelectionId(container, button) {
    // Try multiple strategies to get selection ID
    
    // Strategy 1: Data attributes
    const dataId = button.dataset.selectionId || 
                  button.dataset.outcomeId || 
                  button.dataset.betId ||
                  container.dataset.selectionId ||
                  container.dataset.outcomeId;
    
    if (dataId) return dataId;

    // Strategy 2: ID attribute parsing
    const buttonId = button.id || container.id;
    if (buttonId) {
      const match = buttonId.match(/(?:selection|outcome|bet)[-_]?(\d+)/i);
      if (match) return match[1];
    }

    // Strategy 3: Class name parsing  
    const className = button.className + ' ' + container.className;
    const classMatch = className.match(/(?:selection|outcome|bet)[-_]?(\d+)/i);
    if (classMatch) return classMatch[1];

    // Strategy 4: URL-based extraction
    const links = container.querySelectorAll('a[href*="selection"], a[href*="outcome"]');
    if (links.length > 0) {
      const urlMatch = links[0].href.match(/(?:selection|outcome)[-_=]?(\d+)/i);
      if (urlMatch) return urlMatch[1];
    }

    // Strategy 5: Generate from odds and market context (fallback)
    const odds = this.extractOddsFromContainer(container);
    const marketContext = this.extractMarketContext(container);
    
    if (odds && marketContext) {
      return `${marketContext}_${odds.replace('.', '_')}`;
    }

    return null;
  }

  extractMarketId(container) {
    // Try to extract market ID from container
    const marketId = container.closest('[data-market-id]')?.dataset.marketId ||
                    container.closest('[data-market]')?.dataset.market ||
                    container.querySelector('[data-market-id]')?.dataset.marketId;
    
    return marketId || 'default_market';
  }

  extractEventId() {
    // Extract event ID from URL or page data
    const url = window.location.href;
    
    // Try URL patterns for different bookmakers
    let eventMatch = url.match(/event[-_]?(\d+)/i) ||
                    url.match(/match[-_]?(\d+)/i) ||
                    url.match(/game[-_]?(\d+)/i);
    
    if (eventMatch) return eventMatch[1];
    
    // Try page data attributes
    const eventElement = document.querySelector('[data-event-id], [data-match-id], [data-game-id]');
    if (eventElement) {
      return eventElement.dataset.eventId || eventElement.dataset.matchId || eventElement.dataset.gameId;
    }
    
    return 'current_event';
  }

  extractSport() {
    // Extract sport from URL or page context
    const url = window.location.href.toLowerCase();
    
    if (url.includes('football') || url.includes('soccer')) return 'football';
    if (url.includes('basketball')) return 'basketball';
    if (url.includes('tennis')) return 'tennis';
    if (url.includes('cricket')) return 'cricket';
    if (url.includes('rugby')) return 'rugby';
    if (url.includes('baseball')) return 'baseball';
    if (url.includes('hockey')) return 'hockey';
    
    // Try to extract from navigation or breadcrumbs
    const sportElement = document.querySelector('.sport-name, .breadcrumb-sport, [data-sport]');
    if (sportElement) {
      return sportElement.textContent.toLowerCase().trim() || sportElement.dataset.sport;
    }
    
    return 'football'; // Default fallback
  }

  extractOddsFromContainer(container) {
    // Find odds value in container
    const oddsSelectors = [
      '.odds, .price, .decimal-odds',
      '[data-odds], [data-price]',
      '.bet-button .value, .outcome-odds'
    ];
    
    for (const selector of oddsSelectors) {
      const oddsElement = container.querySelector(selector);
      if (oddsElement) {
        const oddsText = oddsElement.textContent.trim();
        const oddsMatch = oddsText.match(/(\d+\.?\d*)/);
        if (oddsMatch) return oddsMatch[1];
      }
    }
    
    return null;
  }

  extractMarketContext(container) {
    // Extract market context for unique selection identification
    const marketElement = container.closest('.market, .bet-group, .market-group');
    if (marketElement) {
      const marketTitle = marketElement.querySelector('.market-title, .market-name, .bet-type')?.textContent.trim();
      if (marketTitle) {
        return marketTitle.toLowerCase().replace(/\s+/g, '_').substring(0, 20);
      }
    }
    
    return 'unknown_market';
  }

  async checkUserAuthentication() {
    try {
      const response = await fetch('https://betflow.replit.app/api/auth/me', {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const userData = await response.json();
        this.authenticatedUser = userData;
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('[BetFlow] Authentication check failed:', error);
      return false;
    }
  }

  showLoginModal(betData) {
    // Store bet data for after login
    this.currentBetData = betData;
    
    // Create login modal
    const modal = document.createElement('div');
    modal.id = 'betflow-login-modal';
    modal.innerHTML = `
      <div class="betflow-modal-overlay">
        <div class="betflow-modal-content">
          <div class="betflow-modal-header">
            <h3>Login Required</h3>
            <button class="betflow-modal-close">&times;</button>
          </div>
          <div class="betflow-modal-body">
            <p>Please log in to BetFlow to place this bet directly.</p>
            <div class="betflow-bet-preview">
              <strong>Bet Details:</strong><br>
              Bookmaker: ${betData.bookmaker}<br>
              Selection: ${betData.selectionId}<br>
              Odds: ${betData.odds || 'N/A'}
            </div>
            <div class="betflow-modal-actions">
              <button id="betflow-login-btn" class="btn-primary">
                Login to BetFlow
              </button>
              <button id="betflow-continue-normal" class="btn-secondary">
                Continue Normal Bet
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    this.addModalStyles();
    
    // Setup modal event listeners
    this.setupModalEvents(modal, betData);
  }

  addModalStyles() {
    if (document.getElementById('betflow-modal-styles')) return;
    
    const styles = document.createElement('style');
    styles.id = 'betflow-modal-styles';
    styles.textContent = `
      .betflow-modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        z-index: 1000000;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .betflow-modal-content {
        background: white;
        border-radius: 8px;
        max-width: 400px;
        width: 90%;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      }
      
      .betflow-modal-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 16px 20px;
        border-radius: 8px 8px 0 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      
      .betflow-modal-header h3 {
        margin: 0;
        font-size: 18px;
        font-weight: 600;
      }
      
      .betflow-modal-close {
        background: none;
        border: none;
        color: white;
        font-size: 24px;
        cursor: pointer;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 4px;
      }
      
      .betflow-modal-close:hover {
        background: rgba(255, 255, 255, 0.2);
      }
      
      .betflow-modal-body {
        padding: 20px;
      }
      
      .betflow-bet-preview {
        background: #f8f9fa;
        border: 1px solid #e9ecef;
        border-radius: 4px;
        padding: 12px;
        margin: 16px 0;
        font-size: 14px;
        line-height: 1.4;
      }
      
      .betflow-modal-actions {
        display: flex;
        gap: 12px;
        margin-top: 20px;
      }
      
      .betflow-modal-actions button {
        flex: 1;
        padding: 12px 16px;
        border: none;
        border-radius: 6px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      
      .btn-primary {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
      }
      
      .btn-primary:hover {
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
      }
      
      .btn-secondary {
        background: #f8f9fa;
        color: #495057;
        border: 1px solid #dee2e6;
      }
      
      .btn-secondary:hover {
        background: #e9ecef;
      }
    `;
    
    document.head.appendChild(styles);
  }

  setupModalEvents(modal, betData) {
    const closeBtn = modal.querySelector('.betflow-modal-close');
    const loginBtn = modal.querySelector('#betflow-login-btn');
    const continueBtn = modal.querySelector('#betflow-continue-normal');
    
    // Close modal
    const closeModal = () => {
      modal.remove();
    };
    
    closeBtn.addEventListener('click', closeModal);
    
    // Click outside to close
    modal.addEventListener('click', (e) => {
      if (e.target === modal.querySelector('.betflow-modal-overlay')) {
        closeModal();
      }
    });
    
    // Login button
    loginBtn.addEventListener('click', () => {
      closeModal();
      this.openLoginWindow(betData);
    });
    
    // Continue normal bet
    continueBtn.addEventListener('click', () => {
      closeModal();
      // Allow the original bet to proceed normally
      this.performNormalBetClick(betData);
    });
  }

  openLoginWindow(betData) {
    // Open BetFlow login in new tab
    const loginUrl = 'https://betflow.replit.app/auth/signin?redirect=' + 
                    encodeURIComponent(window.location.href) +
                    '&bet_data=' + encodeURIComponent(JSON.stringify(betData));
    
    window.open(loginUrl, '_blank');
  }

  performNormalBetClick(betData) {
    // Find the original button and trigger its normal click behavior
    const buttons = document.querySelectorAll(this.currentBookmaker.placeBetSelector);
    
    for (const button of buttons) {
      if (button.dataset.betflowIntercepted) {
        // Temporarily remove our interceptor
        const clone = button.cloneNode(true);
        button.parentNode.replaceChild(clone, button);
        
        // Trigger click on clean button
        clone.click();
        break;
      }
    }
  }

  async navigateToDirectBetslip(betData) {
    try {
      console.log('[BetFlow] Navigating to direct betslip with data:', betData);
      
      // Generate betslip URL using template
      const url = this.currentBookmaker.betUrlTemplate
        .replace('{selectionId}', betData.selectionId)
        .replace('{marketId}', betData.marketId || 'default')
        .replace('{eventId}', betData.eventId || 'current')
        .replace('{sport}', betData.sport || 'football');
      
      console.log('[BetFlow] Generated betslip URL:', url);
      
      // Open in new tab
      window.open(url, '_blank');
      
      // Show success notification (reuse existing notification system)
      this.showNotification(
        `Opening ${betData.bookmaker} betslip for selection ${betData.selectionId}`,
        'success'
      );
      
      // Track the navigation event
      this.trackBetslipNavigation(betData, url);
      
    } catch (error) {
      console.error('[BetFlow] Error navigating to betslip:', error);
      this.showNotification('Failed to open betslip. Falling back to normal bet.', 'error');
      
      // Fallback to normal bet
      this.performNormalBetClick(betData);
    }
  }

  trackBetslipNavigation(betData, url) {
    // Send tracking data to BetFlow API
    fetch('https://betflow.replit.app/api/track-betslip-navigation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({
        betData,
        generatedUrl: url,
        timestamp: Date.now(),
        userAgent: navigator.userAgent,
        bookmakerSite: window.location.hostname
      })
    }).catch(error => {
      console.debug('[BetFlow] Tracking request failed:', error);
    });
  }
}

// Initialize extension when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new BetFlowExtension());
} else {
  new BetFlowExtension();
}