// ===================================================================
// COMPLETE SAFE MARKET MAKING BOT FOR BSC/PANCAKESWAP
// Production-Grade Implementation with Full Safety Features
// ===================================================================

require('dotenv').config();
const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');

// ===================================================================
// CONFIGURATION (Loaded from .env)
// ===================================================================

const CONFIG = {
  // RPC Provider
  RPC_URL: process.env.RPC_URL || 'https://bsc-dataseed1.binance.org/',

  // Wallet Configuration
  WALLET_A_PRIVATE_KEY: process.env.WALLET_A_PRIVATE_KEY, // Buy wallet
  WALLET_B_PRIVATE_KEY: process.env.WALLET_B_PRIVATE_KEY, // Sell wallet (optional, defaults to A)

  // Token Configuration
  TOKEN_ADDRESS: process.env.TOKEN_ADDRESS,

  // PancakeSwap Router (V2)
  PANCAKESWAP_ROUTER: '0x10ED43C718714eb63d5aA57B78B54704E256024E',
  WBNB_ADDRESS: '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c',

  // Trading Parameters (from .env with defaults)
  BUY_AMOUNT_MIN: parseFloat(process.env.BUY_AMOUNT_MIN) || 0.02,  // BNB
  BUY_AMOUNT_MAX: parseFloat(process.env.BUY_AMOUNT_MAX) || 0.15,  // BNB
  SELL_PERCENT_MIN: parseInt(process.env.SELL_PERCENT_MIN) || 60,  // %
  SELL_PERCENT_MAX: parseInt(process.env.SELL_PERCENT_MAX) || 80,  // %

  // Timing Parameters (in seconds)
  BUY_INTERVAL_MIN: 120,   // 2 minutes
  BUY_INTERVAL_MAX: 720,   // 12 minutes
  SELL_DELAY_MIN: 180,     // 3 minutes
  SELL_DELAY_MAX: 900,     // 15 minutes

  // Safety Parameters
  MAX_TRADES_PER_HOUR: parseInt(process.env.MAX_TRADES_PER_HOUR) || 5,
  MIN_LIQUIDITY_BNB: parseFloat(process.env.MIN_LIQUIDITY_BNB) || 1.0,

  // Gas Configuration
  GAS_LIMIT: 350000,
  SLIPPAGE_PERCENT: 3, // 3% slippage tolerance
};

// ===================================================================
// PANCAKESWAP ROUTER ABI (Minimal for swaps)
// ===================================================================

const ROUTER_ABI = [
  'function swapExactETHForTokensSupportingFeeOnTransferTokens(uint amountOutMin, address[] calldata path, address to, uint deadline) external payable',
  'function swapExactTokensForETHSupportingFeeOnTransferTokens(uint amountIn, uint amountOutMin, address[] calldata path, address to, uint deadline) external',
  'function getAmountsOut(uint amountIn, address[] memory path) public view returns (uint[] memory amounts)',
];

const ERC20_ABI = [
  'function approve(address spender, uint256 amount) external returns (bool)',
  'function balanceOf(address account) external view returns (uint256)',
  'function allowance(address owner, address spender) external view returns (uint256)',
  'function decimals() external view returns (uint8)',
  'function symbol() external view returns (string)',
];

const PAIR_ABI = [
  'function getReserves() external view returns (uint112 reserve0, uint112 reserve1, uint32 blockTimestampLast)',
  'function token0() external view returns (address)',
  'function token1() external view returns (address)',
];

// ===================================================================
// UTILITY FUNCTIONS
// ===================================================================

/**
 * Generate random number between min and max
 */
