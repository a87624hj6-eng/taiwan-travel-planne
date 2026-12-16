"use strict";
/* 後台管理儀表板（本機示範資料層）
 * 資料只存在 localStorage（formosa-admin-*），尚未連接後端。
 * 正式串接 Supabase 時，將 loadUsers/saveUsers 等資料層函式
 * 改為查詢資料表，並以 Supabase Auth 取代示範登入閘門。
 */

const CITY_REGION = {
  "台北市":"北部","新北市":"北部","基隆市":"北部","桃園市":"北部","新竹市":"北部","宜蘭縣":"北部",
  "台中市":"中部","彰化縣":"中部","南投縣":"中部","雲林縣":"中部","苗栗縣":"中部",
  "台南市":"南部","高雄市":"南部","嘉義市":"南部","屏東縣":"南部",
  "花蓮縣":"東部","台東縣":"東部",
  "澎湖縣":"離島","金門縣":"離島","連江縣":"離島"
};
const REGIONS = ["北部","中部","南部","東部","離島"];
const REGION_COLORS = {"北部":"#14665a","中部":"#d9a441","南部":"#b5452f","東部":"#2e7d6b","離島":"#8a6d3b"};
const STATUS_LABEL = {active:"啟用", disabled:"停用"};
const ATTRACTION_NAMES = {
  taipei101:"台北 101 與信義商圈",jiufen:"九份老街",yehliu:"野柳地質公園",shifen:"十分瀑布",
  beitou:"北投溫泉與地熱谷",raohe:"饒河街觀光夜市",jiaoxi:"礁溪溫泉",sunmoon:"日月潭",
  qingjing:"清境農場",gaomei:"高美濕地",fengjia:"逢甲夜市",alishan:"阿里山國家森林遊樂區",
  anping:"安平古堡",chihkan:"赤崁樓",pier2:"駁二藝術特區",lotus:"蓮池潭與龍虎塔",
  kenting:"墾丁國家公園・南灣",taroko:"太魯閣峽谷",qingshui:"清水斷崖",sanxiantai:"三仙台",
  penghu:"澎湖群島",lanyu:"蘭嶼（達悟族之島）",green:"綠島",kinmen:"金門戰地與閩南聚落"
};

const KEYS = {
  users:"formosa-admin-users-v1",
  subs:"formosa-admin-subscribers-v1",
  seeded:"formosa-admin-seeded-v1"
};

/* ---------- 純邏輯（可抽測） ---------- */
const monthOf = (dateStr) => String(dateStr || "").slice(0, 7);
function homeRegion(user){ return CITY_REGION[user.city] || "其他"; }

function filterUsers(users, filters, search, excludeDim){
  const q = String(search || "").trim().toLowerCase();
  return users.filter(u => {
    if (excludeDim !== "city" && filters.city && u.city !== filters.city) return false;
    if (excludeDim !== "homeRegion" && filters.homeRegion && homeRegion(u) !== filters.homeRegion) return false;
    if (excludeDim !== "interest" && filters.interest && u.interest !== filters.interest) return false;
    if (excludeDim !== "status" && filters.status && u.status !== filters.status) return false;
    if (excludeDim !== "month" && filters.month && monthOf(u.registered) !== filters.month) return false;
    if (q && !(u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))) return false;
    return true;
  });
}
function groupCount(users, keyFn){
  const map = new Map();
  users.forEach(u => { const k = keyFn(u); map.set(k, (map.get(k) || 0) + 1); });
  return [...map.entries()].map(([label, value]) => ({label, value}))
    .sort((a, b) => b.value - a.value || String(a.label).localeCompare(String(b.label), "zh-Hant"));
}
function computeKpis(filtered, allUsers, subs, now){
  const thisMonth = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
  const active = filtered.filter(u => u.status === "active").length;
  return {
    users: filtered.length,
    allUsers: allUsers.length,
    newThisMonth: filtered.filter(u => monthOf(u.registered) === thisMonth).length,
    subscribers: subs.length,
    trips: filtered.reduce((s, u) => s + (Number(u.trips) || 0), 0),
    active,
    activePct: filtered.length ? Math.round(active / filtered.length * 100) : 0
  };
}
function sortUsers(users, key, dir){
  const val = (u) => key === "homeRegion" ? homeRegion(u) : u[key];
  return [...users].sort((a, b) => {
    const va = val(a), vb = val(b);
    const cmp = (typeof va === "number" && typeof vb === "number")
      ? va - vb
      : String(va ?? "").localeCompare(String(vb ?? ""), "zh-Hant");
    return cmp * dir;
  });
}
function usersToCsv(users){
  const esc = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
  const rows = [["姓名","Email","居住城市","居住地區","感興趣地區","註冊日期","儲存行程數","狀態","最後活動"]];
  users.forEach(u => rows.push([u.name,u.email,u.city,homeRegion(u),u.interest,u.registered,u.trips,STATUS_LABEL[u.status]||u.status,u.lastActive]));
  return "\uFEFF" + rows.map(r => r.map(esc).join(",")).join("\r\n");
}

