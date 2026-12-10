/**
 * SS Works website leads.
 * Paste into the Google Sheet: Extensions > Apps Script. Run setup() once, then deploy as a Web app.
 */
const TAB = 'Website Leads';
const NOTIFY_EMAIL = 'ssattiraju@gmail.com';
const COLUMNS = [
  'Timestamp', 'Name', 'Email', 'Phone', 'City', 'Preferred Contact Method', 'Area of Interest', 'Message',
  'Consent Given', 'Form Source', 'UTM Source', 'UTM Medium', 'UTM Campaign', 'Lead Status', 'Follow-up Notes'
];

function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(TAB) || book.insertSheet(TAB);
  sheet.getRange(1, 1, 1, COLUMNS.length).setValues([COLUMNS]).setFontWeight('bold');
  sheet.setFrozenRows(1);

  if (sheet.getProtections(SpreadsheetApp.ProtectionType.SHEET).length === 0) {
    const protection = sheet.protect().setDescription('Website leads: owner and trusted staff only');
    protection.removeEditors(protection.getEditors());
    if (protection.canDomainEdit()) protection.setDomainEdit(false);
  }

  const props = PropertiesService.getScriptProperties();
  let secret = props.getProperty('SECRET');
  if (!secret) {
    secret = Utilities.getUuid() + Utilities.getUuid();
    props.setProperty('SECRET', secret);
  }
  MailApp.getRemainingDailyQuota(); // asks for email permission during setup
  Logger.log('GOOGLE_APPS_SCRIPT_SECRET = ' + secret);
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (!secret || body.secret !== secret) return reply(false);
    if (!Array.isArray(body.row) || body.row.length !== COLUMNS.length) return reply(false);

    const row = body.row.map(safeCell);
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    try {
      SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB).appendRow(row);
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }

    // The lead is saved; a failed email must not report the whole request as failed.
    try {
      MailApp.sendEmail(NOTIFY_EMAIL, 'New website enquiry',
        COLUMNS.slice(0, 10).map(function (name, i) { return name + ': ' + body.row[i]; }).join('\n'));
    } catch (mailError) {
      console.error('Notification email failed');
    }
    return reply(true);
  } catch (error) {
    console.error('Lead could not be saved');
    return reply(false);
  }
}

/** Stops visitor text being run as a spreadsheet formula. */
function safeCell(value) {
  const text = String(value).slice(0, 2000);
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
