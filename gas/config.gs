const CONFIG = {
  supabaseUrl: getScriptProperty_("SUPABASE_URL"),
  supabaseKey: getScriptProperty_("SUPABASE_SERVICE_ROLE_KEY"),
  table: getScriptProperty_("SUPABASE_TABLE") || "medicines",
  sheetName: getScriptProperty_("SHEET_NAME") || "master",
};

function getScriptProperty_(key) {
  return PropertiesService.getScriptProperties().getProperty(key);
}

function requireConfig_() {
  const missing = [];
  if (!CONFIG.supabaseUrl) missing.push("SUPABASE_URL");
  if (!CONFIG.supabaseKey) missing.push("SUPABASE_SERVICE_ROLE_KEY");
  if (missing.length > 0) {
    throw new Error("Missing script properties: " + missing.join(", "));
  }
}
