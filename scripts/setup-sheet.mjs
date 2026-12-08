// Creates the "Website Leads" tab, writes headers, freezes them and protects the tab.
// Run once: npm run sheet:setup
import { JWT } from "google-auth-library";
import { SHEET_COLUMNS, SHEET_TAB } from "../lib/sheet-columns.mjs";

const { GOOGLE_SHEETS_SPREADSHEET_ID: id, GOOGLE_SERVICE_ACCOUNT_EMAIL: email, GOOGLE_PRIVATE_KEY: key } = process.env;
if (!id || !email || !key) throw new Error("Set the three GOOGLE_ variables in .env.local first.");

const client = new JWT({ email, key: key.replace(/\\n/g, "\n"), scopes: ["https://www.googleapis.com/auth/spreadsheets"] });
const base = `https://sheets.googleapis.com/v4/spreadsheets/${id}`;
const batch = (requests) => client.request({ url: `${base}:batchUpdate`, method: "POST", data: { requests } });

const { data } = await client.request({ url: base });
let sheet = data.sheets.find((s) => s.properties.title === SHEET_TAB);
if (!sheet) {
  const res = await batch([{ addSheet: { properties: { title: SHEET_TAB, gridProperties: { frozenRowCount: 1 } } } }]);
  sheet = { properties: res.data.replies[0].addSheet.properties };
}
await client.request({
  url: `${base}/values/${encodeURIComponent(`'${SHEET_TAB}'!A1:O1`)}`,
  method: "PUT",
  params: { valueInputOption: "RAW" },
  data: { values: [SHEET_COLUMNS] },
});
if (!sheet.protectedRanges?.length) {
  // The service account stays an editor so it can append. The sheet owner always can.
  await batch([{ addProtectedRange: { protectedRange: {
    range: { sheetId: sheet.properties.sheetId },
    description: "Website leads: owner and trusted staff only",
    editors: { users: [email] },
  } } }]);
}
console.log(`"${SHEET_TAB}" is ready.`);
