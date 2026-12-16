# 島嶼行旅 Formosa Trip — 台灣特色景點行程規劃網站

一個適合網路行銷台灣特色景點、並讓使用者直接規劃台灣境內旅遊行程的純靜態網站。無需 build step，可直接部署到 GitHub Pages。

## 功能

- **行銷首頁**：Hero 真實大圖、為什麼來台灣、四季推薦、熱門主題快速篩選
- **景點探索**：24 個真實台灣景點（北部 7、中部 4、南部 6、東部 3、離島 4），每張卡片含真實照片、地區、主題標籤、簡介、建議停留時間、預估花費（NT$ 區間）、最佳季節、交通方式
- **篩選搜尋**：關鍵字＋地區＋主題＋預算（四級距，依花費中間值）可組合篩選
- **資料儀表板・交叉分析**：KPI 指標卡（符合景點數、涵蓋縣市、平均停留時間、平均預估花費、我的行程）、地區／主題／花費級距長條圖、地區×主題交叉矩陣（heatmap）、停留時間 vs 預估花費散佈圖（顏色依地區、附圖例）、可排序景點資料表、我的行程分析（每日時間／花費長條與地區組成）。點選任一長條、矩陣格子、散佈點或圖例即可交叉篩選（cross-filtering，與探索區共用同一篩選狀態，每個圖表以其他條件為基準計算），KPI、圖表、景點卡片與資料表同步更新，可一鍵清除全部篩選。圖表以原生 SVG/CSS/JS 繪製，無外部圖表庫
- **行程規劃器**：1–7 天、景點加入指定天、每日移除／上下排序、每日與全程時間及預算自動加總、跨區順路提醒（離島混排、北南跨區、中東翻山、單日太滿）、4 套預設行程一鍵套用（台北 2 日、台中南投 3 日、台南高雄墾丁 3 日、花東 3 日）、清空、localStorage 自動保存、產生分享連結（行程編碼進網址 ?trip=，點開即在網頁上顯示行程，不需下載或帳號）、複製行程文字、列印／匯出 PDF（專用列印樣式）
- **行銷元素**：SEO meta、Open Graph、JSON-LD、FAQ、電子報訂閱表單（前端驗證＋localStorage，示範性質，正式營運請串接電子報服務）
- **後台管理儀表板**（`admin.html`）：用戶資料管理與交叉分析儀表板——KPI 卡（總用戶、本月新增、訂閱者、儲存行程數、啟用比例）、每月註冊趨勢／居住城市／居住地區／感興趣地區／用戶狀態（donut）圖表，點圖表分類即交叉篩選用戶表與 KPI；用戶表可搜尋、排序、新增、編輯、刪除、啟用/停用、匯出 CSV；另有電子報訂閱者清單與本機儲存行程摘要。**目前為本機示範資料**（localStorage `formosa-admin-*`，首次開啟植入示範用戶，進入後台須輸入管理員帳號密碼，密碼以 SHA-256 雜湊比對），尚未連接後端，詳見下方串接說明
- **其他**：RWD 手機版、無障礙（alt、aria-label、鍵盤操作、focus 樣式）、繁體中文介面

## 檔案結構

```
.
├── index.html
├── admin.html           # 後台管理儀表板（本機示範資料）
├── assets/
│   ├── css/style.css
│   └── js/
│       ├── app.js       # 景點資料與前台互動邏輯
│       ├── admin.js     # 後台儀表板邏輯與本機資料層
│       └── config.js    # Supabase 連接設定（預留，預設空白）
├── .nojekyll            # 讓 GitHub Pages 直接提供靜態檔案
└── README.md
```

## 圖片來源與授權

景點照片皆為真實攝影作品，以遠端 URL 載入（不佔 repo 空間）：

- 主要來自 **Wikimedia Commons**（`upload.wikimedia.org`，允許熱連結）。每張圖的來源檔案頁連結列在網站頁尾「圖片來源與授權」區塊；各檔案授權以其檔案頁標示為準（常見 CC BY / CC BY-SA），**商用前請依授權標示作者與授權條款**。
- 十分瀑布照片來自 Smithsonian Magazine 文章頁（連結同列於頁尾），商用前請另行確認授權或更換為自有／已授權照片。

新增或更換景點：編輯 `assets/js/app.js` 的 `ATTRACTIONS` 陣列（`img` 填圖片 URL、`source` 填來源／授權頁），卡片、篩選、儀表板圖表、規劃器與 credits 會自動更新。

## 部署到 GitHub Pages

1. 在 GitHub 建立一個 repository（例如 `taiwan-travel-site`）。
2. 把本資料夾的檔案推上去：
   ```bash
   git init
   git add .
   git commit -m "島嶼行旅：台灣景點行程規劃網站"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/<repo 名稱>.git
   git push -u origin main
   ```
3. 到 repo 的 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main` / `(root)`，儲存。
4. 等待約 1 分鐘，網站會發布在 `https://<你的帳號>.github.io/<repo 名稱>/`。

## 本地預覽

直接用瀏覽器打開 `index.html`，或在資料夾內執行 `python3 -m http.server 8000` 後開啟 `http://localhost:8000`。

## 注意

- 景點花費為每人門票＋在地交通餐食的粗估（不含住宿、跨縣市交通、離島機票／船票），僅供規劃參考。
- 景點開放狀況（天候、步道維護等）可能變動，出發前請查官方公告。
- 使用者行程與電子報訂閱僅存在使用者瀏覽器的 localStorage，不會上傳。

## 後台管理與 Supabase 串接（正式版）

GitHub Pages 是純靜態主機，沒有伺服器與資料庫，因此目前後台（`admin.html`）是**本機示範版**：用戶資料存在瀏覽器 localStorage，含植入的示範用戶，進入後台須輸入管理員帳號密碼（本機閘門，密碼以 SHA-256 雜湊比對、不存明文；靜態網站無法做到伺服器級驗證），換裝置或清除瀏覽器資料就會消失，**不可用來收集真實用戶資料**。

要變成真後台，建議外接 [Supabase](https://supabase.com)（免費額度含資料庫＋Auth），步驟概要：

1. 用 GitHub 帳號登入 Supabase，建立一個新專案。
2. 在專案的 SQL Editor 建立資料表，例如 `profiles`（用戶資料：id、name、email、city、interest、status、created_at、last_active）、`subscribers`（電子報訂閱）、`saved_trips`（用戶儲存的行程，含 user_id 與行程 JSON）。
3. 為每張表啟用 **Row Level Security (RLS)**：一般用戶只能讀寫自己的資料，管理員（在 `profiles` 以 `role = 'admin'` 標記）可讀寫全部；訂閱表只允許新增、僅管理員可讀。
4. 在 Authentication 設定啟用 Email 登入，建立管理員帳號並把其 `profiles.role` 設為 `admin`；後台登入改用 Supabase Auth，取代目前的本機登入閘門。
5. 到 Project Settings → API 取得 Project URL 與 anon public key，填入 `assets/js/config.js` 的 `SUPABASE_URL` / `SUPABASE_ANON_KEY`（anon key 可公開，安全性靠 RLS；**切勿**把 service_role key 或資料庫密碼放進前端）。
6. 在 `admin.js` 引入 Supabase JS SDK，把資料層（`loadJson`/`persist` 等 localStorage 讀寫）改為查詢上述資料表；儀表板圖表與交叉篩選邏輯可直接沿用。
