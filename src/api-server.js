// ===================================================================
// API SERVER FOR MM BOT - Express + WebSocket
// Provides REST API and real-time log streaming for frontend
// ===================================================================

require('dotenv').config();
const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const cors = require('cors');
const { MarketMakingBot, CONFIG } = require('./bot');
const EventEmitter = require('events');

// ===================================================================
// CONFIGURATION
// ===================================================================

const API_PORT = process.env.API_PORT || 3                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              001;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

// ===================================================================
// BOT WRAPPER WITH EVENT EMITTER
// ===================================================================

class BotController extends EventEmitter {
    constructor() {
        super();
        this.bot = null;
        this.isRunning = false;
        this.stats = {
            totalTrades: 0,
            volume24h: 0,
            startTime: null,
            lastTradeTime: null
        };
        this.logs = [];
        this.maxLogs = 100;
    }

    /**
     * Emit log event and store in memory
     */
    emitLog(message, type = 'info') {
        const logEntry = {
            timestamp: new Date().toISOString(),
            message,
            type
        };

        this.logs.unshift(logEntry);
        if (this.logs.length > this.maxLogs) {
            this.logs = this.logs.slice(0, this.maxLogs);
        }

        this.emit('log', logEntry);
    }

    /**
     * Override console.log to capture bot logs
     */
    captureConsoleLogs() {
        const originalLog = console.log;
        console.log = (...args) => {
            const message = args.join(' ');

            // Determine log type from message
            let type = 'info';
            if (message.includes('ERROR') || message.includes('❌')) type = 'error';
            else if (message.includes('WARNING') || message.includes('⚠️')) type = 'warning';
            else if (message.includes('SUCCESS') || message.includes('✅')) type = 'success';

            this.emitLog(message, type);
            originalLog.apply(console, args);
        };
    }

    /**
     * Start the bot
     */
    async start() {
        if (this.isRunning) {
            throw new Error('Bot is already running');
        }

        try {
            this.emitLog('🚀 Starting MM Bot...', 'info');

            this.bot = new MarketMakingBot();
            await this.bot.initialize();

            this.isRunning = true;
            this.stats.startTime = new Date().toISOString();

            // Run bot in background
            this.bot.run().catch(error => {
                this.emitLog(`Bot error: ${error.message}`, 'error');
                this.isRunning = false;
            });

            this.emitLog('✅ Bot started successfully', 'success');
            this.emit('statusChange', { isRunning: true });

            return { success: true, message: 'Bot started' };
        } catch (error) {
            this.emitLog(`Failed to start bot: ${error.message}`, 'error');
            throw error;
        }
    }

    /**
     * Stop the bot
     */
    async stop() {
        if (!this.isRunning) {
            throw new Error('Bot is not running');
        }

        try {
            this.emitLog('🛑 Stopping MM Bot...', 'warning');

            if (this.bot) {
                this.bot.stop();
            }

            this.isRunning = false;
            this.emit('statusChange', { isRunning: false });

            this.emitLog('✅ Bot stopped successfully', 'success');

            return { success: true, message: 'Bot stopped' };
        } catch (error) {
            this.emitLog(`Failed to stop bot: ${error.message}`, 'error');
            throw error;
        }
    }

    /**
     * Get current bot status
     */
    getStatus() {
        return {
            isRunning: this.isRunning,
            stats: this.stats,
            config: {
                tokenAddress: CONFIG.TOKEN_ADDRESS,
                buyMin: CONFIG.BUY_AMOUNT_MIN,
                buyMax: CONFIG.BUY_AMOUNT_MAX,
                sellPercentMin: CONFIG.SELL_PERCENT_MIN,
                sellPercentMax: CONFIG.SELL_PERCENT_MAX,
                maxTradesPerHour: CONFIG.MAX_TRADES_PER_HOUR,
                minLiquidityBNB: CONFIG.MIN_LIQUIDITY_BNB
            }
        };
    }

    /**
     * Get recent logs
     */
    getLogs(limit = 50) {
        return this.logs.slice(0, limit);
    }
}

// ===================================================================
// EXPRESS APP SETUP
// ===================================================================

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Middleware
app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}));
app.use(express.json());

