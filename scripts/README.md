# BetFlow Auto-Bet CLI Bot

A command-line interface bot for automated arbitrage betting using the BetFlow platform.

## Features

- **Automated Bet Placement**: Fetches SureBets and places profitable bets automatically
- **Bookmaker Integration**: Loads credentials from Supabase and places bets via API
- **Risk Management**: Configurable profit thresholds and stake limits
- **Comprehensive Logging**: Detailed success/failure reporting
- **Dry Run Mode**: Test functionality without placing real bets
- **Balance Checking**: Monitor account balances across bookmakers

## Installation

The bot requires Node.js and TypeScript execution environment.

Dependencies are already installed in the project:
- `commander` - CLI framework
- `node-fetch` - HTTP requests
- `tsx` - TypeScript execution

## Usage

### Basic Commands

```bash
# Test connection and credentials
tsx bot.ts test

# Run bot in dry-run mode (no real bets)
tsx bot.ts run --dry-run

# Run bot with live betting
tsx bot.ts run

# Check account balances
tsx bot.ts balances
```

### Advanced Configuration

```bash
# Custom profit threshold and stake limits
tsx bot.ts run --min-profit 3.0 --max-stake 500

# Different user and API endpoint
tsx bot.ts run --user-id 2 --base-url https://api.betflow.com

# Full configuration example
tsx bot.ts run \
  --user-id 1 \
  --min-profit 2.5 \
  --max-stake 1000 \
  --base-url http://localhost:5000
```

## Command Reference

### `test`
Tests connection and validates configuration.

**Options:**
- `-u, --user-id <id>` - User ID (default: 1)
- `--base-url <url>` - API base URL (default: http://localhost:5000)

**Example:**
```bash
tsx bot.ts test --user-id 1
```

### `run`
Executes the auto-betting bot.

**Options:**
- `-u, --user-id <id>` - User ID (default: 1)
- `-d, --dry-run` - Perform dry run without placing actual bets
- `-p, --min-profit <percent>` - Minimum profit percentage (default: 2.0)
- `-s, --max-stake <amount>` - Maximum stake amount (default: 1000)
- `--base-url <url>` - API base URL (default: http://localhost:5000)

**Examples:**
```bash
# Dry run with 3% minimum profit
tsx bot.ts run --dry-run --min-profit 3.0

# Live betting with conservative settings
tsx bot.ts run --min-profit 2.5 --max-stake 500
```

### `balances`
Checks account balances across all bookmakers.

**Options:**
- `-u, --user-id <id>` - User ID (default: 1)
- `--base-url <url>` - API base URL (default: http://localhost:5000)

**Example:**
```bash
tsx bot.ts balances --user-id 1
```

## Configuration

### Environment Variables

The bot uses the following environment variables:

- `API_BASE_URL` - Default API endpoint
- `DEFAULT_USER_ID` - Default user for operations
- `MIN_PROFIT_THRESHOLD` - Default minimum profit percentage
- `MAX_STAKE_AMOUNT` - Default maximum stake

### Bookmaker Credentials

Credentials are loaded from Supabase BookmakerCredential table with the following structure:

```sql
CREATE TABLE bookmaker_credentials (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  bookmaker VARCHAR(50) NOT NULL,
  username VARCHAR(100) NOT NULL,
  encrypted_password TEXT NOT NULL,
  api_key TEXT,
  is_active BOOLEAN DEFAULT true,
  last_used TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## API Integration

The bot integrates with these BetFlow API endpoints:

- `GET /api/get_surebets` - Fetch available arbitrage opportunities
- `POST /api/place_bet` - Place individual bets
- `GET /api/get_account_status` - Check account balances

### Expected API Responses

#### SureBets Endpoint
```json
{
  "surebets": [
    {
      "id": 1,
      "expectedProfit": "3.25",
      "totalStake": 1000,
      "expiresAt": "2025-07-23T10:00:00Z",
      "isActive": true,
      "legs": [
        {
          "id": 1,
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
```

#### Bet Placement Response
```json
{
  "success": true,
  "betId": "bet_123456789",
  "message": "Bet placed successfully",
  "bookmaker": "Bet365",
  "stake": 500,
  "odds": 2.10
}
```

## Logging and Monitoring

The bot provides comprehensive logging:

### Success Logging
- Bet placement confirmations
- Profit calculations
- Execution summaries

### Error Handling
- API connection failures
- Invalid credentials
- Stake limit violations
- Bookmaker-specific errors

### Example Output

```
🤖 AUTO-BET BOT STARTING
========================
User ID: 1
Mode: LIVE BETTING
Min Profit: 2.0%
Max Stake: £1000
API URL: http://localhost:5000

🔑 Loading bookmaker credentials for user 1...
✅ Loaded 3 active bookmaker credentials
   - Bet365 (user_bet365)
   - William Hill (user_williamhill)
   - Pinnacle (user_pinnacle)

📊 Fetching available SureBets...
📈 Found 5 total SureBets, 3 meet profit threshold (2.0%)

🚀 Processing 3 SureBets...

📊 SureBet #1 - Expected Profit: 3.25%
🎯 Placing bet: Bet365 - Manchester United @ 2.10 (£500)
✅ Bet placed successfully - ID: bet_123456789

📊 BETTING SUMMARY
==================
Total Bets Attempted: 6
Successful: 5 (83.3%)
Failed: 1 (16.7%)
Total Stake: £2,500.00
Potential Return: £2,681.25
Potential Profit: £181.25
```

## Security Considerations

- **Credential Encryption**: Passwords are encrypted in the database
- **API Key Security**: API keys are securely stored and transmitted
- **Rate Limiting**: Built-in delays prevent API abuse
- **Stake Validation**: Multiple checks prevent excessive betting

## Error Handling

Common errors and solutions:

### API Connection Failed
- Check API server status
- Verify base URL is correct
- Ensure network connectivity

### Invalid Credentials
- Verify bookmaker login details
- Check if accounts are active
- Ensure 2FA is properly configured

### Insufficient Balance
- Check account balances using `balances` command
- Deposit funds if needed
- Reduce stake amounts

### Rate Limiting
- Bot includes automatic delays
- Reduce concurrent operations if needed
- Check bookmaker API limits

## Scheduling

For automated execution, use cron jobs:

```bash
# Run every 5 minutes during trading hours
*/5 9-17 * * 1-5 cd /path/to/project && tsx scripts/bot.ts run

# Check balances daily at 8 AM
0 8 * * * cd /path/to/project && tsx scripts/bot.ts balances
```

## Development

### Adding New Bookmakers

1. Add bookmaker to supported list in `loadCredentials()`
2. Implement bookmaker-specific bet placement logic
3. Add credential validation for new bookmaker
4. Update API integration tests

### Extending Functionality

- Add more sophisticated profit calculations
- Implement advanced risk management
- Add email/SMS notifications
- Create web dashboard integration

## Support

For issues related to:
- **Bot Functionality**: Check console output and logs
- **API Integration**: Verify endpoint responses
- **Bookmaker Issues**: Check individual bookmaker status pages