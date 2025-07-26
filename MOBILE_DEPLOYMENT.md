# BetFlow Mobile Deployment Guide

This guide covers deploying BetFlow as a native mobile application using Capacitor for iOS and Android platforms.

## Prerequisites

- Node.js 18+ installed
- Capacitor CLI installed globally (`npm install -g @capacitor/cli`)
- Xcode (for iOS development)
- Android Studio (for Android development)
- Valid Apple Developer Account (for iOS App Store)
- Google Play Console Account (for Google Play Store)

## Quick Start

### 1. Build Web Assets
```bash
npm run build
```

### 2. Sync with Mobile Platforms
```bash
npx cap sync
```

### 3. Open Native IDEs
```bash
# For iOS
npx cap open ios

# For Android  
npx cap open android
```

## Detailed Setup

### iOS Development

#### Prerequisites
- macOS with Xcode 14+
- iOS Simulator or physical iPhone/iPad
- Apple Developer Account ($99/year for App Store)

#### Steps
1. **Open Xcode Project**
   ```bash
   npx cap open ios
   ```

2. **Configure App Settings**
   - Open `ios/App/App/Info.plist`
   - Update app name, bundle ID, and version
   - Configure URL schemes for deep linking

3. **Add App Icons and Splash Screens**
   - Use Xcode's App Icon & Launch Image generator
   - Provide icons for all required sizes (20x20 to 1024x1024)
   - Configure launch screen storyboard

4. **Configure Capabilities**
   - Enable Push Notifications in Signing & Capabilities
   - Add Background App Refresh capability
   - Configure Associated Domains for deep links

5. **Test on Simulator**
   ```bash
   npx cap run ios
   ```

6. **Build for Distribution**
   - Archive in Xcode
   - Upload to App Store Connect
   - Submit for review

### Android Development

#### Prerequisites
- Android Studio 4.2+
- Android SDK (API level 21+)
- Java Development Kit (JDK) 11+

#### Steps
1. **Open Android Studio**
   ```bash
   npx cap open android
   ```

2. **Configure App Settings**
   - Edit `android/app/src/main/AndroidManifest.xml`
   - Update app name, package name, and permissions
   - Configure intent filters for deep linking

3. **Add App Icons and Splash Screens**
   - Use Android Studio's Image Asset Studio
   - Generate adaptive icons for all density buckets
   - Configure splash screen in `themes.xml`

4. **Configure Build Settings**
   - Edit `android/app/build.gradle`
   - Set target SDK version and minimum SDK version
   - Configure signing for release builds

5. **Test on Emulator/Device**
   ```bash
   npx cap run android
   ```

6. **Build for Distribution**
   - Generate signed APK or AAB
   - Upload to Google Play Console
   - Submit for review

## Native Features Configuration

### Push Notifications

#### iOS Setup
1. **Enable Push Notifications in Xcode**
   - Go to Signing & Capabilities
   - Add Push Notifications capability

2. **Configure APNs**
   - Generate APNs certificate in Apple Developer Portal
   - Upload certificate to your push notification service

#### Android Setup  
1. **Configure Firebase**
   - Create Firebase project
   - Download `google-services.json`
   - Place in `android/app/` directory

2. **Update Build Files**
   - Add Google Services plugin to `build.gradle`
   - Configure Firebase Cloud Messaging

### Deep Linking

#### iOS URL Schemes
```xml
<!-- ios/App/App/Info.plist -->
<key>CFBundleURLTypes</key>
<array>
  <dict>
    <key>CFBundleURLName</key>
    <string>com.betflow.app</string>
    <key>CFBundleURLSchemes</key>
    <array>
      <string>betflow</string>
    </array>
  </dict>
</array>
```

#### Android Intent Filters
```xml
<!-- android/app/src/main/AndroidManifest.xml -->
<intent-filter android:autoVerify="true">
  <action android:name="android.intent.action.VIEW" />
  <category android:name="android.intent.category.DEFAULT" />
  <category android:name="android.intent.category.BROWSABLE" />
  <data android:scheme="https" android:host="betflow.replit.app" />
</intent-filter>
```

## Build Scripts

### Development
```bash
# Build and run on iOS simulator
npm run mobile:run:ios

# Build and run on Android emulator
npm run mobile:run:android
```

### Production
```bash
# Build web assets and sync
npm run mobile:build

# Open for final build in native IDEs
npm run mobile:ios      # Opens Xcode
npm run mobile:android  # Opens Android Studio
```

## PWA vs Native App Features

| Feature | PWA | Native iOS | Native Android |
|---------|-----|------------|----------------|
| Push Notifications | ✅ Web Push | ✅ APNs | ✅ FCM |
| Offline Storage | ✅ Cache API | ✅ + Native DB | ✅ + Native DB |
| Camera Access | ✅ WebRTC | ✅ Native API | ✅ Native API |
| Background Sync | ✅ Service Worker | ✅ Background App Refresh | ✅ Background Services |
| App Store Distribution | ❌ Web only | ✅ App Store | ✅ Google Play |
| Deep Linking | ✅ URL routing | ✅ Custom schemes | ✅ Intent filters |

## Deployment Checklist

### Pre-Deploy
- [ ] Test all features on target platforms
- [ ] Verify push notifications work
- [ ] Test deep linking functionality
- [ ] Check offline capabilities
- [ ] Validate app icons and splash screens
- [ ] Test on various screen sizes

### iOS App Store
- [ ] Configure app metadata in App Store Connect
- [ ] Upload screenshots for all device types
- [ ] Set app pricing and availability
- [ ] Submit for App Review
- [ ] Monitor review status and respond to feedback

### Google Play Store
- [ ] Complete store listing in Play Console
- [ ] Upload feature graphics and screenshots
- [ ] Set content rating and pricing
- [ ] Submit for review
- [ ] Monitor review status and respond to feedback

## Troubleshooting

### Common Issues

#### Build Failures
```bash
# Clean and rebuild
npx cap clean
npm run build
npx cap sync
```

#### iOS Simulator Issues
```bash
# Reset iOS Simulator
Device > Erase All Content and Settings
```

#### Android Build Issues
```bash
# Clean Android build
cd android
./gradlew clean
cd ..
npx cap sync android
```

### Plugin Conflicts
- Check `capacitor.config.ts` for plugin configuration
- Verify all plugins are compatible with Capacitor 5+
- Update plugins to latest versions

### Performance Optimization
- Enable WebView debugging for troubleshooting
- Use native navigation for better UX
- Implement lazy loading for large datasets
- Optimize images and assets for mobile

## Monitoring and Analytics

### Crash Reporting
- Integrate Sentry for error tracking
- Monitor native crashes and JavaScript errors
- Set up performance monitoring

### User Analytics
- Track app usage patterns
- Monitor push notification engagement
- Analyze user flows and conversion rates

## Security Considerations

### App Security
- Implement certificate pinning
- Use encrypted storage for sensitive data
- Validate all API communications
- Follow platform security guidelines

### API Security  
- Use secure authentication tokens
- Implement rate limiting
- Validate all user inputs
- Monitor for suspicious activities

## Support and Resources

### Documentation
- [Capacitor Official Docs](https://capacitorjs.com/docs)
- [iOS Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Android Design Guidelines](https://developer.android.com/design)

### Community
- [Capacitor Discord](https://discord.gg/UPYYRhtyzp)
- [Ionic Forum](https://forum.ionicframework.com/)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/capacitor)

---

For additional support, please refer to the main [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) or contact the development team.