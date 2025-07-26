# BetFlow Auto-Bet Chrome Extension

A Chrome extension that enables automated arbitrage betting by integrating with the BetFlow platform API.

## Features

- **Automatic Bookmaker Detection**: Recognizes major bookmaker websites
- **One-Click Bet Placement**: Places all profitable bets with a single button click
- **Real-time Status Monitoring**: Shows connection status and betting activity
- **Configurable Settings**: Set profit thresholds, stake limits, and API endpoints
- **Activity Logging**: Tracks all betting activities and results
- **Popup Interface**: Easy-to-use popup for quick access and control

## Installation

1. **Clone or Download** the extension files to a local folder
2. **Open Chrome** and navigate to `chrome://extensions/`
3. **Enable Developer Mode** (toggle in the top-right corner)
4. **Click "Load unpacked"** and select the extension folder
5. **Pin the extension** to your browser toolbar for easy access

## Setup

1. **Click the extension icon** in your browser toolbar
2. **Enable the extension** using the toggle switch
3. **Configure API URL** (default: `http://localhost:5000`)
4. **Set your preferences**:
   - Minimum profit threshold (%)
   - Maximum stake amount (£)
5. **Test the connection** to ensure API connectivity

## Usage

### On Bookmaker Websites

1. **Navigate to a supported bookmaker site**:
   - Bet365 (bet365.com)
   - William Hill (williamhill.com)
   - Pinnacle (pinnacle.com)
   - Betfair (betfair.com)
   - 888sport (888sport.com)

2. **Look for the floating "Place All Bets" button** (appears automatically)

3. **Click "Place All Bets"** to automatically place all profitable arbitrage bets

### Using the Popup

1. **Click the extension icon** to open the popup
2. **Use available actions**:
   - **Test Connection**: Verify API connectivity
   - **Place All Bets**: Trigger bet placement from any tab
   - **Check Balances**: View account balances across bookmakers

## API Integration

The extension integrates with the BetFlow API using these endpoints:

- `GET /api/get_surebets` - Fetch available arbitrage opportunities
- `POST /api/place_bet` - Place individual bets
- `GET /api/get_account_status` - Check account balances

### Required API Response Format

```javascript
// GET /api/get_surebets
{
  "surebets": [
    {
      "id": 1,
      "expectedProfit": "3.25",
      "legs": [
        {
          "bookmaker": "Bet365",
          "market": "Match Winner",
          "selection": "Manchester United",
          "odds": 2.10,
          "stake": 500,
          "potentialReturn": 1050
        }
      ]
    }
  ]
}

// POST /api/place_bet
{
  "success": true,
  "betId": "bet_123456",
  "message": "Bet placed successfully"
}
```

## Security Considerations

- **Credentials**: The extension does not store bookmaker login credentials
- **API Communication**: All API calls are made over HTTPS in production
- **Data Privacy**: Only betting-related data is transmitted
- **Permission Scope**: Extension only accesses specified bookmaker domains

## Configuration Options

| Setting | Description | Default |
|---------|-------------|---------|
| Enable Extension | Master toggle for all functionality | `false` |
| API URL | BetFlow API endpoint | `http://localhost:5000` |
| Min Profit (%) | Minimum profit threshold for bets | `2.0` |
| Max Stake (£) | Maximum amount per individual bet | `1000` |

## Troubleshooting

### Extension Not Working
- Ensure the extension is enabled in the popup
- Check that you're on a supported bookmaker website
- Verify API URL is correct and accessible

### API Connection Issues
- Use "Test Connection" button in popup
- Check that BetFlow API server is running
- Verify network connectivity

### Bets Not Placing
- Check account balances on bookmaker sites
- Ensure betting limits are not exceeded
- Verify bookmaker credentials are valid

## Development

### File Structure
```
extension/
├── manifest.json          # Extension configuration
├── popup.html            # Popup interface
├── popup.js              # Popup functionality
├── popup.css             # Popup styling
├── content.js            # Content script for bookmaker sites
├── styles.css            # Content script styling
├── background.js         # Background service worker
├── icons/                # Extension icons
└── README.md            # This file
```

### Building for Production

1. **Update manifest.json** with production API URLs
2. **Replace localhost URLs** with production endpoints
3. **Add proper icons** to the `icons/` folder
4. **Test thoroughly** on all supported bookmaker sites
5. **Package for Chrome Web Store** using Developer Dashboard

## Support

For issues related to:
- **API Integration**: Check BetFlow server logs
- **Extension Functionality**: Review browser console errors
- **Bookmaker Compatibility**: Verify site structure hasn't changed

## Version History

- **v1.0.0**: Initial release with core auto-betting functionality
- Support for 5 major bookmakers
- Popup interface and settings management
- Real-time status monitoring

## License

This extension is part of the BetFlow platform and follows the same licensing terms.