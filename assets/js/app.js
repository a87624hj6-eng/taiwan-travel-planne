"use strict";
const W = "https://upload.wikimedia.org/wikipedia/commons/";
const commonsPage = (file) => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(file).replace(/%2F/g, "/");

/* 景點資料：照片皆為真實攝影，來源頁見 source 欄位（Wikimedia Commons 檔案頁含授權標示） */
const ATTRACTIONS = [
{id:"taipei101",name:"台北 101 與信義商圈",region:"北部",city:"台北市",themes:["文化古蹟"],desc:"曾是世界最高樓的地標，登上 89 樓觀景台俯瞰台北盆地，傍晚再逛信義商圈與四四南村。",hours:3,costLow:600,costHigh:1200,season:"全年，秋冬能見度佳",transport:"捷運台北101/世貿站",img:W+"thumb/6/69/Taipei_Night_Skyline_from_Hongludi_20240113.jpg/1280px-Taipei_Night_Skyline_from_Hongludi_20240113.jpg",alt:"夜幕下燈火通明的台北101與台北市區天際線",source:commonsPage("Taipei_Night_Skyline_from_Hongludi_20240113.jpg")},
{id:"jiufen",name:"九份老街",region:"北部",city:"新北市瑞芳區",themes:["文化古蹟","美食夜市"],desc:"山城石階、紅燈籠與茶樓，曾是金礦小鎮；芋圓、草仔粿配海景，黃昏點燈時最迷人。",hours:4,costLow:400,costHigh:900,season:"全年，秋冬多雨備雨具",transport:"台鐵瑞芳站轉公車／客運直達",img:W+"thumb/2/2b/Jiufen_Old_Street_01.jpg/1280px-Jiufen_Old_Street_01.jpg",alt:"九份老街石階兩旁的店家與紅燈籠",source:commonsPage("Jiufen_Old_Street_01.jpg")},
{id:"yehliu",name:"野柳地質公園",region:"北部",city:"新北市萬里區",themes:["自然","海岸離島"],desc:"女王頭、燭台石等海蝕奇岩沿岬角排列，是台灣北海岸最具代表性的地質教室。",hours:2.5,costLow:200,costHigh:500,season:"春秋舒適，夏季注意防曬",transport:"國光客運／台灣好行皇冠北海岸線",img:W+"thumb/e/e9/20190415_Yehliu_geopark_rock_formations-1.jpg/1280px-20190415_Yehliu_geopark_rock_formations-1.jpg",alt:"野柳地質公園海岸邊的蕈狀岩群",source:commonsPage("20190415_Yehliu_geopark_rock_formations-1.jpg")},
{id:"shifen",name:"十分瀑布",region:"北部",city:"新北市平溪區",themes:["自然"],desc:"寬約 40 公尺的簾幕式瀑布有「台版尼加拉」之稱，可與平溪老街放天燈排成一日遊。",hours:2,costLow:200,costHigh:600,season:"雨季水量豐沛，夏季消暑",transport:"台鐵平溪線十分站步行",img:"https://th-thumbnailer.cdn-si-edu.com/kbY9w-QZp5t6XC2NFvfc95J7imo=/fit-in/1600x0/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer/bb/76/bb76e999-6d99-4432-9233-c8b320d42de0/1280px-shifengwaterfall_002.jpg",alt:"十分瀑布寬闊的水簾傾瀉入潭",source:"https://www.smithsonianmag.com/travel/guide-to-taiwans-waterfalls-180959779/"},
{id:"beitou",name:"北投溫泉與地熱谷",region:"北部",city:"台北市北投區",themes:["溫泉","文化古蹟"],desc:"硫磺蒸氣瀰漫的地熱谷、溫泉博物館與百年湯屋，捷運就能到的城市泡湯小旅行。",hours:3.5,costLow:300,costHigh:1000,season:"秋冬最佳",transport:"捷運新北投站",img:W+"thumb/6/67/%E5%8C%97%E6%8A%95%E5%9C%B0%E7%8D%84%E8%B0%B7_Beitou_Thermal_Valley_-_panoramio_%28cropped%29.jpg/960px-%E5%8C%97%E6%8A%95%E5%9C%B0%E7%8D%84%E8%B0%B7_Beitou_Thermal_Valley_-_panoramio_%28cropped%29.jpg",alt:"北投地熱谷湖面升起白色硫磺蒸氣",source:commonsPage("北投地獄谷_Beitou_Thermal_Valley_-_panoramio_(cropped).jpg")},
{id:"raohe",name:"饒河街觀光夜市",region:"北部",city:"台北市松山區",themes:["美食夜市"],desc:"台北老字號夜市，胡椒餅、藥燉排骨與冰火湯圓排隊也要吃，旁邊就是慈祐宮與彩虹橋。",hours:2.5,costLow:300,costHigh:700,season:"全年，傍晚後最熱鬧",transport:"捷運松山站／台鐵松山站",img:W+"thumb/0/08/East_Entrance_of_Raohe_Street_Night_Market_20170530_night_%28cropped%29.jpg/960px-East_Entrance_of_Raohe_Street_Night_Market_20170530_night_%28cropped%29.jpg",alt:"饒河街夜市東入口牌樓與人潮夜景",source:commonsPage("East_Entrance_of_Raohe_Street_Night_Market_20170530_night_(cropped).jpg")},
{id:"jiaoxi",name:"礁溪溫泉",region:"北部",city:"宜蘭縣礁溪鄉",themes:["溫泉","美食夜市"],desc:"平地溫泉鄉，泡湯、吃甕窯雞與蔥油餅，再逛湯圍溝公園，適合台北出發的一日放鬆行程。",hours:4,costLow:500,costHigh:1300,season:"秋冬泡湯，夏季玩冷泉",transport:"台鐵礁溪站／國道客運",img:W+"thumb/b/b4/Jiaoxi_wikivoyage_banner.jpeg/1280px-Jiaoxi_wikivoyage_banner.jpeg.webp",alt:"宜蘭礁溪溫泉鄉的街道與山景",source:commonsPage("Jiaoxi_wikivoyage_banner.jpeg")},
{id:"sunmoon",name:"日月潭",region:"中部",city:"南投縣魚池鄉",themes:["自然"],desc:"台灣最大高山湖泊，搭船遊湖、騎環湖自行車道、登慈恩塔看湖光山色，四季皆美。",hours:6,costLow:800,costHigh:1800,season:"秋冬清晨雲霧最美",transport:"高鐵台中站轉台灣好行日月潭線",img:W+"thumb/2/28/Landscape_of_Sun_Moon_Lake_from_Ci_En_Pagoda_02.jpg/1280px-Landscape_of_Sun_Moon_Lake_from_Ci_En_Pagoda_02.jpg",alt:"從慈恩塔眺望日月潭湖面與群山",source:commonsPage("Landscape_of_Sun_Moon_Lake_from_Ci_En_Pagoda_02.jpg")},
{id:"qingjing",name:"清境農場",region:"中部",city:"南投縣仁愛鄉",themes:["自然"],desc:"海拔 1,750 公尺的高山草原，綿羊秀、青青草原與雲海日出，是中台灣的避暑勝地。",hours:5,costLow:700,costHigh:1500,season:"夏季避暑，冬季看雲海",transport:"台中／埔里搭南投客運",img:W+"thumb/3/31/Evergreen_grassland.jpg/960px-Evergreen_grassland.jpg.webp",alt:"清境農場青青草原與遠山",source:commonsPage("Evergreen_grassland.jpg")},
{id:"gaomei",name:"高美濕地",region:"中部",city:"台中市清水區",themes:["自然","海岸離島"],desc:"木棧道走進潮間帶，招潮蟹、彈塗魚與風車夕陽同框，被譽為台中最美日落景點。",hours:2.5,costLow:200,costHigh:600,season:"春秋夕陽，查潮汐表前往",transport:"台鐵清水站轉公車／台灣好行",img:W+"thumb/d/d5/%E9%AB%98%E7%BE%8E%E6%BF%95%E5%9C%B0%E6%BF%B1%E6%B5%B7%E5%8D%80%E5%9F%9F.jpg/960px-%E9%AB%98%E7%BE%8E%E6%BF%95%E5%9C%B0%E6%BF%B1%E6%B5%B7%E5%8D%80%E5%9F%9F.jpg.webp",alt:"高美濕地濱海區域的潮間帶與天空",source:commonsPage("高美濕地濱海區域.jpg")},
{id:"fengjia",name:"逢甲夜市",region:"中部",city:"台中市西屯區",themes:["美食夜市"],desc:"全台規模數一數二的夜市，大腸包小腸、明倫蛋餅與創意小吃發源地，越晚越熱鬧。",hours:3,costLow:300,costHigh:800,season:"全年，週末人潮最多",transport:"台中公車／捷運文華高中站轉乘",img:W+"thumb/1/14/Crowds_on_Fuxing_Road_20120417_night.jpg/960px-Crowds_on_Fuxing_Road_20120417_night.jpg",alt:"逢甲夜市福星路夜晚人潮與招牌燈火",source:commonsPage("Crowds_on_Fuxing_Road_20120417_night.jpg")},
{id:"alishan",name:"阿里山國家森林遊樂區",region:"南部",city:"嘉義縣阿里山鄉",themes:["自然"],desc:"森林小火車、神木群、雲海與祝山日出，五奇聞名國際，春季還有櫻花季。",hours:7,costLow:900,costHigh:2000,season:"春櫻、秋冬雲海日出",transport:"嘉義火車站搭台灣好行／森林鐵路",img:W+"thumb/b/b8/Mountain_in_Alishan_c._2023.jpg/1280px-Mountain_in_Alishan_c._2023.jpg",alt:"阿里山山巒與森林雲霧",source:commonsPage("Mountain_in_Alishan_c._2023.jpg")},
{id:"anping",name:"安平古堡",region:"南部",city:"台南市安平區",themes:["文化古蹟","美食夜市"],desc:"1624 年荷蘭人建的熱蘭遮城，瞭望台看安平港，順遊安平老街吃蝦捲與豆花。",hours:2.5,costLow:300,costHigh:700,season:"秋冬舒適，夏季防曬",transport:"台南公車／台灣好行 88、99 路",img:W+"thumb/a/a8/Anping_Fort.jpg/1280px-Anping_Fort.jpg",alt:"安平古堡白色瞭望塔與紅磚城牆",source:commonsPage("Anping_Fort.jpg")},
{id:"chihkan",name:"赤崁樓",region:"南部",city:"台南市中西區",themes:["文化古蹟"],desc:"荷蘭普羅民遮城遺跡，海神廟、文昌閣與九隻贔屭碑座，府城歷史散步的核心。",hours:1.5,costLow:150,costHigh:450,season:"全年，傍晚燈光佳",transport:"台南火車站步行／公車",img:W+"thumb/9/92/Chihkan_Tower_10.JPG/960px-Chihkan_Tower_10.JPG",alt:"赤崁樓傳統樓閣與庭園",source:commonsPage("Chihkan_Tower_10.JPG")},
{id:"pier2",name:"駁二藝術特區",region:"南部",city:"高雄市鹽埕區",themes:["文化古蹟","海岸離島"],desc:"舊港區倉庫變身藝術聚落，裝置藝術、展覽與輕軌，串連大港橋與哈瑪星老街。",hours:3.5,costLow:300,costHigh:900,season:"全年，午後至黃昏最佳",transport:"高雄輕軌駁二大義站／捷運鹽埕埔站",img:W+"thumb/c/c6/Pier-2_Art_Center.jpg/960px-Pier-2_Art_Center.jpg",alt:"高雄駁二藝術特區的舊倉庫建築",source:commonsPage("Pier-2_Art_Center.jpg")},
{id:"lotus",name:"蓮池潭與龍虎塔",region:"南部",city:"高雄市左營區",themes:["文化古蹟","自然"],desc:"左營舊城旁的湖潭，龍虎塔、春秋閣與孔廟環湖而立，騎單車環潭最愜意。",hours:2.5,costLow:150,costHigh:500,season:"春秋，蓮花季夏季",transport:"台鐵左營站／高雄捷運生態園區站轉公車",img:W+"thumb/a/a1/2017-08-07_Lotus_Pond%2C_Kaohsiung_01.jpg/1280px-2017-08-07_Lotus_Pond%2C_Kaohsiung_01.jpg",alt:"高雄蓮池潭湖面與岸邊廟宇塔樓",source:commonsPage("2017-08-07_Lotus_Pond,_Kaohsiung_01.jpg")},
{id:"kenting",name:"墾丁國家公園・南灣",region:"南部",city:"屏東縣恆春鎮",themes:["海岸離島","自然"],desc:"台灣最南端的熱帶海岸，浮潛、衝浪、鵝鑾鼻燈塔與恆春古城，夏日假期首選。",hours:7,costLow:1000,costHigh:2500,season:"4–10 月玩水，冬季避寒",transport:"高鐵左營站轉墾丁快線",img:W+"thumb/f/fe/%E5%9E%A6%E4%B8%81%E5%8D%97%E6%B9%BE_-_Kenting_South_Bay_-_2012.02_-_panoramio.jpg/960px-%E5%9E%A6%E4%B8%81%E5%8D%97%E6%B9%BE_-_Kenting_South_Bay_-_2012.02_-_panoramio.jpg",alt:"墾丁南灣沙灘與碧藍海水",source:commonsPage("墾丁南灣_-_Kenting_South_Bay_-_2012.02_-_panoramio.jpg")},
{id:"taroko",name:"太魯閣峽谷",region:"東部",city:"花蓮縣秀林鄉",themes:["自然"],desc:"立霧溪切出的大理石峽谷，燕子口、九曲洞與長春祠震撼人心；出發前請確認步道開放狀況。",hours:6,costLow:600,costHigh:1400,season:"春秋最佳，雨後留意落石公告",transport:"花蓮火車站搭台灣好行太魯閣線",img:W+"thumb/3/30/Taroko-Gorge_Hualien_Taiwan_Ning-An-Bridge-at-Taroko-National-Park-02.jpg/960px-Taroko-Gorge_Hualien_Taiwan_Ning-An-Bridge-at-Taroko-National-Park-02.jpg",alt:"太魯閣峽谷寧安橋與大理石岩壁",source:commonsPage("Taroko-Gorge_Hualien_Taiwan_Ning-An-Bridge-at-Taroko-National-Park-02.jpg")},
{id:"qingshui",name:"清水斷崖",region:"東部",city:"花蓮縣秀林鄉",themes:["自然","海岸離島"],desc:"蘇花公路旁千公尺峭壁直入太平洋，是台灣八景之一，崇德與匯德觀景步道可安全眺望。",hours:1.5,costLow:200,costHigh:600,season:"春秋晴天海色最美",transport:"台鐵崇德站／台灣好行",img:W+"thumb/0/03/Taiwan_2009_CingShui_Cliffs_on_SuHua_Highway_FRD_6762_Pano_Extracted.jpg/960px-Taiwan_2009_CingShui_Cliffs_on_SuHua_Highway_FRD_6762_Pano_Extracted.jpg",alt:"清水斷崖峭壁與太平洋海岸全景",source:commonsPage("Taiwan_2009_CingShui_Cliffs_on_SuHua_Highway_FRD_6762_Pano_Extracted.jpg")},
{id:"sanxiantai",name:"三仙台",region:"東部",city:"台東縣成功鎮",themes:["海岸離島","自然"],desc:"八拱跨海步橋連接離岸小島，日出時橋身與海天一色，是東海岸最經典的畫面。",hours:2.5,costLow:250,costHigh:650,season:"秋冬日出，夏季防曬",transport:"台東搭台灣好行東部海岸線",img:W+"thumb/d/d4/Sanxiantai_Eight-arch_Bridge_under_blue_sky_with_clouds_on_14_May_2016.jpg/1280px-Sanxiantai_Eight-arch_Bridge_under_blue_sky_with_clouds_on_14_May_2016.jpg",alt:"三仙台八拱橋跨越藍色海面",source:commonsPage("Sanxiantai_Eight-arch_Bridge_under_blue_sky_with_clouds_on_14_May_2016.jpg")},
{id:"penghu",name:"澎湖群島",region:"離島",city:"澎湖縣",themes:["海岸離島","自然"],desc:"玄武岩柱、雙心石滬、跨海大橋與花火節，海鮮與海島慢生活一次滿足，建議至少兩天。",hours:8,costLow:1500,costHigh:3500,season:"4–9 月，花火節期間最熱門",transport:"飛機至馬公／嘉義布袋搭船",img:W+"thumb/c/c1/Taiwan_Penghu.jpg/1280px-Taiwan_Penghu.jpg",alt:"澎湖海岸與碧海藍天",source:commonsPage("Taiwan_Penghu.jpg")},
{id:"lanyu",name:"蘭嶼（達悟族之島）",region:"離島",city:"台東縣蘭嶼鄉",themes:["海岸離島","文化古蹟"],desc:"拼板舟、地下屋與飛魚文化，清澈海域浮潛看珊瑚；請尊重達悟族文化與禁忌，建議停留兩天以上。",hours:8,costLow:1500,costHigh:3200,season:"4–9 月，避開颱風季",transport:"台東富岡漁港搭船／台東機場小飛機",img:W+"thumb/3/33/A_wooden_structure_on_Orchid_Island_20100915.jpg/960px-A_wooden_structure_on_Orchid_Island_20100915.jpg",alt:"蘭嶼島上的傳統木造建築與海岸",source:commonsPage("A_wooden_structure_on_Orchid_Island_20100915.jpg")},
{id:"green",name:"綠島",region:"離島",city:"台東縣綠島鄉",themes:["海岸離島","溫泉"],desc:"朝日海底溫泉、哈巴狗岩與世界級潛點，環島一圈約 20 公里，機車慢遊剛剛好。",hours:7,costLow:1300,costHigh:3000,season:"4–10 月潛水旺季",transport:"台東富岡漁港搭船",img:W+"thumb/8/8f/Pekingese_Dog_Rock_on_Green_Island_in_Taitung_County.jpg/1280px-Pekingese_Dog_Rock_on_Green_Island_in_Taitung_County.jpg",alt:"綠島哈巴狗岩與海岸",source:commonsPage("Pekingese_Dog_Rock_on_Green_Island_in_Taitung_County.jpg")},
{id:"kinmen",name:"金門戰地與閩南聚落",region:"離島",city:"金門縣",themes:["文化古蹟","海岸離島"],desc:"翟山坑道、古寧頭戰史館與珠山、水頭聚落洋樓，戰地史蹟與閩南建築交織的慢島。",hours:8,costLow:1400,costHigh:3200,season:"春秋舒適，冬季風大",transport:"飛機至金門尚義機場",img:W+"thumb/e/eb/Kinmen_National_Park_20140830.JPG/1280px-Kinmen_National_Park_20140830.JPG",alt:"金門國家公園的傳統聚落建築",source:commonsPage("Kinmen_National_Park_20140830.JPG")}
];

