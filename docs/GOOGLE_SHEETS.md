# Google Sheets lead storage and email notification

Use the business owner's Google account. There are two options; Apps Script is the simpler one.

## Option A: Apps Script (no Google Cloud project or Resend)

1. Create a blank Google Sheet, then **Extensions > Apps Script**.
2. Replace the editor contents with `google-apps-script/Code.gs` and save.
3. Choose `setup` and click **Run**. Approve the permissions. Copy the secret from the execution log.
4. **Deploy > New deployment > Web app**. Execute as **Me**, access **Anyone**. Copy the URL ending `/exec`. The secret is what stops other people writing to the sheet.
5. In Netlify add `GOOGLE_APPS_SCRIPT_URL` and `GOOGLE_APPS_SCRIPT_SECRET` as secret variables, then redeploy.
6. After editing the script, use **Deploy > Manage deployments > Edit > New version** so the URL stays the same.

## Option B: service account

1. At https://console.cloud.google.com create a project, for example `ss-works-leads`.
2. Under **APIs & Services > Library**, enable **Google Sheets API**.
3. Under **IAM & Admin > Service Accounts**, create `website-leads`. Grant it **no project roles**; its only access is the one sheet shared with it.
4. On that account, **Keys > Add key > JSON**. Keep the downloaded file private.
5. Create a blank Google Sheet. Share it with the service-account email as **Editor**. Turn off link sharing.
6. Copy the spreadsheet ID (the part of the URL between `/d/` and `/edit`). Put the three `GOOGLE_` values in `.env.local`, then run `npm run sheet:setup`. This creates the **Website Leads** tab, its headers and its protection.
7. In Netlify, **Site configuration > Environment variables**, add the values below. Mark them as secret.
8. Never commit the JSON file. Delete the download and `.env.local` copy once Netlify is set.
9. Limit sheet access to the owner and trusted staff. Review the list every quarter.

| Variable | Value |
| --- | --- |
| `GOOGLE_SHEETS_SPREADSHEET_ID` | Spreadsheet ID |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | `client_email` from the JSON |
| `GOOGLE_PRIVATE_KEY` | `private_key` from the JSON (`\n` sequences are accepted) |
| `LEAD_NOTIFICATION_EMAIL` | Where notifications go (the owner's email) |
| `RESEND_API_KEY` | API key from https://resend.com |

Redeploy after changing variables.

## Email notification

Notifications are sent through Resend. Create the Resend account **with the notification address**:
its test sender only delivers to the account owner. After a domain is verified in Resend, set `NOTIFICATION_FROM_EMAIL`.

## Columns

Timestamp, Name, Email, Phone, City, Preferred Contact Method, Area of Interest, Message, Consent Given,
Form Source, UTM Source, UTM Medium, UTM Campaign, Lead Status, Follow-up Notes.

Readiness Check opt-ins use the same tab with Form Source `readiness-check`; no answers are ever sent.

## Retention

Monthly: filter for leads older than 12 months that did not become clients, and delete those rows.
Also delete the matching notification emails. Act on deletion requests promptly.
Google's version history keeps old copies for a period; restrict who can view it.

## Test

Submit the form on the preview with made-up details, confirm the row and email, then delete the row.