/* ---------- 示範資料 ---------- */
function isoDaysAgo(now, monthsAgo, day){
  const d = new Date(now.getFullYear(), now.getMonth() - monthsAgo, Math.min(day, 28));
  return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
}
function seedUsers(now){
  // [姓名, email前綴, 城市, 感興趣地區, 幾個月前註冊, 日, 行程數, 狀態, 幾天前活動]
  const raw = [
    ["王小明","ming.wang","台北市","東部",0,3,4,"active",1],
    ["陳怡君","yijun.chen","新北市","北部",0,9,2,"active",0],
    ["林志豪","zhihao.lin","台中市","中部",0,15,6,"active",2],
    ["張雅婷","yating.zhang","高雄市","南部",1,5,3,"active",4],
    ["李建宏","jianhong.li","台南市","離島",1,12,5,"active",3],
    ["黃淑芬","shufen.huang","桃園市","北部",1,20,1,"disabled",45],
    ["吳宗憲","zongxian.wu","新竹市","中部",2,2,7,"active",1],
    ["劉佳玲","jialing.liu","宜蘭縣","東部",2,11,3,"active",6],
    ["蔡文哲","wenzhe.cai","彰化縣","南部",2,18,2,"active",8],
    ["鄭美惠","meihui.zheng","基隆市","北部",3,4,4,"active",5],
    ["謝承恩","chengen.xie","南投縣","中部",3,14,8,"active",2],
    ["許雅雯","yawen.xu","嘉義市","南部",3,22,2,"disabled",60],
    ["洪國強","guoqiang.hong","屏東縣","離島",4,6,5,"active",7],
    ["郭心怡","xinyi.guo","花蓮縣","東部",4,16,6,"active",1],
    ["曾俊傑","junjie.zeng","台東縣","東部",5,8,3,"active",9],
    ["廖婉婷","wanting.liao","雲林縣","中部",5,19,1,"active",12],
    ["賴柏翰","bohan.lai","苗栗縣","北部",6,3,4,"active",3],
    ["徐嘉欣","jiaxin.xu","澎湖縣","離島",6,13,7,"active",2],
    ["周子翔","zixiang.zhou","金門縣","離島",7,7,2,"disabled",80],
    ["葉芷瑄","zhixuan.ye","台北市","南部",8,10,5,"active",4],
    ["蘇建宇","jianyu.su","台中市","東部",9,17,3,"active",6],
    ["江佩珊","peishan.jiang","高雄市","北部",10,21,4,"active",5]
  ];
  return raw.map((r, i) => {
    const last = new Date(now); last.setDate(last.getDate() - r[8]);
    return {
      id:"demo-" + (i + 1), name:r[0], email:r[1] + "@example.com", city:r[2], interest:r[3],
      registered:isoDaysAgo(now, r[4], r[5]), trips:r[6], status:r[7],
      lastActive:last.getFullYear() + "-" + String(last.getMonth()+1).padStart(2,"0") + "-" + String(last.getDate()).padStart(2,"0"),
      demo:true
    };
  });
}
function seedSubscribers(now, users){
  return users.filter((u, i) => i % 2 === 0).map(u => ({
    email:u.email, source:"示範資料", date:u.registered, demo:true
  }));
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {CITY_REGION, filterUsers, groupCount, computeKpis, sortUsers, usersToCsv, seedUsers, homeRegion};
}

/* ---------- 資料層（localStorage） ---------- */
function loadJson(key, fallback){
  try { const v = JSON.parse(localStorage.getItem(key) || "null"); return v ?? fallback; }
  catch (e) { return fallback; }
}
function saveJson(key, value){ try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }

let users = [];
let subscribers = [];
const filters = {city:"", homeRegion:"", interest:"", status:"", month:""};
let searchText = "";
let sortKey = "registered", sortDir = -1;