const PRESETS = [
{key:"taipei2",title:"台北經典 2 日",desc:"101、北投溫泉、饒河夜市，再走一趟野柳與九份山城。",days:[["taipei101","beitou","raohe"],["yehliu","jiufen"]]},
{key:"central3",title:"台中南投 3 日",desc:"高美濕地夕陽、逢甲夜市、日月潭與清境高山草原。",days:[["gaomei","fengjia"],["sunmoon"],["qingjing"]]},
{key:"south3",title:"台南高雄墾丁 3 日",desc:"府城古蹟、港都藝術，最後到墾丁南灣擁抱熱帶海岸。",days:[["anping","chihkan"],["pier2","lotus"],["kenting"]]},
{key:"east3",title:"花東海岸 3 日",desc:"清水斷崖、太魯閣、三仙台，第三天搭船去綠島（請預留天候彈性）。",days:[["qingshui","taroko"],["sanxiantai"],["green"]]}
];

const byId = Object.fromEntries(ATTRACTIONS.map(a => [a.id, a]));
const $ = (s) => document.querySelector(s);
const money = (n) => "NT$" + n.toLocaleString("zh-TW");
const fmtHours = (h) => (Number.isInteger(h)? h: h.toFixed(1)) + " 小時";

/* ---------- State ---------- */
const STORAGE_KEY = "formosa-trip-itinerary-v1";
let state = { days: 3, itinerary: [[], [], []]};
let fromSharedLink = false;
try {
const tripParam = new URLSearchParams(location.search).get("trip");
if (tripParam) {
const days = tripParam.split("|").slice(0, 7).map(d => d.split(",").filter(id => byId[id]));
if (days.length && days.some(d => d.length)) {
state.days = days.length; state.itinerary = days; fromSharedLink = true;
}
}
} catch (e) { /* 網址參數解析失敗時改用本機保存 */ }
if (!fromSharedLink) try {
const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
if (saved && Array.isArray(saved.itinerary)) {
state.days = Math.min(7, Math.max(1, saved.days || saved.itinerary.length || 3));
state.itinerary = Array.from({length: state.days}, (_, i) =>
(saved.itinerary[i] || []).filter(id => byId[id]));
}
} catch (e) { /* localStorage 不可用時使用預設 */}
function save() {
try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state));} catch (e) {}
}
function setDays(n) {
state.days = n;
const removed = state.itinerary.slice(n).flat().length;
state.itinerary = Array.from({length: n}, (_, i) => state.itinerary[i] || []);
if (removed) toast("縮短天數，已移除超出天數的 " + removed + " 個景點");
save(); renderPlanner(); renderTargetDayOptions();
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
const el = $("#toast");
el.textContent = msg; el.classList.add("show");
clearTimeout(toastTimer);
toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ---------- Explore ---------- */
function budgetBucket(a) {
const mid = (a.costLow + a.costHigh) / 2;
return mid <= 500? "low": mid <= 1200? "mid": "high";
}
function renderCards() {
const kw = $("#f-keyword").value.trim().toLowerCase();
const region = $("#f-region").value, theme = $("#f-theme").value, budget = $("#f-budget").value;
const list = ATTRACTIONS.filter(a =>
(!region || a.region === region) &&
(!theme || a.themes.includes(theme)) &&
(!budget || budgetBucket(a) === budget) &&
(!kw || (a.name + a.city + a.region + a.themes.join("") + a.desc).toLowerCase().includes(kw)));
$("#result-count").textContent = "共 " + list.length + " 個景點";
$("#no-result").hidden = list.length > 0;
$("#cards").innerHTML = list.map(a => `
<article class="card">
<img src="${a.img}" alt="${a.alt}" loading="lazy" referrerpolicy="no-referrer">
<div class="card-body">
<div class="card-top"><span class="region-badge">${a.region}</span><span class="city">${a.city}</span></div>
<h3>${a.name}</h3>
<div class="tags">${a.themes.map(t => `<span class="tag">${t}</span>`).join("")}</div>
<p class="card-desc">${a.desc}</p>
<ul class="card-meta">
<li><b>停留</b> 約 ${fmtHours(a.hours)}</li>
<li><b>花費</b> ${money(a.costLow)}–${a.costHigh.toLocaleString("zh-TW")}</li>
<li><b>最佳季節</b> ${a.season}</li>
<li><b>交通</b> ${a.transport}</li>
</ul>
<button type="button" class="btn btn-primary" data-add="${a.id}" aria-label="把${a.name}加入行程">＋ 加入行程</button>
</div>
</article>`).join("");
}
function renderTargetDayOptions() {
const sel = $("#f-target-day"), prev = sel.value;
sel.innerHTML = Array.from({length: state.days}, (_, i) =>
`<option value="${i}">第 ${i + 1} 天</option>`).join("");
if (prev && Number(prev) < state.days) sel.value = prev;
}
["f-keyword","f-region","f-theme","f-budget"].forEach(id =>
$("#" + id).addEventListener("input", renderCards));
$("#f-reset").addEventListener("click", () => {
["f-keyword","f-region","f-theme","f-budget"].forEach(id => $("#" + id).value = "");
renderCards();
});
document.querySelectorAll("[data-theme-jump]").forEach(btn =>
btn.addEventListener("click", () => {
$("#f-theme").value = btn.dataset.themeJump;
renderCards();
$("#explore").scrollIntoView({behavior:"smooth"});
}));
$("#cards").addEventListener("click", (e) => {
const btn = e.target.closest("[data-add]");
if (!btn) return;
const id = btn.dataset.add, day = Number($("#f-target-day").value || 0);
if (state.itinerary.some(d => d.includes(id))) {
toast("「" + byId[id].name + "」已在行程中，不重複加入"); return;
}
state.itinerary[day].push(id);
save(); renderPlanner();
toast("已把「" + byId[id].name + "」加入第 " + (day + 1) + " 天");
});

/* ---------- Planner ---------- */
function dayWarning(ids) {
if (!ids.length) return "";
const regions = [...new Set(ids.map(id => byId[id].region))];
const hours = ids.reduce((s, id) => s + byId[id].hours, 0);
const notes = [];
if (regions.includes("離島") && regions.length > 1)
notes.push("離島與本島／其他離島排在同一天，船班或航班時間可能趕不上，建議離島獨立成天並預留天候彈性。");
if (regions.includes("北部") && regions.includes("南部"))
notes.push("同一天跨北部與南部，車程很長，建議拆成不同天。");
if (regions.includes("中部") && regions.includes("東部"))
notes.push("中部與東部之間需翻越中央山脈，同一天往返非常趕，建議拆天。");
if (hours > 10)
notes.push("這天停留時間合計約 " + fmtHours(hours) + "，加上交通可能太滿，建議移走一個景點。");
return notes.join(" ");
}
function renderPlanner() {
$("#day-picker").innerHTML = [1,2,3,4,5,6,7].map(n =>
`<button type="button" data-days="${n}" aria-pressed="${n === state.days}" aria-label="${n} 天行程">${n}</button>`).join("");
let totalCount = 0, totalHours = 0, totalLow = 0, totalHigh = 0;
$("#itinerary").innerHTML = state.itinerary.map((ids, d) => {
const hours = ids.reduce((s, id) => s + byId[id].hours, 0);
const low = ids.reduce((s, id) => s + byId[id].costLow, 0);
const high = ids.reduce((s, id) => s + byId[id].costHigh, 0);
totalCount += ids.length; totalHours += hours; totalLow += low; totalHigh += high;
const regions = [...new Set(ids.map(id => byId[id].region))].join("・");
const warn = dayWarning(ids);
const items = ids.map((id, i) => { const a = byId[id]; return `
<li class="itinerary-item">
<img src="${a.img}" alt="${a.alt}" loading="lazy" referrerpolicy="no-referrer">
<div class="item-info"><strong>${i + 1}. ${a.name}</strong>
<span>${a.region}・${a.city}｜約 ${fmtHours(a.hours)}｜${money(a.costLow)}–${a.costHigh.toLocaleString("zh-TW")}｜${a.transport}</span></div>
<div class="item-btns">
<button type="button" data-move="${d}:${i}:-1" ${i === 0? "disabled": ""} aria-label="把${a.name}上移">↑</button>
<button type="button" data-move="${d}:${i}:1" ${i === ids.length - 1? "disabled": ""} aria-label="把${a.name}下移">↓</button>
<button type="button" class="remove" data-remove="${d}:${i}" aria-label="從行程移除${a.name}">✕</button>
</div>
</li>`;}).join("");
return `<section class="day-block" aria-label="第 ${d + 1} 天行程">
<div class="day-head"><h3>第 ${d + 1} 天 ${regions? `<span class="day-regions">${regions}</span>`: ""}</h3>
<span class="day-totals">${ids.length? `停留約 ${fmtHours(hours)}｜預估 ${money(low)}–${high.toLocaleString("zh-TW")}`: "尚未安排"}</span></div>
${warn? `<p class="day-warning" role="note">順路提醒：${warn}</p>`: ""}
${ids.length? `<ol class="itinerary-list">${items}</ol>`: `<p class="day-empty">這天還沒有景點，從上方景點卡片加入，或套用預設行程。</p>`}
</section>`;
}).join("");
$("#sum-count").textContent = totalCount + " 個";
$("#sum-hours").textContent = fmtHours(totalHours);
$("#sum-cost").textContent = totalCount? money(totalLow) + "–" + totalHigh.toLocaleString("zh-TW"): "NT$0";
$("#planner-empty").hidden = totalCount > 0;
}
$("#day-picker").addEventListener("click", (e) => {
const btn = e.target.closest("[data-days]");
if (btn) setDays(Number(btn.dataset.days));
});
$("#itinerary").addEventListener("click", (e) => {
const rm = e.target.closest("[data-remove]");
const mv = e.target.closest("[data-move]");
if (rm) {
const [d, i] = rm.dataset.remove.split(":").map(Number);
const [gone] = state.itinerary[d].splice(i, 1);
save(); renderPlanner();
toast("已移除「" + byId[gone].name + "」");
} else if (mv) {
const [d, i, dir] = mv.dataset.move.split(":").map(Number);
const j = i + dir, arr = state.itinerary[d];
if (j < 0 || j >= arr.length) return;
[arr[i], arr[j]] = [arr[j], arr[i]];
save(); renderPlanner();
}
});
$("#presets").innerHTML = PRESETS.map(p => `
<button type="button" class="preset" data-preset="${p.key}" aria-label="套用預設行程：${p.title}">
<span class="preset-days">${p.days.length} 天行程</span>
<h4>${p.title}</h4><p>${p.desc}</p>
</button>`).join("");
$("#presets").addEventListener("click", (e) => {
const btn = e.target.closest("[data-preset]");
if (!btn) return;
const p = PRESETS.find(x => x.key === btn.dataset.preset);
state.days = p.days.length;
state.itinerary = p.days.map(d => [...d]);
save(); renderPlanner(); renderTargetDayOptions();
toast("已套用「" + p.title + "」，可再自由增刪排序");
$("#itinerary").scrollIntoView({behavior:"smooth", block:"start"});
});
$("#btn-clear").addEventListener("click", () => {
state.itinerary = Array.from({length: state.days}, () => []);
save(); renderPlanner(); toast("行程已清空");
});
$("#btn-print").addEventListener("click", () => window.print());
$("#btn-copy").addEventListener("click", async () => {
const lines = ["我的台灣 " + state.days + " 天行程"];
let low = 0, high = 0;
state.itinerary.forEach((ids, d) => {
lines.push("", "第 " + (d + 1) + " 天");
if (!ids.length) lines.push("（未安排）");
ids.forEach((id, i) => { const a = byId[id]; low += a.costLow; high += a.costHigh;
lines.push((i + 1) + ". " + a.name + "（" + a.city + "，約 " + fmtHours(a.hours) +
"，預估 " + money(a.costLow) + "–" + a.costHigh.toLocaleString("zh-TW") + "，交通：" + a.transport + "）");});
});
lines.push("", "全程預估花費（每人，不含住宿與跨縣市交通）：" + money(low) + "–" + high.toLocaleString("zh-TW"));
const text = lines.join("\n");
try { await navigator.clipboard.writeText(text); toast("行程文字已複製，可貼到訊息或筆記分享");}
catch (e) {
const ta = document.createElement("textarea");
ta.value = text; document.body.appendChild(ta); ta.select();
document.execCommand("copy"); ta.remove();
toast("行程文字已複製，可貼到訊息或筆記分享");
}
});


/* ---------- 分享連結：行程編碼進網址，點開即在網頁顯示 ---------- */
function buildShareUrl() {
const code = state.itinerary.map(ids => ids.join(",")).join("|");
const url = new URL(location.href);
url.search = ""; url.hash = "planner";
url.searchParams.set("trip", code);
return url.toString();
}
async function copyText(text, okMsg) {
try { await navigator.clipboard.writeText(text); toast(okMsg); }
catch (e) {
const ta = document.createElement("textarea");
ta.value = text; document.body.appendChild(ta); ta.select();
document.execCommand("copy"); ta.remove(); toast(okMsg);
}
}
$("#btn-share").addEventListener("click", async () => {
if (!state.itinerary.some(d => d.length)) { toast("行程還是空的，先加入景點或套用預設行程"); return; }
const link = buildShareUrl();
$("#share-url").value = link;
$("#share-open").href = link;
$("#share-box").hidden = false;
history.replaceState(null, "", link);
await copyText(link, "分享連結已複製，傳給朋友點開就能在網頁上看到行程");
$("#share-box").scrollIntoView({behavior:"smooth", block:"center"});
});
$("#btn-copy-link").addEventListener("click", () => copyText($("#share-url").value, "分享連結已複製"));
if (fromSharedLink) {
$("#shared-banner").hidden = false;
save();
setTimeout(() => $("#planner").scrollIntoView({behavior:"smooth", block:"start"}), 300);
}

/* ---------- Newsletter（示範） ---------- */
$("#newsletter-form").addEventListener("submit", (e) => {
e.preventDefault();
const email = $("#newsletter-email").value.trim();
const msg = $("#newsletter-msg");
if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
msg.textContent = "請輸入正確的電子郵件格式，例如 you@example.com"; return;
}
try { localStorage.setItem("formosa-trip-newsletter", email);} catch (err) {}
msg.textContent = "訂閱成功（示範）！已記錄 " + email + "，正式上線時請串接電子報服務。";
e.target.reset();
});

/* ---------- Credits & init ---------- */
const heroCredit = {name:"首頁主圖（花蓮東海岸）", source:commonsPage("WV_banner_Eastern_Taiwan_Coastline_in_Hualien_county.jpg")};
$("#credits-list").innerHTML = [heroCredit,...ATTRACTIONS].map(a =>
`<li>${a.name}：<a href="${a.source}" target="_blank" rel="noopener">${a.source.includes("commons.wikimedia")? "Wikimedia Commons 檔案頁": "來源頁"}</a></li>`).join("");
$("#year").textContent = new Date().getFullYear();
renderTargetDayOptions();
renderCards();
renderPlanner();
