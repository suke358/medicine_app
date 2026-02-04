// Step 1: ここを書き換える（Project URL / Publishable Key）
const SUPABASE_URL = "https://cudhfwchkpafqctcvqws.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_MC27T81hIr_Qbaqzvlrjlg_pZxwZBeR";

// Step 2: app.js から参照できるようにグローバルへ登録
window.supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
