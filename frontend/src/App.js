import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Settings, Activity, Lock, DollarSign, AlertTriangle, CheckCircle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

const API_URL = 'http://localhost:3001';
const WS_URL = 'ws://localhost:3001';

const MMBotDashboard = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [stats, setStats] = useState({
    totalTrades: 0,
    volume24h: 0,
    profitLoss: 0,
    liquidity: 0
  });
  const [config, setConfig] = useState({
    tokenAddress: '',
    buyMin: 0.02,
    buyMax: 0.15,
    sellPercentMin: 60,
    sellPercentMax: 80,
    maxTradesPerHour: 5,
    minLiquidityBNB: 1.0
  });
  const [logs, setLogs] = useState([]);
  const [lpLockReminder, setLpLockReminder] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef(null);

  // Connect to WebSocket for real-time logs
  useEffect(() => {
    connectWebSocket();
    fetchStatus();
    fetchConfig();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  const connectWebSocket = () => {
    try {
      const ws = new WebSocket(WS_URL);

      ws.onopen = () => {
        console.log('WebSocket connected');
        setIsConnected(true);
        toast.success('Connected to bot server');
      };

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);

        if (data.type === 'log') {
          addLog(data.data.message, mapLogType(data.data.type));
        } else if (data.type === 'history') {
          // Load historical logs
          const historicalLogs = data.logs.map(log => ({
            time: new Date(log.timestamp).toLocaleTimeString(),
            message: log.message,
            type: mapLogType(log.type)
          }));
          setLogs(historicalLogs);
        } else if (data.type === 'status') {
          setIsRunning(data.data.isRunning);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        toast.error('WebSocket connection error');
        setIsConnected(false);
      };

      ws.onclose = () => {
        console.log('WebSocket disconnected');
        setIsConnected(false);
        // Reconnect after 3 seconds
        setTimeout(connectWebSocket, 3000);
      };

      wsRef.current = ws;
    } catch (err) {
      console.error('Failed to connect WebSocket:', err);
      toast.error('Failed to connect to bot server');
    }
  };

  const mapLogType = (type) => {
    const typeMap = {
      'error': 'error',
      'warning': 'warning',
      'success': 'success',
      'info': 'info'
    };
    return typeMap[type] || 'info';
  };

  const addLog = (message, type = 'info') => {
    const newLog = {
      time: new Date().toLocaleTimeString(),
      message,
      type
    };
    setLogs(prev => [newLog, ...prev].slice(0, 100));
  };

  const fetchStatus = async () => {
    try {
      const response = await fetch(`${API_URL}/api/status`);
      const data = await response.json();
      setIsRunning(data.isRunning);
      setStats(data.stats);
    } catch (err) {
      console.error('Failed to fetch status:', err);
      toast.error('Failed to fetch bot status');
    }
  };

  const fetchConfig = async () => {
    try {
      const response = await fetch(`${API_URL}/api/config`);
      const data = await response.json();
      setConfig({
        tokenAddress: data.tokenAddress || '',
        buyMin: data.buyMin || 0.02,
        buyMax: data.buyMax || 0.15,
        sellPercentMin: data.sellPercentMin || 60,
        sellPercentMax: data.sellPercentMax || 80,
        maxTradesPerHour: data.maxTradesPerHour || 5,
        minLiquidityBNB: data.minLiquidityBNB || 1.0
      });
    } catch (err) {
      console.error('Failed to fetch config:', err);
      toast.error('Failed to fetch configuration');
    }
  };

  const handleStart = async () => {
    try {
      const response = await fetch(`${API_URL}/api/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();

      if (response.ok) {
        setIsRunning(true);
        addLog('🚀 Bot started successfully', 'success');
        toast.success('Bot started successfully!');
      } else {
        throw new Error(data.error || 'Failed to start bot');
      }
    } catch (err) {
      toast.error(err.message || 'Failed to start bot');
      addLog(`❌ Failed to start: ${err.message}`, 'error');
    }
  };

  const handleStop = async () => {
    try {
      const response = await fetch(`${API_URL}/api/stop`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();

      if (response.ok) {
        setIsRunning(false);
        addLog('⏸️ Bot stopped', 'warning');
        toast('Bot stopped', { icon: '⏸️' });
      } else {
        throw new Error(data.error || 'Failed to stop bot');
      }
    } catch (err) {
      toast.error(err.message || 'Failed to stop bot');
      addLog(`❌ Failed to stop: ${err.message}`, 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      {/* Toast Container */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1f2937',
            color: '#fff',
            border: '1px solid #374151',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            DEX Market Making Bot
          </h1>
          <p className="text-gray-400">Safe & Randomized Trading Strategy for BSC</p>
          <div className="mt-2 flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-sm text-gray-400">
              {isConnected ? 'Connected to API' : 'Disconnected from API'}
            </span>
          </div>
        </div>

        {/* LP Lock Reminder */}
        {lpLockReminder && (
          <div className="bg-yellow-900/30 border border-yellow-600 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertTriangle className="text-yellow-500 mt-1" size={20} />
            <div className="flex-1">
              <h3 className="font-semibold text-yellow-400">LP Lock Reminder</h3>
              <p className="text-sm text-gray-300 mt-1">
                Don't forget to lock 100% of your LP tokens for 1-3 years using PinkLock before going live!
              </p>
            </div>
            <button
              onClick={() => setLpLockReminder(false)}
              className="text-gray-400 hover:text-white"
            >×</button>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="text-blue-400" size={20} />
              <span className="text-gray-400 text-sm">Total Trades</span>
            </div>
            <p className="text-2xl font-bold">{stats.totalTrades}</p>
          </div>

          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="text-green-400" size={20} />
              <span className="text-gray-400 text-sm">24h Volume</span>
            </div>
            <p className="text-2xl font-bold">{stats.volume24h.toFixed(3)} BNB</p>
          </div>

          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-2 mb-2">
              <Lock className="text-purple-400" size={20} />
              <span className="text-gray-400 text-sm">Status</span>
            </div>
            <p className="text-2xl font-bold">{isRunning ? '🟢 Active' : '🔴 Stopped'}</p>
          </div>

          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="text-yellow-400" size={20} />
              <span className="text-gray-400 text-sm">Trades/Hour</span>
            </div>
            <p className="text-2xl font-bold">Max {config.maxTradesPerHour}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Configuration Panel */}
          <div className="lg:col-span-1 bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-2 mb-4">
              <Settings className="text-blue-400" size={24} />
              <h2 className="text-xl font-bold">Configuration</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Token Address</label>
                <input
                  type="text"
                  value={config.tokenAddress}
                  disabled
                  className="w-full bg-gray-900 border border-gray-600 rounded px-3 py-2 text-sm opacity-60"
                  placeholder="Configured in .env"
                />
                <p className="text-xs text-gray-500 mt-1">Configure in .env file</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Min Buy (BNB)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={config.buyMin}
                    disabled
                    className="w-full bg-gray-900 border border-gray-600 rounded px-3 py-2 text-sm opacity-60"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Max Buy (BNB)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={config.buyMax}
                    disabled
                    className="w-full bg-gray-900 border border-gray-600 rounded px-3 py-2 text-sm opacity-60"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Sell Range</label>
                <div className="text-center text-sm text-gray-300 bg-gray-900 rounded px-3 py-2">
                  {config.sellPercentMin}% - {config.sellPercentMax}%
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Max Trades/Hour</label>
                <input
                  type="number"
                  value={config.maxTradesPerHour}
                  disabled
                  className="w-full bg-gray-900 border border-gray-600 rounded px-3 py-2 text-sm opacity-60"
                />
              </div>

              <div className="pt-4 space-y-2">
                {!isRunning ? (
                  <button
                    onClick={handleStart}
                    disabled={!isConnected}
                    className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
                  >
                    <Play size={20} />
                    Start Bot
                  </button>
                ) : (
                  <button
                    onClick={handleStop}
                    disabled={!isConnected}
                    className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
                  >
                    <Pause size={20} />
                    Stop Bot
                  </button>
                )}
                <p className="text-xs text-gray-500 text-center">
                  {isConnected ? 'Ready to control bot' : 'Waiting for API connection...'}
                </p>
              </div>
            </div>
          </div>

          {/* Activity Log */}
          <div className="lg:col-span-2 bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-xl font-bold mb-4">Activity Log</h2>
            <div className="bg-gray-900 rounded-lg p-4 h-96 overflow-y-auto">
              {logs.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  {isConnected ? 'No activity yet. Start the bot to see logs.' : 'Connecting to bot server...'}
                </p>
              ) : (
                <div className="space-y-2">
                  {logs.map((log, idx) => (
                    <div
                      key={idx}
                      className={`text-sm border-l-2 pl-3 py-1 ${log.type === 'success' ? 'border-green-500 text-green-300' :
                        log.type === 'error' ? 'border-red-500 text-red-300' :
                          log.type === 'warning' ? 'border-yellow-500 text-yellow-300' :
                            'border-blue-500 text-blue-300'
                        }`}
                    >
                      <span className="text-gray-500">[{log.time}]</span> {log.message}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="https://pancakeswap.finance/liquidity"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg p-4 hover:opacity-90 transition"
          >
            <h3 className="font-semibold mb-1">🥞 Add Liquidity</h3>
            <p className="text-sm text-gray-200">PancakeSwap Liquidity</p>
          </a>

          <a
            href="https://www.pinksale.finance/pinklock"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg p-4 hover:opacity-90 transition"
          >
            <h3 className="font-semibold mb-1">🔒 Lock LP Tokens</h3>
            <p className="text-sm text-gray-200">PinkLock Platform</p>
          </a>

          <a
            href="https://bscscan.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg p-4 hover:opacity-90 transition"
          >
            <h3 className="font-semibold mb-1">📊 View Transactions</h3>
            <p className="text-sm text-gray-200">BscScan Explorer</p>
          </a>
        </div>

        {/* Info */}
        <div className="mt-6 bg-blue-900/20 border border-blue-600 rounded-lg p-4">
          <p className="text-sm text-blue-300">
            ℹ️ <strong>Live Bot Control:</strong> This dashboard is now connected to your actual bot backend.
            All configuration is managed through the .env file. Start/stop the bot using the controls above.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MMBotDashboard;