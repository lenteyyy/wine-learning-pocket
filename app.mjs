import { WINES, VENUE_CATEGORIES, WINE_STYLES, COUNTRIES } from './data/wines.mjs?v=20261222c';
import {
  ATLAS_CHAPTERS,
  WINE_CATEGORIES_OVERVIEW,
  TASTING_METRICS,
  TASTING_STEPS,
  SPARKLING_STYLES,
  CHAMPAGNE_TYPES,
  CHAMPAGNE_DOSAGE,
  WHITE_GRAPES,
  CHARDONNAY_COMPARE,
  RED_GRAPES,
  BORDEAUX_BURGUNDY,
  WORLD_REGIONS,
  LABEL_ANATOMY,
  LABEL_TOKENS,
  SWEET_METHODS,
  PAIRING_MATRIX
} from './data/atlas.mjs?v=20261222c';
import {
  SPARKLING_CHAPTERS,
  CHAMPAGNE_SUBREGIONS,
  CHAMPAGNE_TIERS,
  TRADITIONAL_METHOD_STEPS,
  GLOBAL_SPARKLING_METHODS,
  CHAMPAGNE_GRAPE_CARDS,
  SPARKLING_LABEL_CODES,
  GLOBAL_SPARKLING_REGIONS,
  SPARKLING_SERVICE,
  SPARKLING_SUBFILTERS
} from './data/sparkling.mjs?v=20261222c';
import { QUIZ_TOPICS, buildQuestionPool, drawRandomSession, hydrateSession } from './data/quiz.mjs?v=20261222c';

