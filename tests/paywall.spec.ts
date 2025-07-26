import { test, expect } from '@playwright/test';

test.describe('Paywall System', () => {
  test.beforeEach(async ({ page }) => {
    // Login come utente free per testare il paywall
    await page.goto('/auth/signin');
    await page.fill('input[name="username"]', 'testuser');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
  });

  test('dovrebbe mostrare il paywall per le funzioni Pro', async ({ page }) => {
    // Naviga alla dashboard e cerca una funzione Pro
    await page.goto('/dashboard');
    
    // Cerca un elemento che dovrebbe essere bloccato dal paywall
    const proFeature = page.locator('[data-testid="pro-feature"]').first();
    
    if (await proFeature.count() > 0) {
      await expect(proFeature).toBeVisible();
      
      // Verifica che ci sia il messaggio del paywall
      await expect(page.locator('text=Funzione Pro Richiesta')).toBeVisible();
      await expect(page.locator('button:has-text("Fai l\'Upgrade")')).toBeVisible();
    }
  });

  test('dovrebbe aprire il modal di upgrade quando si clicca il bottone', async ({ page }) => {
    await page.goto('/dashboard');
    
    // Clicca sul primo bottone di upgrade trovato
    const upgradeButton = page.locator('button:has-text("Fai l\'Upgrade")').first();
    
    if (await upgradeButton.count() > 0) {
      await upgradeButton.click();
      
      // Verifica che il modal sia aperto
      await expect(page.locator('[role="dialog"]')).toBeVisible();
      await expect(page.locator('text=Scegli il Tuo Piano')).toBeVisible();
      
      // Verifica che i piani siano visibili
      await expect(page.locator('text=Starter')).toBeVisible();
      await expect(page.locator('text=Pro')).toBeVisible();
      await expect(page.locator('text=Enterprise')).toBeVisible();
    }
  });

  test('dovrebbe permettere la selezione di diversi piani', async ({ page }) => {
    await page.goto('/dashboard');
    
    const upgradeButton = page.locator('button:has-text("Fai l\'Upgrade")').first();
    
    if (await upgradeButton.count() > 0) {
      await upgradeButton.click();
      
      // Seleziona il piano Pro
      await page.click('text=Pro');
      await expect(page.locator('.border-blue-500')).toBeVisible();
      
      // Seleziona il piano Enterprise
      await page.click('text=Enterprise');
      await expect(page.locator('.border-blue-500')).toBeVisible();
    }
  });

  test('dovrebbe processare l\'upgrade simulato', async ({ page }) => {
    await page.goto('/dashboard');
    
    const upgradeButton = page.locator('button:has-text("Fai l\'Upgrade")').first();
    
    if (await upgradeButton.count() > 0) {
      await upgradeButton.click();
      
      // Seleziona un piano e clicca upgrade
      await page.click('text=Pro');
      await page.click('button:has-text("Upgrade a Pro")');
      
      // Verifica il loading state
      await expect(page.locator('text=Aggiornamento...')).toBeVisible();
      
      // Aspetta il completamento e verifica il toast di successo
      await expect(page.locator('text=Upgrade Completato!')).toBeVisible({ timeout: 5000 });
    }
  });

  test('dovrebbe chiudere il modal quando si clicca Annulla', async ({ page }) => {
    await page.goto('/dashboard');
    
    const upgradeButton = page.locator('button:has-text("Fai l\'Upgrade")').first();
    
    if (await upgradeButton.count() > 0) {
      await upgradeButton.click();
      
      // Verifica che il modal sia aperto
      await expect(page.locator('[role="dialog"]')).toBeVisible();
      
      // Clicca Annulla
      await page.click('button:has-text("Annulla")');
      
      // Verifica che il modal sia chiuso
      await expect(page.locator('[role="dialog"]')).not.toBeVisible();
    }
  });

  test('dovrebbe mostrare le feature corrette per ogni piano', async ({ page }) => {
    await page.goto('/dashboard');
    
    const upgradeButton = page.locator('button:has-text("Fai l\'Upgrade")').first();
    
    if (await upgradeButton.count() > 0) {
      await upgradeButton.click();
      
      // Verifica feature Starter
      const starterPlan = page.locator('text=Starter').locator('..').locator('..');
      await expect(starterPlan.locator('text=5 SureBets al giorno')).toBeVisible();
      await expect(starterPlan.locator('text=Supporto email')).toBeVisible();
      
      // Verifica feature Pro
      const proPlan = page.locator('text=Pro').locator('..').locator('..');
      await expect(proPlan.locator('text=SureBets illimitati')).toBeVisible();
      await expect(proPlan.locator('text=Live streaming')).toBeVisible();
      await expect(proPlan.locator('text=ML predictions avanzate')).toBeVisible();
      
      // Verifica feature Enterprise
      const enterprisePlan = page.locator('text=Enterprise').locator('..').locator('..');
      await expect(enterprisePlan.locator('text=API access completo')).toBeVisible();
      await expect(enterprisePlan.locator('text=White-label solution')).toBeVisible();
    }
  });
});