function random(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Sleep for specified seconds
 */
function sleep(seconds) {
  return new Promise(resolve => setTimeout(resolve, seconds * 1000));
}

/**
 * Enhanced logging with file output
 */
function log(message, type = 'INFO') {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] [${type}] ${message}`;
  console.log(logMessage);

  // Ensure logs directory exists
  const logsDir = path.join(__dirname, '../logs');
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
  }

  // Append to log file
  const logFile = path.join(logsDir, 'mm_bot.log');
  fs.appendFileSync(logFile, logMessage + '\n');
}

/**
 * Format BNB amount for display
 */
function formatBNB(wei) {
  return parseFloat(ethers.formatEther(wei)).toFixed(6);
}

/**
 * Format token amount for display
 */
function formatToken(amount, decimals = 18) {
  return parseFloat(ethers.formatUnits(amount, decimals)).toFixed(2);
}

// ===================================================================
// MARKET MAKING BOT CLASS
// ===================================================================

class MarketMakingBot {
  constructor() {
    // Validate configuration
    this.validateConfig();

    // Initialize provider
    this.provider = new ethers.JsonRpcProvider(CONFIG.RPC_URL);

    // Initialize wallets
    this.walletA = new ethers.Wallet(CONFIG.WALLET_A_PRIVATE_KEY, this.provider);
    // Use Wallet B if provided, otherwise use Wallet A for both
    this.walletB = CONFIG.WALLET_B_PRIVATE_KEY
      ? new ethers.Wallet(CONFIG.WALLET_B_PRIVATE_KEY, this.provider)
      : this.walletA;

    // Initialize contracts
    this.router = new ethers.Contract(
      CONFIG.PANCAKESWAP_ROUTER,
      ROUTER_ABI,
      this.walletA
    );

    this.token = new ethers.Contract(
      CONFIG.TOKEN_ADDRESS,
      ERC20_ABI,
      this.walletA
    );

    // Trading state
    this.tradesThisHour = 0;
    this.lastHourReset = Date.now();
    this.isRunning = false;
    this.tokenDecimals = 18;
    this.tokenSymbol = 'TOKEN';
  }

  /**
   * Validate configuration before starting
   */
  validateConfig() {
    const required = ['WALLET_A_PRIVATE_KEY', 'TOKEN_ADDRESS'];
    const missing = required.filter(key => !CONFIG[key] || CONFIG[key].includes('your_'));

    if (missing.length > 0) {
      throw new Error(`Missing required configuration: ${missing.join(', ')}\nPlease check your .env file.`);
    }

    // Validate addresses
    if (!ethers.isAddress(CONFIG.TOKEN_ADDRESS)) {
      throw new Error(`Invalid TOKEN_ADDRESS: ${CONFIG.TOKEN_ADDRESS}`);
    }

    log('Configuration validated successfully', 'SUCCESS');
  }

  /**
   * Initialize bot - fetch token info
   */
  async initialize() {
    try {
      log('Initializing bot...', 'INFO');

      // Get token info
      this.tokenDecimals = await this.token.decimals();
      this.tokenSymbol = await this.token.symbol();

      log(`Token: ${this.tokenSymbol} (${CONFIG.TOKEN_ADDRESS})`, 'INFO');
      log(`Decimals: ${this.tokenDecimals}`, 'INFO');

      // Check wallet balances
      const balanceA = await this.provider.getBalance(this.walletA.address);
      log(`Wallet A (${this.walletA.address}): ${formatBNB(balanceA)} BNB`, 'INFO');

      if (this.walletB.address !== this.walletA.address) {
        const balanceB = await this.provider.getBalance(this.walletB.address);
        log(`Wallet B (${this.walletB.address}): ${formatBNB(balanceB)} BNB`, 'INFO');
      }

      // Verify minimum balance
      if (parseFloat(formatBNB(balanceA)) < CONFIG.BUY_AMOUNT_MAX) {
        log(`WARNING: Wallet A balance is low. Minimum recommended: ${CONFIG.BUY_AMOUNT_MAX} BNB`, 'WARNING');
      }

      log('Initialization complete', 'SUCCESS');
      return true;
    } catch (error) {
      log(`Initialization failed: ${error.message}`, 'ERROR');
      throw error;
    }
  }

  /**
   * Check if liquidity pool is healthy
   */
  async checkLiquidityHealth() {
    try {
      const path = [CONFIG.WBNB_ADDRESS, CONFIG.TOKEN_ADDRESS];
      const amountIn = ethers.parseEther(CONFIG.MIN_LIQUIDITY_BNB.toString());

      // Try to get amounts out
      const amounts = await this.router.getAmountsOut(amountIn, path);

      if (amounts[1] > 0) {
        const tokensOut = formatToken(amounts[1], this.tokenDecimals);
        log(`Liquidity check: PASSED (${CONFIG.MIN_LIQUIDITY_BNB} BNB → ${tokensOut} ${this.tokenSymbol})`, 'SUCCESS');
        return true;
      }

      log('Liquidity check: FAILED - No output', 'ERROR');
      return false;
    } catch (error) {
      log(`Liquidity check: FAILED - ${error.message}`, 'ERROR');
      return false;
    }
  }

  /**
   * Reset hourly trade counter
   */
  resetHourlyCounter() {
    const now = Date.now();
    const hoursPassed = (now - this.lastHourReset) / 3600000;

    if (hoursPassed >= 1) {
      log(`Resetting trade counter (${this.tradesThisHour} trades in last ${hoursPassed.toFixed(2)} hours)`, 'INFO');
      this.tradesThisHour = 0;
      this.lastHourReset = now;
    }
  }

  /**
   * Execute BUY transaction (BNB → Token)
   */
  async buyToken(bnbAmount) {
    try {
      log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`, 'INFO');
      log(`🔵 INITIATING BUY: ${bnbAmount} BNB → ${this.tokenSymbol}`, 'INFO');

      const path = [CONFIG.WBNB_ADDRESS, CONFIG.TOKEN_ADDRESS];
      const deadline = Math.floor(Date.now() / 1000) + 60 * 20; // 20 minutes
      const amountIn = ethers.parseEther(bnbAmount.toString());

      // Get expected output with slippage
      const amounts = await this.router.getAmountsOut(amountIn, path);
      const expectedOut = amounts[1];
      const amountOutMin = (expectedOut * BigInt(100 - CONFIG.SLIPPAGE_PERCENT)) / BigInt(100);

      log(`Expected: ${formatToken(expectedOut, this.tokenDecimals)} ${this.tokenSymbol}`, 'INFO');
      log(`Min Accept: ${formatToken(amountOutMin, this.tokenDecimals)} ${this.tokenSymbol} (${CONFIG.SLIPPAGE_PERCENT}% slippage)`, 'INFO');

      // Get current gas price
      const feeData = await this.provider.getFeeData();
      const gasPrice = feeData.gasPrice;

      // Execute swap
      const tx = await this.router.swapExactETHForTokensSupportingFeeOnTransferTokens(
        amountOutMin,
        path,
        this.walletA.address,
        deadline,
        {
          value: amountIn,
          gasLimit: CONFIG.GAS_LIMIT,
          gasPrice: gasPrice,
        }
      );

      log(`📤 TX Sent: ${tx.hash}`, 'INFO');
      log(`⏳ Waiting for confirmation...`, 'INFO');

      const receipt = await tx.wait();

      if (receipt.status === 1) {
        log(`✅ BUY CONFIRMED! Gas used: ${receipt.gasUsed.toString()}`, 'SUCCESS');
        this.tradesThisHour++;

        // Check actual balance received
        const balance = await this.token.balanceOf(this.walletA.address);
        log(`💰 Wallet A Balance: ${formatToken(balance, this.tokenDecimals)} ${this.tokenSymbol}`, 'SUCCESS');

        return true;
      } else {
        log(`❌ BUY FAILED: Transaction reverted`, 'ERROR');
        return false;
      }
    } catch (error) {
      log(`❌ BUY ERROR: ${error.message}`, 'ERROR');
      if (error.message.includes('insufficient funds')) {
        log(`⚠️  Insufficient BNB balance in Wallet A`, 'ERROR');
      }
      return false;
    }
  }

  /**
   * Execute SELL transaction (Token → BNB)
   */
  async sellToken(percentage) {
    try {
      log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`, 'INFO');
      log(`🔴 INITIATING SELL: ${percentage}% of ${this.tokenSymbol} → BNB`, 'INFO');

      // Get token balance in Wallet A
      const balance = await this.token.balanceOf(this.walletA.address);
      const sellAmount = (balance * BigInt(percentage)) / BigInt(100);

      if (sellAmount === BigInt(0)) {
        log('⚠️  SELL SKIPPED: No tokens to sell', 'WARNING');
        return false;
      }

      log(`Selling: ${formatToken(sellAmount, this.tokenDecimals)} ${this.tokenSymbol}`, 'INFO');

      // Check and approve if needed
      const allowance = await this.token.allowance(
        this.walletA.address,
        CONFIG.PANCAKESWAP_ROUTER
      );

      if (allowance < sellAmount) {
        log('🔓 Approving token spend...', 'INFO');
        const approveTx = await this.token.approve(
          CONFIG.PANCAKESWAP_ROUTER,
          ethers.MaxUint256
        );
        await approveTx.wait();
        log('✅ Token approved', 'SUCCESS');
      }

      const path = [CONFIG.TOKEN_ADDRESS, CONFIG.WBNB_ADDRESS];
      const deadline = Math.floor(Date.now() / 1000) + 60 * 20;

      // Get expected output with slippage
      const amounts = await this.router.getAmountsOut(sellAmount, path);
      const expectedOut = amounts[1];
      const amountOutMin = (expectedOut * BigInt(100 - CONFIG.SLIPPAGE_PERCENT)) / BigInt(100);

      log(`Expected: ${formatBNB(expectedOut)} BNB`, 'INFO');
      log(`Min Accept: ${formatBNB(amountOutMin)} BNB (${CONFIG.SLIPPAGE_PERCENT}% slippage)`, 'INFO');

      // Get current gas price
      const feeData = await this.provider.getFeeData();
      const gasPrice = feeData.gasPrice;

      // Execute swap
      const tx = await this.router.swapExactTokensForETHSupportingFeeOnTransferTokens(
        sellAmount,
        amountOutMin,
        path,
        this.walletA.address,
        deadline,
        {
          gasLimit: CONFIG.GAS_LIMIT,
          gasPrice: gasPrice,
        }
      );

      log(`📤 TX Sent: ${tx.hash}`, 'INFO');
      log(`⏳ Waiting for confirmation...`, 'INFO');

      const receipt = await tx.wait();

      if (receipt.status === 1) {
        log(`✅ SELL CONFIRMED! Gas used: ${receipt.gasUsed.toString()}`, 'SUCCESS');
        this.tradesThisHour++;

        // Check new balance
        const newBalance = await this.provider.getBalance(this.walletA.address);
        log(`💰 Wallet A Balance: ${formatBNB(newBalance)} BNB`, 'SUCCESS');

        return true;
      } else {
        log(`❌ SELL FAILED: Transaction reverted`, 'ERROR');
        return false;
      }
    } catch (error) {
      log(`❌ SELL ERROR: ${error.message}`, 'ERROR');
      return false;
    }
  }

  /**
   * Main bot loop - follows exact logic flow
   */
  async run() {
    this.isRunning = true;

    log('═══════════════════════════════════════════════════════════', 'SUCCESS');
    log('🚀 SAFE MARKET MAKING BOT STARTED', 'SUCCESS');
    log('═══════════════════════════════════════════════════════════', 'SUCCESS');
    log(`📊 Token: ${this.tokenSymbol} (${CONFIG.TOKEN_ADDRESS})`, 'INFO');
    log(`💼 Wallet A: ${this.walletA.address}`, 'INFO');
    log(`⚙️  Buy Range: ${CONFIG.BUY_AMOUNT_MIN} - ${CONFIG.BUY_AMOUNT_MAX} BNB`, 'INFO');
    log(`⚙️  Sell Range: ${CONFIG.SELL_PERCENT_MIN} - ${CONFIG.SELL_PERCENT_MAX}%`, 'INFO');
    log(`⚙️  Max Trades/Hour: ${CONFIG.MAX_TRADES_PER_HOUR}`, 'INFO');
    log(`⚙️  Buy Interval: ${CONFIG.BUY_INTERVAL_MIN / 60} - ${CONFIG.BUY_INTERVAL_MAX / 60} min`, 'INFO');
    log(`⚙️  Sell Delay: ${CONFIG.SELL_DELAY_MIN / 60} - ${CONFIG.SELL_DELAY_MAX / 60} min`, 'INFO');
    log('═══════════════════════════════════════════════════════════', 'SUCCESS');

    while (this.isRunning) {
      try {
        // Reset hourly counter if needed
        this.resetHourlyCounter();

        // Check hourly trade limit
        if (this.tradesThisHour >= CONFIG.MAX_TRADES_PER_HOUR) {
          log(`⏸️  Trade limit reached (${this.tradesThisHour}/${CONFIG.MAX_TRADES_PER_HOUR}). Waiting 5 minutes...`, 'WARNING');
          await sleep(300);
          continue;
        }

        // Step 1: Check liquidity health
        log(`\n🔍 Checking liquidity health...`, 'INFO');
        const isHealthy = await this.checkLiquidityHealth();

        if (!isHealthy) {
          log('⚠️  Liquidity unhealthy. Retrying in 5 minutes...', 'WARNING');
          await sleep(300);
          continue;
        }

        // Step 2: Random wait before buy (2-12 minutes)
        const buyDelay = random(CONFIG.BUY_INTERVAL_MIN, CONFIG.BUY_INTERVAL_MAX);
        log(`\n⏰ Waiting ${(buyDelay / 60).toFixed(1)} minutes before next buy...`, 'INFO');
        await sleep(buyDelay);

        // Step 3: Execute buy (0.02-0.15 BNB)
        const buyAmount = random(CONFIG.BUY_AMOUNT_MIN, CONFIG.BUY_AMOUNT_MAX);
        const buySuccess = await this.buyToken(buyAmount.toFixed(4));

        if (!buySuccess) {
          log('⚠️  Buy failed, skipping sell and continuing...', 'WARNING');
          continue;
        }

        // Step 4: Random wait before sell (3-15 minutes)
        const sellDelay = random(CONFIG.SELL_DELAY_MIN, CONFIG.SELL_DELAY_MAX);
        log(`\n⏰ Waiting ${(sellDelay / 60).toFixed(1)} minutes before sell...`, 'INFO');
        await sleep(sellDelay);

        // Step 5: Execute sell (60-80% of holdings)
        const sellPercent = Math.floor(random(CONFIG.SELL_PERCENT_MIN, CONFIG.SELL_PERCENT_MAX));
        await this.sellToken(sellPercent);

        log(`\n📈 Cycle complete. Trades this hour: ${this.tradesThisHour}/${CONFIG.MAX_TRADES_PER_HOUR}`, 'INFO');

      } catch (error) {
        log(`\n❌ Bot loop error: ${error.message}`, 'ERROR');
        log('⏳ Waiting 60 seconds before retry...', 'WARNING');
        await sleep(60);
      }
    }
  }

  /**
   * Stop the bot gracefully
   */
  stop() {
    this.isRunning = false;
    log('\n═══════════════════════════════════════════════════════════', 'WARNING');
    log('🛑 MARKET MAKING BOT STOPPED', 'WARNING');
    log('═══════════════════════════════════════════════════════════', 'WARNING');
  }
}

// ===================================================================
// MAIN EXECUTION
// ===================================================================

async function main() {
  try {
    const bot = new MarketMakingBot();

    // Initialize bot
    await bot.initialize();

    // Handle graceful shutdown
    process.on('SIGINT', () => {
      console.log('\n\n🛑 Received shutdown signal...');
      bot.stop();
      setTimeout(() => process.exit(0), 1000);
    });

    process.on('SIGTERM', () => {
      console.log('\n\n🛑 Received termination signal...');
      bot.stop();
      setTimeout(() => process.exit(0), 1000);
    });

    // Run the bot
    await bot.run();

  } catch (error) {
    console.error('❌ Fatal error:', error.message);
    process.exit(1);
  }
}

// Run if executed directly
if (require.main === module) {
  main().catch(error => {
    console.error('❌ Unhandled error:', error);
    process.exit(1);
  });
}

module.exports = { MarketMakingBot, CONFIG };