const T = (s, h, e) => [s, h, e];
const REDUCED = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = (u) => (typeof u === 'string' && /^https?:\/\//i.test(u) ? u : '');
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const UI = {
  brand: T('酒窖图谱', '酒窖圖譜', 'Cellar Atlas'),
  brandBy: T('冷踢踢 · Lenteyyy 制作', '冷踢踢 · Lenteyyy 製作', 'by Lenteyyy'),
  footerCredit: T('酒窖图谱 · 由 冷踢踢 / Lenteyyy 策展制作', '酒窖圖譜 · 由 冷踢踢 / Lenteyyy 策展製作', 'Cellar Atlas · Curated & Built by Lenteyyy'),
  navCellar: T('全球酒单', '全球酒單', 'Cellar'),
  navSparkling: T('香槟起泡', '香檳氣泡', 'Bubbles'),
  navAtlas: T('风味辞典', '風味辭典', 'Atlas'),
  navQuiz: T('随机测验', '隨機測驗', 'Quiz'),
  heroTitle: T('全球奢华酒单与品鉴图谱', '全球奢華酒單與品鑑圖譜', 'Global Luxury Wine Lists & Tasting Atlas'),
  heroItalic: T('Le Carnet de Cave · 冷踢踢私藏档案', 'Le Carnet de Cave · 冷踢踢私藏檔案', 'Le Carnet de Cave · Curated by Lenteyyy'),
  heroSeal: T('冷踢踢 · 藏', '冷踢踢 · 藏', 'LENTEYYY'),
  heroMetricBottles: T('全库藏酒', '全庫藏酒', 'Bottles'),
  heroMetricLounges: T('四大航司贵宾室', '四大航司貴賓室', 'Flagship Lounges'),
  heroMetricQuiz: T('随机题库', '隨機題庫', 'Quiz Pool'),
  heroLead: T('收录澳航、马航、日航、国泰等全球航司商务头等贵宾室、奢华酒店、行政酒廊与米其林餐厅真实选酒，随时随机抽题检验储备。', '收錄澳航、馬航、日航、國泰等全球航司商務頭等貴賓室、奢華酒店、行政酒廊與米芝蓮餐廳真實選酒，隨時隨機抽題檢驗儲備。', 'Real wine lists from Qantas, Malaysia Airlines, JAL, and Cathay Pacific lounges, grand hotels, and Michelin dining rooms — paired with randomized testing.'),
  ctaQuiz: T('开始随机测验', '開始隨機測驗', 'Start random quiz'),
  ctaCellar: T('浏览全库酒单', '瀏覽全庫酒單', 'Browse cellar'),
  ctaLounges: T('四大航司贵宾室', '四大航司貴賓室', 'Four-airline lounges'),
  loungeTitle: T('寰宇一家四大航司贵宾室酒单特展', '寰宇一家四大航司貴賓室酒單特展', 'oneworld Four-Airline Lounge Pavilion'),
  loungeSubtitle: T('Qantas · Malaysia Airlines · Japan Airlines · Cathay Pacific', 'Qantas · Malaysia Airlines · Japan Airlines · Cathay Pacific', 'Qantas · Malaysia Airlines · Japan Airlines · Cathay Pacific'),
  loungeFilterCta: T('在全库筛选此航司', '在全庫篩選此航司', 'Filter in full cellar'),
  showcaseTitle: T('传奇场所酒单精选', '傳奇場所酒單精選', 'Signature Venue Pours'),
  cellarTitle: T('全库酒单图鉴', '全庫酒單圖鑑', 'Complete Cellar'),
  searchPlaceholder: T('搜索酒庄、酒名、产区、葡萄或场所', '搜尋酒莊、酒名、產區、葡萄或場所', 'Search estate, wine, region, grape, or venue'),
  savedOnly: T('已收藏', '已收藏', 'Saved'),
  emptyWines: T('当前筛选条件下未找到酒款。', '當前篩選條件下未找到酒款。', 'No bottles match the current filters.'),
  acidity: T('酸度', '酸度', 'Acidity'),
  tannin: T('单宁', '單寧', 'Tannin'),
  body: T('酒体', '酒體', 'Body'),
  sweetness: T('甜度', '甜度', 'Sweetness'),
  venueLabel: T('出现场所', '出現場所', 'Venue'),
  regionLabel: T('产区', '產區', 'Region'),
  grapeLabel: T('核心葡萄', '核心葡萄', 'Grapes'),
  classLabel: T('分级与风格', '分級與風格', 'Classification'),
  aromaLabel: T('风味特征', '風味特徵', 'Tasting notes'),
  pairingLabel: T('餐酒搭配', '餐酒搭配', 'Pairing'),
  tempLabel: T('适饮温度', '適飲溫度', 'Serving temperature'),
  priceLabel: T('参考价格', '參考價格', 'Reference price'),
  ratingLabel: T('综合评级', '綜合評級', 'Rating'),
  sortDefault: T('默认排序', '預設排序', 'Default order'),
  sortRating: T('评分由高到低', '評分由高到低', 'Highest rated'),
  sortPriceAsc: T('价格由低到高', '價格由低到高', 'Price: Low to High'),
  sortPriceDesc: T('价格由高到低', '價格由高到低', 'Price: High to Low'),
  bubblesTitle: T('香槟与全球起泡酒专题', '香檳與全球氣泡酒專題', 'Champagne & Global Sparkling Atelier'),
  bubblesLead: T('从北纬 49° 白垩地窖与传统法七步工艺，到独立酒农 RM 解码、全球九大起泡产区及 125 款精选酒单。', '從北緯 49° 白堊地窖與傳統法七步工藝，到獨立酒農 RM 解碼、全球九大氣泡產區及 125 款精選酒單。', 'From 49th-parallel chalk cellars and the seven-stage traditional method to Grower RM decoding, global regions, and 125 curated bottles.'),
  bubblesQuizCta: T('开启香槟起泡随机测验', '開啟香檳氣泡隨機測驗', 'Start Bubbles Quiz'),
  spTerroir: T('01 香槟产区风土、五大子产区与特级村', '01 香檳產區風土、五大子產區與特級村', '01 Champagne Terroir, Sub-Regions & Village Tiers'),
  spMethod: T('02 香槟传统法七步工坊全解', '02 香檳傳統法七步工坊全解', '02 Seven Stages of the Traditional Method'),
  spMethods: T('03 全球六大起泡酒酿造工艺对比', '03 全球六大氣泡酒釀造工藝對比', '03 Six Global Sparkling Methods Compared'),
  spGrapes: T('04 葡萄品种、遗产古品种与桃红双工艺', '04 葡萄品種、遺產古品種與桃紅雙工藝', '04 Grapes, Heritage Quartet & Rosé Craft'),
  spCodes: T('05 残糖补液全标尺与香槟酒标密码', '05 殘糖補液全標尺與香檳酒標密碼', '05 Dosage Scale & Champagne Label Codes'),
  spWorld: T('06 全球九大顶级起泡酒产区版图', '06 全球九大頂級氣泡酒產區版圖', '06 Nine Global Sparkling Appellations'),
  spService: T('07 侍酒温度、郁金香杯型、开瓶与搭餐实战', '07 侍酒溫度、鬱金香杯型、開瓶與搭餐實戰', '07 Temperature, Glassware, Opening & Pairing'),
  spCellar: T('08 香槟与全球起泡酒精选酒单', '08 香檳與全球氣泡酒精選酒單', '08 Curated Champagne & Sparkling Cellar'),
  atlasStyles: T('01 葡萄酒的五大基本分类', '01 葡萄酒的五大基本分類', '01 Five Fundamental Styles'),
  atlasTasting: T('02 五维品鉴指标与四步法', '02 五維品鑑指標與四步法', '02 Five Dimensions & Four-Step Tasting'),
  atlasSparkling: T('03 香槟与全球起泡酒体系', '03 香檳與全球氣泡酒體系', '03 Champagne & Sparkling Systems'),
  atlasWhites: T('04 白葡萄酒品种与橡木桶分化', '04 白葡萄酒品種與橡木桶分化', '04 White Varieties & Oak Expression'),
  atlasReds: T('05 红葡萄酒十大品种结构图谱', '05 紅葡萄酒十大品種結構圖譜', '05 Ten Red Varieties by Structure'),
  atlasRegions: T('06 波尔多、勃艮第与世界核心产区', '06 波爾多、勃艮第與世界核心產區', '06 Bordeaux, Burgundy & Global Terroirs'),
  atlasLabels: T('07 真酒标逐段解剖与术语拆解', '07 真酒標逐段解剖與術語拆解', '07 Label Anatomy & Key Terms'),
  atlasSweet: T('08 甜酒与加强酒深层工艺', '08 甜酒與加強酒深層工藝', '08 Dessert & Fortified Craft'),
  atlasPairing: T('09 餐酒搭配底层对照', '09 餐酒搭配底層對照', '09 Food & Wine Pairing Matrix'),
  quizTitle: T('随机酒品知识测验', '隨機酒品知識測驗', 'Randomized Sommelier Exam'),
  quizWrongMode: T('错题专练', '錯題專練', 'Missed'),
  quizReshuffle: T('重新洗牌', '重新洗牌', 'Reshuffle'),
  quizNext: T('下一题', '下一題', 'Next question'),
  quizFinish: T('查看成绩', '查看成績', 'View score'),
  quizAgain: T('再抽一轮随机题', '再抽一輪隨機題', 'Draw new random set'),
  quizCorrect: T('答对', '答對', 'Correct'),
  quizStreak: T('连胜', '連勝', 'Streak'),
  quizAccuracy: T('正确率', '正確率', 'Accuracy'),
  quizDoneTitle: T('本轮随机测验完成', '本輪隨機測驗完成', 'Session complete'),
  quizRightPrefix: T('回答正确：', '回答正確：', 'Correct — '),
  quizWrongPrefix: T('正确答案：', '正確答案：', 'Answer — '),
  close: T('关闭', '關閉', 'Close'),
  save: T('收藏酒款', '收藏酒款', 'Save bottle'),
  saved: T('已收藏', '已收藏', 'Saved'),
  loadMore: T('加载更多藏酒', '載入更多藏酒', 'Load more bottles'),
  showAll: T('展开全部藏酒', '展開全部藏酒', 'Show all bottles')
};

const LOUNGE_AIRLINES = [
  {
    id: 'all',
    code: 'QF · MH · JL · CX',
    label: T('全部四大贵宾室', '全部四大貴賓室', 'All Four Lounges'),
    hub: T('悉尼 / 吉隆坡 / 羽田 / 香港核心贵宾室全景', '雪梨 / 吉隆坡 / 羽田 / 香港核心貴賓室全景', 'Sydney, Kuala Lumpur, Haneda & Hong Kong Lounges'),
    note: T('汇集澳洲航空、马来西亚航空、日本航空与国泰航空头等及商务贵宾室真实酒单，从猎人谷老藤赛美蓉、白丘香槟、山梨甲州到格拉夫干白与宁夏银色高地。', '匯集澳洲航空、馬來西亞航空、日本航空與國泰航空頭等及商務貴賓室真實酒單。', 'Authentic Business & First Lounge pours across Qantas, Malaysia Airlines, Japan Airlines, and Cathay Pacific.'),
    query: ''
  },
  {
    id: 'qf',
    code: 'QF',
    label: T('澳洲航空 QF', '澳洲航空 QF', 'Qantas QF'),
    hub: T('悉尼 / 墨尔本 / 珀斯 / 新加坡 / 伦敦头等与商务贵宾室', '雪梨 / 墨爾本 / 珀斯 / 新加坡 / 倫敦頭等與商務貴賓室', 'Sydney, Melbourne, Perth, Singapore & London Lounges'),
    note: T('全澳最深厚的本土单一园酒窖：Brokenwood 墓地西拉与 ILR 赛美蓉、Tolpuddle 塔斯马尼亚双雄、Tyrrell’s Vat 1、Voyager Estate 与 Jacquart 香槟。', '全澳最深厚的本土單一園酒窖：Brokenwood、Tolpuddle、Tyrrell’s Vat 1、Voyager Estate 與 Jacquart 香檳。', 'Australia’s deepest lounge cellar: Brokenwood Graveyard & ILR, Tolpuddle Tasmania, Tyrrell’s Vat 1, Voyager Estate, and Jacquart Champagne.'),
    query: '澳洲航空'
  },
  {
    id: 'mh',
    code: 'MH',
    label: T('马来西亚航空 MH', '馬來西亞航空 MH', 'Malaysia MH'),
    hub: T('吉隆坡 KLIA 卫星楼黄金商务与白金头等贵宾室', '吉隆坡 KLIA 衛星樓黃金商務與白金頭等貴賓室', 'Kuala Lumpur KLIA Satellite Golden & Platinum Lounges'),
    note: T('Cellars in the Sky 获奖商务贵宾室酒单：白丘 Philippe Gonet 香槟、Château Larteau、Château Kirwan 玛歌三级庄、库纳瓦拉红土赤霞珠与马尔堡霞多丽。', 'Cellars in the Sky 獲獎商務貴賓室酒單：Philippe Gonet 香檳、Château Larteau、Château Kirwan 與庫納瓦拉紅土赤霞珠。', 'Cellars in the Sky award-winning lounge list: Philippe Gonet Champagne, Château Larteau, Château Kirwan, and Coonawarra Cabernets.'),
    query: '马来西亚航空'
  },
  {
    id: 'jl',
    code: 'JL',
    label: T('日本航空 JL', '日本航空 JL', 'JAL JL'),
    hub: T('东京羽田 / 成田樱花商务与头等贵宾室 RED SUITE', '東京羽田 / 成田櫻花商務與頭等貴賓室 RED SUITE', 'Tokyo Haneda & Narita Sakura & First Class RED SUITE'),
    note: T('东方精致与法式名门交汇：RED SUITE 标志 Joseph Perrier 香槟、Château Mercian 椀子西拉与北信霞多丽、Grace 甲州、Kenzo Estate 与勃艮第伯恩一级园。', '東方精緻與法式名門交匯：Joseph Perrier 香檳、Château Mercian、Grace 甲州、Kenzo Estate 與勃艮第名家。', 'Japanese refinement meets French classics: Joseph Perrier in RED SUITE, Château Mercian Mariko & Hokushin, Grace Koshu, and Kenzo Estate.'),
    query: '日本航空'
  },
  {
    id: 'cx',
    code: 'CX',
    label: T('国泰航空 CX', '國泰航空 CX', 'Cathay CX'),
    hub: T('香港玉衡堂 The Pier / 寰宇堂 The Wing / 玲珑堂 The Deck', '香港玉衡堂 The Pier / 寰宇堂 The Wing / 玲瓏堂 The Deck', 'Hong Kong The Pier, The Wing & The Deck Lounges'),
    note: T('全球航空贵宾室标杆酒窖：库克与 Thiénot 香槟、佩萨克-雷奥良 Domaine de Chevalier 干白、波尔多列级庄、宁夏银色高地双旗舰与芝士吧茶色/LBV 波特。', '全球航空貴賓室標杆酒窖：庫克與 Thiénot 香檳、Domaine de Chevalier 乾白、波爾多列級莊、寧夏銀色高地與芝士吧波特酒。', 'Benchmark HKG lounge cellar: Krug & Thiénot Champagne, Domaine de Chevalier Blanc, Bordeaux Crus, Silver Heights Ningxia, and Cheese Bar Ports.'),
    query: '国泰航空'
  }
];

function matchesAirlineLounge(w, code) {
  const hay = w.venue.join(' ').toLowerCase();
  const isQF = /qantas|澳洲航空|澳航/.test(hay);
  const isMH = /malaysia|马来西亚航空|馬來西亞航空|klia/.test(hay);
  const isJL = /japan airlines|日本航空|日航|sakura|樱花|櫻花/.test(hay);
  const isCX = /cathay|国泰|國泰|the pier|the wing|the deck|玉衡堂|寰宇堂|玲珑堂|玲瓏堂/.test(hay);
  if (code === 'qf') return isQF;
  if (code === 'mh') return isMH;
  if (code === 'jl') return isJL;
  if (code === 'cx') return isCX;
  return isQF || isMH || isJL || isCX;
}

const POOL = buildQuestionPool(WINES);

const savedSession = readJSON('cellar-quiz-session-v1', null);
const restoredQuestions = savedSession ? hydrateSession(POOL, savedSession.items) : null;

const state = {
  lang: Math.max(0, Math.min(2, Number(localStorage.getItem('cellar-lang') || 0) || 0)),
  view: 'cellar',
  loungeAirline: 'all',
  venueCat: 'all',
  style: 'all',
  country: 'all',
  sortBy: 'default',
  search: '',
  savedOnly: false,
  visibleLimit: 48,
  sparkFilter: 'all',
  sparkLimit: 48,
  activeMethod: TRADITIONAL_METHOD_STEPS[0].key,
  activeSparkCode: SPARKLING_LABEL_CODES[0].key,
  savedIds: Array.isArray(readJSON('cellar-saved', [])) ? readJSON('cellar-saved', []) : [],
  activeAnatomy: LABEL_ANATOMY[0].key,
  activeToken: LABEL_TOKENS[0].key,
  quizTopic: savedSession && typeof savedSession.topic === 'string' ? savedSession.topic : 'all',
  quizCount: savedSession && [10, 15, 25, 40].includes(savedSession.count) ? savedSession.count : 15,
  quizSession: restoredQuestions || [],
  quizIndex: restoredQuestions && Number.isInteger(savedSession.index) ? Math.max(0, Math.min(restoredQuestions.length, savedSession.index)) : 0,
  quizAnswered: restoredQuestions && (savedSession.answered === null || Number.isInteger(savedSession.answered)) ? savedSession.answered : null,
  quizScore: restoredQuestions && Number.isInteger(savedSession.score) ? savedSession.score : 0,
  quizStreak: Number(localStorage.getItem('cellar-streak') || 0) || 0,
  wrongIds: Array.isArray(readJSON('cellar-wrong', [])) ? readJSON('cellar-wrong', []) : [],
  totalAnswered: Number(localStorage.getItem('cellar-total') || 0) || 0,
  totalCorrect: Number(localStorage.getItem('cellar-correct') || 0) || 0
};

const tr = (arr) => arr[state.lang];

function persist() {
  try {
    localStorage.setItem('cellar-lang', String(state.lang));
    localStorage.setItem('cellar-saved', JSON.stringify(state.savedIds));
    localStorage.setItem('cellar-wrong', JSON.stringify(state.wrongIds));
    localStorage.setItem('cellar-total', String(state.totalAnswered));
    localStorage.setItem('cellar-correct', String(state.totalCorrect));
    localStorage.setItem('cellar-streak', String(state.quizStreak));
    localStorage.setItem('cellar-quiz-session-v1', JSON.stringify({
      topic: state.quizTopic,
      count: state.quizCount,
      index: state.quizIndex,
      answered: state.quizAnswered,
      score: state.quizScore,
      items: state.quizSession.map((q) => ({ id: q.id, order: q.optionOrder }))
    }));
  } catch {
    // Ignore storage quota or private-mode errors cleanly.
  }
}

function startQuizSession(topic = state.quizTopic, count = state.quizCount) {
  state.quizTopic = topic;
  state.quizCount = count;
  state.quizSession = drawRandomSession(POOL, topic, count, state.wrongIds);
  state.quizIndex = 0;
  state.quizAnswered = null;
  state.quizScore = 0;
  persist();
}

if (!state.quizSession.length) {
  startQuizSession(state.quizTopic, state.quizCount);
}

function parsePriceLow(priceStr) {
  if (!priceStr) return 0;
  const m = String(priceStr).replace(/,/g, '').match(/\d+/);
  return m ? Number(m[0]) : 0;
}

function sortWines(list) {
  if (state.sortBy === 'rating') {
    return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0) || parsePriceLow(b.price) - parsePriceLow(a.price));
  }
  if (state.sortBy === 'price-asc') {
    return [...list].sort((a, b) => parsePriceLow(a.price) - parsePriceLow(b.price));
  }
  if (state.sortBy === 'price-desc') {
    return [...list].sort((a, b) => parsePriceLow(b.price) - parsePriceLow(a.price));
  }
  return list;
}

