# 🤖 SAFE Market Making Bot for PancakeSwap

A production-grade, SAFE market making bot for BEP-20 tokens on PancakeSwap V2 (BSC).

## ✨ Features

- ✅ **SAFE Trading Logic**: Randomized buy/sell amounts and intervals to avoid detection
- ✅ **No Wash Trading**: Prevents circular trading patterns
- ✅ **Liquidity Health Checks**: Verifies pool health before every trade
- ✅ **Rate Limiting**: Max 5 trades per hour to stay natural
- ✅ **Fee-on-Transfer Support**: Uses `SupportingFeeOnTransferTokens` functions
- ✅ **Comprehensive Logging**: All trades logged with timestamps
- ✅ **Graceful Shutdown**: CTRL+C to stop safely
- ✅ **Environment-based Config**: Secure credential management

## 📋 Requirements

- Node.js v16 or higher
- BNB for gas fees and trading
- Private keys for wallet(s)
- Token contract address

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Edit the `.env` file with your details:

```env
# Network Configuration
RPC_URL=https://bsc-dataseed1.binance.org/

# Wallet Private Keys (NEVER share these!)
WALLET_A_PRIVATE_KEY=your_wallet_a_private_key_here
WALLET_B_PRIVATE_KEY=your_wallet_b_private_key_here

# Token Configuration
TOKEN_ADDRESS=your_token_contract_address_here

# Trading Parameters
BUY_AMOUNT_MIN=0.02
BUY_AMOUNT_MAX=0.15
SELL_PERCENT_MIN=60
SELL_PERCENT_MAX=80

# Safety Parameters
MAX_TRADES_PER_HOUR=5
MIN_LIQUIDITY_BNB=1.0
```

### 3. Run the Bot

```bash
node src/bot.js
```

Or use the npm script:

```bash
npm start
```

## 🔧 Configuration

### Wallet Structure

- **Wallet A**: Buy wallet (required)
- **Wallet B**: Sell wallet (optional, defaults to Wallet A)

### Trading Parameters

| Parameter | Default | Description |
|-----------|---------|-------------|
| `BUY_AMOUNT_MIN` | 0.02 BNB | Minimum buy amount |
| `BUY_AMOUNT_MAX` | 0.15 BNB | Maximum buy amount |
| `SELL_PERCENT_MIN` | 60% | Minimum sell percentage |
| `SELL_PERCENT_MAX` | 80% | Maximum sell percentage |
| `MAX_TRADES_PER_HOUR` | 5 | Maximum trades per hour |
| `MIN_LIQUIDITY_BNB` | 1.0 BNB | Minimum liquidity to trade |

### Timing Parameters

- **Buy Interval**: Random 2-12 minutes
- **Sell Delay**: Random 3-15 minutes after buy
- **Slippage Tolerance**: 3%

## 📊 Logic Flow

```
START
  ↓
Check Liquidity Health → If unhealthy, wait 5 min
  ↓
Wait Random 2-12 minutes
  ↓
BUY 0.02-0.15 BNB worth of tokens
  ↓
Wait Random 3-15 minutes
  ↓
SELL 60-80% of tokens
  ↓
Repeat (max 5 trades/hour)
```

## 📝 Logs

All trading activity is logged to:
- Console (real-time)
- `logs/mm_bot.log` (persistent)

Log format:
```
[2026-01-24T17:45:00.000Z] [INFO] Message
```

## 🛡️ Safety Features

1. **Randomized Amounts**: Buy amounts vary between 0.02-0.15 BNB
2. **Randomized Timing**: Intervals vary to appear natural
3. **Liquidity Checks**: Verifies pool health before trading
4. **Rate Limiting**: Max 5 trades per hour
5. **No Wash Trading**: Sells only 60-80% of holdings
6. **Slippage Protection**: 3% slippage tolerance
7. **Error Handling**: Graceful error recovery

## ⚠️ Important Notes

### Security
- **NEVER** commit your `.env` file
- **NEVER** share your private keys
- Use a dedicated wallet for the bot
- Start with small amounts for testing

### Gas Fees
- Ensure sufficient BNB for gas fees
- Each trade requires ~0.001-0.003 BNB for gas
- Budget ~0.02 BNB per hour for gas

### Testing
1. Test with small amounts first (0.01-0.02 BNB)
2. Monitor the first few cycles manually
3. Check logs for any errors
4. Verify transactions on BSCScan

## 🔍 Monitoring

### Check Bot Status
- Watch console output for real-time updates
- Monitor `logs/mm_bot.log` for historical data

### Verify Transactions
- Copy transaction hash from logs
- View on BSCScan: `https://bscscan.com/tx/TRANSACTION_HASH`

### Check Wallet Balance
```bash
# View wallet address in console output
# Check on BSCScan: https://bscscan.com/address/YOUR_WALLET_ADDRESS
```

## 🛑 Stopping the Bot

Press `CTRL+C` to gracefully stop the bot. It will:
1. Complete any pending transaction
2. Log the shutdown
3. Exit cleanly

## 📦 Project Structure

```
mm-bot-project/
├── src/
│   └── bot.js              # Main bot logic
├── logs/
│   └── mm_bot.log          # Trading logs
├── .env                    # Configuration (DO NOT COMMIT)
├── package.json            # Dependencies
└── README.md              # This file
```

## 🐛 Troubleshooting

### "Insufficient funds" error
- Ensure Wallet A has enough BNB
- Check balance: at least 0.2 BNB recommended

### "Liquidity unhealthy" warning
- Verify token has liquidity on PancakeSwap
- Check minimum liquidity threshold in `.env`

### "Transaction reverted" error
- Increase slippage tolerance (edit `SLIPPAGE_PERCENT` in bot.js)
- Verify token contract supports transfers
- Check if token has anti-bot features

### Bot not trading
- Verify `.env` configuration
- Check RPC connection
- Ensure token address is correct
- Review logs for errors

## 📚 Resources

- [PancakeSwap Docs](https://docs.pancakeswap.finance/)
- [BSC Docs](https://docs.bnbchain.org/)
- [Ethers.js Docs](https://docs.ethers.org/)

## ⚖️ Disclaimer

This bot is for educational and legitimate market making purposes only. Users are responsible for:
- Complying with local regulations
- Understanding the risks of automated trading
- Securing their private keys
- Any financial losses incurred

**Use at your own risk. No warranty provided.**

## 📄 License

ISC

---

**Made with ❤️ for the BSC community**
