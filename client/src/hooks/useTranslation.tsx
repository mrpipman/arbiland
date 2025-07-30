// Simple translation hook replacement
export function useTranslation() {
  const translations = {
    'navigation.dashboard': 'Dashboard',
    'navigation.opportunities': 'Opportunities', 
    'navigation.scanner': 'Scanner',
    'navigation.bookmakers': 'Bookmakers',
    'navigation.analytics': 'Analytics',
    'navigation.portfolio': 'Portfolio',
    'navigation.predictions': 'Predictions',
    'navigation.learning': 'Learning',
    'navigation.achievements': 'Achievements',
    'navigation.community': 'Community',
    'navigation.events': 'Events',
    'navigation.plans': 'Plans',
    'navigation.kycVerification': 'KYC Verification',
    'navigation.affiliate': 'Affiliate'
  }

  const t = (key: string) => translations[key as keyof typeof translations] || key

  return {
    t,
    i18n: {
      language: 'en',
      changeLanguage: (lang: string) => console.log(`Language changed to: ${lang}`)
    }
  }
}