function filteredWines() {
  const q = state.search.trim().toLowerCase();
  const base = WINES.filter((w) => {
    if (state.savedOnly && !state.savedIds.includes(w.id)) return false;
    if (state.venueCat !== 'all' && w.venueCategory !== state.venueCat) return false;
    if (state.style !== 'all' && w.style !== state.style) return false;
    if (state.country !== 'all' && w.country !== state.country) return false;
    if (!q) return true;
    const hay = [
      w.name,
      ...w.venue,
      ...w.region,
      ...w.grape,
      ...w.classification,
      ...w.aromas,
      ...w.pairing
    ].join(' ').toLowerCase();
    return hay.includes(q);
  });
  return sortWines(base);
}

function filteredSparklingWines() {
  const all = WINES.filter((w) => w.style === 'sparkling');
  if (state.sparkFilter === 'all') return all;
  return all.filter((w) => {
    const txt = [w.name, ...w.classification, ...w.region, ...w.grape].join(' ').toLowerCase();
    if (state.sparkFilter === 'prestige') {
      return /(vintage|年份|prestige|特酿|特釀|p2|r\.d\.|clos|cristal|krug|salon|dom pérignon|grande dame|belle époque|comtes|grand siècle|churchill|rare|npu|celebris|hemera|1086|giulio|annamaria|moretti|turó|batlle)/.test(txt);
    }
    if (state.sparkFilter === 'grower') {
      return /\(rm\)|酒农|酒農|selosse|egly|ulysse|prévost|bérêche|agrapart|péters|larmandier|bouchard|chartogne|savart|laherte|vilmart|laval/.test(txt);
    }
    if (state.sparkFilter === 'bdb') {
      return /blanc de blancs|白中白|satèn/.test(txt);
    }
    if (state.sparkFilter === 'rose') {
      return /rosé|rose|桃红|桃紅/.test(txt);
    }
    if (state.sparkFilter === 'global') {
      return w.country !== 'france' || /crémant|pétillant/.test(txt);
    }
    return true;
  });
}

function renderStars(rating) {
  const r = Math.max(0, Math.min(5, Number(rating) || 4.5));
  const full = Math.round(r);
  const starPath = 'M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z';
  let svgs = '';
  for (let i = 1; i <= 5; i++) {
    const cls = i <= full ? 'stars__svg' : 'stars__svg stars__svg--empty';
    svgs += `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${starPath}"/></svg>`;
  }
  return `<span class="stars" aria-label="${r.toFixed(1)} / 5">${svgs}<span class="stars__num">${r.toFixed(1)}</span></span>`;
}

function heartSvg(filled) {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.5-9.2C1 7.9 3.2 4.5 6.8 4.5c2.1 0 3.7 1.1 5.2 2.8 1.5-1.7 3.1-2.8 5.2-2.8 3.6 0 5.8 3.4 4.3 6.8-2 4.5-9.5 9.2-9.5 9.2z"/></svg>`;
}

function renderGauge(label, value) {
  const ratio = Math.max(0, Math.min(1, value / 5));
  return `<div class="gauge"><span class="gauge__label">${label}</span><div class="gauge__track"><div class="gauge__fill" style="--ratio:${ratio};transform:scaleX(${ratio})"></div></div></div>`;
}

function renderWineCard(w, idx = 0, allowSpread = false) {
  const isSaved = state.savedIds.includes(w.id);
  const isSpread = allowSpread && (idx === 0 || idx === 6);
  const plateNum = String(idx + 1).padStart(3, '0');
  return `
    <article class="wine-card${isSpread ? ' wine-card--spread' : ''}" data-style="${w.style}" data-reveal>
      <span class="wine-card__index" aria-hidden="true">N° ${plateNum}</span>
      <button type="button" class="fav-btn" data-fav="${w.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? tr(UI.saved) : tr(UI.save)}">
        ${heartSvg(isSaved)}
      </button>
      <div class="wine-card__plate" data-open="${esc(w.id)}" role="button" tabindex="0" aria-label="${esc(w.name)}">
        <img src="${esc(safeUrl(w.img))}" alt="${esc(w.name)}" loading="lazy" referrerpolicy="no-referrer" data-bottle-img>
      </div>
      <div class="wine-card__body">
        <span class="wine-card__venue">${esc(tr(w.venue))}</span>
        <h3 class="wine-card__name" data-open="${esc(w.id)}">${esc(w.name)}</h3>
        <p class="wine-card__meta">${esc(tr(w.region))} / ${esc(tr(w.grape))}</p>
        <div class="wine-card__appraisal">
          ${renderStars(w.rating)}
          <span class="wine-card__price">${esc(w.price || '')}</span>
        </div>
        <p class="wine-card__aromas">${esc(tr(w.aromas))}</p>
        <div class="gauges">
          ${renderGauge(tr(UI.acidity), w.profile.acidity)}
          ${renderGauge(w.style === 'red' ? tr(UI.tannin) : tr(UI.sweetness), w.style === 'red' ? w.profile.tannin : w.profile.sweetness)}
          ${renderGauge(tr(UI.body), w.profile.body)}
        </div>
      </div>
    </article>
  `;
}

