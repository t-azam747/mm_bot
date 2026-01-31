#!/bin/bash

# ===================================================================
# MARKET MAKING BOT - SETUP VERIFICATION SCRIPT
# ===================================================================

echo "🔍 Verifying MM Bot Setup..."
echo ""

# Check Node.js
echo "📦 Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo "✅ Node.js installed: $NODE_VERSION"
else
    echo "❌ Node.js not found. Please install Node.js v16 or higher."
    exit 1
fi

# Check npm
echo ""
echo "📦 Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo "✅ npm installed: $NPM_VERSION"
else
    echo "❌ npm not found. Please install npm."
    exit 1
fi

# Check dependencies
echo ""
echo "📦 Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "✅ node_modules found"
else
    echo "⚠️  node_modules not found. Running npm install..."
    npm install
fi

# Check .env file
echo ""
echo "🔧 Checking .env configuration..."
if [ -f ".env" ]; then
    echo "✅ .env file found"
    
    # Check for placeholder values
    if grep -q "your_wallet_a_private_key_here" .env; then
        echo "⚠️  WARNING: WALLET_A_PRIVATE_KEY contains placeholder value"
        echo "   Please update .env with your actual private key"
    else
        echo "✅ WALLET_A_PRIVATE_KEY configured"
    fi
    
    if grep -q "your_token_contract_address_here" .env; then
        echo "⚠️  WARNING: TOKEN_ADDRESS contains placeholder value"
        echo "   Please update .env with your token contract address"
    else
        echo "✅ TOKEN_ADDRESS configured"
    fi
else
    echo "❌ .env file not found"
    exit 1
fi

# Check logs directory
echo ""
echo "📁 Checking logs directory..."
if [ -d "logs" ]; then
    echo "✅ logs directory exists"
else
    echo "⚠️  logs directory not found. Creating..."
    mkdir -p logs
    echo "✅ logs directory created"
fi

# Summary
echo ""
echo "═══════════════════════════════════════════════════════════"
echo "✅ Setup verification complete!"
echo "═══════════════════════════════════════════════════════════"
echo ""
echo "📝 Next steps:"
echo "   1. Update .env with your wallet private keys"
echo "   2. Update .env with your token contract address"
echo "   3. Ensure Wallet A has sufficient BNB (recommended: 0.2+ BNB)"
echo "   4. Run the bot: npm start"
echo ""
echo "⚠️  IMPORTANT:"
echo "   - Test with small amounts first"
echo "   - Never share your private keys"
echo "   - Monitor the first few trades manually"
echo ""
