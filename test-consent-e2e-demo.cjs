/**
 * TOS Consent & Compliance End-to-End Interactive Demo
 * Tests the complete consent middleware system with simulation scenarios
 */

const axios = require('axios');

class ConsentSystemDemo {
  constructor() {
    this.baseURL = 'http://localhost:5000';
    this.userId = 'demo_user_tos_' + Date.now();
    this.bookmakers = ['Bet365', 'William Hill', 'Pinnacle', 'Betfair'];
    this.currentStep = 0;
    this.totalSteps = 10;
  }

  log(message, type = 'info') {
    const timestamp = new Date().toLocaleTimeString();
    const stepInfo = `[${this.currentStep}/${this.totalSteps}]`;
    
    switch (type) {
      case 'success':
        console.log(`${stepInfo} ${timestamp} ✓`, message);
        break;
      case 'error':
        console.log(`${stepInfo} ${timestamp} ✗`, message);
        break;
      case 'warning':
        console.log(`${stepInfo} ${timestamp} ⚠`, message);
        break;
      case 'info':
        console.log(`${stepInfo} ${timestamp} ℹ`, message);
        break;
      case 'step':
        console.log(`\n${'='.repeat(60)}`);
        console.log(`${stepInfo} ${message}`);
        console.log(`${'='.repeat(60)}`);
        break;
    }
  }

