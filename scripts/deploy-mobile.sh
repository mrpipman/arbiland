#!/bin/bash

echo "🚀 TaskFlow Mobile Deployment Script"
echo "======================================"

# Check if platform argument is provided
if [ $# -eq 0 ]; then
    echo "Usage: $0 [android|ios|both]"
    exit 1
fi

PLATFORM=$1

# Function to build web assets
build_web() {
    echo "📦 Building web application..."
    npm run build
    if [ $? -ne 0 ]; then
        echo "❌ Web build failed"
        exit 1
    fi
    echo "✅ Web build completed"
}

# Function to sync with Capacitor
sync_capacitor() {
    echo "🔄 Syncing with Capacitor..."
    npx cap sync
    if [ $? -ne 0 ]; then
        echo "❌ Capacitor sync failed"
        exit 1
    fi
    echo "✅ Capacitor sync completed"
}

# Function to open Android
open_android() {
    echo "🤖 Opening Android Studio..."
    npx cap open android
}

# Function to open iOS
open_ios() {
    echo "🍎 Opening Xcode..."
    npx cap open ios
}

# Main deployment flow
build_web
sync_capacitor

case $PLATFORM in
    "android")
        open_android
        ;;
    "ios")
        open_ios
        ;;
    "both")
        echo "📱 Opening both platforms..."
        open_android &
        sleep 2
        open_ios &
        ;;
    *)
        echo "❌ Invalid platform. Use: android, ios, or both"
        exit 1
        ;;
esac

echo ""
echo "🎉 Mobile deployment process initiated!"
echo "Next steps:"
echo "1. Build and test in the native IDE"
echo "2. Configure app signing for release builds"
echo "3. Deploy to app stores when ready"