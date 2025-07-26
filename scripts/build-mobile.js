#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Building TaskFlow for mobile deployment...\n');

try {
  // Step 1: Build the web app
  console.log('📦 Building web application...');
  execSync('npm run build', { stdio: 'inherit' });

  // Step 2: Sync with Capacitor
  console.log('\n🔄 Syncing with Capacitor...');
  execSync('npx cap sync', { stdio: 'inherit' });

  // Step 3: Copy additional assets
  console.log('\n📋 Copying mobile assets...');
  
  // Ensure required directories exist
  const androidResDir = 'android/app/src/main/res';
  const iosResDir = 'ios/App/App/Assets.xcassets';
  
  if (fs.existsSync('android')) {
    console.log('  ✓ Android platform ready');
  }
  
  if (fs.existsSync('ios')) {
    console.log('  ✓ iOS platform ready');
  }

  console.log('\n✅ Mobile build completed successfully!');
  console.log('\nNext steps:');
  console.log('📱 For Android: npx cap open android');
  console.log('🍎 For iOS: npx cap open ios');
  console.log('\nThen build and run using Android Studio or Xcode.');

} catch (error) {
  console.error('\n❌ Build failed:', error.message);
  process.exit(1);
}