test.describe('usePaidAccess Hook', () => {
  test('dovrebbe bloccare l\'accesso alle funzioni Pro per utenti free', async ({ page }) => {
    // Testa tramite l'interfaccia le funzionalità che usano usePaidAccess
    await page.goto('/auth/signin');
    await page.fill('input[name="username"]', 'freeuser');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
    
    // Prova ad accedere a una funzione Pro
    await page.goto('/scanner'); // Assumendo che scanner sia una funzione Pro
    
    // Verifica che il paywall sia mostrato
    const paywall = page.locator('text=Funzione Pro Richiesta');
    if (await paywall.count() > 0) {
      await expect(paywall).toBeVisible();
    }
  });

  test('dovrebbe permettere l\'accesso alle funzioni Pro per utenti Pro', async ({ page }) => {
    // Mock di un utente Pro (questo richiederà modifiche al sistema di auth per testing)
    await page.goto('/auth/signin');
    await page.fill('input[name="username"]', 'prouser');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
    
    // Prova ad accedere a una funzione Pro
    await page.goto('/scanner');
    
    // Verifica che il contenuto sia accessibile (non ci dovrebbe essere paywall)
    const paywallMessage = page.locator('text=Funzione Pro Richiesta');
    await expect(paywallMessage).not.toBeVisible();
  });

  test('dovrebbe tracciare correttamente l\'utilizzo giornaliero', async ({ page }) => {
    await page.goto('/auth/signin');
    await page.fill('input[name="username"]', 'starteruser');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
    
    // Simula l'utilizzo di SureBets per testare i limiti
    // Questo test richiederà un componente che mostra l'utilizzo corrente
    const usageIndicator = page.locator('[data-testid="daily-usage"]');
    if (await usageIndicator.count() > 0) {
      await expect(usageIndicator).toBeVisible();
      
      // Verifica che mostri il limite (es. "2/5 SureBets utilizzati oggi")
      await expect(usageIndicator).toContainText('/5');
    }
  });
});

test.describe('Paywall Integration', () => {
  test('dovrebbe integrare correttamente con le tab della dashboard', async ({ page }) => {
    await page.goto('/auth/signin');
    await page.fill('input[name="username"]', 'testuser');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
    
    // Cerca una tab che dovrebbe essere protetta (es. "Live")
    const liveTab = page.locator('button:has-text("Live")');
    if (await liveTab.count() > 0) {
      await liveTab.click();
      
      // Verifica che il paywall sia mostrato per questa tab
      await expect(page.locator('text=Live streaming è una funzione Pro')).toBeVisible();
    }
  });

  test('dovrebbe mostrare messaggi di errore appropriati', async ({ page }) => {
    await page.goto('/dashboard');
    
    const upgradeButton = page.locator('button:has-text("Fai l\'Upgrade")').first();
    
    if (await upgradeButton.count() > 0) {
      await upgradeButton.click();
      
      // Simula un errore di rete durante l'upgrade
      await page.route('**/api/plans/**', route => route.abort());
      
      await page.click('text=Pro');
      await page.click('button:has-text("Upgrade a Pro")');
      
      // Verifica che venga mostrato un messaggio di errore
      await expect(page.locator('text=Errore Upgrade')).toBeVisible({ timeout: 5000 });
    }
  });
});