// Initialize bot controller
const botController = new BotController();
botController.captureConsoleLogs();

// ===================================================================
// WEBSOCKET SETUP - Real-time log streaming
// ===================================================================

wss.on('connection', (ws) => {
    console.log('📡 WebSocket client connected');

    // Send recent logs on connection
    ws.send(JSON.stringify({
        type: 'history',
        logs: botController.getLogs(20)
    }));

    // Listen for new logs
    const logHandler = (logEntry) => {
        if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({
                type: 'log',
                data: logEntry
            }));
        }
    };

    const statusHandler = (status) => {
        if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({
                type: 'status',
                data: status
            }));
        }
    };

    botController.on('log', logHandler);
    botController.on('statusChange', statusHandler);

    ws.on('close', () => {
        console.log('📡 WebSocket client disconnected');
        botController.removeListener('log', logHandler);
        botController.removeListener('statusChange', statusHandler);
    });
});

// ===================================================================
// REST API ENDPOINTS
// ===================================================================

/**
 * GET /api/status - Get bot status and stats
 */
app.get('/api/status', (req, res) => {
    try {
        const status = botController.getStatus();
        res.json(status);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/**
 * POST /api/start - Start the bot
 */
app.post('/api/start', async (req, res) => {
    try {
        const result = await botController.start();
        res.json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

/**
 * POST /api/stop - Stop the bot
 */
app.post('/api/stop', async (req, res) => {
    try {
        const result = await botController.stop();
        res.json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

/**
 * GET /api/logs - Get recent logs
 */
app.get('/api/logs', (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 50;
        const logs = botController.getLogs(limit);
        res.json({ logs });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/**
 * GET /api/config - Get current configuration
 */
app.get('/api/config', (req, res) => {
    try {
        const config = {
            tokenAddress: CONFIG.TOKEN_ADDRESS,
            buyMin: CONFIG.BUY_AMOUNT_MIN,
            buyMax: CONFIG.BUY_AMOUNT_MAX,
            sellPercentMin: CONFIG.SELL_PERCENT_MIN,
            sellPercentMax: CONFIG.SELL_PERCENT_MAX,
            maxTradesPerHour: CONFIG.MAX_TRADES_PER_HOUR,
            minLiquidityBNB: CONFIG.MIN_LIQUIDITY_BNB,
            rpcUrl: CONFIG.RPC_URL,
            // Never expose private keys!
            walletAAddress: CONFIG.WALLET_A_PRIVATE_KEY ? '***configured***' : 'not configured',
            walletBAddress: CONFIG.WALLET_B_PRIVATE_KEY ? '***configured***' : 'not configured'
        };
        res.json(config);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/**
 * Health check endpoint
 */
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ===================================================================
// START SERVER
// ===================================================================

server.listen(API_PORT, () => {
    console.log('═══════════════════════════════════════════════════════════');
    console.log('🚀 MM BOT API SERVER STARTED');
    console.log('═══════════════════════════════════════════════════════════');
    console.log(`📡 HTTP API: http://localhost:${API_PORT}`);
    console.log(`🔌 WebSocket: ws://localhost:${API_PORT}`);
    console.log(`🌐 Frontend: ${FRONTEND_URL}`);
    console.log('═══════════════════════════════════════════════════════════');
    console.log('');
    console.log('📋 Available Endpoints:');
    console.log('  GET  /api/status  - Get bot status');
    console.log('  POST /api/start   - Start the bot');
    console.log('  POST /api/stop    - Stop the bot');
    console.log('  GET  /api/logs    - Get recent logs');
    console.log('  GET  /api/config  - Get configuration');
    console.log('  GET  /health      - Health check');
    console.log('');
    console.log('🔌 WebSocket Events:');
    console.log('  - log: Real-time log streaming');
    console.log('  - status: Bot status updates');
    console.log('  - history: Recent logs on connection');
    console.log('═══════════════════════════════════════════════════════════');
});

// Graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n🛑 Shutting down API server...');

    if (botController.isRunning) {
        await botController.stop();
    }

    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});

module.exports = { app, server, botController };
