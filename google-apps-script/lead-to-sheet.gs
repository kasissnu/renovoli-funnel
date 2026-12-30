// Adds each website lead as a row in the "Instagram DMs" tab. Setup steps are in the README.
const SHEET_ID = '1ZP84iXDpV-EK9rjKEgkeHlQiXNUpXHpI374TutERpzY';
const TAB_NAME = 'Instagram DMs';

function doPost(e) {
  const p = (e && e.parameter) || {};
  const get = key => String(p[key] || '').trim().slice(0, 150);
  const name = get('name');
  const phone = get('phone');
  if (!name || !/^\+?\d{8,15}$/.test(phone)) return reply('ignored');

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB_NAME);
    const rows = sheet.getDataRange().getDisplayValues();
    const headers = rows[0].map(h => h.trim());
    const column = header => {
      const i = headers.indexOf(header);
      if (i < 0) throw new Error('Missing column: ' + header);
      return i;
    };

    const phoneColumn = column('Phone Number');
    const lastTen = value => value.replace(/\D/g, '').slice(-10);
    if (rows.slice(1).some(r => lastTen(r[phoneColumn]) === lastTen(phone))) return reply('duplicate');

    // The row after the last one with a name or number (dropdowns can extend further down)
    const nameColumn = column('Name');
    let last = rows.length;
    while (last > 1 && !rows[last - 1][nameColumn] && !rows[last - 1][phoneColumn]) last--;
    const row = last + 1;
    if (row > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 1);

    const handle = get('instagram').replace(/^@/, '');
    const values = {
      'Name': name,
      'Phone Number': phone,
      'Company Name': get('company'),
      'Instagram ID': handle ? 'https://www.instagram.com/' + handle : '',
      'Status': 'CREATED',
      'Notes': 'Website form. City: ' + get('city') + '. Budget: ' + get('budget')
    };
    Object.keys(values).forEach(header => {
      // Stored as plain text, so a typed value can never run as a formula
      sheet.getRange(row, column(header) + 1).setNumberFormat('@').setValue(values[header]);
    });
    return reply('saved');
  } finally {
    lock.releaseLock();
  }
}

function reply(result) {
  return ContentService.createTextOutput(result);
}
