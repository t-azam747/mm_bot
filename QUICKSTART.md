# 🚀 Quick Start Guide - MM Bot

## Step-by-Step Setup (5 minutes)

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Configure Your Bot

Open `.env` and update these values:

```env
# Your wallet private key (from MetaMask)
WALLET_A_PRIVATE_KEY=0x1234567890abcdef...

# Your token contract address
TOKEN_ADDRESS=0xYourTokenAddress...
```

**Where to find these:**
- **Private Key**: MetaMask → Click 3 dots → Account Details → Export Private Key
- **Token Address**: Your token contract on BSCScan

### 3️⃣ Fund Your Wallet

Ensure Wallet A has:
- ✅ At least **0.2 BNB** (for trading + gas fees)
- ✅ Recommended: **0.5+ BNB** for extended operation

### 4️⃣ Verify Setup
```bash
./setup-check.sh
```

This will check:
- ✅ Node.js installed
- ✅ Dependencies installed
- ✅ Configuration complete

### 5️⃣ Start the Bot
```bash
npm start
```

Or:
```bash
node src/bot.js
```

---

## 🎯 What Happens Next?

The bot will:
1. ✅ Validate your configuration
2. ✅ Connect to BSC network
3. ✅ Check token info and wallet balance
4. ✅ Start trading loop:
   - Wait 2-12 minutes (random)
   - Buy 0.02-0.15 BNB worth of tokens
   - Wait 3-15 minutes (random)
   - Sell 60-80% of tokens
   - Repeat (max 5 trades/hour)

---

## 📊 Monitoring

### Watch Console Output
```
🚀 SAFE MARKET MAKING BOT STARTED
📊 Token: MYTOKEN (0x123...)
💼 Wallet A: 0xabc...
⚙️  Buy Range: 0.02 - 0.15 BNB
⚙️  Sell Range: 60 - 80%
⚙️  Max Trades/Hour: 5

🔍 Checking liquidity health...
✅ Liquidity check: PASSED

⏰ Waiting 8.5 minutes before next buy...
```

### Check Logs
```bash
tail -f logs/mm_bot.log
```

---

## 🛑 Stopping the Bot

Press **CTRL+C** to stop gracefully.

---

## ⚠️ Important Reminders

### Before Starting
- [ ] Test with **small amounts** first (0.02-0.05 BNB)
- [ ] Verify your token has **liquidity on PancakeSwap**
- [ ] Check wallet has **sufficient BNB**
- [ ] **Never share** your private keys

### During Operation
- Monitor the first 2-3 cycles manually
- Check transactions on BSCScan
- Watch for any error messages
- Ensure gas fees aren't too high

### Security
- ✅ Use a **dedicated wallet** for the bot
- ✅ Keep private keys **secure**
- ✅ Never commit `.env` to git
- ✅ Start with **small amounts**

---

## 🐛 Common Issues

### "Insufficient funds"
→ Add more BNB to Wallet A

### "Liquidity unhealthy"
→ Verify token has liquidity on PancakeSwap

### "Transaction reverted"
→ Token might have anti-bot features or insufficient liquidity

### Bot not starting
→ Run `./setup-check.sh` to verify configuration

---

## 📞 Need Help?

1. Check the full [README.md](README.md)
2. Review logs in `logs/mm_bot.log`
3. Verify configuration in `.env`

---

**Ready to start? Run:** `npm start` 🚀
