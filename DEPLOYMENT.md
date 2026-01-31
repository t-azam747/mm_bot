# 🚀 Frontend Deployment Guide

## Overview

Your MM Bot now has a complete frontend-backend integration:
- **Backend API Server**: Express server with REST API and WebSocket support
- **Frontend Dashboard**: React application for monitoring and controlling the bot
- **Real-time Communication**: Live log streaming and bot status updates

---

## 🏗️ Architecture

```
┌─────────────────┐         WebSocket/HTTP          ┌──────────────────┐
│  React Frontend │ ◄──────────────────────────────► │  Express API     │
│  (Port 3000)    │                                  │  (Port 3001)     │
└─────────────────┘                                  └────────┬─────────┘
                                                              │
                                                              ▼
                                                     ┌──────────────────┐
                                                     │  MM Bot Engine   │
                                                     │  (Ethers.js)     │
                                                     └──────────────────┘
```

---

## 📦 Installation

### 1. Install Backend Dependencies
```bash
cd /Users/tousifazam/mm-bot-project
npm install
```

### 2. Install Frontend Dependencies
```bash
cd frontend
npm install
```

---

## 🎯 Running Locally

### Option 1: Run Both Servers (Recommended)

**Terminal 1 - Start API Server:**
```bash
cd /Users/tousifazam/mm-bot-project
npm run api-server
```

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm start
```

The frontend will automatically open at `http://localhost:3000`

### Option 2: Run API Server Only
```bash
cd /Users/tousifazam/mm-bot-project
npm run dev
```

Then access the API directly at `http://localhost:3001/api/status`

---

## 🔌 API Endpoints

### REST API (Port 3001)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/status` | Get bot status and stats |
| POST | `/api/start` | Start the bot |
| POST | `/api/stop` | Stop the bot |
| GET | `/api/logs` | Get recent logs |
| GET | `/api/config` | Get configuration |
| GET | `/health` | Health check |

### WebSocket (Port 3001)

Connect to `ws://localhost:3001` for real-time events:
- `log` - Real-time log streaming
- `status` - Bot status updates
- `history` - Recent logs on connection

---

## 🌐 Deployment Options

### Option 1: Local Network Access

**1. Update Frontend URL:**
Edit `frontend/src/App.js`:
```javascript
const API_URL = 'http://YOUR_LOCAL_IP:3001';
const WS_URL = 'ws://YOUR_LOCAL_IP:3001';
```

**2. Update CORS:**
Edit `.env`:
```env
FRONTEND_URL=http://YOUR_LOCAL_IP:3000
```

**3. Start servers and access from any device on your network**

### Option 2: Production Deployment (VPS/Cloud)

**1. Build Frontend:**
```bash
cd frontend
npm run build
```

**2. Serve Frontend with Express:**
Add to `src/api-server.js`:
```javascript
const path = require('path');
app.use(express.static(path.join(__dirname, '../frontend/build')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
});
```

**3. Deploy to VPS:**
```bash
# On your server
git clone your-repo
cd mm-bot-project
npm install
cd frontend && npm install && npm run build && cd ..
npm run api-server
```

**4. Use PM2 for process management:**
```bash
npm install -g pm2
pm2 start src/api-server.js --name mm-bot-api
pm2 save
pm2 startup
```

### Option 3: Deploy Frontend to Vercel/Netlify

**1. Build frontend:**
```bash
cd frontend
npm run build
```

**2. Deploy to Vercel:**
```bash
npm install -g vercel
cd frontend
vercel --prod
```

**3. Update API URLs in deployed frontend to point to your backend server**

---

## 🔒 Security Considerations

### ⚠️ IMPORTANT Security Notes:

1. **Never expose private keys** through the API or frontend
2. **Add authentication** for production deployments:
   ```javascript
   // Example: Add API key middleware
   app.use((req, res, next) => {
     const apiKey = req.headers['x-api-key'];
     if (apiKey !== process.env.API_KEY) {
       return res.status(401).json({ error: 'Unauthorized' });
     }
     next();
   });
   ```

3. **Use HTTPS** in production
4. **Restrict CORS** to specific domains
5. **Use environment variables** for all sensitive data

---

## 🧪 Testing the Integration

### 1. Start API Server
```bash
npm run api-server
```

You should see:
```
═══════════════════════════════════════════════════════════
🚀 MM BOT API SERVER STARTED
═══════════════════════════════════════════════════════════
📡 HTTP API: http://localhost:3001
🔌 WebSocket: ws://localhost:3001
🌐 Frontend: http://localhost:3000
```

### 2. Test API Endpoints
```bash
# Check health
curl http://localhost:3001/health

# Get status
curl http://localhost:3001/api/status

# Get config
curl http://localhost:3001/api/config
```

### 3. Start Frontend
```bash
cd frontend
npm start
```

### 4. Verify Connection
- Dashboard should show "Connected to API" (green dot)
- Configuration should load from .env
- Logs should appear when you start the bot

---

## 📝 Configuration

All bot configuration is managed through the `.env` file:

```env
# Network
RPC_URL=https://bsc-dataseed1.binance.org/

# Wallets (NEVER commit these!)
WALLET_A_PRIVATE_KEY=your_private_key_here
WALLET_B_PRIVATE_KEY=your_private_key_here

# Token
TOKEN_ADDRESS=your_token_address_here

# Trading Parameters
BUY_AMOUNT_MIN=0.02
BUY_AMOUNT_MAX=0.15
SELL_PERCENT_MIN=60
SELL_PERCENT_MAX=80
MAX_TRADES_PER_HOUR=5
MIN_LIQUIDITY_BNB=1.0

# API Server (optional)
API_PORT=3001
FRONTEND_URL=http://localhost:3000
```

---

## 🐛 Troubleshooting

### Frontend won't connect to API
- Verify API server is running on port 3001
- Check CORS settings in `src/api-server.js`
- Ensure no firewall blocking port 3001

### WebSocket connection fails
- Check browser console for errors
- Verify WebSocket URL in `App.js`
- Some proxies/firewalls block WebSocket connections

### Bot won't start from frontend
- Check API server logs for errors
- Verify `.env` configuration is complete
- Ensure wallet has sufficient BNB

---

## 📊 Monitoring

### View Real-time Logs
- Open frontend dashboard
- Logs stream automatically via WebSocket
- Filter by type (success, error, warning, info)

### Check Bot Status
- Dashboard shows current status (Active/Stopped)
- Total trades counter
- 24h volume tracking

---

## 🎨 Customization

### Change API Port
Edit `.env`:
```env
API_PORT=4000
```

Update `frontend/src/App.js`:
```javascript
const API_URL = 'http://localhost:4000';
const WS_URL = 'ws://localhost:4000';
```

### Add Authentication
See Security Considerations section above

### Modify Frontend Theme
Edit `frontend/src/App.js` - all styling uses Tailwind CSS classes

---

## 📚 Next Steps

1. ✅ Test the integration locally
2. ✅ Verify bot control from frontend
3. ✅ Monitor real-time logs
4. 🔒 Add authentication for production
5. 🌐 Deploy to production server
6. 📊 Add more analytics/stats as needed

---

## 🆘 Support

For issues:
1. Check logs in `logs/mm_bot.log`
2. Review API server console output
3. Check browser console for frontend errors
4. Verify `.env` configuration

---

**Made with ❤️ for the BSC community**
