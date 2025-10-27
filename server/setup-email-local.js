const pool = require('./config/database');

async function setupLocalSMTP() {
  try {
    console.log('Setting up local SMTP configuration...');
    
    // Local SMTP settings (for development only)
    const localSettings = {
      smtp_host: 'localhost',
      smtp_port: '1025',
      smtp_secure: 'false',
      smtp_user: '',
      smtp_pass: '',
      from_email: 'noreply@fittrak.local',
      from_name: 'FitTrak System'
    };
    
    // Update settings in database
    for (const [key, value] of Object.entries(localSettings)) {
      await pool.query(
        'UPDATE settings SET value = $1 WHERE key = $2',
        [value, key]
      );
    }
    
    console.log('✅ Local SMTP settings configured');
    console.log('');
    console.log('📧 To use local SMTP:');
    console.log('1. Install MailHog: go install github.com/mailhog/MailHog@latest');
    console.log('2. Run MailHog: MailHog');
    console.log('3. Emails will be captured at http://localhost:8025');
    console.log('4. This is for development only - not for production!');
    
  } catch (error) {
    console.error('❌ Failed to setup local SMTP:', error.message);
  } finally {
    await pool.end();
  }
}

setupLocalSMTP();
