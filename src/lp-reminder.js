const cron = require('node-cron');
const fs = require('fs');

class LPLockReminder {
  constructor() {
    this.config = this.loadConfig();
  }

  loadConfig() {
    try {
      const data = fs.readFileSync('lp-lock-config.json', 'utf8');
      return JSON.parse(data);
    } catch {
      return {
        lpLocked: false,
        lockDate: null,
        unlockDate: null,
        lockCertificateUrl: null,
        remindersSent: []
      };
    }
  }

  saveConfig() {
    fs.writeFileSync('lp-lock-config.json', JSON.stringify(this.config, null, 2));
  }

  markAsLocked(unlockDate, certificateUrl) {
    this.config.lpLocked = true;
    this.config.lockDate = new Date().toISOString();
    this.config.unlockDate = unlockDate;
    this.config.lockCertificateUrl = certificateUrl;
    this.saveConfig();
    console.log('✅ LP Lock registered successfully!');
  }

  checkLockStatus() {
    if (!this.config.lpLocked) {
      console.log('\n⚠️  CRITICAL REMINDER: LP TOKENS NOT LOCKED!');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('You must lock your LP tokens before running the MM bot!');
      console.log('\nSteps to lock:');
      console.log('1. Visit: https://www.pinksale.finance/pinklock');
      console.log('2. Connect your deployer wallet');
      console.log('3. Select your LP tokens');
      console.log('4. Lock 100% for 1-3 years');
      console.log('5. Save the certificate URL');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      return false;
    }
    
    console.log('✅ LP Tokens are locked');
    console.log(`Lock Date: ${this.config.lockDate}`);
    console.log(`Unlock Date: ${this.config.unlockDate}`);
    console.log(`Certificate: ${this.config.lockCertificateUrl}`);
    return true;
  }

  startDailyReminder() {
    // Check every day at 9 AM
    cron.schedule('0 9 * * *', () => {
      if (!this.config.lpLocked) {
        console.log('\n🔔 Daily Reminder: Lock your LP tokens!');
        this.config.remindersSent.push(new Date().toISOString());
        this.saveConfig();
      }
    });

    console.log('📅 Daily LP lock reminder scheduled (9 AM daily)');
  }
}

// CLI Usage
if (require.main === module) {
  const reminder = new LPLockReminder();
  const command = process.argv[2];

  if (command === 'check') {
    reminder.checkLockStatus();
  } else if (command === 'mark-locked') {
    const unlockDate = process.argv[3];
    const certificateUrl = process.argv[4];
    if (!unlockDate || !certificateUrl) {
      console.log('Usage: node lp-reminder.js mark-locked <unlock_date> <certificate_url>');
      console.log('Example: node lp-reminder.js mark-locked "2027-01-24" "https://pinklock.com/cert/123"');
      process.exit(1);
    }
    reminder.markAsLocked(unlockDate, certificateUrl);
  } else {
    console.log('Usage:');
    console.log('  node lp-reminder.js check');
    console.log('  node lp-reminder.js mark-locked <unlock_date> <certificate_url>');
  }
}

module.exports = { LPLockReminder };