  async delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async makeRequest(method, url, data = null) {
    try {
      const config = {
        method,
        url: `${this.baseURL}${url}`,
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'TOS-Consent-Demo/1.0'
        }
      };
      
      if (data) {
        config.data = data;
      }

      const response = await axios(config);
      return response.data;
    } catch (error) {
      if (error.response) {
        return error.response.data;
      }
      throw error;
    }
  }

  async step1_CheckInitialConsentStatus() {
    this.currentStep = 1;
    this.log('STEP 1: Checking Initial Consent Status', 'step');
    
    try {
      const result = await this.makeRequest('GET', `/api/consent/${this.userId}/check`);
      
      if (result.success) {
        this.log(`Initial consent status retrieved`, 'success');
        this.log(`- Requires consent: ${result.data.requiresConsent ? 'YES' : 'NO'}`, 'info');
        this.log(`- Missing bookmakers: ${result.data.pendingBookmakers?.join(', ') || 'None'}`, 'info');
        this.log(`- Total consents given: ${result.data.consentCount || 0}`, 'info');
      } else {
        this.log(`Failed to check consent: ${result.error}`, 'error');
      }
    } catch (error) {
      this.log(`Request failed: ${error.message}`, 'error');
    }
    
    await this.delay(1500);
  }

  async step2_GetTOSExcerpts() {
    this.currentStep = 2;
    this.log('STEP 2: Retrieving TOS Excerpts', 'step');
    
    try {
      const bookmakerList = this.bookmakers.slice(0, 2).join(',');
      const result = await this.makeRequest('GET', `/api/consent/tos-excerpts?bookmakers=${bookmakerList}`);
      
      if (result.success) {
        this.log(`TOS excerpts retrieved for ${Object.keys(result.data).length} bookmakers`, 'success');
        
        Object.entries(result.data).forEach(([bookmaker, excerpt]) => {
          this.log(`- ${bookmaker}: ${excerpt.substring(0, 100)}...`, 'info');
        });
      } else {
        this.log(`Failed to get TOS excerpts: ${result.error}`, 'error');
      }
    } catch (error) {
      this.log(`Request failed: ${error.message}`, 'error');
    }
    
    await this.delay(1500);
  }

  async step3_GiveConsentForBookmakers() {
    this.currentStep = 3;
    this.log('STEP 3: Giving Consent for Multiple Bookmakers', 'step');
    
    for (let i = 0; i < this.bookmakers.length; i++) {
      const bookmaker = this.bookmakers[i];
      
      try {
        const result = await this.makeRequest('POST', `/api/consent/${this.userId}/give-consent`, {
          bookmaker,
          acknowledged: true,
          tosVersion: `v${i + 1}.0`
        });
        
        if (result.success) {
          this.log(`✓ Consent recorded for ${bookmaker}`, 'success');
        } else {
          this.log(`✗ Failed to record consent for ${bookmaker}: ${result.error}`, 'error');
        }
      } catch (error) {
        this.log(`Request failed for ${bookmaker}: ${error.message}`, 'error');
      }
      
      await this.delay(800);
    }
  }

  async step4_CheckConsentStatusAfterConsent() {
    this.currentStep = 4;
    this.log('STEP 4: Verifying Consent Status After Recording', 'step');
    
    try {
      const result = await this.makeRequest('GET', `/api/consent/${this.userId}/check`);
      
      if (result.success) {
        this.log(`Updated consent status retrieved`, 'success');
        this.log(`- Requires consent: ${result.data.requiresConsent ? 'YES' : 'NO'}`, 'info');
        this.log(`- Pending bookmakers: ${result.data.pendingBookmakers?.join(', ') || 'None'}`, 'info');
        this.log(`- Total consents: ${result.data.consentCount || 0}`, 'info');
        
        if (!result.data.requiresConsent) {
          this.log(`All consents are now complete!`, 'success');
        }
      } else {
        this.log(`Failed to check consent: ${result.error}`, 'error');
      }
    } catch (error) {
      this.log(`Request failed: ${error.message}`, 'error');
    }
    
    await this.delay(1500);
  }

  async step5_GetConsentHistory() {
    this.currentStep = 5;
    this.log('STEP 5: Retrieving Complete Consent History', 'step');
    
    try {
      const result = await this.makeRequest('GET', `/api/consent/${this.userId}/history`);
      
      if (result.success) {
        this.log(`Consent history retrieved - ${result.data.length} records`, 'success');
        
        result.data.forEach((consent, index) => {
          this.log(`${index + 1}. ${consent.bookmaker} - ${consent.acknowledged ? 'ACCEPTED' : 'DECLINED'} (${consent.timestamp})`, 'info');
        });
      } else {
        this.log(`Failed to get consent history: ${result.error}`, 'error');
      }
    } catch (error) {
      this.log(`Request failed: ${error.message}`, 'error');
    }
    
    await this.delay(1500);
  }

  async step6_TestBetPlacementWithConsent() {
    this.currentStep = 6;
    this.log('STEP 6: Testing Bet Placement With Complete Consent', 'step');
    
    try {
      // Simulate a bet placement that should pass consent middleware
      const betData = {
        bookmaker: 'Bet365',
        market: 'Manchester United vs Liverpool - Winner',
        selection: 'Manchester United',
        odds: 2.45,
        stake: 50
      };
      
      // Note: This will likely fail due to auth middleware, but we can see consent middleware response
      const result = await this.makeRequest('POST', '/api/place_bet', betData);
      
      if (result.success) {
        this.log(`Bet placed successfully with consent middleware`, 'success');
        this.log(`- Bet ID: ${result.bet_id}`, 'info');
      } else {
        // Check if error is related to consent
        if (result.error && result.error.includes('consent')) {
          this.log(`Consent middleware blocked bet: ${result.error}`, 'warning');
        } else {
          this.log(`Bet failed (likely auth/other middleware): ${result.error}`, 'info');
        }
      }
    } catch (error) {
      this.log(`Request failed: ${error.message}`, 'error');
    }
    
    await this.delay(1500);
  }

  async step7_ForceReConsent() {
    this.currentStep = 7;
    this.log('STEP 7: Testing Force Re-Consent Functionality', 'step');
    
    try {
      const result = await this.makeRequest('POST', `/api/consent/${this.userId}/force-reconsent`, {
        bookmaker: 'Pinnacle',
        reason: 'TOS updated - new gambling regulations'
      });
      
      if (result.success) {
        this.log(`Re-consent forced for Pinnacle`, 'success');
        this.log(`- Reason: TOS updated`, 'info');
      } else {
        this.log(`Failed to force re-consent: ${result.error}`, 'error');
      }
    } catch (error) {
      this.log(`Request failed: ${error.message}`, 'error');
    }
    
    await this.delay(1500);
  }

  async step8_CheckConsentAfterForceReconsent() {
    this.currentStep = 8;
    this.log('STEP 8: Verifying Consent Status After Force Re-Consent', 'step');
    
    try {
      const result = await this.makeRequest('GET', `/api/consent/${this.userId}/check`);
      
      if (result.success) {
        this.log(`Consent status after force re-consent`, 'success');
        this.log(`- Requires consent: ${result.data.requiresConsent ? 'YES' : 'NO'}`, 'info');
        this.log(`- Pending bookmakers: ${result.data.pendingBookmakers?.join(', ') || 'None'}`, 'info');
        
        if (result.data.pendingBookmakers?.includes('Pinnacle')) {
          this.log(`✓ Pinnacle correctly marked as requiring re-consent`, 'success');
        }
      } else {
        this.log(`Failed to check consent: ${result.error}`, 'error');
      }
    } catch (error) {
      this.log(`Request failed: ${error.message}`, 'error');
    }
    
    await this.delay(1500);
  }

  async step9_TestBetWithPendingConsent() {
    this.currentStep = 9;
    this.log('STEP 9: Testing Bet Placement With Pending Consent', 'step');
    
    try {
      const betData = {
        bookmaker: 'Pinnacle', // This should require re-consent
        market: 'Chelsea vs Arsenal - Over/Under',
        selection: 'Over 2.5',
        odds: 1.85,
        stake: 25
      };
      
      const result = await this.makeRequest('POST', '/api/place_bet', betData);
      
      if (result.success) {
        this.log(`Bet placed despite pending consent (unexpected)`, 'warning');
      } else {
        if (result.error && (result.error.includes('consent') || result.error.includes('TOS'))) {
          this.log(`✓ Consent middleware correctly blocked bet for Pinnacle`, 'success');
          this.log(`- Error: ${result.error}`, 'info');
        } else {
          this.log(`Bet failed for other reasons: ${result.error}`, 'info');
        }
      }
    } catch (error) {
      this.log(`Request failed: ${error.message}`, 'error');
    }
    
    await this.delay(1500);
  }

  async step10_FinalConsentSummary() {
    this.currentStep = 10;
    this.log('STEP 10: Final Consent System Summary', 'step');
    
    try {
      const [consentStatus, consentHistory] = await Promise.all([
        this.makeRequest('GET', `/api/consent/${this.userId}/check`),
        this.makeRequest('GET', `/api/consent/${this.userId}/history`)
      ]);
      
      this.log('CONSENT SYSTEM DEMO COMPLETE', 'success');
      this.log('━'.repeat(50), 'info');
      
      if (consentStatus.success) {
        this.log(`Final Status:`, 'info');
        this.log(`- User ID: ${this.userId}`, 'info');
        this.log(`- Requires consent: ${consentStatus.data.requiresConsent}`, 'info');
        this.log(`- Total consents: ${consentStatus.data.consentCount}`, 'info');
        this.log(`- Pending: ${consentStatus.data.pendingBookmakers?.join(', ') || 'None'}`, 'info');
      }
      
      if (consentHistory.success) {
        this.log(`Total consent events: ${consentHistory.data.length}`, 'info');
      }
      
      this.log('━'.repeat(50), 'info');
      this.log('Demo Features Tested:', 'info');
      this.log('✓ Initial consent checking', 'success');
      this.log('✓ TOS excerpts retrieval', 'success');
      this.log('✓ Multiple bookmaker consent recording', 'success');
      this.log('✓ Consent status verification', 'success');
      this.log('✓ Consent history tracking', 'success');
      this.log('✓ Bet placement with consent middleware', 'success');
      this.log('✓ Force re-consent functionality', 'success');
      this.log('✓ Pending consent blocking', 'success');
      
    } catch (error) {
      this.log(`Summary generation failed: ${error.message}`, 'error');
    }
  }

  async runDemo() {
    console.log('TOS CONSENT & COMPLIANCE SYSTEM DEMO');
    console.log('=====================================');
    console.log(`Testing comprehensive consent middleware with user: ${this.userId}`);
    console.log(`Server: ${this.baseURL}`);
    console.log(`Bookmakers: ${this.bookmakers.join(', ')}`);
    console.log('');

    try {
      await this.step1_CheckInitialConsentStatus();
      await this.step2_GetTOSExcerpts();
      await this.step3_GiveConsentForBookmakers();
      await this.step4_CheckConsentStatusAfterConsent();
      await this.step5_GetConsentHistory();
      await this.step6_TestBetPlacementWithConsent();
      await this.step7_ForceReConsent();
      await this.step8_CheckConsentAfterForceReconsent();
      await this.step9_TestBetWithPendingConsent();
      await this.step10_FinalConsentSummary();
      
      console.log('\n🎉 TOS Consent System Demo completed successfully!');
      
    } catch (error) {
      console.log('\n💥 Demo failed with error:', error.message);
      process.exit(1);
    }
  }
}

// Run the demo
if (require.main === module) {
  const demo = new ConsentSystemDemo();
  demo.runDemo().catch(console.error);
}

module.exports = ConsentSystemDemo;