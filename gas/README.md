# Google Apps Script for Supabase Sync

This folder contains a small Google Apps Script (GAS) project that reads a
Google Spreadsheet and upserts rows into a Supabase `medicines` table.

## Folder structure (suggested)

- `config.gs` - configuration and script properties
- `supabase.gs` - HTTP client helpers
- `sync.gs` - main sync logic and spreadsheet mapping

Copy the files into your GAS project (Apps Script editor) with the same names.

## Setup

1. Create a new GAS project bound to your spreadsheet.
2. Create script properties (Project Settings -> Script properties):
   - `SUPABASE_URL` = `https://YOUR_PROJECT.supabase.co`
   - `SUPABASE_SERVICE_ROLE_KEY` = service role key (required for upserts)
   - `SUPABASE_TABLE` = `medicines`
   - `SHEET_NAME` = sheet name (e.g. `master`)
3. In the spreadsheet, create columns with these headers (row 1):
   - `ID`, `誰の`, `名前`, `効能`, `在庫数`

## Security note

- For GAS server-to-server sync, use a **service role key** (NOT the anon/public key).
- Never commit or share keys; rotate any key that was pasted into chat or docs.

## Supabase schema example

```sql
create table if not exists medicines (
  id text primary key,
  owner text,
  name text,
  symptoms text[],
  stock integer
);
```

## Usage

- `syncMedicinesToSupabase()` - sync all rows
- `syncSelectionToSupabase()` - sync selected rows only

You can also use the custom menu "Supabase Sync" added on spreadsheet open.
