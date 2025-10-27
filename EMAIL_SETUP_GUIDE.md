# 📧 FitTrak Email System Setup Guide

## 🔍 **Current Issue**
The email system is not working because SMTP settings are not configured in the database.

## 🛠️ **Setup Options**

### **Option 1: Gmail SMTP (Recommended for Testing)**

1. **Run the Gmail setup script:**
   ```bash
   cd server
   node setup-email-gmail.js
   ```

2. **Configure your Gmail credentials:**
   - Replace `your-email@gmail.com` with your actual Gmail address
   - Enable 2-factor authentication on your Gmail account
   - Generate an App Password for FitTrak
   - Update the database with your credentials:

   ```sql
   UPDATE settings SET value = 'your-email@gmail.com' WHERE key = 'smtp_user';
   UPDATE settings SET value = 'your-app-password' WHERE key = 'smtp_pass';
   ```

3. **Test the email system:**
   ```bash
   node test-email.js
   ```

### **Option 2: Mailgun (Recommended for Production)**

1. **Sign up for Mailgun:**
   - Go to https://www.mailgun.com/
   - Create a free account
   - Get your SMTP credentials

2. **Run the Mailgun setup script:**
   ```bash
   cd server
   node setup-email-mailgun.js
   ```

3. **Update with your Mailgun credentials:**
   ```sql
   UPDATE settings SET value = 'your-mailgun-username' WHERE key = 'smtp_user';
   UPDATE settings SET value = 'your-mailgun-password' WHERE key = 'smtp_pass';
   UPDATE settings SET value = 'noreply@your-domain.com' WHERE key = 'from_email';
   ```

### **Option 3: Local Development (MailHog)**

1. **Install MailHog:**
   ```bash
   go install github.com/mailhog/MailHog@latest
   ```

2. **Run the local setup script:**
   ```bash
   cd server
   node setup-email-local.js
   ```

3. **Start MailHog:**
   ```bash
   MailHog
   ```

4. **View emails at:** http://localhost:8025

## 🧪 **Testing the Email System**

1. **Test email service:**
   ```bash
   cd server
   node test-email.js
   ```

2. **Test via admin panel:**
   - Login as admin
   - Go to Settings
   - Use the "Test Email" feature

3. **Test booking emails:**
   - Create a booking
   - Check if confirmation emails are sent

## 🔧 **Manual Database Configuration**

If you prefer to configure manually:

```sql
-- Update SMTP settings
UPDATE settings SET value = 'smtp.gmail.com' WHERE key = 'smtp_host';
UPDATE settings SET value = '587' WHERE key = 'smtp_port';
UPDATE settings SET value = 'your-email@gmail.com' WHERE key = 'smtp_user';
UPDATE settings SET value = 'your-app-password' WHERE key = 'smtp_pass';
UPDATE settings SET value = 'false' WHERE key = 'smtp_secure';
UPDATE settings SET value = 'your-email@gmail.com' WHERE key = 'from_email';
UPDATE settings SET value = 'FitTrak System' WHERE key = 'from_name';
```

## 📋 **Email Features Available**

- ✅ Booking confirmation emails
- ✅ Trainer notification emails
- ✅ Manual email sending (admin panel)
- ✅ Email logs and statistics
- ✅ Test email functionality

## 🚨 **Important Notes**

- **Gmail**: Requires App Password (not regular password)
- **Mailgun**: Free tier has limits but good for production
- **Local**: Only for development, not for production
- **Security**: Never commit SMTP credentials to version control

## 🔍 **Troubleshooting**

1. **Check email service status:**
   ```bash
   cd server
   node test-email.js
   ```

2. **Check database settings:**
   ```sql
   SELECT key, value FROM settings WHERE key LIKE 'smtp_%' OR key IN ('from_email', 'from_name');
   ```

3. **Check server logs** for email-related errors

4. **Verify SMTP credentials** are correct

## 🎯 **Next Steps**

1. Choose your preferred email service
2. Run the appropriate setup script
3. Configure your SMTP credentials
4. Test the email system
5. Verify booking emails work correctly

Once configured, the email system will automatically send:
- Booking confirmations to members
- Notifications to trainers
- Manual emails from admin panel
