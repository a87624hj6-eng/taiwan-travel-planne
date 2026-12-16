/* 後端連接設定（預留 Supabase）
 *
 * 目前兩個值皆為空，網站以「本機示範資料」模式運作：
 * 後台用戶資料只存在瀏覽器 localStorage，不會上傳任何伺服器。
 *
 * 正式串接真後端時（步驟見 README「後台管理與 Supabase 串接」）：
 * 1. 到 supabase.com 建立專案，在 Project Settings → API 取得
 *    Project URL 與 anon public key，填入下方。
 * 2. anon key 是可公開的前端金鑰，安全性由資料庫的
 *    Row Level Security (RLS) 政策把關；切勿把 service_role key
 *    或資料庫密碼放進前端程式碼。
 * 3. 填入後仍需在 admin.js 串接 Supabase JS SDK 與 Auth，
 *    並把資料層由 localStorage 改為查詢資料表，後台才會變成真後端。
 */
window.FORMOSA_CONFIG = {
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: ""
};
