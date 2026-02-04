function supabaseUpsert_(rows) {
  requireConfig_();
  const endpoint = CONFIG.supabaseUrl + "/rest/v1/" + CONFIG.table;
  const options = {
    method: "post",
    contentType: "application/json",
    headers: {
      apikey: CONFIG.supabaseKey,
      Authorization: "Bearer " + CONFIG.supabaseKey,
      Prefer: "resolution=merge-duplicates",
    },
    payload: JSON.stringify(rows),
    muteHttpExceptions: true,
  };
  const response = UrlFetchApp.fetch(endpoint, options);
  const code = response.getResponseCode();
  if (code < 200 || code >= 300) {
    throw new Error(
      "Supabase upsert failed: " + code + " " + response.getContentText()
    );
  }
}
