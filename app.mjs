import { WINES, VENUE_CATEGORIES, WINE_STYLES, COUNTRIES } from './data/wines.mjs?v=20261222f';
import {
  ATLAS_CHAPTERS,
  WINE_CATEGORIES_OVERVIEW,
  TASTING_METRICS,
  TASTING_STEPS,
  AROMA_TIERS,
  SPARKLING_STYLES,
  CHAMPAGNE_DOSAGE,
  WHITE_GRAPES,
  CHARDONNAY_COMPARE,
  RED_GRAPES,
  BORDEAUX_BURGUNDY,
  WORLD_REGIONS,
  LABEL_ANATOMY,
  LABEL_TOKENS,
  SWEET_METHODS,
  PAIRING_MATRIX,
  VINIFICATION_TECHNIQUES,
  SERVICE_GUIDE,
  WINE_FAULTS,
  CLASSIFICATION_SYSTEMS
} from './data/atlas.mjs?v=20261222f';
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
} from './data/sparkling.mjs?v=20261222f';
import { QUIZ_TOPICS, buildQuestionPool, drawRandomSession, hydrateSession } from './data/quiz.mjs?v=20261222f';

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
  heroMetricSparkling: T('香槟起泡', '香檳氣泡', 'Sparkling'),
  heroMetricQuiz: T('随机题库', '隨機題庫', 'Quiz Pool'),
  heroLead: T('收录全球航司头等商务舱、机场贵宾室、奢华酒店、行政酒廊与米其林餐厅真实选酒，随时随机抽题检验储备。', '收錄全球航司頭等商務艙、機場貴賓室、奢華酒店、行政酒廊與米芝蓮餐廳真實選酒，隨時隨機抽題檢驗儲備。', 'Real wine lists from First & Business cabins, airport lounges, grand hotels, executive clubs, and Michelin dining rooms — paired with randomized testing.'),
  ctaQuiz: T('进入随机测验', '進入隨機測驗', 'Start random quiz'),
  ctaCellar: T('查看全库酒单', '查看全庫酒單', 'Jump to cellar list'),
  showcaseTitle: T('传奇场所酒单精选', '傳奇場所酒單精選', 'Signature Venue Pours'),
  railPrev: T('向左浏览精选酒单', '向左瀏覽精選酒單', 'Previous pours'),
  railNext: T('向右浏览精选酒单', '向右瀏覽精選酒單', 'Next pours'),
  openDetailPrefix: T('查看详情：', '查看詳情：', 'View details: '),
  filterJumpCue: T('筛选对应酒单 →', '篩選對應酒單 →', 'Filter in cellar →'),
  openSparklingFull: T('进入香槟起泡完整专题（含传统法七步与补液标尺）', '進入香檳氣泡完整專題（含傳統法七步與補液標尺）', 'Open full Champagne & Sparkling Atelier'),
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
  bubblesLead: T('系统拆解北纬 49° 白垩风土、传统法七步工艺、独立酒农 RM 酒标密码与全球起泡产区。', '系統拆解北緯 49° 白堊風土、傳統法七步工藝、獨立酒農 RM 酒標密碼與全球氣泡產區。', 'Deep dive into 49th-parallel chalk terroir, the seven-stage traditional method, Grower RM codes, and global sparkling appellations.'),
  bubblesQuizCta: T('进入香槟起泡专项测验', '進入香檳氣泡專項測驗', 'Start Bubbles Exam'),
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
  atlasVinification: T('10 酿造工艺、橡木桶与容器选择', '10 釀造工藝、橡木桶與容器選擇', '10 Vinification, Oak & Vessels'),
  atlasService: T('11 侍酒温度、醒酒、杯型与五大缺陷', '11 侍酒溫度、醒酒、杯型與五大缺陷', '11 Service, Decanting & Wine Faults'),
  atlasClassification: T('12 世界顶级产区分级制度与陈年潜力', '12 世界頂級產區分級制度與陳年潛力', '12 Appellation Hierarchies & Ageing'),
  quizTitle: T('随机酒品知识测验', '隨機酒品知識測驗', 'Randomized Sommelier Exam'),
  quizWrongMode: T('错题专练', '錯題專練', 'Missed'),
  quizReshuffle: T('重抽本轮题目', '重抽本輪題目', 'Draw new set'),
  quizUnit: T('题', '題', 'Q'),
  quizNext: T('进入下一题', '進入下一題', 'Next question'),
  quizFinish: T('查看本轮成绩', '查看本輪成績', 'View round score'),
  quizAgain: T('重抽新一轮题目', '重抽新一輪題目', 'Start new random round'),
  quizCorrect: T('本轮答对', '本輪答對', 'Round score'),
  quizStreak: T('本轮连胜', '本輪連勝', 'Round streak'),
  quizAccuracy: T('本轮正确率', '本輪正確率', 'Round accuracy'),
  quizDoneTitle: T('本轮随机测验完成', '本輪隨機測驗完成', 'Session complete'),
  quizRightPrefix: T('回答正确：', '回答正確：', 'Correct — '),
  quizWrongPrefix: T('正确答案：', '正確答案：', 'Answer — '),
  close: T('关闭详情', '關閉詳情', 'Close details'),
  save: T('加入收藏', '加入收藏', 'Save to cellar'),
  saved: T('已收藏 · 点击取消', '已收藏 · 點擊取消', 'Saved · Remove'),
  loadMore: T('再展开藏酒', '再展開藏酒', 'Show more bottles'),
  showAll: T('一次展开全部', '一次展開全部', 'Show all bottles')
};