function ensureSeeded(){
  users = loadJson(KEYS.users, null);
  subscribers = loadJson(KEYS.subs, null);
  if (!Array.isArray(users) || !localStorage.getItem(KEYS.seeded)) {
    const now = new Date();
    users = seedUsers(now);
    subscribers = seedSubscribers(now, users);
    saveJson(KEYS.users, users); saveJson(KEYS.subs, subscribers);
    try { localStorage.setItem(KEYS.seeded, "1"); } catch (e) {}
  }
  if (!Array.isArray(subscribers)) subscribers = [];
  // 納入前台電子報訂閱
  try {
    const front = localStorage.getItem("formosa-trip-newsletter");
    if (front && !subscribers.some(s => s.email === front)) {
      subscribers.unshift({email:front, source:"前台電子報表單", date:new Date().toISOString().slice(0,10)});
      saveJson(KEYS.subs, subscribers);
    }
  } catch (e) {}
}
function persist(){ saveJson(KEYS.users, users); saveJson(KEYS.subs, subscribers); }

/* ---------- UI ---------- */
const $ = (s) => document.querySelector(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let toastTimer;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}
const FILTER_LABEL = {city:"居住城市", homeRegion:"居住地區", interest:"感興趣地區", status:"狀態", month:"註冊月份"};
function filterDisplay(dim, value){ return dim === "status" ? (STATUS_LABEL[value] || value) : value; }

function renderFilterBar(){
  const box = $("#admin-active-filters");
  const active = Object.entries(filters).filter(([, v]) => v);
  if (!active.length && !searchText) { box.innerHTML = '<span class="dash-none">未套用篩選（顯示全部用戶）</span>'; return; }
  box.innerHTML = active.map(([dim, v]) =>
    `<button type="button" class="filter-chip" data-clear-dim="${dim}" aria-label="移除篩選：${FILTER_LABEL[dim]} ${esc(filterDisplay(dim, v))}">${FILTER_LABEL[dim]}：${esc(filterDisplay(dim, v))} ✕</button>`
  ).join("") + (searchText ? `<span class="filter-chip" aria-label="搜尋關鍵字">搜尋：${esc(searchText)}</span>` : "");
  box.querySelectorAll("[data-clear-dim]").forEach(b => b.addEventListener("click", () => {
    filters[b.dataset.clearDim] = ""; renderAll();
  }));
}

function barChart(el, rows, dim, colorFn){
  const max = Math.max(1, ...rows.map(r => r.value));
  el.innerHTML = rows.length ? rows.map(r => {
    const isActive = filters[dim] === r.raw;
    return `<button type="button" class="bar-row${isActive ? " active" : ""}" data-dim="${dim}" data-value="${esc(r.raw)}"
      aria-pressed="${isActive}" aria-label="篩選${FILTER_LABEL[dim]}：${esc(r.label)}，${r.value} 位用戶">
      <span class="bar-label">${esc(r.label)}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${Math.round(r.value / max * 100)}%;background:${colorFn(r)}"></span></span>
      <span class="bar-value">${r.value}</span></button>`;
  }).join("") : '<p class="dash-note">沒有符合的資料。</p>';
  el.querySelectorAll(".bar-row").forEach(b => b.addEventListener("click", () => {
    const d = b.dataset.dim;
    filters[d] = filters[d] === b.dataset.value ? "" : b.dataset.value;
    renderAll();
  }));
}

function renderCharts(){
  const base = (dim) => filterUsers(users, filters, searchText, dim);
  // 每月註冊趨勢（時間序）
  const monthRows = groupCount(base("month"), u => monthOf(u.registered))
    .sort((a, b) => a.label.localeCompare(b.label))
    .map(r => ({...r, raw:r.label}));
  barChart($("#chart-month"), monthRows, "month", () => "#14665a");
  // 居住城市
  barChart($("#chart-city"),
    groupCount(base("city"), u => u.city).map(r => ({...r, raw:r.label})),
    "city", r => REGION_COLORS[CITY_REGION[r.label]] || "#8a6d3b");
  // 感興趣地區（固定五區順序）
  const interestCounts = Object.fromEntries(groupCount(base("interest"), u => u.interest).map(r => [r.label, r.value]));
  barChart($("#chart-interest"),
    REGIONS.map(r => ({label:r, raw:r, value:interestCounts[r] || 0})),
    "interest", r => REGION_COLORS[r.label]);
  // 居住地區
  const homeCounts = Object.fromEntries(groupCount(base("homeRegion"), homeRegion).map(r => [r.label, r.value]));
  barChart($("#chart-home-region"),
    REGIONS.map(r => ({label:r, raw:r, value:homeCounts[r] || 0})),
    "homeRegion", r => REGION_COLORS[r.label]);
  // 狀態 donut + 長條
  const statusBase = base("status");
  const activeN = statusBase.filter(u => u.status === "active").length;
  const disabledN = statusBase.length - activeN;
  barChart($("#chart-status"), [
    {label:"啟用", raw:"active", value:activeN},
    {label:"停用", raw:"disabled", value:disabledN}
  ], "status", r => r.raw === "active" ? "#14665a" : "#b5452f");
  const total = Math.max(1, statusBase.length);
  const frac = activeN / total;
  const C = 2 * Math.PI * 60;
  $("#chart-status-donut").innerHTML =
    `<circle cx="80" cy="80" r="60" fill="none" stroke="#b5452f" stroke-width="26"></circle>
     <circle cx="80" cy="80" r="60" fill="none" stroke="#14665a" stroke-width="26"
       stroke-dasharray="${(frac * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 80 80)"></circle>
     <text x="80" y="76" text-anchor="middle" class="donut-center">${Math.round(frac * 100)}%</text>
     <text x="80" y="98" text-anchor="middle" class="donut-sub">啟用中</text>`;
}

