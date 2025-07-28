# Sidebar Navigation Fix for Basics Plan

## 🎯 OBJETIVO
Mostrare nella sidebar solo le features incluse nel piano Basics:
- ✅ 50 arbitrage opportunities daily → `/opportunities`
- ✅ Live streaming & notifications → Sidebar notifications
- ✅ Analytics & Kelly Criterion → `/analytics`
- ✅ Dutch matching tools → `/matcher`
- ✅ 50 bookmaker access → `/bookmakers`

## 📋 NAVIGATION MAPPING BASICS PLAN

### ✅ FEATURES INCLUSE (Basics Plan):
```typescript
{ name: 'Dashboard', href: '/', icon: BarChart3 },
{ name: 'Opportunities', href: '/opportunities', icon: Search, badge: '47' },
{ name: 'Scanner', href: '/scanner', icon: Radar },
{ name: 'Dutch Matcher', href: '/matcher', icon: Calculator },
{ name: 'Bookmakers', href: '/bookmakers', icon: Building },
{ name: 'Analytics', href: '/analytics', icon: BarChart3 },
{ name: 'Learning', href: '/learning', icon: GraduationCap },
{ name: 'Plans', href: '/plans', icon: Crown },
{ name: 'Affiliate', href: '/affiliate', icon: Globe },
{ name: 'Settings', href: '/settings', icon: Settings },
```

### ❌ FEATURES ESCLUSE (Standard/Premium only):
```typescript
{ name: 'Bonus Bookmaker', href: '/bonuses' },      // Standard+
{ name: 'Portfolio', href: '/portfolio' },           // Standard+
{ name: 'Predictions', href: '/predictions' },       // Standard+
{ name: 'Achievements', href: '/achievements' },     // Standard+
{ name: 'Community', href: '/community' },           // Standard+
{ name: 'Events', href: '/events' },                 // Standard+
{ name: 'KYC Verification', href: '/kyc' },          // Premium+
```

### ❌ ADMIN SECTIONS (Admin only):
```typescript
'--- ADMIN ---'                              // Admin only
'/admin/dashboard'                           // Admin only
'/admin/affiliate-revenue'                   // Admin only
'/strategic-dashboard'                       // Admin only
// ... all other admin features
```

## 🔧 IMPLEMENTATION
1. ✅ Aggiunto `plans` array a ogni navigation item
2. ✅ Implementato `getCurrentPlan()` function 
3. ✅ Filtro `navigation.filter()` basato su `currentPlan`
4. ✅ Basics plan mostra solo features incluse nel piano

## 🧪 EXPECTED RESULT
**Login Basics → Sidebar shows:**
- Dashboard
- Opportunities  
- Scanner
- Dutch Matcher
- Bookmakers
- Analytics
- Learning
- Plans
- Affiliate  
- Settings

**NO Admin sections, NO Premium features.**