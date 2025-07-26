// ArbiBoard Browser Extension - Content Script
// Intercepts betting actions and provides direct betslip navigation

interface BookmakerConfig {
  name: string;
  betUrlTemplate: string;
  selectors: {
    betButton: string;
    odds: string;
    selection: string;
  };
}

// Bookmaker configurations
const BOOKMAKER_CONFIGS: Record<string, BookmakerConfig> = {
  'bet365': {
    name: 'Bet365',
    betUrlTemplate: 'https://www.bet365.com/betslip/?selection={selection}&odds={odds}',
    selectors: {
      betButton: '.betslip-add-button, [data-test="add-to-betslip"]',
      odds: '.price, .odds-value',
      selection: '[data-selection-id]',
    },
  },
  'williamhill': {
    name: 'William Hill',
    betUrlTemplate: 'https://sports.williamhill.com/betting/betslip?selection={selection}',
    selectors: {
      betButton: '.add-to-betslip, .bet-button',
      odds: '.odds, .decimal-odds',
      selection: '[data-selection]',
    },
  },
  'betfair': {
    name: 'Betfair',
    betUrlTemplate: 'https://www.betfair.com/exchange/betslip?selection={selection}&odds={odds}',
    selectors: {
      betButton: '.lay-button, .back-button',
      odds: '.runner-price',
      selection: '[data-selection-id]',
    },
  },
  'pinnacle': {
    name: 'Pinnacle',
    betUrlTemplate: 'https://www.pinnacle.com/betslip?selection={selection}',
    selectors: {
      betButton: '.add-bet-button',
      odds: '.formatted-price',
      selection: '[data-test-id*="selection"]',
    },
  },
};

class ArbiboardExtension {
  private config: BookmakerConfig | null = null;
  private isActive = false;
  private opportunities: any[] = [];

  constructor() {
    this.detectBookmaker();
    this.initialize();
  }

  private detectBookmaker(): void {
    const hostname = window.location.hostname.toLowerCase();
    
    for (const [key, config] of Object.entries(BOOKMAKER_CONFIGS)) {
      if (hostname.includes(key.replace(/\d+/g, ''))) {
        this.config = config;
        break;
      }
    }
  }

  private async initialize(): Promise<void> {
    if (!this.config) return;

    // Load ArbiBoard opportunities
    await this.loadOpportunities();
    
    // Inject UI overlay
    this.injectOverlay();
    
    // Set up event listeners
    this.setupEventListeners();
    
    this.isActive = true;
    console.log(`ArbiBoard extension active on ${this.config.name}`);
  }

