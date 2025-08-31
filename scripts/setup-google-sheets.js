#!/usr/bin/env node

/**
 * Google Sheets Setup Helper
 * 
 * This script helps you set up Google Sheets integration for the Join Grid form.
 * Run with: node scripts/setup-google-sheets.js
 */

const fs = require('fs');
const path = require('path');

console.log('🔧 Google Sheets Setup Helper\n');

console.log('Follow these steps to set up Google Sheets integration:\n');

console.log('1. Create a Google Sheet:');
console.log('   - Go to https://sheets.google.com');
console.log('   - Create a new spreadsheet');
console.log('   - Add these column headers in row 1:');
console.log('     timestamp | descriptions | fullName | organizationName | roleDesignation | contactNumber | emailAddress | projectDescription | websiteLinkedIn\n');

console.log('2. Get your Sheet ID:');
console.log('   - Copy the ID from your sheet URL:');
console.log('   - https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit');
console.log('   - The SHEET_ID is the long string between /d/ and /edit\n');

console.log('3. Create Google Cloud Project:');
console.log('   - Go to https://console.cloud.google.com/');
console.log('   - Create a new project or select existing\n');

console.log('4. Enable Google Sheets API:');
console.log('   - Go to APIs & Services > Library');
console.log('   - Search for "Google Sheets API" and enable it\n');

console.log('5. Create Service Account:');
console.log('   - Go to APIs & Services > Credentials');
console.log('   - Click "Create Credentials" > "Service Account"');
console.log('   - Give it a name like "algonots-sheets-access"\n');

console.log('6. Create Service Account Key:');
console.log('   - Click on the service account you created');
console.log('   - Go to "Keys" tab > "Add Key" > "Create New Key"');
console.log('   - Choose JSON format and download the file\n');

console.log('7. Share your Google Sheet:');
console.log('   - Open your Google Sheet');
console.log('   - Click "Share" button');
console.log('   - Add your service account email with "Editor" permissions');
console.log('   - The email will look like: your-service@project-name.iam.gserviceaccount.com\n');

console.log('8. Create .env.local file:');
console.log('   - Copy .env.local.example to .env.local');
console.log('   - Fill in the values from your JSON key file:');
console.log('     GOOGLE_SHEET_ID=your_sheet_id');
console.log('     GOOGLE_SERVICE_ACCOUNT_EMAIL=client_email_from_json');
console.log('     GOOGLE_PRIVATE_KEY="private_key_from_json_with_quotes"\n');

console.log('9. Test the integration:');
console.log('   - Start your Next.js server: npm run dev');
console.log('   - Open the app and try submitting the Join Grid form');
console.log('   - Check your Google Sheet for new entries\n');

console.log('✅ That\'s it! Your Google Sheets integration should now be working.');
console.log('📝 Remember to keep your .env.local file secure and never commit it to version control.\n');

// Check if .env.local exists
const envPath = path.join(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
    console.log('⚠️  .env.local already exists. Make sure to update it with your Google Sheets credentials.');
} else {
    console.log('💡 Don\'t forget to create .env.local with your Google Sheets credentials!');
}
