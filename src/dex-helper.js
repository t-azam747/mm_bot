const { ethers } = require('ethers');
require('dotenv').config();

const PANCAKESWAP_ROUTER = '0x10ED43C718714eb63d5aA57B78B54704E256024E';
const WBNB = '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c';

const ROUTER_ABI = [
  'function addLiquidityETH(address token, uint amountTokenDesired, uint amountTokenMin, uint amountETHMin, address to, uint deadline) external payable returns (uint amountToken, uint amountETH, uint liquidity)',
];

const ERC20_ABI = [
  'function approve(address spender, uint256 amount) external returns (bool)',
  'function balanceOf(address account) external view returns (uint256)',
];

async function addLiquidity(tokenAddress, tokenAmount, bnbAmount) {
  const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
  const wallet = new ethers.Wallet(process.env.DEPLOYER_PRIVATE_KEY, provider);
  
  console.log('🥞 Starting DEX Listing Process...');
  console.log(`Token: ${tokenAddress}`);
  console.log(`BNB Amount: ${bnbAmount} BNB`);
  console.log(`Token Amount: ${tokenAmount}`);
  
  // Step 1: Approve token
  console.log('\n📝 Step 1: Approving token...');
  const token = new ethers.Contract(tokenAddress, ERC20_ABI, wallet);
  const tokenAmountWei = ethers.parseEther(tokenAmount);
  
  const approveTx = await token.approve(PANCAKESWAP_ROUTER, tokenAmountWei);
  console.log(`Approval TX: ${approveTx.hash}`);
  await approveTx.wait();
  console.log('✅ Token approved!');
  
  // Step 2: Add liquidity
  console.log('\n💧 Step 2: Adding liquidity to PancakeSwap...');
  const router = new ethers.Contract(PANCAKESWAP_ROUTER, ROUTER_ABI, wallet);
  const deadline = Math.floor(Date.now() / 1000) + 60 * 20; // 20 minutes
  const bnbAmountWei = ethers.parseEther(bnbAmount);
  
  const liquidityTx = await router.addLiquidityETH(
    tokenAddress,
    tokenAmountWei,
    0, // Accept any amount of tokens
    0, // Accept any amount of BNB
    wallet.address,
    deadline,
    { value: bnbAmountWei }
  );
  
  console.log(`Liquidity TX: ${liquidityTx.hash}`);
  const receipt = await liquidityTx.wait();
  console.log('✅ Liquidity added successfully!');
  
  // Step 3: Get LP token address
  console.log('\n📊 Liquidity Details:');
  console.log(`Transaction: https://bscscan.com/tx/${receipt.hash}`);
  console.log(`LP Tokens received - Check your wallet!`);
  
  console.log('\n⚠️  NEXT STEPS:');
  console.log('1. Go to PinkLock: https://www.pinksale.finance/pinklock');
  console.log('2. Lock 100% of your LP tokens');
  console.log('3. Choose lock duration: 1-3 years recommended');
  console.log('4. Save the lock certificate URL for verification');
  
  return receipt;
}

// CLI Usage
if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length < 3) {
    console.log('Usage: node dex-helper.js <token_address> <token_amount> <bnb_amount>');
    console.log('Example: node dex-helper.js 0x123... 1000000 5');
    process.exit(1);
  }
  
  addLiquidity(args[0], args[1], args[2])
    .then(() => process.exit(0))
    .catch(error => {
      console.error('Error:', error);
      process.exit(1);
    });
}

module.exports = { addLiquidity };