const POOL = buildQuestionPool(WINES);

const savedSession = readJSON('cellar-quiz-session-v1', null);
const restoredQuestions = savedSession ? hydrateSession(POOL, savedSession.items) : null;

const state = {
  lang: Math.max(0, Math.min(2, Number(localStorage.getItem('cellar-lang') || 0) || 0)),
  view: 'cellar',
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
  quizRoundStreak: restoredQuestions && Number.isInteger(savedSession.roundStreak) ? savedSession.roundStreak : 0,
  quizStreak: Number(localStorage.getItem('cellar-streak') || 0) || 0,
  wrongIds: Array.isArray(readJSON('cellar-wrong', [])) ? readJSON('cellar-wrong', []) : [],
  totalAnswered: Number(localStorage.getItem('cellar-total') || 0) || 0,
  totalCorrect: Number(localStorage.getItem('cellar-correct') || 0) || 0
};

function getTopicPoolCount(topic) {
  if (topic === 'wrong') return state.wrongIds.length;
  if (topic === 'all') return POOL.length;
  return POOL.filter((q) => q.topic === topic).length;
}

const tr = (arr) => arr[state.lang];
function chapTitle(arr) {
  const txt = tr(arr);
  const m = txt.match(/^(\d{2})\s+(.+)$/);
  if (!m) return esc(txt);
  return `<span class="chap-num">${m[1]}</span><span>${esc(m[2])}</span>`;
}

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
      roundStreak: state.quizRoundStreak,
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
  state.quizRoundStreak = 0;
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
  const isSpread = allowSpread && idx === 0;
  const plateNum = String(idx + 1).padStart(3, '0');
  return `
    <article class="wine-card${isSpread ? ' wine-card--spread' : ''}" data-style="${w.style}">
      <span class="wine-card__index" aria-hidden="true">N° ${plateNum}</span>
      <button type="button" class="fav-btn" data-fav="${w.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? tr(UI.saved) : tr(UI.save)}">
        ${heartSvg(isSaved)}
      </button>
      <div class="wine-card__plate" aria-hidden="true">
        <img src="${esc(safeUrl(w.img))}" alt="${esc(w.name)}" width="180" height="230" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-bottle-img>
      </div>
      <div class="wine-card__body">
        <span class="wine-card__venue">${esc(tr(w.venue))}</span>
        <h3 class="wine-card__name">
          <button type="button" class="wine-card__open-btn" data-open="${esc(w.id)}" aria-label="${esc(tr(UI.openDetailPrefix))}${esc(w.name)}">${esc(w.name)}</button>
        </h3>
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
  const speeds = ['0.018', '-0.024', '0.022'];
  const picks = heroIds.map((id) => WINES.find((w) => w.id === id)).filter(Boolean);
  const sparklingCount = WINES.filter((w) => w.style === 'sparkling').length;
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
              <span class="hero__ledger-val">${sparklingCount}</span>
              <span class="hero__ledger-lbl">${tr(UI.heroMetricSparkling)}</span>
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
              <button type="button" class="btn" data-scroll="#cellar-anchor" data-magnetic data-ripple>${tr(UI.ctaCellar)} (${WINES.length})</button>
            </div>
          </div>
          <div class="hero__stage" id="hero-parallax">
            ${picks.map((w, i) => `
              <button type="button" class="triptych-card" data-open="${w.id}" data-parallax-speed="${speeds[i] || '0.02'}" aria-label="${esc(tr(UI.openDetailPrefix))}${esc(w.name)} (${esc(tr(w.venue))})">
                <span class="triptych-card__plate">${plateLabels[i] || ''}</span>
                <span class="triptych-card__frame">
                  <img src="${esc(safeUrl(w.img))}" alt="${esc(w.name)}" width="160" height="215" decoding="async" referrerpolicy="no-referrer">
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
    <section class="showcase">
      <div class="container">
        <div class="section-bar">
          <h2 class="section-bar__title">${tr(UI.showcaseTitle)}</h2>
          <div class="rail-nav">
            <span class="section-bar__count">${featured.length}</span>
            <button type="button" class="rail-btn" id="rail-prev" aria-label="${esc(tr(UI.railPrev))}">‹</button>
            <button type="button" class="rail-btn" id="rail-next" aria-label="${esc(tr(UI.railNext))}">›</button>
          </div>
        </div>
        <div class="snap-rail" id="showcase-rail">
          ${featured.map((w) => `
            <button type="button" class="snap-card" data-open="${w.id}" aria-label="${esc(tr(UI.openDetailPrefix))}${esc(w.name)} (${esc(tr(w.venue))})">
              <span class="snap-card__media">
                <img src="${esc(safeUrl(w.img))}" alt="${esc(w.name)}" width="160" height="205" loading="lazy" decoding="async" referrerpolicy="no-referrer">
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

  return `
    <section class="atlas-section container">
      <div class="bubbles-hero">
        <div class="bubbles-hero__top">
          <div>
            <h1 class="bubbles-hero__title">${tr(UI.bubblesTitle)}</h1>
            <p class="bubbles-hero__lead">${tr(UI.bubblesLead)}</p>
          </div>
          <button type="button" class="btn btn--primary" id="start-sparkling-quiz" data-magnetic data-ripple>${tr(UI.bubblesQuizCta)} (${sparkQuizCount} ${tr(UI.quizUnit)})</button>
        </div>
        <div class="bubbles-metrics">
          <div class="bubbles-metric"><span class="bubbles-metric__val">${allBubbles.length}</span><span class="bubbles-metric__lbl">${tr(T('香槟与全球起泡藏酒', '香檳與全球氣泡藏酒', 'Curated Sparkling Bottles'))}</span></div>
          <div class="bubbles-metric"><span class="bubbles-metric__val">17 / 42</span><span class="bubbles-metric__lbl">${tr(T('香槟特级村 / 一级村', '香檳特級村 / 一級村', 'Grand Cru / Premier Cru'))}</span></div>
          <div class="bubbles-metric"><span class="bubbles-metric__val">5–6 bar</span><span class="bubbles-metric__lbl">${tr(T('香槟标准瓶内气压', '香檳標準瓶內氣壓', 'Standard Bottle Pressure'))}</span></div>
          <div class="bubbles-metric"><span class="bubbles-metric__val">${sparkQuizCount}</span><span class="bubbles-metric__lbl">${tr(T('香槟起泡专题测验题', '香檳氣泡專題測驗題', 'Bubbles Exam Questions'))}</span></div>
        </div>
      </div>

      <nav class="atlas-toc" aria-label="Sparkling chapters">
        ${SPARKLING_CHAPTERS.map((ch) => `<a class="atlas-toc__link" href="#${ch.id}"><span class="atlas-toc__num">${ch.num}</span><span>${tr(ch.label)}</span></a>`).join('')}
      </nav>

      <div class="atlas-chapter" id="sp-terroir">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.spTerroir)}</h2>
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

      <div class="atlas-chapter" id="sp-method">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.spMethod)}</h2>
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

      <div class="atlas-chapter" id="sp-methods">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.spMethods)}</h2>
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

      <div class="atlas-chapter" id="sp-grapes">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.spGrapes)}</h2>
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

      <div class="atlas-chapter" id="sp-codes">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.spCodes)}</h2>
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

      <div class="atlas-chapter" id="sp-world">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.spWorld)}</h2>
          <span class="section-bar__count">${GLOBAL_SPARKLING_REGIONS.length}</span>
        </div>
        <div class="region-grid">
          ${GLOBAL_SPARKLING_REGIONS.map((r) => `
            <button type="button" class="region-cell" data-grape-jump="${esc(r.query)}">
              <span class="region-cell__country">${tr(r.country)}</span>
              <span class="region-cell__name">${tr(r.name)}</span>
              <span>${tr(r.style)}</span>
              <span class="row-cue">${tr(UI.filterJumpCue)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="sp-service">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.spService)}</h2>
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

      <div class="atlas-chapter" id="sp-cellar">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.spCellar)}</h2>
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
        ${ATLAS_CHAPTERS.map((ch) => `<a class="atlas-toc__link" href="#${ch.id}"><span class="atlas-toc__num">${ch.num}</span><span>${tr(ch.label)}</span></a>`).join('')}
      </nav>

      <div class="atlas-chapter" id="ch-styles">
        <div class="section-bar">
          <h1 class="section-bar__title">${chapTitle(UI.atlasStyles)}</h1>
          <span class="section-bar__count">05</span>
        </div>
        <div class="class-grid">
          ${WINE_CATEGORIES_OVERVIEW.map((c) => `
            <button type="button" class="class-card" data-style="${c.style}" data-style-jump="${c.style}">
              <span class="class-card__name">${tr(c.name)}</span>
              <span class="class-card__en">${c.en}</span>
              <span>${tr(c.method)}</span>
              <span>${tr(c.profile)}</span>
              <span class="row-cue">${tr(UI.filterJumpCue)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-tasting">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.atlasTasting)}</h2>
          <span class="section-bar__count">05 + 04 + 03</span>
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
        <div class="aroma-tiers">
          ${AROMA_TIERS.map((a) => `
            <article class="aroma-tier-card">
              <span class="aroma-tier-card__en">${a.tier}</span>
              <h3 class="aroma-tier-card__name">${tr(a.name)}</h3>
              <p class="aroma-tier-card__src">${tr(a.source)}</p>
              <p class="aroma-tier-card__ex">${tr(a.examples)}</p>
            </article>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-sparkling">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.atlasSparkling)}</h2>
          <button type="button" class="btn btn--ghost btn--compact" data-view="sparkling" data-ripple>${tr(UI.openSparklingFull)}</button>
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
      </div>

      <div class="atlas-chapter" id="ch-whites">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.atlasWhites)}</h2>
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
              <span class="row-cue">${tr(UI.filterJumpCue)}</span>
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

      <div class="atlas-chapter" id="ch-reds">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.atlasReds)}</h2>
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
              <span class="row-cue">${tr(UI.filterJumpCue)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-regions">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.atlasRegions)}</h2>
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
              <span class="row-cue">${tr(UI.filterJumpCue)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-labels">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.atlasLabels)}</h2>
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

      <div class="atlas-chapter" id="ch-sweet">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.atlasSweet)}</h2>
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

      <div class="atlas-chapter" id="ch-pairing">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.atlasPairing)}</h2>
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

      <div class="atlas-chapter" id="ch-vinification">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.atlasVinification)}</h2>
          <span class="section-bar__count">06</span>
        </div>
        <div class="compare-grid">
          ${VINIFICATION_TECHNIQUES.map((v) => `
            <article class="compare-card">
              <h3 class="compare-card__head">${tr(v.head)}</h3>
              <p class="compare-card__sub">${tr(v.sub)}</p>
              <p>${tr(v.body)}</p>
            </article>
          `).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-service">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.atlasService)}</h2>
          <span class="section-bar__count">04 + 05</span>
        </div>
        <div class="steps-grid">
          ${SERVICE_GUIDE.map((s) => `
            <article class="step-cell">
              <span class="step-cell__num">${s.step}</span>
              <h3 class="step-cell__title">${tr(s.title)}</h3>
              <p>${tr(s.body)}</p>
            </article>
          `).join('')}
        </div>
        <div class="metric-table">
          ${WINE_FAULTS.map((f) => {
            const isSevere = /TCA|Oxidation|\bVA\b/.test(f.en);
            const isRecover = /Sulfur/.test(f.en);
            const badge = isSevere
              ? `<span class="fault-badge fault-badge--err">${tr(T('需换瓶处理', '需換瓶處理', 'Replace bottle'))}</span>`
              : isRecover
                ? `<span class="fault-badge fault-badge--ok">${tr(T('可醒酒散开', '可醒酒散開', 'Decant to lift'))}</span>`
                : `<span class="fault-badge fault-badge--note">${tr(T('视程度判断', '視程度判斷', 'Assess intensity'))}</span>`;
            return `
              <div class="metric-row">
                <span class="metric-row__name">${tr(f.name)} ${badge}</span>
                <span class="metric-row__en">${f.en}</span>
                <span>${tr(f.sign)}</span>
                <span>${tr(f.action)}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="atlas-chapter" id="ch-classification">
        <div class="section-bar">
          <h2 class="section-bar__title">${chapTitle(UI.atlasClassification)}</h2>
          <span class="section-bar__count">06</span>
        </div>
        <div class="compare-grid">
          ${CLASSIFICATION_SYSTEMS.map((cl) => `
            <article class="compare-card">
              <h3 class="compare-card__head">${tr(cl.head)}</h3>
              <p class="compare-card__sub">${tr(cl.sub)}</p>
              <p>${tr(cl.body)}</p>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderQuizStatsInner() {
  const total = state.quizSession.length;
  const answeredInRound = Math.min(total, state.quizIndex + (state.quizAnswered !== null ? 1 : 0));
  const roundAccuracy = answeredInRound ? Math.round((state.quizScore / answeredInRound) * 100) : 0;
  return `
    <span class="quiz-stat">${tr(UI.quizCorrect)} <strong>${state.quizScore}/${total}</strong></span>
    <span class="quiz-stat">${tr(UI.quizStreak)} <strong>${state.quizRoundStreak}</strong></span>
    <span class="quiz-stat">${tr(UI.quizAccuracy)} <strong>${roundAccuracy}%</strong></span>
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
          <img src="${esc(safeUrl(current.wine.img))}" alt="" width="84" height="114" decoding="async" referrerpolicy="no-referrer">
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
              <button type="button" class="seg-btn" data-qcount="${n}" aria-pressed="${state.quizCount === n}">${n} ${tr(UI.quizUnit)}</button>
            `).join('')}
          </div>
          <button type="button" class="btn btn--ghost" id="quiz-reshuffle" data-magnetic data-ripple>${tr(UI.quizReshuffle)} (${getTopicPoolCount(state.quizTopic)} ${tr(UI.quizUnit)})</button>
        </div>
      </div>

      <div class="quiz-stage" id="quiz-stage">
        ${renderQuizStageInner()}
      </div>
    </section>
  `;
}

let renderedShellLang = null;
let segResizeObserver = null;

function render(forceShell = false) {
  document.documentElement.lang = ['zh-CN', 'zh-HK', 'en'][state.lang];
  document.title = `${tr(UI.brand)} · ${tr(UI.brandBy)}`;

  const mainContent =
    state.view === 'cellar' ? renderCellarView()
    : state.view === 'sparkling' ? renderSparklingView()
    : state.view === 'atlas' ? renderAtlasView()
    : renderQuizView();

  const existingMain = document.getElementById('top');
  if (!existingMain || forceShell || renderedShellLang !== state.lang) {
    renderedShellLang = state.lang;
    document.getElementById('app').innerHTML = `
      <header class="masthead">
        <div class="container masthead__inner">
          <a href="#top" class="brand" data-view="cellar">
            <img class="brand__mark" src="./assets/logo.svg?v=20261222f" alt="" width="34" height="34">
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
          </div>
        </div>
      </footer>
    `;
  } else {
    document.querySelectorAll('[data-seg="view"] [data-view]').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.view === state.view));
    });
    existingMain.classList.remove('view-enter');
    existingMain.innerHTML = mainContent;
    if (!REDUCED()) {
      void existingMain.offsetWidth;
      existingMain.classList.add('view-enter');
    }
  }

  requestAnimationFrame(() => {
    syncAllSegThumbs();
    observeSegGroups();
    setupReveals();
    setupMagnetic();
    setupHeroTilt();
  });
}

function setupHeroTilt() {
  if (REDUCED()) return;
  document.querySelectorAll('.triptych-card').forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
      card.style.setProperty('--hx', `${(px * 3).toFixed(1)}px`);
      card.style.setProperty('--hy', `${(py * 3 - 4).toFixed(1)}px`);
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
    const x = Math.max(0, active.offsetLeft - 3);
    const w = active.offsetWidth;
    if (!w) return;
    thumb.style.width = `${w}px`;
    thumb.style.transform = `translate3d(${x}px, 0, 0)`;
    if (!thumb.classList.contains('is-ready')) {
      requestAnimationFrame(() => thumb.classList.add('is-ready'));
    }
  });
}