function renderKpis(filtered){
  const k = computeKpis(filtered, users, subscribers, new Date());
  $("#kpi-users").textContent = k.users;
  $("#kpi-users-sub").textContent = "全部 " + k.allUsers + " 位";
  $("#kpi-new").textContent = k.newThisMonth;
  $("#kpi-subs").textContent = k.subscribers;
  $("#kpi-trips").textContent = k.trips;
  $("#kpi-active").textContent = k.activePct + "%";
  $("#kpi-active-sub").textContent = k.active + " / " + k.users + " 位啟用中";
}

const COLUMNS = [
  ["name","姓名"],["email","Email"],["city","居住城市"],["homeRegion","居住地區"],
  ["interest","感興趣地區"],["registered","註冊日期"],["trips","儲存行程"],
  ["status","狀態"],["lastActive","最後活動"]
];
function renderUsersTable(filtered){
  $("#users-thead").innerHTML = COLUMNS.map(([key, label]) => {
    const arrow = sortKey === key ? (sortDir === 1 ? " ▲" : " ▼") : "";
    const ariaSort = sortKey === key ? ` aria-sort="${sortDir === 1 ? "ascending" : "descending"}"` : "";
    return `<th scope="col"${ariaSort}><button type="button" class="th-sort" data-sort="${key}" aria-label="依${label}排序">${label}${arrow}</button></th>`;
  }).join("") + '<th scope="col">操作</th>';
  $("#users-thead").querySelectorAll("[data-sort]").forEach(b => b.addEventListener("click", () => {
    if (sortKey === b.dataset.sort) sortDir *= -1; else { sortKey = b.dataset.sort; sortDir = 1; }
    renderAll();
  }));
  const rows = sortUsers(filtered, sortKey, sortDir);
  $("#users-tbody").innerHTML = rows.length ? rows.map(u => `<tr>
    <td>${esc(u.name)}${u.demo ? ' <span class="demo-tag">示範</span>' : ""}</td>
    <td>${esc(u.email)}</td><td>${esc(u.city)}</td><td>${esc(homeRegion(u))}</td>
    <td>${esc(u.interest)}</td><td>${esc(u.registered)}</td><td>${Number(u.trips) || 0}</td>
    <td><span class="status-tag ${u.status === "active" ? "on" : "off"}">${STATUS_LABEL[u.status] || esc(u.status)}</span></td>
    <td>${esc(u.lastActive)}</td>
    <td class="row-actions">
      <button type="button" class="btn btn-outline btn-small" data-act="edit" data-id="${esc(u.id)}" aria-label="編輯 ${esc(u.name)}">編輯</button>
      <button type="button" class="btn btn-outline btn-small" data-act="toggle" data-id="${esc(u.id)}" aria-label="${u.status === "active" ? "停用" : "啟用"} ${esc(u.name)}">${u.status === "active" ? "停用" : "啟用"}</button>
      <button type="button" class="btn btn-danger-outline btn-small" data-act="delete" data-id="${esc(u.id)}" aria-label="刪除 ${esc(u.name)}">刪除</button>
    </td></tr>`).join("")
    : '<tr><td colspan="10">沒有符合篩選條件的用戶。</td></tr>';
  $("#users-count").textContent = "顯示 " + rows.length + " / " + users.length + " 位用戶";
  $("#users-tbody").querySelectorAll("[data-act]").forEach(b => b.addEventListener("click", () => userAction(b.dataset.act, b.dataset.id)));
}