function renderHero() {
  const heroIds = ['krug-grande-cuvee', 'chateau-margaux', 'domaine-leflaive-puligny'];
  const plateLabels = ['PLATE I', 'PLATE II', 'PLATE III'];
  const speeds = ['0.032', '-0.042', '0.052'];
  const picks = heroIds.map((id) => WINES.find((w) => w.id === id)).filter(Boolean);
  return `
    <section class="hero">
      <div class="container">
        <div class="hero__masthead">
          <div class="hero__headline-wrap">
            <p class="hero__kicker">${esc(tr(UI.heroItalic))}</p>
            <h1 class="hero__title">${tr(UI.heroTitle)}</h1>
          </div>
          <div class="hero__ledger">
            <div class="hero__ledger-item">
              <span class="hero__ledger-val">${WINES.length}</span>
              <span class="hero__ledger-lbl">${tr(UI.heroMetricBottles)}</span>
            </div>
            <div class="hero__ledger-item">
              <span class="hero__ledger-val">4</span>
              <span class="hero__ledger-lbl">${tr(UI.heroMetricLounges)}</span>
            </div>
            <div class="hero__ledger-item">
              <span class="hero__ledger-val">${POOL.length}</span>
              <span class="hero__ledger-lbl">${tr(UI.heroMetricQuiz)}</span>
            </div>
            <div class="chop-seal" aria-hidden="true">${tr(UI.heroSeal)}</div>
          </div>
        </div>

        <div class="hero__spread">
          <div class="hero__copy">
            <p class="hero__lead">${tr(UI.heroLead)}</p>
            <div class="hero__actions">
              <button type="button" class="btn btn--primary" data-view="quiz" data-magnetic data-ripple>${tr(UI.ctaQuiz)}</button>
              <button type="button" class="btn" data-scroll="#lounge-pavilion" data-magnetic data-ripple>${tr(UI.ctaLounges)}</button>
              <button type="button" class="btn btn--ghost" data-scroll="#cellar-anchor" data-magnetic data-ripple>${tr(UI.ctaCellar)}</button>
            </div>
          </div>
          <div class="hero__stage" id="hero-parallax">
            ${picks.map((w, i) => `
              <button type="button" class="triptych-card" data-open="${w.id}" data-parallax-speed="${speeds[i] || '0.03'}">
                <span class="triptych-card__plate">${plateLabels[i] || ''}</span>
                <span class="triptych-card__frame">
                  <img src="${esc(safeUrl(w.img))}" alt="${esc(w.name)}" referrerpolicy="no-referrer">
                </span>
                <span class="triptych-card__name">${esc(w.name)}</span>
                <span class="triptych-card__venue">${esc(tr(w.venue))}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderLoungeCards(airlineId) {
  const list = WINES.filter((w) => matchesAirlineLounge(w, airlineId));
  return list.map((w, idx) => `
    <button type="button" class="snap-card snap-card--lounge" data-open="${w.id}">
      <span class="snap-card__idx">${String(idx + 1).padStart(2, '0')}</span>
      <span class="snap-card__media">
        <img src="${esc(safeUrl(w.img))}" alt="${esc(w.name)}" loading="lazy" referrerpolicy="no-referrer">
      </span>
      <span class="snap-card__info">
        <span class="snap-card__venue">${esc(tr(w.venue))}</span>
        <span class="snap-card__name">${esc(w.name)}</span>
        <span class="snap-card__region">${esc(tr(w.region))}</span>
        <span class="snap-card__appraisal">
          <span>★ ${(Number(w.rating) || 4.5).toFixed(1)}</span>
          <span>${esc(w.price || '')}</span>
        </span>
      </span>
    </button>
  `).join('');
}

function renderLoungePavilion() {
  const active = LOUNGE_AIRLINES.find((a) => a.id === state.loungeAirline) || LOUNGE_AIRLINES[0];
  const matches = WINES.filter((w) => matchesAirlineLounge(w, active.id));
  return `
    <section class="lounge-pavilion" id="lounge-pavilion">
      <div class="container">
        <div class="section-bar" data-reveal>
          <div>
            <p class="section-bar__italic">${esc(tr(UI.loungeSubtitle))}</p>
            <h2 class="section-bar__title">${tr(UI.loungeTitle)}</h2>
          </div>
          <span class="section-bar__count" id="lounge-count">${matches.length}</span>
        </div>

        <div class="lounge-controls">
          <div class="seg-group" data-seg="lounge-airline" role="group" aria-label="${tr(UI.loungeTitle)}">
            <span class="seg-thumb" aria-hidden="true"></span>
            ${LOUNGE_AIRLINES.map((a) => `
              <button type="button" class="seg-btn" data-lounge-airline="${a.id}" aria-pressed="${state.loungeAirline === a.id}">${tr(a.label)}</button>
            `).join('')}
          </div>
          <button type="button" class="btn btn--ghost lounge-filter-cta" id="lounge-filter-jump" data-lounge-jump="${active.id}" data-ripple>${tr(UI.loungeFilterCta)}</button>
        </div>

        <div class="lounge-dossier" id="lounge-dossier">
          <div class="lounge-dossier__head">
            <span class="lounge-dossier__code">${esc(active.code)}</span>
            <h3 class="lounge-dossier__hub">${esc(tr(active.hub))}</h3>
          </div>
          <p class="lounge-dossier__note">${esc(tr(active.note))}</p>
        </div>

        <div class="snap-rail" id="lounge-rail">
          ${renderLoungeCards(active.id)}
        </div>
      </div>
    </section>
  `;
}

function renderCellarMore(totalCount) {
  const remaining = totalCount - state.visibleLimit;
  if (remaining <= 0) return '';
  return `
    <div class="cellar-more" id="cellar-more">
      <button type="button" class="btn btn--primary" id="load-more-wines" data-magnetic data-ripple>${tr(UI.loadMore)} (+${Math.min(48, remaining)})</button>
      <button type="button" class="btn" id="show-all-wines" data-magnetic data-ripple>${tr(UI.showAll)} (${totalCount})</button>
    </div>
  `;
}

function renderCellarView() {
  const featured = WINES.filter((w) => w.featured);
  const list = filteredWines();
  const visible = list.slice(0, state.visibleLimit);
  return `
    ${renderHero()}
    ${renderLoungePavilion()}
    <section class="showcase">
      <div class="container">
        <div class="section-bar" data-reveal>
          <h2 class="section-bar__title">${tr(UI.showcaseTitle)}</h2>
          <span class="section-bar__count">${featured.length}</span>
        </div>
        <div class="snap-rail">
          ${featured.map((w) => `
            <button type="button" class="snap-card" data-open="${w.id}">
              <span class="snap-card__media">
                <img src="${esc(safeUrl(w.img))}" alt="${esc(w.name)}" loading="lazy" referrerpolicy="no-referrer">
              </span>
              <span class="snap-card__info">
                <span class="snap-card__venue">${esc(tr(w.venue))}</span>
                <span class="snap-card__name">${esc(w.name)}</span>
                <span class="snap-card__region">${esc(tr(w.region))}</span>
                <span class="snap-card__appraisal">
                  <span>★ ${(Number(w.rating) || 4.5).toFixed(1)}</span>
                  <span>${esc(w.price || '')}</span>
                </span>
              </span>
            </button>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="cellar-section" id="cellar-anchor">
      <div class="container">
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.cellarTitle)}</h2>
          <span class="section-bar__count" id="cellar-count">${list.length} / ${WINES.length}</span>
        </div>

        <div class="filter-rail">
          <div class="filter-rail__top">
            <div class="seg-group" data-seg="venue" role="group" aria-label="${tr(UI.venueLabel)}">
              <span class="seg-thumb" aria-hidden="true"></span>
              ${VENUE_CATEGORIES.map((c) => `
                <button type="button" class="seg-btn" data-venue="${c.id}" aria-pressed="${state.venueCat === c.id}">${tr(c.label)}</button>
              `).join('')}
            </div>
          </div>

          <div class="filter-rail__bottom">
            <input id="wine-search" class="field-input" type="search" value="${esc(state.search)}" placeholder="${esc(tr(UI.searchPlaceholder))}" aria-label="${esc(tr(UI.searchPlaceholder))}">
            <select id="style-select" class="field-select" aria-label="${tr(UI.classLabel)}">
              ${WINE_STYLES.map((s) => `<option value="${s.id}" ${state.style === s.id ? 'selected' : ''}>${tr(s.label)}</option>`).join('')}
            </select>
            <select id="country-select" class="field-select" aria-label="${tr(UI.regionLabel)}">
              ${COUNTRIES.map((c) => `<option value="${c.id}" ${state.country === c.id ? 'selected' : ''}>${tr(c.label)}</option>`).join('')}
            </select>
            <select id="sort-select" class="field-select" aria-label="${tr(UI.sortDefault)}">
              <option value="default" ${state.sortBy === 'default' ? 'selected' : ''}>${tr(UI.sortDefault)}</option>
              <option value="rating" ${state.sortBy === 'rating' ? 'selected' : ''}>${tr(UI.sortRating)}</option>
              <option value="price-asc" ${state.sortBy === 'price-asc' ? 'selected' : ''}>${tr(UI.sortPriceAsc)}</option>
              <option value="price-desc" ${state.sortBy === 'price-desc' ? 'selected' : ''}>${tr(UI.sortPriceDesc)}</option>
            </select>
            <button type="button" class="fav-filter-btn" id="saved-filter" aria-pressed="${state.savedOnly}">
              ${heartSvg(state.savedOnly)}
              <span>${tr(UI.savedOnly)} (${state.savedIds.length})</span>
            </button>
          </div>
        </div>

        <div class="wine-grid" id="wine-grid">
          ${visible.length ? visible.map((w, i) => renderWineCard(w, i, true)).join('') : `<p>${tr(UI.emptyWines)}</p>`}
        </div>
        <div id="cellar-more-slot">${renderCellarMore(list.length)}</div>
      </div>
    </section>
  `;
}

function renderSparklingMore(totalCount) {
  const remaining = totalCount - state.sparkLimit;
  if (remaining <= 0) return '';
  return `
    <div class="cellar-more" id="sparkling-more">
      <button type="button" class="btn btn--primary" id="load-more-sparkling" data-magnetic data-ripple>${tr(UI.loadMore)} (+${Math.min(48, remaining)})</button>
      <button type="button" class="btn" id="show-all-sparkling" data-magnetic data-ripple>${tr(UI.showAll)} (${totalCount})</button>
    </div>
  `;
}

function renderSparklingView() {
  const activeStep = TRADITIONAL_METHOD_STEPS.find((s) => s.key === state.activeMethod) || TRADITIONAL_METHOD_STEPS[0];
  const activeCode = SPARKLING_LABEL_CODES.find((c) => c.key === state.activeSparkCode) || SPARKLING_LABEL_CODES[0];
  const allBubbles = WINES.filter((w) => w.style === 'sparkling');
  const list = filteredSparklingWines();
  const visible = list.slice(0, state.sparkLimit);
  const sparkQuizCount = POOL.filter((q) => q.topic === 'sparkling').length;
  const perlageDots = [
    { x: '12%', sz: '3px', dur: '7.5s', delay: '0s', drift: '6px' },
    { x: '26%', sz: '4px', dur: '9.2s', delay: '1.8s', drift: '-5px' },
    { x: '44%', sz: '3px', dur: '8.1s', delay: '3.2s', drift: '8px' },
    { x: '62%', sz: '5px', dur: '10.4s', delay: '0.9s', drift: '-7px' },
    { x: '76%', sz: '3px', dur: '7.8s', delay: '2.5s', drift: '5px' },
    { x: '88%', sz: '4px', dur: '8.8s', delay: '4.1s', drift: '-6px' }
  ];

  return `
    <section class="atlas-section container">
      <div class="bubbles-hero">
        <div class="perlage" aria-hidden="true">
          ${perlageDots.map((d) => `<span class="perlage__dot" style="--x:${d.x};--sz:${d.sz};--dur:${d.dur};--delay:${d.delay};--drift:${d.drift}"></span>`).join('')}
        </div>
        <div class="bubbles-hero__top">
          <div>
            <h1 class="bubbles-hero__title">${tr(UI.bubblesTitle)}</h1>
            <p class="bubbles-hero__lead">${tr(UI.bubblesLead)}</p>
          </div>
          <button type="button" class="btn btn--primary" id="start-sparkling-quiz" data-magnetic data-ripple>${tr(UI.bubblesQuizCta)} (${sparkQuizCount})</button>
        </div>
        <div class="bubbles-metrics">
          <div class="bubbles-metric"><span class="bubbles-metric__val">${allBubbles.length}</span><span class="bubbles-metric__lbl">${tr(T('香槟与全球起泡藏酒', '香檳與全球氣泡藏酒', 'Curated Sparkling Bottles'))}</span></div>
          <div class="bubbles-metric"><span class="bubbles-metric__val">17 / 42</span><span class="bubbles-metric__lbl">${tr(T('香槟特级村 / 一级村', '香檳特級村 / 一級村', 'Grand Cru / Premier Cru'))}</span></div>
          <div class="bubbles-metric"><span class="bubbles-metric__val">5–6 bar</span><span class="bubbles-metric__lbl">${tr(T('香槟标准瓶内气压', '香檳標準瓶內氣壓', 'Standard Bottle Pressure'))}</span></div>
          <div class="bubbles-metric"><span class="bubbles-metric__val">${sparkQuizCount}</span><span class="bubbles-metric__lbl">${tr(T('香槟起泡专题测验题', '香檳氣泡專題測驗題', 'Bubbles Exam Questions'))}</span></div>
        </div>
      </div>

      <nav class="atlas-toc" aria-label="Sparkling chapters">
        ${SPARKLING_CHAPTERS.map((ch) => `<a class="atlas-toc__link" href="#${ch.id}">${tr(ch.label)}</a>`).join('')}
      </nav>

      <div class="atlas-chapter" id="sp-terroir" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.spTerroir)}</h2>
          <span class="section-bar__count">05</span>
        </div>
        <div class="subregion-grid">
          ${CHAMPAGNE_SUBREGIONS.map((sr) => `
            <article class="subregion-cell">
              <h3 class="subregion-cell__name">${tr(sr.name)}</h3>
              <span class="subregion-cell__grape">${tr(sr.grape)}</span>
              <span class="subregion-cell__meta">${tr(sr.soil)} · ${tr(sr.villages)}</span>
              <p>${tr(sr.style)}</p>
            </article>
          `).join('')}
        </div>
        <div class="compare-grid">
          ${CHAMPAGNE_TIERS.map((tier) => `
            <article class="compare-card">
              <h3 class="compare-card__head">${tr(tier.head)}</h3>
              <p class="compare-card__sub">${tr(tier.sub)}</p>
              <p>${tr(tier.body)}</p>
            </article>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="sp-method" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.spMethod)}</h2>
          <span class="section-bar__count">07</span>
        </div>
        <div class="method-pipeline">
          <div class="method-steps">
            ${TRADITIONAL_METHOD_STEPS.map((st) => `
              <button type="button" class="method-step-btn" data-method="${st.key}" aria-pressed="${st.key === activeStep.key}">
                <span class="method-step-btn__num">${st.num}</span>
                <span>${tr(st.title)}</span>
              </button>
            `).join('')}
          </div>
          <article class="method-detail" id="method-detail">
            <div class="method-detail__head">
              <h3 class="method-detail__title">${activeStep.num} · ${esc(tr(activeStep.title))}</h3>
              <span class="method-detail__metric">${esc(tr(activeStep.metric))}</span>
            </div>
            <p class="method-detail__body">${esc(tr(activeStep.detail))}</p>
          </article>
        </div>
      </div>

      <div class="atlas-chapter" id="sp-methods" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.spMethods)}</h2>
          <span class="section-bar__count">06</span>
        </div>
        <div class="metric-table">
          ${GLOBAL_SPARKLING_METHODS.map((m) => `
            <div class="metric-row">
              <span class="metric-row__name">${tr(m.name)}</span>
              <span class="metric-row__en">${tr(m.regions)}</span>
              <span>${tr(m.process)}</span>
              <span>${tr(m.style)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="sp-grapes" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.spGrapes)}</h2>
          <span class="section-bar__count">04</span>
        </div>
        <div class="compare-grid">
          ${CHAMPAGNE_GRAPE_CARDS.map((g) => `
            <article class="compare-card">
              <h3 class="compare-card__head">${tr(g.name)}</h3>
              <p class="compare-card__sub">${tr(g.share)}</p>
              <p>${tr(g.role)}</p>
            </article>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="sp-codes" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.spCodes)}</h2>
          <span class="section-bar__count">${SPARKLING_LABEL_CODES.length}</span>
        </div>
        <div class="dosage-table">
          ${CHAMPAGNE_DOSAGE.map((d) => `
            <div class="dosage-row">
              <span class="dosage-row__term">${d.term}</span>
              <span class="dosage-row__sugar">${d.sugar}</span>
              <div class="dosage-row__bar"><div class="dosage-row__fill" style="transform:scaleX(${d.fill / 100})"></div></div>
              <span>${tr(d.note)}</span>
            </div>
          `).join('')}
        </div>
        <div class="decoder">
          <div class="decoder__tokens">
            ${SPARKLING_LABEL_CODES.map((c) => `
              <button type="button" class="decoder-chip" data-spark-code="${esc(c.key)}" aria-pressed="${c.key === activeCode.key}">${esc(c.term)}</button>
            `).join('')}
          </div>
          <article class="decoder__panel" id="spark-code-panel">
            <span class="decoder__cat">${esc(tr(activeCode.category))}</span>
            <h3 class="decoder__term">${esc(activeCode.term)}</h3>
            <p class="decoder__meaning">${esc(tr(activeCode.meaning))}</p>
            <p class="decoder__example">${esc(activeCode.example)}</p>
          </article>
        </div>
      </div>

      <div class="atlas-chapter" id="sp-world" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.spWorld)}</h2>
          <span class="section-bar__count">${GLOBAL_SPARKLING_REGIONS.length}</span>
        </div>
        <div class="region-grid">
          ${GLOBAL_SPARKLING_REGIONS.map((r) => `
            <button type="button" class="region-cell" data-grape-jump="${esc(r.query)}">
              <span class="region-cell__country">${tr(r.country)}</span>
              <span class="region-cell__name">${tr(r.name)}</span>
              <span>${tr(r.style)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="sp-service" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.spService)}</h2>
          <span class="section-bar__count">04</span>
        </div>
        <div class="steps-grid">
          ${SPARKLING_SERVICE.map((s) => `
            <article class="step-cell">
              <span class="step-cell__num">${s.step}</span>
              <h3 class="step-cell__title">${tr(s.title)}</h3>
              <p>${tr(s.body)}</p>
            </article>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="sp-cellar" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.spCellar)}</h2>
          <span class="section-bar__count" id="sparkling-count">${list.length} / ${allBubbles.length}</span>
        </div>
        <div class="filter-rail__top">
          <div class="seg-group" data-seg="spark-filter" role="group">
            <span class="seg-thumb" aria-hidden="true"></span>
            ${SPARKLING_SUBFILTERS.map((f) => `
              <button type="button" class="seg-btn" data-spark-filter="${f.id}" aria-pressed="${state.sparkFilter === f.id}">${tr(f.label)}</button>
            `).join('')}
          </div>
        </div>
        <div class="wine-grid" id="sparkling-grid">
          ${visible.length ? visible.map(renderWineCard).join('') : `<p>${tr(UI.emptyWines)}</p>`}
        </div>
        <div id="sparkling-more-slot">${renderSparklingMore(list.length)}</div>
      </div>
    </section>
  `;
}

function renderAtlasView() {
  const token = LABEL_TOKENS.find((t) => t.key === state.activeToken) || LABEL_TOKENS[0];
  const anatomy = LABEL_ANATOMY.find((a) => a.key === state.activeAnatomy) || LABEL_ANATOMY[0];
  return `
    <section class="atlas-section container">
      <nav class="atlas-toc" aria-label="Atlas chapters">
        ${ATLAS_CHAPTERS.map((ch) => `<a class="atlas-toc__link" href="#${ch.id}">${tr(ch.label)}</a>`).join('')}
      </nav>

      <div class="atlas-chapter" id="ch-styles" data-reveal>
        <div class="section-bar">
          <h1 class="section-bar__title">${tr(UI.atlasStyles)}</h1>
          <span class="section-bar__count">05</span>
        </div>
        <div class="class-grid">
          ${WINE_CATEGORIES_OVERVIEW.map((c) => `
            <button type="button" class="class-card" data-style="${c.style}" data-style-jump="${c.style}">
              <span class="class-card__name">${tr(c.name)}</span>
              <span class="class-card__en">${c.en}</span>
              <span>${tr(c.method)}</span>
              <span>${tr(c.profile)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-tasting" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.atlasTasting)}</h2>
          <span class="section-bar__count">05 + 04</span>
        </div>
        <div class="metric-table">
          ${TASTING_METRICS.map((m) => `
            <div class="metric-row">
              <span class="metric-row__name">${tr(m.name)}</span>
              <span class="metric-row__en">${m.en}</span>
              <span>${tr(m.feel)}</span>
              <span>${tr(m.source)}</span>
            </div>
          `).join('')}
        </div>
        <div class="steps-grid">
          ${TASTING_STEPS.map((s) => `
            <div class="step-cell">
              <span class="step-cell__num">${s.num}</span>
              <span class="step-cell__title">${tr(s.title)}</span>
              <span>${tr(s.detail)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-sparkling" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.atlasSparkling)}</h2>
          <span class="section-bar__count">g/L</span>
        </div>
        <div class="compare-grid">
          ${SPARKLING_STYLES.map((sp) => `
            <article class="compare-card">
              <h3 class="compare-card__head">${tr(sp.name)}</h3>
              <p class="compare-card__sub">${tr(sp.method)}</p>
              <p>${tr(sp.notes)}</p>
            </article>
          `).join('')}
        </div>
        <div class="pairing-table">
          ${CHAMPAGNE_TYPES.map((ct) => `
            <div class="pairing-row">
              <span class="pairing-row__food">${ct.term}</span>
              <span class="pairing-row__wine">${tr(ct.meaning)}</span>
              <span>${tr(ct.style)}</span>
            </div>
          `).join('')}
        </div>
        <div class="dosage-table">
          ${CHAMPAGNE_DOSAGE.map((d) => `
            <div class="dosage-row">
              <span class="dosage-row__term">${d.term}</span>
              <span class="dosage-row__sugar">${d.sugar}</span>
              <div class="dosage-row__bar"><div class="dosage-row__fill" style="transform:scaleX(${d.fill / 100})"></div></div>
              <span>${tr(d.note)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-whites" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.atlasWhites)}</h2>
          <span class="section-bar__count">${WHITE_GRAPES.length}</span>
        </div>
        <div class="grape-grid">
          ${WHITE_GRAPES.map((g) => `
            <button type="button" class="grape-row" data-grape-jump="${esc(g.query)}">
              <span class="grape-row__head">
                <span class="grape-row__name">${tr(g.name)}</span>
                <span class="grape-row__region">${tr(g.regions)}</span>
              </span>
              <span class="grape-row__aromas">${tr(g.aromas)}</span>
              <span class="gauges">
                ${renderGauge(tr(UI.acidity), g.acidity)}
                ${renderGauge(tr(UI.body), g.body)}
                ${renderGauge(tr(UI.sweetness), 1)}
              </span>
            </button>
          `).join('')}
        </div>
        <div class="compare-grid">
          ${CHARDONNAY_COMPARE.map((c) => `
            <article class="compare-card">
              <h3 class="compare-card__head">${tr(c.head)}</h3>
              <p class="compare-card__sub">${tr(c.sub)}</p>
              <p>${tr(c.body)}</p>
            </article>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-reds" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.atlasReds)}</h2>
          <span class="section-bar__count">${RED_GRAPES.length}</span>
        </div>
        <div class="grape-grid">
          ${RED_GRAPES.map((g) => `
            <button type="button" class="grape-row" data-grape-jump="${esc(g.query)}">
              <span class="grape-row__head">
                <span class="grape-row__name">${tr(g.name)}</span>
                <span class="grape-row__region">${tr(g.regions)}</span>
              </span>
              <span class="grape-row__aromas">${tr(g.aromas)}</span>
              <span class="gauges">
                ${renderGauge(tr(UI.acidity), g.acidity)}
                ${renderGauge(tr(UI.tannin), g.tannin)}
                ${renderGauge(tr(UI.body), g.body)}
              </span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-regions" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.atlasRegions)}</h2>
          <span class="section-bar__count">${WORLD_REGIONS.length}</span>
        </div>
        <div class="compare-grid">
          ${BORDEAUX_BURGUNDY.map((b) => `
            <article class="compare-card">
              <h3 class="compare-card__head">${tr(b.head)}</h3>
              <p class="compare-card__sub">${tr(b.sub)}</p>
              <p>${tr(b.body)}</p>
            </article>
          `).join('')}
        </div>
        <div class="region-grid">
          ${WORLD_REGIONS.map((r) => `
            <button type="button" class="region-cell" data-grape-jump="${esc(r.query)}">
              <span class="region-cell__country">${tr(r.country)}</span>
              <span class="region-cell__name">${tr(r.name)}</span>
              <span>${tr(r.style)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-labels" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.atlasLabels)}</h2>
          <span class="section-bar__count">${LABEL_TOKENS.length}</span>
        </div>
        <div class="label-anatomy">
          <div class="label-anatomy__line">
            ${LABEL_ANATOMY.map((part) => `
              <button type="button" class="anatomy-part" data-anatomy="${part.key}" aria-pressed="${part.key === anatomy.key}">${part.text}</button>
            `).join('')}
          </div>
          <div class="anatomy-readout" id="anatomy-readout">
            <span class="anatomy-readout__role">${esc(tr(anatomy.role))}</span>
            <span class="anatomy-readout__desc">${esc(tr(anatomy.desc))}</span>
          </div>
        </div>
        <div class="decoder">
          <div class="decoder__tokens">
            ${LABEL_TOKENS.map((t) => `
              <button type="button" class="decoder-chip" data-token="${esc(t.key)}" aria-pressed="${t.key === token.key}">${esc(t.term)}</button>
            `).join('')}
          </div>
          <article class="decoder__panel" id="decoder-panel">
            <span class="decoder__cat">${esc(tr(token.category))}</span>
            <h3 class="decoder__term">${esc(token.term)}</h3>
            <p class="decoder__meaning">${esc(tr(token.meaning))}</p>
            <p class="decoder__example">${esc(token.example)}</p>
          </article>
        </div>
      </div>

      <div class="atlas-chapter" id="ch-sweet" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.atlasSweet)}</h2>
          <span class="section-bar__count">${SWEET_METHODS.length}</span>
        </div>
        <div class="compare-grid">
          ${SWEET_METHODS.map((sw) => `
            <article class="compare-card">
              <h3 class="compare-card__head">${tr(sw.head)}</h3>
              <p class="compare-card__sub">${tr(sw.sub)}</p>
              <p>${tr(sw.body)}</p>
            </article>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-pairing" data-reveal>
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.atlasPairing)}</h2>
          <span class="section-bar__count">${PAIRING_MATRIX.length}</span>
        </div>
        <div class="pairing-table">
          ${PAIRING_MATRIX.map((p) => `
            <div class="pairing-row">
              <span class="pairing-row__food">${tr(p.food)}</span>
              <span class="pairing-row__wine">${tr(p.wine)}</span>
              <span>${tr(p.logic)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderQuizStatsInner() {
  const accuracy = state.totalAnswered ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
  const total = state.quizSession.length;
  return `
    <span class="quiz-stat">${tr(UI.quizCorrect)} <strong>${state.quizScore}/${total}</strong></span>
    <span class="quiz-stat">${tr(UI.quizStreak)} <strong>${state.quizStreak}</strong></span>
    <span class="quiz-stat">${tr(UI.quizAccuracy)} <strong>${accuracy}%</strong></span>
  `;
}

function renderQuizStageInner() {
  const total = state.quizSession.length;
  const done = state.quizIndex >= total;
  const current = !done ? state.quizSession[state.quizIndex] : null;
  const progressRatio = total ? Math.min(1, (state.quizIndex + (state.quizAnswered !== null ? 1 : 0)) / total) : 0;
  return `
    <div class="quiz-progress-track"><div class="quiz-progress-fill" style="transform:scaleX(${progressRatio})"></div></div>
    ${done ? `
      <div class="quiz-summary">
        <h2>${tr(UI.quizDoneTitle)}</h2>
        <div class="quiz-summary__score">${state.quizScore} / ${total}</div>
        <div>
          <button type="button" class="btn btn--primary" id="quiz-again" data-magnetic data-ripple>${tr(UI.quizAgain)}</button>
        </div>
      </div>
    ` : `
      <div class="quiz-head">
        <span>${state.quizIndex + 1} / ${total}</span>
        <span>${esc(tr((QUIZ_TOPICS.find((t) => t.id === current.topic) || QUIZ_TOPICS[0]).label))}</span>
      </div>
      ${current.wine ? `
        <div class="quiz-bottle">
          <img src="${esc(safeUrl(current.wine.img))}" alt="" referrerpolicy="no-referrer">
          <div>
            <p class="quiz-bottle__label">${esc(current.subtitle || '')}</p>
            <p>${esc(tr(current.wine.venue))}</p>
          </div>
        </div>
      ` : ''}
      <h2 class="quiz-question">${esc(tr(current.prompt))}</h2>
      <div class="quiz-options">
        ${current.mixedOptions.map((opt, idx) => {
          let cls = 'quiz-option';
          if (state.quizAnswered !== null) {
            if (idx === current.correctIndex) cls += ' is-correct';
            else if (idx === state.quizAnswered) cls += ' is-wrong';
          }
          return `
            <button type="button" class="${cls}" data-answer="${idx}" data-ripple ${state.quizAnswered !== null ? 'disabled' : ''}>
              <span class="quiz-option__key">${idx + 1}</span>
              <span>${esc(tr(opt))}</span>
            </button>
          `;
        }).join('')}
      </div>
      ${state.quizAnswered !== null ? `
        <div class="quiz-feedback" aria-live="polite">
          <p class="quiz-feedback__text">
            <strong>${state.quizAnswered === current.correctIndex ? tr(UI.quizRightPrefix) : tr(UI.quizWrongPrefix)}</strong>${esc(tr(current.explain))}
          </p>
          <button type="button" class="btn btn--primary" id="quiz-next" data-magnetic data-ripple>
            ${state.quizIndex + 1 >= total ? tr(UI.quizFinish) : tr(UI.quizNext)}
          </button>
        </div>
      ` : ''}
    `}
  `;
}

function renderQuizView() {
  return `
    <section class="quiz-section container">
      <div class="section-bar">
        <h1 class="section-bar__title">${tr(UI.quizTitle)}</h1>
        <div class="quiz-stats" id="quiz-stats">
          ${renderQuizStatsInner()}
        </div>
      </div>

      <div class="quiz-controls">
        <div class="seg-group" data-seg="quiz-topic" role="group">
          <span class="seg-thumb" aria-hidden="true"></span>
          ${QUIZ_TOPICS.map((tp) => `
            <button type="button" class="seg-btn" data-topic="${tp.id}" aria-pressed="${state.quizTopic === tp.id}">${tr(tp.label)}</button>
          `).join('')}
          ${state.wrongIds.length ? `<button type="button" class="seg-btn" data-topic="wrong" aria-pressed="${state.quizTopic === 'wrong'}">${tr(UI.quizWrongMode)} (${state.wrongIds.length})</button>` : ''}
        </div>
        <div class="masthead__controls">
          <div class="seg-group" data-seg="quiz-count" role="group" aria-label="Questions per round">
            <span class="seg-thumb" aria-hidden="true"></span>
            ${[10, 15, 25, 40].map((n) => `
              <button type="button" class="seg-btn" data-qcount="${n}" aria-pressed="${state.quizCount === n}">${n}</button>
            `).join('')}
          </div>
          <button type="button" class="btn btn--ghost" id="quiz-reshuffle" data-magnetic data-ripple>${tr(UI.quizReshuffle)} (${POOL.length})</button>
        </div>
      </div>

      <div class="quiz-stage" id="quiz-stage">
        ${renderQuizStageInner()}
      </div>
    </section>
  `;
}

function render() {
  document.documentElement.lang = ['zh-CN', 'zh-HK', 'en'][state.lang];
  document.title = `${tr(UI.brand)} · ${tr(UI.brandBy)}`;

  const mainContent =
    state.view === 'cellar' ? renderCellarView()
    : state.view === 'sparkling' ? renderSparklingView()
    : state.view === 'atlas' ? renderAtlasView()
    : renderQuizView();

  document.getElementById('app').innerHTML = `
    <header class="masthead">
      <div class="container masthead__inner">
        <a href="#top" class="brand" data-view="cellar">
          <img class="brand__mark" src="./assets/logo.svg?v=20261222" alt="" width="34" height="34">
          <span class="brand__copy">
            <span class="brand__title">${tr(UI.brand)}</span>
            <span class="brand__by">${tr(UI.brandBy)}</span>
          </span>
        </a>
        <div class="masthead__controls">
          <nav class="seg-group" data-seg="view" aria-label="Main navigation">
            <span class="seg-thumb" aria-hidden="true"></span>
            <button type="button" class="seg-btn" data-view="cellar" aria-selected="${state.view === 'cellar'}">${tr(UI.navCellar)}</button>
            <button type="button" class="seg-btn" data-view="sparkling" aria-selected="${state.view === 'sparkling'}">${tr(UI.navSparkling)}</button>
            <button type="button" class="seg-btn" data-view="atlas" aria-selected="${state.view === 'atlas'}">${tr(UI.navAtlas)}</button>
            <button type="button" class="seg-btn" data-view="quiz" aria-selected="${state.view === 'quiz'}">${tr(UI.navQuiz)}</button>
          </nav>
          <div class="seg-group" data-seg="lang" role="group" aria-label="Language">
            <span class="seg-thumb" aria-hidden="true"></span>
            ${['简', '繁', 'EN'].map((l, i) => `
              <button type="button" class="seg-btn" data-lang="${i}" aria-pressed="${state.lang === i}">${l}</button>
            `).join('')}
          </div>
        </div>
      </div>
    </header>
    <main id="top" class="view-enter">${mainContent}</main>
    <footer class="site-footer">
      <div class="container site-footer__inner">
        <span>${tr(UI.footerCredit)}</span>
        <div class="site-footer__links">
          <a href="https://github.com/lenteyyy/wine-learning-pocket" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.wsetglobal.com/" target="_blank" rel="noopener noreferrer">WSET</a>
          <a href="https://www.champagne.fr/en" target="_blank" rel="noopener noreferrer">Comité Champagne</a>
          <a href="https://www.cathaypacific.com/" target="_blank" rel="noopener noreferrer">Cathay Pacific</a>
        </div>
      </div>
    </footer>
  `;

  requestAnimationFrame(() => {
    syncAllSegThumbs();
    setupReveals();
    setupMagnetic();
    setupHeroTilt();
  });
}

function setupHeroTilt() {
  if (REDUCED()) return;
  document.querySelectorAll('.triptych-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
      card.style.setProperty('--hx', `${(px * 4).toFixed(1)}px`);
      card.style.setProperty('--hy', `${(py * 4 - 5).toFixed(1)}px`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--hx', '0px');
      card.style.setProperty('--hy', '0px');
    });
  });
}

function syncAllSegThumbs() {
  document.querySelectorAll('.seg-group').forEach((group) => {
    const thumb = group.querySelector('.seg-thumb');
    const active = group.querySelector('[aria-pressed="true"], [aria-selected="true"]');
    if (!thumb || !active) return;
    const x = active.offsetLeft - 3;
    const w = active.offsetWidth;
    thumb.style.transform = `translateX(${x}px) scaleX(${w / 100})`;
  });
}

function setupReveals() {
  const nodes = document.querySelectorAll('[data-reveal]:not(.is-seen)');
  if (!nodes.length) return;
  if (REDUCED() || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-seen'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    let batchIdx = 0;
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.setProperty('--stagger', `${Math.min(batchIdx, 5) * 55}ms`);
        batchIdx += 1;
        entry.target.classList.add('is-seen');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  nodes.forEach((n) => io.observe(n));
}

function setupMagnetic() {
  if (REDUCED()) return;
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

function spawnRipple(el, e) {
  if (REDUCED()) return;
  const r = el.getBoundingClientRect();
  const ring = document.createElement('span');
  ring.className = 'ripple-ring';
  ring.style.left = `${e.clientX - r.left}px`;
  ring.style.top = `${e.clientY - r.top}px`;
  el.appendChild(ring);
  ring.addEventListener('animationend', () => ring.remove(), { once: true });
}

function spawnSparks(btn) {
  if (REDUCED()) return;
  btn.classList.add('is-popping');
  setTimeout(() => btn.classList.remove('is-popping'), 440);
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI * 2 * i) / 6;
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.style.setProperty('--dx', `${Math.cos(angle) * 26}px`);
    spark.style.setProperty('--dy', `${Math.sin(angle) * 26}px`);
    btn.appendChild(spark);
    spark.addEventListener('animationend', () => spark.remove(), { once: true });
  }
}

function openWineDialog(id) {
  const w = WINES.find((x) => x.id === id);
  if (!w) return;
  const dialog = document.getElementById('wine-dialog');
  const isSaved = state.savedIds.includes(w.id);
  dialog.innerHTML = `
    <div class="wine-dialog__inner">
      <button type="button" class="wine-dialog__close" data-close-dialog aria-label="${tr(UI.close)}">×</button>
      <div class="wine-dialog__plate">
        <img src="${esc(safeUrl(w.img))}" alt="${esc(w.name)}" referrerpolicy="no-referrer">
      </div>
      <div class="wine-dialog__content">
        <span class="wine-card__venue">${esc(tr(w.venue))}</span>
        <h2 id="dialog-title">${esc(w.name)}</h2>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.regionLabel)}</span><span class="dialog-row__v">${esc(tr(w.region))}</span></div>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.grapeLabel)}</span><span class="dialog-row__v">${esc(tr(w.grape))}</span></div>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.classLabel)}</span><span class="dialog-row__v">${esc(tr(w.classification))}</span></div>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.aromaLabel)}</span><span class="dialog-row__v">${esc(tr(w.aromas))}</span></div>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.pairingLabel)}</span><span class="dialog-row__v">${esc(tr(w.pairing))}</span></div>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.tempLabel)}</span><span class="dialog-row__v">${esc(w.temp)}</span></div>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.priceLabel)}</span><span class="dialog-row__v">${esc(w.price || '')}</span></div>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.ratingLabel)}</span><span class="dialog-row__v">${renderStars(w.rating)}</span></div>
        <div class="gauges">
          ${renderGauge(tr(UI.acidity), w.profile.acidity)}
          ${renderGauge(w.style === 'red' ? tr(UI.tannin) : tr(UI.sweetness), w.style === 'red' ? w.profile.tannin : w.profile.sweetness)}
          ${renderGauge(tr(UI.body), w.profile.body)}
        </div>
        <div style="padding-top:0.5rem;">
          <button type="button" class="btn ${isSaved ? 'btn--primary' : ''}" data-fav="${w.id}" data-ripple>
            ${heartSvg(isSaved)} <span>${isSaved ? tr(UI.saved) : tr(UI.save)}</span>
          </button>
        </div>
      </div>
    </div>
  `;
  dialog.showModal();
}

function updateWineGridOnly(resetLimit = true) {
  if (resetLimit) state.visibleLimit = 48;
  const grid = document.getElementById('wine-grid');
  const count = document.getElementById('cellar-count');
  const moreSlot = document.getElementById('cellar-more-slot');
  if (!grid) return;
  const list = filteredWines();
  const visible = list.slice(0, state.visibleLimit);
  grid.innerHTML = visible.length ? visible.map((w, i) => renderWineCard(w, i, true)).join('') : `<p>${tr(UI.emptyWines)}</p>`;
  if (count) count.textContent = `${list.length} / ${WINES.length}`;
  if (moreSlot) moreSlot.innerHTML = renderCellarMore(list.length);
  setupReveals();
  setupMagnetic();
}

function updateLoungeShowcaseOnly() {
  const active = LOUNGE_AIRLINES.find((a) => a.id === state.loungeAirline) || LOUNGE_AIRLINES[0];
  const matches = WINES.filter((w) => matchesAirlineLounge(w, active.id));
  const countEl = document.getElementById('lounge-count');
  const dossier = document.getElementById('lounge-dossier');
  const rail = document.getElementById('lounge-rail');
  const jumpBtn = document.getElementById('lounge-filter-jump');
  if (countEl) countEl.textContent = String(matches.length);
  if (jumpBtn) jumpBtn.dataset.loungeJump = active.id;
  if (dossier) {
    dossier.innerHTML = `
      <div class="lounge-dossier__head">
        <span class="lounge-dossier__code">${esc(active.code)}</span>
        <h3 class="lounge-dossier__hub">${esc(tr(active.hub))}</h3>
      </div>
      <p class="lounge-dossier__note">${esc(tr(active.note))}</p>
    `;
    triggerCalmSwap(dossier);
  }
  if (rail) {
    rail.innerHTML = renderLoungeCards(active.id);
    rail.scrollLeft = 0;
    triggerCalmSwap(rail);
  }
}

function triggerCalmSwap(el) {
  if (!el || REDUCED()) return;
  el.classList.remove('is-swapping');
  void el.offsetWidth;
  el.classList.add('is-swapping');
}

function updateAnatomyOnly() {
  const anatomy = LABEL_ANATOMY.find((a) => a.key === state.activeAnatomy) || LABEL_ANATOMY[0];
  document.querySelectorAll('[data-anatomy]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.anatomy === anatomy.key));
  });
  const readout = document.getElementById('anatomy-readout');
  if (readout) {
    readout.innerHTML = `
      <span class="anatomy-readout__role">${esc(tr(anatomy.role))}</span>
      <span class="anatomy-readout__desc">${esc(tr(anatomy.desc))}</span>
    `;
    triggerCalmSwap(readout);
  }
}

function updateTokenOnly() {
  const token = LABEL_TOKENS.find((t) => t.key === state.activeToken) || LABEL_TOKENS[0];
  document.querySelectorAll('[data-token]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.token === token.key));
  });
  const panel = document.getElementById('decoder-panel');
  if (panel) {
    panel.innerHTML = `
      <span class="decoder__cat">${esc(tr(token.category))}</span>
      <h3 class="decoder__term">${esc(token.term)}</h3>
      <p class="decoder__meaning">${esc(tr(token.meaning))}</p>
      <p class="decoder__example">${esc(token.example)}</p>
    `;
    triggerCalmSwap(panel);
  }
}

function updateMethodStepOnly() {
  const st = TRADITIONAL_METHOD_STEPS.find((s) => s.key === state.activeMethod) || TRADITIONAL_METHOD_STEPS[0];
  document.querySelectorAll('[data-method]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.method === st.key));
  });
  const detail = document.getElementById('method-detail');
  if (detail) {
    detail.innerHTML = `
      <div class="method-detail__head">
        <h3 class="method-detail__title">${st.num} · ${esc(tr(st.title))}</h3>
        <span class="method-detail__metric">${esc(tr(st.metric))}</span>
      </div>
      <p class="method-detail__body">${esc(tr(st.detail))}</p>
    `;
    triggerCalmSwap(detail);
  }
}

function updateSparkCodeOnly() {
  const code = SPARKLING_LABEL_CODES.find((c) => c.key === state.activeSparkCode) || SPARKLING_LABEL_CODES[0];
  document.querySelectorAll('[data-spark-code]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.sparkCode === code.key));
  });
  const panel = document.getElementById('spark-code-panel');
  if (panel) {
    panel.innerHTML = `
      <span class="decoder__cat">${esc(tr(code.category))}</span>
      <h3 class="decoder__term">${esc(code.term)}</h3>
      <p class="decoder__meaning">${esc(tr(code.meaning))}</p>
      <p class="decoder__example">${esc(code.example)}</p>
    `;
    triggerCalmSwap(panel);
  }
}

function updateSparklingGridOnly(resetLimit = true) {
  if (resetLimit) state.sparkLimit = 48;
  const grid = document.getElementById('sparkling-grid');
  const count = document.getElementById('sparkling-count');
  const moreSlot = document.getElementById('sparkling-more-slot');
  if (!grid) return;
  const allBubbles = WINES.filter((w) => w.style === 'sparkling');
  const list = filteredSparklingWines();
  const visible = list.slice(0, state.sparkLimit);
  grid.innerHTML = visible.length ? visible.map(renderWineCard).join('') : `<p>${tr(UI.emptyWines)}</p>`;
  if (count) count.textContent = `${list.length} / ${allBubbles.length}`;
  if (moreSlot) moreSlot.innerHTML = renderSparklingMore(list.length);
  setupReveals();
  setupMagnetic();
}

function updateQuizStageOnly() {
  const stage = document.getElementById('quiz-stage');
  const stats = document.getElementById('quiz-stats');
  if (!stage) {
    render();
    return;
  }
  stage.innerHTML = renderQuizStageInner();
  if (stats) stats.innerHTML = renderQuizStatsInner();
  const wrongBtn = document.querySelector('[data-topic="wrong"]');
  if (wrongBtn) {
    if (state.wrongIds.length) {
      wrongBtn.textContent = `${tr(UI.quizWrongMode)} (${state.wrongIds.length})`;
      syncAllSegThumbs();
    } else {
      wrongBtn.remove();
      if (state.quizTopic === 'wrong') {
        state.quizTopic = 'all';
        const allBtn = document.querySelector('[data-topic="all"]');
        if (allBtn) allBtn.setAttribute('aria-pressed', 'true');
      }
      syncAllSegThumbs();
    }
  } else if (state.wrongIds.length) {
    const topicGroup = document.querySelector('[data-seg="quiz-topic"]');
    if (topicGroup) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'seg-btn';
      btn.dataset.topic = 'wrong';
      btn.setAttribute('aria-pressed', 'false');
      btn.textContent = `${tr(UI.quizWrongMode)} (${state.wrongIds.length})`;
      topicGroup.appendChild(btn);
      syncAllSegThumbs();
    }
  }
  setupMagnetic();
}

function answerQuiz(idx) {
  const current = state.quizSession[state.quizIndex];
  if (!current || state.quizAnswered !== null) return;
  state.quizAnswered = idx;
  state.totalAnswered += 1;
  if (idx === current.correctIndex) {
    state.quizScore += 1;
    state.quizStreak += 1;
    state.totalCorrect += 1;
    state.wrongIds = state.wrongIds.filter((id) => id !== current.id);
  } else {
    state.quizStreak = 0;
    if (!state.wrongIds.includes(current.id)) state.wrongIds.push(current.id);
  }
  persist();
  updateQuizStageOnly();
}

/* Global pointer-sheen tracking on cotton wine cards */
document.addEventListener('pointermove', (e) => {
  if (REDUCED()) return;
  const card = e.target.closest('.wine-card');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - r.left}px`);
  card.style.setProperty('--my', `${e.clientY - r.top}px`);
});

