function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Supabase Sync")
    .addItem("Sync all rows", "syncMedicinesToSupabase")
    .addItem("Sync selected rows", "syncSelectionToSupabase")
    .addToUi();
}

function syncMedicinesToSupabase() {
  const sheet = getSheet_();
  const { headers, rows } = readRows_(sheet);
  const payload = mapRowsToPayload_(headers, rows);
  if (payload.length === 0) return;
  supabaseUpsert_(payload);
}

function syncSelectionToSupabase() {
  const sheet = getSheet_();
  const range = sheet.getActiveRange();
  if (!range) return;
  const values = range.getValues();
  const headerRow = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues();
  const headers = headerRow[0];
  const rows = values.filter((row) => row.some((cell) => cell !== ""));
  const payload = mapRowsToPayload_(headers, rows);
  if (payload.length === 0) return;
  supabaseUpsert_(payload);
}

function getSheet_() {
  const sheet = SpreadsheetApp.getActive().getSheetByName(CONFIG.sheetName);
  if (!sheet) {
    throw new Error("Sheet not found: " + CONFIG.sheetName);
  }
  return sheet;
}

function readRows_(sheet) {
  const lastRow = sheet.getLastRow();
  const lastColumn = sheet.getLastColumn();
  if (lastRow < 2 || lastColumn === 0) {
    return { headers: [], rows: [] };
  }
  const headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  const rows = sheet.getRange(2, 1, lastRow - 1, lastColumn).getValues();
  return { headers, rows };
}

function mapRowsToPayload_(headers, rows) {
  const index = buildHeaderIndex_(headers);
  return rows
    .filter((row) => row.some((cell) => cell !== ""))
    .map((row) => ({
      id: getCell_(row, index, "ID"),
      owner: getCell_(row, index, "誰の"),
      name: getCell_(row, index, "名前"),
      symptoms: parseSymptoms_(getCell_(row, index, "効能")),
      stock: parseStock_(getCell_(row, index, "在庫数")),
    }))
    .filter((item) => item.id && item.name);
}

function buildHeaderIndex_(headers) {
  const index = {};
  headers.forEach((header, i) => {
    if (header) index[String(header).trim()] = i;
  });
  return index;
}

function getCell_(row, index, headerName) {
  const idx = index[headerName];
  if (idx === undefined) return "";
  return row[idx];
}

function parseSymptoms_(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return String(value)
    .split(/[,\u3001]/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

function parseStock_(value) {
  if (value === "" || value === null || value === undefined) return null;
  const num = Number(value);
  return Number.isNaN(num) ? null : num;
}