function observeSegGroups() {
  if (typeof ResizeObserver === 'undefined') return;
  if (!segResizeObserver) {
    segResizeObserver = new ResizeObserver(() => syncAllSegThumbs());
  }
  document.querySelectorAll('.seg-group').forEach((g) => {
    if (g.dataset.roBound) return;
    g.dataset.roBound = '1';
    segResizeObserver.observe(g);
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
        entry.target.style.setProperty('--stagger', `${Math.min(batchIdx, 4) * 45}ms`);
        batchIdx += 1;
        entry.target.classList.add('is-seen');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -4% 0px' });
  nodes.forEach((n) => io.observe(n));
}

function setupMagnetic() {
  if (REDUCED()) return;
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    if (btn.dataset.magneticBound) return;
    btn.dataset.magneticBound = '1';
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
      btn.style.setProperty('--mx-pull', `${dx.toFixed(1)}px`);
      btn.style.setProperty('--my-pull', `${dy.toFixed(1)}px`);
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.setProperty('--mx-pull', '0px');
      btn.style.setProperty('--my-pull', '0px');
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
        <img src="${esc(safeUrl(w.img))}" alt="${esc(w.name)}" width="220" height="290" decoding="async" referrerpolicy="no-referrer">
      </div>
      <div class="wine-dialog__content">
        <span class="wine-card__venue">${esc(tr(w.venue))}</span>
        <h2 id="dialog-title">${esc(w.name)}</h2>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.regionLabel)}</span><span class="dialog-row__v">${esc(tr(w.region))}</span></div>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.grapeLabel)}</span><span class="dialog-row__v">${esc(tr(w.grape))}</span></div>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.classLabel)}</span><span class="dialog-row__v">${esc(tr(w.classification))}</span></div>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.aromaLabel)}</span><span class="dialog-row__v">${esc(tr(w.aromas))}</span></div>
        <div class="dialog-row"><span class="dialog-row__k">${tr(UI.pairingLabel)}</span><span class="dialog-row__v">${esc(tr(w.pairing))}</span></div>
        <div class="dialog-row dialog-row--split">
          <div><span class="dialog-row__k">${tr(UI.tempLabel)}</span><span class="dialog-row__v">${esc(w.temp)}</span></div>
          <div><span class="dialog-row__k">${tr(UI.priceLabel)}</span><span class="dialog-row__v">${esc(w.price || '')}</span></div>
          <div><span class="dialog-row__k">${tr(UI.ratingLabel)}</span><span class="dialog-row__v">${renderStars(w.rating)}</span></div>
        </div>
        <div class="gauges">
          ${renderGauge(tr(UI.acidity), w.profile.acidity)}
          ${renderGauge(w.style === 'red' ? tr(UI.tannin) : tr(UI.sweetness), w.style === 'red' ? w.profile.tannin : w.profile.sweetness)}
          ${renderGauge(tr(UI.body), w.profile.body)}
        </div>
        <div class="wine-dialog__actions">
          <button type="button" class="btn ${isSaved ? 'btn--primary' : ''}" data-fav="${w.id}" aria-pressed="${isSaved}" data-ripple>
            ${heartSvg(isSaved)} <span>${isSaved ? tr(UI.saved) : tr(UI.save)}</span>
          </button>
        </div>
      </div>
    </div>
  `;
  if (!dialog.open) dialog.showModal();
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
  const reshuffleBtn = document.getElementById('quiz-reshuffle');
  if (reshuffleBtn) {
    reshuffleBtn.textContent = `${tr(UI.quizReshuffle)} (${getTopicPoolCount(state.quizTopic)} ${tr(UI.quizUnit)})`;
  }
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
    state.quizRoundStreak += 1;
    state.quizStreak += 1;
    state.totalCorrect += 1;
    state.wrongIds = state.wrongIds.filter((id) => id !== current.id);
  } else {
    state.quizRoundStreak = 0;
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
  if (stage && y < 700) {
    stage.querySelectorAll('[data-parallax-speed]').forEach((card) => {
      const spd = Number(card.dataset.parallaxSpeed) || 0.02;
      const offset = Math.max(-14, Math.min(14, y * spd));
      card.style.setProperty('--py', `${offset.toFixed(1)}px`);
    });
  }
}, { passive: true });

window.addEventListener('resize', () => requestAnimationFrame(syncAllSegThumbs));

/* Event delegation */
document.addEventListener('click', (e) => {
  const rippleTarget = e.target.closest('[data-ripple]');
  if (rippleTarget) spawnRipple(rippleTarget, e);

  if (e.target.closest('#rail-prev') || e.target.closest('#rail-next')) {
    const rail = document.getElementById('showcase-rail');
    if (rail) {
      const dir = e.target.closest('#rail-prev') ? -1 : 1;
      rail.scrollBy({ left: dir * 640, behavior: REDUCED() ? 'auto' : 'smooth' });
    }
    return;
  }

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

/* Keyboard shortcuts: 1-4 & Enter in quiz (native <button> handles card Enter/Space) */
document.addEventListener('keydown', (e) => {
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