/* Scroll-linked masthead glass, parallax & spine fallback */
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const masthead = document.querySelector('.masthead');
  if (masthead) masthead.classList.toggle('is-scrolled', y > 20);
  if (REDUCED()) return;
  const stage = document.getElementById('hero-parallax');
  if (stage && y < 900) {
    stage.querySelectorAll('[data-parallax-speed]').forEach((card) => {
      const spd = Number(card.dataset.parallaxSpeed) || 0.03;
      card.style.setProperty('--py', `${(y * spd).toFixed(1)}px`);
    });
  }
  if (!CSS.supports('animation-timeline: scroll()')) {
    const bar = document.getElementById('spine-bar');
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && max > 0) bar.style.transform = `scaleY(${Math.min(1, y / max)})`;
  }
}, { passive: true });

window.addEventListener('resize', () => requestAnimationFrame(syncAllSegThumbs));

/* Event delegation */
document.addEventListener('click', (e) => {
  const rippleTarget = e.target.closest('[data-ripple]');
  if (rippleTarget) spawnRipple(rippleTarget, e);

  const closeBtn = e.target.closest('[data-close-dialog]');
  if (closeBtn) {
    document.getElementById('wine-dialog').close();
    return;
  }

  const favBtn = e.target.closest('[data-fav]');
  if (favBtn) {
    const id = favBtn.dataset.fav;
    const adding = !state.savedIds.includes(id);
    state.savedIds = adding ? [...state.savedIds, id] : state.savedIds.filter((x) => x !== id);
    persist();
    if (adding) spawnSparks(favBtn);
    const dialog = document.getElementById('wine-dialog');
    if (dialog.open) openWineDialog(id);
    const savedFilterBtn = document.getElementById('saved-filter');
    if (savedFilterBtn) {
      savedFilterBtn.innerHTML = `${heartSvg(state.savedOnly)}<span>${tr(UI.savedOnly)} (${state.savedIds.length})</span>`;
    }
    if (state.savedOnly) {
      updateWineGridOnly();
    } else {
      document.querySelectorAll('.wine-card [data-fav]').forEach((b) => {
        if (b.dataset.fav !== id) return;
        b.setAttribute('aria-pressed', String(adding));
        b.innerHTML = heartSvg(adding);
      });
    }
    return;
  }

  const openTarget = e.target.closest('[data-open]');
  if (openTarget) {
    openWineDialog(openTarget.dataset.open);
    return;
  }

  const viewTarget = e.target.closest('[data-view]');
  if (viewTarget) {
    e.preventDefault();
    state.view = viewTarget.dataset.view;
    render();
    window.scrollTo({ top: 0, behavior: REDUCED() ? 'auto' : 'smooth' });
    return;
  }

  const scrollTarget = e.target.closest('[data-scroll]');
  if (scrollTarget) {
    const el = document.querySelector(scrollTarget.dataset.scroll);
    if (el) el.scrollIntoView({ behavior: REDUCED() ? 'auto' : 'smooth' });
    return;
  }

  const langBtn = e.target.closest('[data-lang]');
  if (langBtn) {
    state.lang = Number(langBtn.dataset.lang);
    persist();
    render();
    return;
  }

  const venueBtn = e.target.closest('[data-venue]');
  if (venueBtn) {
    state.venueCat = venueBtn.dataset.venue;
    venueBtn.closest('.seg-group').querySelectorAll('[data-venue]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === venueBtn));
    });
    syncAllSegThumbs();
    updateWineGridOnly();
    return;
  }

  const loungeAirlineBtn = e.target.closest('[data-lounge-airline]');
  if (loungeAirlineBtn) {
    state.loungeAirline = loungeAirlineBtn.dataset.loungeAirline;
    loungeAirlineBtn.closest('.seg-group').querySelectorAll('[data-lounge-airline]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === loungeAirlineBtn));
    });
    syncAllSegThumbs();
    updateLoungeShowcaseOnly();
    return;
  }

  const loungeJumpBtn = e.target.closest('[data-lounge-jump]');
  if (loungeJumpBtn) {
    const code = loungeJumpBtn.dataset.loungeJump;
    const item = LOUNGE_AIRLINES.find((a) => a.id === code) || LOUNGE_AIRLINES[0];
    state.venueCat = 'lounge';
    state.style = 'all';
    state.country = 'all';
    state.savedOnly = false;
    state.search = item.query;
    state.visibleLimit = 48;
    const searchInput = document.getElementById('wine-search');
    if (searchInput) searchInput.value = state.search;
    document.querySelectorAll('[data-venue]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.venue === 'lounge'));
    });
    const styleSel = document.getElementById('style-select');
    if (styleSel) styleSel.value = 'all';
    const countrySel = document.getElementById('country-select');
    if (countrySel) countrySel.value = 'all';
    syncAllSegThumbs();
    updateWineGridOnly();
    const anchor = document.getElementById('cellar-anchor');
    if (anchor) anchor.scrollIntoView({ behavior: REDUCED() ? 'auto' : 'smooth' });
    return;
  }

  if (e.target.closest('#load-more-wines')) {
    state.visibleLimit += 48;
    updateWineGridOnly(false);
    return;
  }

  if (e.target.closest('#show-all-wines')) {
    state.visibleLimit = WINES.length;
    updateWineGridOnly(false);
    return;
  }

  if (e.target.closest('#saved-filter')) {
    state.savedOnly = !state.savedOnly;
    const btn = document.getElementById('saved-filter');
    btn.setAttribute('aria-pressed', String(state.savedOnly));
    btn.innerHTML = `${heartSvg(state.savedOnly)}<span>${tr(UI.savedOnly)} (${state.savedIds.length})</span>`;
    updateWineGridOnly();
    return;
  }

  const grapeBtn = e.target.closest('[data-grape-jump]');
  if (grapeBtn) {
    state.view = 'cellar';
    state.venueCat = 'all';
    state.style = 'all';
    state.country = 'all';
    state.savedOnly = false;
    state.visibleLimit = 48;
    state.search = grapeBtn.dataset.grapeJump;
    render();
    const anchor = document.getElementById('cellar-anchor');
    if (anchor) anchor.scrollIntoView({ behavior: REDUCED() ? 'auto' : 'smooth' });
    return;
  }

  const styleJump = e.target.closest('[data-style-jump]');
  if (styleJump) {
    state.view = 'cellar';
    state.venueCat = 'all';
    state.style = styleJump.dataset.styleJump;
    state.country = 'all';
    state.savedOnly = false;
    state.visibleLimit = 48;
    state.search = '';
    render();
    const anchor = document.getElementById('cellar-anchor');
    if (anchor) anchor.scrollIntoView({ behavior: REDUCED() ? 'auto' : 'smooth' });
    return;
  }

  const anatomyBtn = e.target.closest('[data-anatomy]');
  if (anatomyBtn) {
    state.activeAnatomy = anatomyBtn.dataset.anatomy;
    updateAnatomyOnly();
    return;
  }

  const tokenBtn = e.target.closest('[data-token]');
  if (tokenBtn) {
    state.activeToken = tokenBtn.dataset.token;
    updateTokenOnly();
    return;
  }

  const methodBtn = e.target.closest('[data-method]');
  if (methodBtn) {
    state.activeMethod = methodBtn.dataset.method;
    updateMethodStepOnly();
    return;
  }

  const sparkCodeBtn = e.target.closest('[data-spark-code]');
  if (sparkCodeBtn) {
    state.activeSparkCode = sparkCodeBtn.dataset.sparkCode;
    updateSparkCodeOnly();
    return;
  }

  const sparkFilterBtn = e.target.closest('[data-spark-filter]');
  if (sparkFilterBtn) {
    state.sparkFilter = sparkFilterBtn.dataset.sparkFilter;
    sparkFilterBtn.closest('.seg-group').querySelectorAll('[data-spark-filter]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === sparkFilterBtn));
    });
    syncAllSegThumbs();
    updateSparklingGridOnly(true);
    return;
  }

  if (e.target.closest('#load-more-sparkling')) {
    state.sparkLimit += 48;
    updateSparklingGridOnly(false);
    return;
  }

  if (e.target.closest('#show-all-sparkling')) {
    state.sparkLimit = WINES.length;
    updateSparklingGridOnly(false);
    return;
  }

  if (e.target.closest('#start-sparkling-quiz')) {
    state.view = 'quiz';
    startQuizSession('sparkling', state.quizCount);
    render();
    window.scrollTo({ top: 0, behavior: REDUCED() ? 'auto' : 'smooth' });
    return;
  }

  const topicBtn = e.target.closest('[data-topic]');
  if (topicBtn) {
    startQuizSession(topicBtn.dataset.topic, state.quizCount);
    topicBtn.closest('.seg-group').querySelectorAll('[data-topic]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === topicBtn));
    });
    syncAllSegThumbs();
    updateQuizStageOnly();
    return;
  }

  const countBtn = e.target.closest('[data-qcount]');
  if (countBtn) {
    startQuizSession(state.quizTopic, Number(countBtn.dataset.qcount));
    countBtn.closest('.seg-group').querySelectorAll('[data-qcount]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === countBtn));
    });
    syncAllSegThumbs();
    updateQuizStageOnly();
    return;
  }

  if (e.target.closest('#quiz-reshuffle') || e.target.closest('#quiz-again')) {
    startQuizSession(state.quizTopic, state.quizCount);
    updateQuizStageOnly();
    return;
  }

  const ansBtn = e.target.closest('[data-answer]');
  if (ansBtn) {
    answerQuiz(Number(ansBtn.dataset.answer));
    return;
  }

  if (e.target.closest('#quiz-next')) {
    state.quizIndex += 1;
    state.quizAnswered = null;
    persist();
    updateQuizStageOnly();
  }
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'wine-search') {
    state.search = e.target.value;
    updateWineGridOnly();
  }
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'style-select') {
    state.style = e.target.value;
    updateWineGridOnly();
  } else if (e.target.id === 'country-select') {
    state.country = e.target.value;
    updateWineGridOnly();
  } else if (e.target.id === 'sort-select') {
    state.sortBy = e.target.value;
    updateWineGridOnly();
  }
});

