# Enquiries sheet

Every Connect form enquiry is emailed to akshaya@algonots.com **and** added as a
row to a Google Sheet. The website posts each enquiry to a small Google Apps
Script attached to the sheet. Free, and no Google keys live in this code.

## Set up (once)

1. Create a Google Sheet, e.g. "Algonots enquiries". Rename the first tab to
   `Enquiries`.
2. In the sheet: **Extensions → Apps Script**. Delete what is there, paste the
   script below, and change `SECRET` to a long random phrase. Save.
3. **Deploy → New deployment → Select type: Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   Click **Deploy**, allow access when Google asks, and copy the **Web app URL**
   (it ends in `/exec`).
4. In Netlify → Project configuration → Environment variables, add:
   - `SHEET_WEBHOOK_URL` = the Web app URL
   - `SHEET_SECRET` = the same phrase as `SECRET` (mark it secret)
5. Redeploy the site.

"Anyone" only means anyone can *send* to the script; it ignores anything
without the secret, and nobody can read the sheet through it.

If you change the script later, use **Deploy → Manage deployments → Edit →
Version: New version**, so the URL stays the same.

## Script

```js
// Algonots website → enquiries sheet.
// Must match SHEET_SECRET in Netlify.
const SECRET = 'change-this-to-a-long-random-phrase';

const HEADERS = ['Received', 'Name', 'Email', 'Phone or WhatsApp', 'Who they are',
  'Where they are today', 'When to start', 'How they heard', 'What they are working on', 'Status'];

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply('bad request');
  }
  if (data.secret !== SECRET) return reply('forbidden');

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Enquiries') || ss.insertSheet('Enquiries');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }

  sheet.appendRow([
    new Date(),
    clean(data.name),
    clean(data.email),
    clean(data.phone),
    clean(data.who),
    clean(data.stage),
    clean(data.when),
    clean(data.source),
    clean(data.idea),
    'New',
  ]);
  return reply('ok');
}

// Text that starts with = + - or @ would run as a formula; keep it as text.
function clean(value) {
  const text = value == null ? '' : String(value).slice(0, 5000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(text) {
  return ContentService.createTextOutput(text).setMimeType(ContentService.MimeType.TEXT);
}
```
