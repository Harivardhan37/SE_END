const pool = require('./config/database');

async function setupMailgunSMTP() {
  try {
    console.log('Setting up Mailgun SMTP configuration...');
    
    // Mailgun SMTP settings (free tier available)
    const mailgunSettings = {
      smtp_host: 'smtp.mailgun.org',
      smtp_port: '587',
      smtp_secure: 'false',
      from_email: 'noreply@your-domain.com', // Replace with your domain
      from_name: 'FitTrak System'
    };
    
    // Update settings in database
    for (const [key, value] of Object.entries(mailgunSettings)) {
      await pool.query(
        'UPDATE settings SET value = $1 WHERE key = $2',
        [value, key]
      );
    }
    
    console.log('✅ Mailgun SMTP settings configured');
    console.log('');
    console.log('📧 To complete setup:');
    console.log('1. Sign up at https://www.mailgun.com/');
    console.log('2. Get your SMTP credentials from Mailgun dashboard');
    console.log('3. Update smtp_user and smtp_pass in the database');
    console.log('4. Replace "your-domain.com" with your actual domain');
    
  } catch (error) {
    console.error('❌ Failed to setup Mailgun SMTP:', error.message);
  } finally {
    await pool.end();
  }
}

setupMailgunSMTP();
