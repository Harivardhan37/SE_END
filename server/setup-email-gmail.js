const pool = require('./config/database');

async function setupGmailSMTP() {
  try {
    console.log('Setting up Gmail SMTP configuration...');
    
    // Gmail SMTP settings
    const gmailSettings = {
      smtp_host: 'smtp.gmail.com',
      smtp_port: '587',
      smtp_secure: 'false',
      from_email: 'your-email@gmail.com', // Replace with your Gmail
      from_name: 'FitTrak System'
    };
    
    // Update settings in database
    for (const [key, value] of Object.entries(gmailSettings)) {
      await pool.query(
        'UPDATE settings SET value = $1 WHERE key = $2',
        [value, key]
      );
    }
    
    console.log('✅ Gmail SMTP settings configured');
    console.log('');
    console.log('📧 IMPORTANT: You need to:');
    console.log('1. Replace "your-email@gmail.com" with your actual Gmail address');
    console.log('2. Enable 2-factor authentication on your Gmail account');
    console.log('3. Generate an App Password for FitTrak');
    console.log('4. Update the smtp_user and smtp_pass in the database');
    console.log('');
    console.log('To update the credentials, run:');
    console.log('UPDATE settings SET value = \'your-email@gmail.com\' WHERE key = \'smtp_user\';');
    console.log('UPDATE settings SET value = \'your-app-password\' WHERE key = \'smtp_pass\';');
    
  } catch (error) {
    console.error('❌ Failed to setup Gmail SMTP:', error.message);
  } finally {
    await pool.end();
  }
}

setupGmailSMTP();