/* Keyboard shortcuts: Enter/Space on wine plate, 1-4 & Enter in quiz */
document.addEventListener('keydown', (e) => {
  const openPlate = e.target.closest && e.target.closest('[data-open]');
  if (openPlate && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    openWineDialog(openPlate.dataset.open);
    return;
  }
  if (state.view !== 'quiz' || document.getElementById('wine-dialog').open) return;
  if (['1', '2', '3', '4'].includes(e.key) && state.quizAnswered === null) {
    answerQuiz(Number(e.key) - 1);
  } else if (e.key === 'Enter' && state.quizAnswered !== null) {
    state.quizIndex += 1;
    state.quizAnswered = null;
    persist();
    updateQuizStageOnly();
  }
});

document.getElementById('wine-dialog').addEventListener('click', (e) => {
  if (e.target.id === 'wine-dialog') e.target.close();
});

/* Safe image fallback without inline onerror attributes */
document.addEventListener('error', (e) => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement) || !img.hasAttribute('data-bottle-img')) return;
  const fallback = document.createElement('div');
  fallback.className = 'wine-card__fallback';
  fallback.textContent = img.alt || '';
  img.replaceWith(fallback);
}, true);

document.documentElement.classList.add('js');
render();
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => requestAnimationFrame(syncAllSegThumbs));
}