function renderSubs(){
  $("#subs-tbody").innerHTML = subscribers.length ? subscribers.map((s, i) => `<tr>
    <td>${esc(s.email)}${s.demo ? ' <span class="demo-tag">示範</span>' : ""}</td>
    <td>${esc(s.source || "—")}</td><td>${esc(s.date || "—")}</td>
    <td><button type="button" class="btn btn-danger-outline btn-small" data-sub-del="${i}" aria-label="刪除訂閱者 ${esc(s.email)}">刪除</button></td>
  </tr>`).join("") : '<tr><td colspan="4">目前沒有訂閱者。</td></tr>';
  $("#subs-tbody").querySelectorAll("[data-sub-del]").forEach(b => b.addEventListener("click", () => {
    const [gone] = subscribers.splice(Number(b.dataset.subDel), 1);
    try { if (localStorage.getItem("formosa-trip-newsletter") === gone.email) localStorage.removeItem("formosa-trip-newsletter"); } catch (e) {}
    persist(); renderAll(); toast("已刪除訂閱者 " + gone.email);
  }));
}

function renderTripSummary(){
  const saved = loadJson("formosa-trip-itinerary-v1", null);
  const box = $("#trip-summary");
  if (!saved || !Array.isArray(saved.itinerary) || !saved.itinerary.some(d => d.length)) {
    box.innerHTML = '<p class="dash-note">本機目前沒有儲存的行程。先到前台<a href="index.html#planner">行程規劃器</a>排一份行程，這裡就會顯示摘要。</p>';
    return;
  }
  box.innerHTML = '<div class="trip-days">' + saved.itinerary.map((ids, i) =>
    `<div class="trip-day"><strong>第 ${i + 1} 天</strong><span>${ids.length} 個景點</span>
     <p class="dash-note">${ids.length ? ids.map(id => esc(ATTRACTION_NAMES[id] || id)).join(" → ") : "（未安排）"}</p></div>`
  ).join("") + "</div>";
}

function renderAll(){
  const filtered = filterUsers(users, filters, searchText);
  renderFilterBar(); renderKpis(filtered); renderCharts();
  renderUsersTable(filtered); renderSubs(); renderTripSummary();
  const demoN = users.filter(u => u.demo).length;
  $("#admin-data-note").textContent = "目前共 " + users.length + " 位用戶（其中示範 " + demoN + " 位）、" + subscribers.length + " 位訂閱者，皆存於本機 localStorage。";
}

/* ---------- CRUD ---------- */
function openUserForm(user){
  $("#user-form").hidden = false;
  $("#user-form-title").textContent = user ? "編輯用戶：" + user.name : "新增用戶";
  $("#f-id").value = user ? user.id : "";
  $("#f-name").value = user ? user.name : "";
  $("#f-email").value = user ? user.email : "";
  $("#f-city").value = user ? user.city : "台北市";
  $("#f-interest").value = user ? user.interest : "北部";
  $("#f-trips").value = user ? user.trips : 0;
  $("#f-status").value = user ? user.status : "active";
  $("#user-form-msg").textContent = "";
  $("#f-name").focus();
}
function userAction(act, id){
  const user = users.find(u => u.id === id);
  if (!user) return;
  if (act === "edit") openUserForm(user);
  if (act === "toggle") {
    user.status = user.status === "active" ? "disabled" : "active";
    persist(); renderAll(); toast(user.name + " 已" + STATUS_LABEL[user.status]);
  }
  if (act === "delete" && confirm("確定要刪除用戶「" + user.name + "」（" + user.email + "）嗎？此操作無法復原。")) {
    users = users.filter(u => u.id !== id);
    persist(); renderAll(); toast("已刪除用戶 " + user.name);
  }
}