  private async loadOpportunities(): Promise<void> {
    try {
      // In production, this would call the actual ArbiBoard API
      const response = await fetch('https://api.arbiboard.com/opportunities', {
        headers: {
          'Authorization': `Bearer ${await this.getApiKey()}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        this.opportunities = data.opportunities || [];
      }
    } catch (error) {
      console.warn('Failed to load ArbiBoard opportunities:', error);
      // Fallback to mock data for demonstration
      this.opportunities = this.getMockOpportunities();
    }
  }

  private getMockOpportunities(): any[] {
    return [
      {
        id: 'arb_001',
        event: 'Manchester United vs Liverpool',
        market: 'match_winner',
        selection: 'home',
        odds: 2.10,
        roi: 3.2,
        stake: 476.19,
        profit: 45.24,
      },
      {
        id: 'arb_002',
        event: 'Barcelona vs Real Madrid',
        market: 'over_2.5_goals',
        selection: 'over',
        odds: 1.85,
        roi: 2.8,
        stake: 540.54,
        profit: 38.12,
      },
    ];
  }

  private async getApiKey(): Promise<string> {
    return new Promise((resolve) => {
      chrome.storage.sync.get(['arbiboard_api_key'], (result) => {
        resolve(result.arbiboard_api_key || '');
      });
    });
  }

  private injectOverlay(): void {
    const overlay = document.createElement('div');
    overlay.id = 'arbiboard-overlay';
    overlay.innerHTML = `
      <div class="arbiboard-widget">
        <div class="arbiboard-header">
          <img src="${chrome.runtime.getURL('icons/icon-16.png')}" alt="ArbiBoard">
          <span>ArbiBoard</span>
          <button id="arbiboard-toggle" class="toggle-btn">▼</button>
        </div>
        <div id="arbiboard-content" class="arbiboard-content">
          <div class="opportunities-list">
            ${this.renderOpportunities()}
          </div>
        </div>
      </div>
    `;

    // Add styles
    const styles = document.createElement('style');
    styles.textContent = `
      #arbiboard-overlay {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 999999;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        font-size: 14px;
      }
      
      .arbiboard-widget {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        min-width: 280px;
        max-width: 350px;
        overflow: hidden;
        transition: all 0.3s ease;
      }
      
      .arbiboard-header {
        padding: 12px 16px;
        background: rgba(255,255,255,0.1);
        display: flex;
        align-items: center;
        gap: 8px;
        color: white;
        font-weight: 600;
        cursor: pointer;
      }
      
      .arbiboard-header img {
        width: 16px;
        height: 16px;
      }
      
      .toggle-btn {
        margin-left: auto;
        background: none;
        border: none;
        color: white;
        font-size: 12px;
        cursor: pointer;
        transition: transform 0.3s ease;
      }
      
      .arbiboard-content {
        background: white;
        max-height: 400px;
        overflow-y: auto;
        transition: max-height 0.3s ease;
      }
      
      .arbiboard-content.collapsed {
        max-height: 0;
      }
      
      .opportunity-item {
        padding: 12px 16px;
        border-bottom: 1px solid #f0f0f0;
        cursor: pointer;
        transition: background-color 0.2s ease;
      }
      
      .opportunity-item:hover {
        background-color: #f8f9fa;
      }
      
      .opportunity-event {
        font-weight: 600;
        color: #2d3748;
        margin-bottom: 4px;
        font-size: 13px;
      }
      
      .opportunity-details {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 12px;
        color: #718096;
      }
      
      .opportunity-roi {
        background: #48bb78;
        color: white;
        padding: 2px 6px;
        border-radius: 12px;
        font-weight: 600;
      }
      
      .opportunity-stake {
        font-weight: 600;
        color: #2d3748;
      }
      
      .no-opportunities {
        padding: 20px 16px;
        text-align: center;
        color: #718096;
        font-size: 13px;
      }
      
      .place-bet-btn {
        background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        margin-top: 8px;
        width: 100%;
        transition: all 0.2s ease;
      }
      
      .place-bet-btn:hover {
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(72, 187, 120, 0.3);
      }
      
      @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
      }
      
      .arbiboard-widget.has-opportunities {
        animation: pulse 2s infinite;
      }
    `;

    document.head.appendChild(styles);
    document.body.appendChild(overlay);

    // Toggle functionality
    document.getElementById('arbiboard-toggle')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleWidget();
    });
  }

  private renderOpportunities(): string {
    if (this.opportunities.length === 0) {
      return '<div class="no-opportunities">No arbitrage opportunities found for this page.</div>';
    }

    return this.opportunities.map(opp => `
      <div class="opportunity-item" data-opportunity-id="${opp.id}">
        <div class="opportunity-event">${opp.event}</div>
        <div class="opportunity-details">
          <span class="opportunity-stake">$${opp.stake}</span>
          <span class="opportunity-roi">+${opp.roi}%</span>
        </div>
        <button class="place-bet-btn" data-selection="${opp.selection}" data-odds="${opp.odds}">
          Place Bet (${opp.selection} @ ${opp.odds})
        </button>
      </div>
    `).join('');
  }

  private toggleWidget(): void {
    const content = document.getElementById('arbiboard-content');
    const toggleBtn = document.getElementById('arbiboard-toggle');
    
    if (content && toggleBtn) {
      content.classList.toggle('collapsed');
      toggleBtn.textContent = content.classList.contains('collapsed') ? '▲' : '▼';
    }
  }

  private setupEventListeners(): void {
    if (!this.config) return;

    // Intercept "Place Bet" clicks from ArbiBoard overlay
    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      
      if (target.classList.contains('place-bet-btn')) {
        event.preventDefault();
        event.stopPropagation();
        
        const selection = target.getAttribute('data-selection');
        const odds = target.getAttribute('data-odds');
        
        if (selection && odds) {
          this.placeBet(selection, odds);
        }
      }
    });

    // Monitor existing bookmaker bet buttons
    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      
      if (this.isBetButton(target)) {
        this.enhanceBetButton(target);
      }
    });

    // Update opportunities periodically
    setInterval(() => {
      this.loadOpportunities().then(() => {
        this.updateOverlay();
      });
    }, 30000); // Every 30 seconds
  }

  private isBetButton(element: HTMLElement): boolean {
    if (!this.config) return false;
    
    return element.matches(this.config.selectors.betButton) ||
           element.closest(this.config.selectors.betButton) !== null;
  }

  private enhanceBetButton(button: HTMLElement): void {
    // Add ArbiBoard styling to existing bet buttons
    button.style.border = '2px solid #667eea';
    button.style.position = 'relative';
    
    // Add ArbiBoard badge
    const badge = document.createElement('div');
    badge.textContent = 'AB';
    badge.style.cssText = `
      position: absolute;
      top: -5px;
      right: -5px;
      background: #667eea;
      color: white;
      border-radius: 50%;
      width: 16px;
      height: 16px;
      font-size: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
    `;
    
    button.style.position = 'relative';
    button.appendChild(badge);
  }

  private placeBet(selection: string, odds: string): void {
    if (!this.config) return;

    try {
      // Generate bet URL using bookmaker's template
      const betUrl = this.config.betUrlTemplate
        .replace('{selection}', encodeURIComponent(selection))
        .replace('{odds}', encodeURIComponent(odds));

      // Open bet slip in new tab
      window.open(betUrl, '_blank', 'noopener,noreferrer');
      
      // Track the bet placement in ArbiBoard
      this.trackBetPlacement(selection, odds);
      
      // Show confirmation
      this.showNotification(`Bet placed: ${selection} @ ${odds}`, 'success');
      
    } catch (error) {
      console.error('Failed to place bet:', error);
      this.showNotification('Failed to place bet', 'error');
    }
  }

  private async trackBetPlacement(selection: string, odds: string): Promise<void> {
    try {
      await fetch('https://api.arbiboard.com/track-bet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${await this.getApiKey()}`,
        },
        body: JSON.stringify({
          bookmaker: this.config?.name,
          selection,
          odds: parseFloat(odds),
          timestamp: new Date().toISOString(),
          url: window.location.href,
        }),
      });
    } catch (error) {
      console.warn('Failed to track bet placement:', error);
    }
  }

  private showNotification(message: string, type: 'success' | 'error'): void {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 80px;
      right: 20px;
      z-index: 1000000;
      background: ${type === 'success' ? '#48bb78' : '#e53e3e'};
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px;
      font-weight: 600;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      animation: slideIn 0.3s ease;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease forwards';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  private updateOverlay(): void {
    const content = document.getElementById('arbiboard-content');
    const widget = document.querySelector('.arbiboard-widget') as HTMLElement;
    
    if (content && widget) {
      content.innerHTML = `
        <div class="opportunities-list">
          ${this.renderOpportunities()}
        </div>
      `;
      
      // Add pulse animation if opportunities are available
      if (this.opportunities.length > 0) {
        widget.classList.add('has-opportunities');
      } else {
        widget.classList.remove('has-opportunities');
      }
    }
  }
}

// Initialize extension when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new ArbiboardExtension();
  });
} else {
  new ArbiboardExtension();
}

// Add CSS animation keyframes
const animationStyles = document.createElement('style');
animationStyles.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); }
    to { transform: translateX(0); }
  }
  
  @keyframes slideOut {
    from { transform: translateX(0); }
    to { transform: translateX(100%); }
  }
`;
document.head.appendChild(animationStyles);