function initAdmin(){
  ensureSeeded();
  $("#year").textContent = new Date().getFullYear();
  const cfg = window.FORMOSA_CONFIG || {};
  if (cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY) {
    $("#backend-status").textContent = "已在 config.js 填入 Supabase 設定，但尚未串接 SDK 與 Auth，目前仍為本機示範資料。串接步驟見 README。";
  }
  $("#f-city").innerHTML = Object.keys(CITY_REGION).map(c => `<option>${c}</option>`).join("");

  // 管理員登入：帳號密碼正確才能進入（密碼以 SHA-256 雜湊比對，不存明文）
  const ADMIN_HASH = "32f7428ad64b08c03af9812b38764b9b06030c766c9098d967f23ba48dfccad4";
  const entered = (() => { try { return sessionStorage.getItem("formosa-admin-logged-in") === "1"; } catch (e) { return false; } })();
  if (entered) { $("#admin-gate").hidden = true; $("#admin-app").hidden = false; }
  $("#gate-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const user = $("#gate-user").value.trim();
    const pass = $("#gate-pass").value;
    let hash = "";
    try {
      const data = new TextEncoder().encode("formosa-admin-v1:" + user + ":" + pass);
      const digest = await crypto.subtle.digest("SHA-256", data);
      hash = [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("");
    } catch (err) { hash = ""; }
    if (hash !== ADMIN_HASH) {
      $("#gate-msg").textContent = "帳號或密碼錯誤，請重新輸入。";
      $("#gate-pass").value = "";
      $("#gate-pass").focus();
      return;
    }
    $("#gate-msg").textContent = "";
    try {
      sessionStorage.removeItem("formosa-admin-demo-entered");
      sessionStorage.setItem("formosa-admin-logged-in", "1");
    } catch (err) {}
    $("#admin-gate").hidden = true; $("#admin-app").hidden = false;
    toast("登入成功，已進入後台"); renderAll();
  });
  $("#btn-logout").addEventListener("click", () => {
    try { sessionStorage.removeItem("formosa-admin-logged-in"); } catch (e) {}
    $("#admin-app").hidden = true; $("#admin-gate").hidden = false;
    $("#gate-pass").value = "";
    toast("已登出後台");
  });

  $("#admin-clear-filters").addEventListener("click", () => {
    Object.keys(filters).forEach(k => filters[k] = "");
    searchText = ""; $("#user-search").value = ""; renderAll();
  });
  $("#user-search").addEventListener("input", (e) => { searchText = e.target.value; renderAll(); });
  $("#btn-user-add").addEventListener("click", () => openUserForm(null));
  $("#btn-form-cancel").addEventListener("click", () => { $("#user-form").hidden = true; });
  $("#user-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = $("#f-id").value;
    const data = {
      name:$("#f-name").value.trim(), email:$("#f-email").value.trim(),
      city:$("#f-city").value, interest:$("#f-interest").value,
      trips:Math.max(0, Number($("#f-trips").value) || 0), status:$("#f-status").value
    };
    if (!data.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) {
      $("#user-form-msg").textContent = "請填寫姓名與正確的 email 格式。"; return;
    }
    if (users.some(u => u.email.toLowerCase() === data.email.toLowerCase() && u.id !== id)) {
      $("#user-form-msg").textContent = "這個 email 已有用戶，請換一個。"; return;
    }
    const today = new Date().toISOString().slice(0, 10);
    if (id) {
      Object.assign(users.find(u => u.id === id), data, {lastActive:today});
      toast("已更新用戶 " + data.name);
    } else {
      users.unshift({id:"u-" + Date.now(), ...data, registered:today, lastActive:today});
      toast("已新增用戶 " + data.name);
    }
    persist(); $("#user-form").hidden = true; renderAll();
  });
  $("#btn-export-csv").addEventListener("click", () => {
    const rows = sortUsers(filterUsers(users, filters, searchText), sortKey, sortDir);
    const blob = new Blob([usersToCsv(rows)], {type:"text/csv;charset=utf-8"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "formosa-users-" + new Date().toISOString().slice(0, 10) + ".csv";
    a.click(); URL.revokeObjectURL(a.href);
    toast("已匯出 " + rows.length + " 位用戶 CSV");
  });
  $("#btn-seed-reset").addEventListener("click", () => {
    if (!confirm("重置示範資料？目前本機用戶與訂閱者將被示範資料取代。")) return;
    const now = new Date();
    users = seedUsers(now); subscribers = seedSubscribers(now, users);
    try { localStorage.setItem(KEYS.seeded, "1"); } catch (e) {}
    persist(); renderAll(); toast("示範資料已重置");
  });
  $("#btn-seed-clear").addEventListener("click", () => {
    if (!confirm("清除全部本機用戶資料？用戶與訂閱者清單將清空（不會影響前台行程）。")) return;
    users = []; subscribers = [];
    try { localStorage.setItem(KEYS.seeded, "1"); localStorage.removeItem("formosa-trip-newsletter"); } catch (e) {}
    persist(); renderAll(); toast("本機用戶資料已清除");
  });

  renderAll();
}
if (typeof document !== "undefined") initAdmin();
