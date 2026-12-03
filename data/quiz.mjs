import { EXTRA_CORE_QUESTIONS } from './quiz-extra.mjs?v=20261203';

const T = (s, h, e) => [s, h, e];
const Q = (id, topic, prompt, options, answer, explain) => ({
  id, topic, prompt, options, answer, explain
});

export const QUIZ_TOPICS = [
  { id: 'all', label: T('全库随机', '全庫隨機', 'All topics') },
  { id: 'basics', label: T('基础与品鉴', '基礎與品鑑', 'Foundations') },
  { id: 'sparkling', label: T('香槟与起泡', '香檳與氣泡', 'Sparkling') },
  { id: 'grapes', label: T('葡萄品种', '葡萄品種', 'Grapes') },
  { id: 'regions', label: T('核心产区', '核心產區', 'Regions') },
  { id: 'labels', label: T('酒标与甜酒', '酒標與甜酒', 'Labels & Sweet') },
  { id: 'pairing', label: T('餐酒搭配', '餐酒搭配', 'Pairing') },
  { id: 'venues', label: T('酒单识别', '酒單識別', 'Wine list') }
];

export const STATIC_QUESTIONS = [
  /* ── 1. 基础与品鉴 (basics) ── */
  Q('b-red-skin', 'basics',
    T('红葡萄酒的颜色和单宁主要来自酿造中的哪一步？', '紅葡萄酒的顏色和單寧主要來自釀造中的哪一步？', 'Where do a red wine’s colour and tannins mainly come from?'),
    [
      T('红葡萄带皮浸渍发酵', '紅葡萄帶皮浸漬發酵', 'Fermenting red grapes with their skins'),
      T('去皮压榨清汁发酵', '去皮壓榨清汁發酵', 'Pressing juice off the skins before fermentation'),
      T('装瓶前加入食用色素', '裝瓶前加入食用色素', 'Adding natural colour before bottling'),
      T('低温冷冻浓缩', '低溫冷凍濃縮', 'Freezing grapes before pressing')
    ], 0,
    T('红葡萄果肉大多无色，色素与单宁都集中在果皮和葡萄籽中。', '紅葡萄果肉大多無色，色素與單寧都集中在果皮和葡萄籽中。', 'Grape pulp is mostly clear; colour and tannins are extracted from skins during maceration.')
  ),
  Q('b-white-skin', 'basics',
    T('白葡萄酒为什么几乎没有单宁涩感？', '白葡萄酒為什麼幾乎沒有單寧澀感？', 'Why do white wines typically have very little tannin?'),
    [
      T('发酵前通常先去皮压榨，不与果皮长期接触', '發酵前通常先去皮壓榨，不與果皮長期接觸', 'Juice is pressed off skins before fermentation'),
      T('白葡萄完全不含任何酚类物质', '白葡萄完全不含任何酚類物質', 'White grapes contain zero phenolic compounds'),
      T('白葡萄酒酒精度一律低于 8%', '白葡萄酒酒精度一律低於 8%', 'White wines are always under 8% ABV'),
      T('白葡萄酒不经过酵母发酵', '白葡萄酒不經過酵母發酵', 'White wines skip yeast fermentation')
    ], 0,
    T('绝大多数白葡萄酒采用去皮清汁发酵，因此口感以酸度、果香与清爽感为主。', '絕大多數白葡萄酒採用去皮清汁發酵，因此口感以酸度、果香與清爽感為主。', 'Pressing off the skins keeps tannin minimal so acidity and aroma lead.')
  ),
  Q('b-rose-make', 'basics',
    T('普罗旺斯等优质干型桃红葡萄酒的粉红色通常怎么来？', '普羅旺斯等優質乾型桃紅葡萄酒的粉紅色通常怎麼來？', 'How is the pale pink hue of dry Provence rosé typically made?'),
    [
      T('红葡萄轻柔压榨或极短时间浸皮', '紅葡萄輕柔壓榨或極短時間浸皮', 'Gentle pressing or brief skin contact with red grapes'),
      T('直接将干红与干白按 1:1 勾兑', '直接將乾紅與乾白按 1:1 勾兌', 'Blending finished dry red and white wine'),
      T('使用天生粉红色的葡萄品种', '使用天生粉紅色的葡萄品種', 'Using naturally pink grapes only'),
      T('在橡木桶中陈年褪色', '在橡木桶中陳年褪色', 'Fading red wine in oak barrels')
    ], 0,
    T('欧盟法规禁止静止桃红用红白酒直接勾兑（桃红香槟除外），主要靠短时间浸皮着色。', '歐盟法規禁止靜止桃紅用紅白酒直接勾兌（桃紅香檳除外），主要靠短時間浸皮著色。', 'EU rules prohibit blending still red and white for rosé; brief skin contact creates the hue.')
  ),
  Q('b-acidity-feel', 'basics',
    T('品酒时说的“酸度（Acidity）”在口腔里最直观的感受是什么？', '品酒時說的「酸度（Acidity）」在口腔裡最直觀的感受是什麼？', 'What is the clearest physical sign of high acidity in wine?'),
    [
      T('类似柠檬带来的两颊生津感', '類似檸檬帶來的兩頰生津感', 'Mouth-watering salivation like fresh lemon'),
      T('类似浓茶带来的牙龈干涩感', '類似濃茶帶來的牙齦乾澀感', 'A drying, gripping feel on the gums'),
      T('喉咙后部的温热灼烧感', '喉嚨後部的溫熱灼燒感', 'Warmth in the throat'),
      T('舌尖明显的糖浆黏稠感', '舌尖明顯的糖漿黏稠感', 'Syrupy coating on the tongue')
    ], 0,
    T('高酸度会让口腔迅速分泌唾液，带来清爽、解腻的活力。', '高酸度會讓口腔迅速分泌唾液，帶來清爽、解膩的活力。', 'Acidity triggers salivation and keeps wine crisp and food-friendly.')
  ),
  Q('b-tannin-feel', 'basics',
    T('品酒时说的“单宁（Tannin）”最像日常哪种饮品的口感？', '品酒時說的「單寧（Tannin）」最像日常哪種飲品的口感？', 'Which everyday drink sensation best mirrors tannin in red wine?'),
    [
      T('久泡浓红茶带来的收敛与干涩感', '久泡濃紅茶帶來的收斂與乾澀感', 'The drying astringency of strong brewed black tea'),
      T('鲜榨柠檬汁的酸爽感', '鮮榨檸檬汁的酸爽感', 'Freshly squeezed lemon juice'),
      T('苏打水的刺激气泡感', '梳打水的刺激氣泡感', 'Sparkling soda bubbles'),
      T('蜂蜜水的顺滑甜润感', '蜂蜜水的順滑甜潤感', 'Smooth honey water')
    ], 0,
    T('单宁不是味道而是触感，会在牙龈和舌面带来干涩、收敛的结构感。', '單寧不是味道而是觸感，會在牙齦和舌面帶來乾澀、收斂的結構感。', 'Tannin is a tactile sensation of grip and dryness on the gums and tongue.')
  ),
  Q('b-body-feel', 'basics',
    T('品酒中的“酒体（Body）”通常用什么生活体验来类比？', '品酒中的「酒體（Body）」通常用什麼生活體驗來類比？', 'What everyday comparison best explains “body” in wine?'),
    [
      T('脱脂牛奶、全脂牛奶与奶油在口中的轻重质感', '脫脂牛奶、全脂牛奶與忌廉在口中的輕重質感', 'Skim milk vs whole milk vs cream in mouthfeel'),
      T('酒液在杯中颜色的深浅', '酒液在杯中顏色的深淺', 'How dark the wine looks in the glass'),
      T('酒瓶玻璃的厚重程度', '酒瓶玻璃的厚重程度', 'How heavy the glass bottle feels'),
      T('酒款在酒单上的标价高低', '酒款在酒單上的標價高低', 'The price tier on a wine list')
    ], 0,
    T('酒体描述的是口中的重量与饱满度，由酒精度、残糖、萃取物与橡木桶共同决定，与品质高低无关。', '酒體描述的是口中的重量與飽滿度，由酒精度、殘糖、萃取物與橡木桶共同決定，與品質高低無關。', 'Body is perceived weight on the palate and does not equate to quality or price.')
  ),
  Q('b-dry-fruity', 'basics',
    T('一款闻起来充满熟桃子、热带水果香气的白葡萄酒，喝起来一定是甜的吗？', '一款聞起來充滿熟桃子、熱帶水果香氣的白葡萄酒，喝起來一定是甜的嗎？', 'If a white wine smells intensely of ripe peach and tropical fruit, must it taste sweet?'),
    [
      T('不一定，果香浓郁的酒完全可以是极干型', '不一定，果香濃郁的酒完全可以是極乾型', 'No — intensely fruity wines can still be completely dry'),
      T('一定是，果香越浓残糖越高', '一定是，果香越濃殘糖越高', 'Yes — stronger fruit aroma always means higher sugar'),
      T('只有红酒才存在干型与果香分离', '只有紅酒才存在乾型與果香分離', 'Only red wines can be fruity and dry'),
      T('只要是新世界白酒就一定是甜的', '只要是新世界白酒就一定是甜的', 'All New World whites are sweet')
    ], 0,
    T('干型（Dry）指发酵后残糖很低；成熟果香来自葡萄品种与气候，与甜度是两个独立维度。', '乾型（Dry）指發酵後殘糖很低；成熟果香來自葡萄品種與氣候，與甜度是兩個獨立維度。', 'Dryness means low residual sugar; fruitiness is aroma and completely separate.')
  ),
  Q('b-finish', 'basics',
    T('侍酒师常称赞一款名庄酒“余味（Finish）很长”，具体指什么？', '侍酒師常稱讚一款名莊酒「餘韻（Finish）很長」，具體指什麼？', 'When a sommelier praises a wine’s “long finish”, what are they describing?'),
    [
      T('咽下后令人愉悦的风味在口中持续的时间很长', '嚥下後令人愉悅的風味在口中持續的時間很長', 'How long pleasant flavours linger after swallowing'),
      T('酒款在橡木桶中陈年的年份很长', '酒款在橡木桶中陳年的年份很長', 'How many years it aged in oak'),
      T('开瓶后必须醒酒好几个小时', '開瓶後必須醒酒好幾個小時', 'How many hours it needs decanting'),
      T('气泡在杯中持续冒泡的时间', '氣泡在杯中持續冒泡的時間', 'How long bubbles last in the glass')
    ], 0,
    T('纯净且持久的余味是衡量高端葡萄酒品质与平衡度的重要标准。', '純淨且持久的餘韻是衡量高端葡萄酒品質與平衡度的重要標準。', 'A clean, lingering finish is a hallmark of high-quality wine.')
  ),
  Q('b-tasting-order', 'basics',
    T('WSET 与专业品鉴的标准四步顺序是什么？', 'WSET 與專業品鑑的標準四步順序是什麼？', 'What is the standard four-step professional wine tasting order?'),
    [
      T('观色 → 闻香 → 品尝 → 总结', '觀色 → 聞香 → 品嚐 → 總結', 'Appearance → Nose → Palate → Conclusion'),
      T('品尝 → 观色 → 闻香 → 醒酒', '品嚐 → 觀色 → 聞香 → 醒酒', 'Palate → Appearance → Nose → Decant'),
      T('闻香 → 加冰 → 品尝 → 观色', '聞香 → 加冰 → 品嚐 → 觀色', 'Nose → Chill → Palate → Appearance'),
      T('摇杯 → 一口咽下 → 看酒标', '搖杯 → 一口嚥下 → 看酒標', 'Swirl → Swallow → Read label')
    ], 0,
    T('先观色判断色泽与演进，再闻香捕捉层次，随后入口评估结构，最后综合判断平衡与余味。', '先觀色判斷色澤與演進，再聞香捕捉層次，隨後入口評估結構，最後綜合判斷平衡與餘韻。', 'Appearance, Nose, Palate, and Conclusion build a systematic assessment.')
  ),
  Q('b-rose-sweetness', 'basics',
    T('颜色粉嫩的桃红葡萄酒（Rosé）一定是甜酒吗？', '顏色粉嫩的桃紅葡萄酒（Rosé）一定是甜酒嗎？', 'Are pink-coloured rosé wines always sweet?'),
    [
      T('不是，高端餐厅与酒店酒单上的桃红大多是干型', '不是，高端餐廳與酒店酒單上的桃紅大多是乾型', 'No — most fine-dining rosés are crisp and dry'),
      T('是，桃红葡萄酒都含有很高残糖', '是，桃紅葡萄酒都含有很高殘糖', 'Yes — all rosés carry high residual sugar'),
      T('只有起泡桃红是干型', '只有氣泡桃紅是乾型', 'Only sparkling rosé can be dry'),
      T('颜色越浅代表越甜', '顏色越淺代表越甜', 'Paler pink always means sweeter')
    ], 0,
    T('颜色深浅与甜度无关，像普罗旺斯和里奥哈的经典桃红皆为清爽干型。', '顏色深淺與甜度無關，像普羅旺斯和里奧哈的經典桃紅皆為清爽乾型。', 'Colour does not dictate sweetness; Provence and Rioja rosés are typically dry.')
  ),
  Q('b-cool-warm-climate', 'basics',
    T('同样是葡萄，种在“冷凉产区”与“温暖产区”酿出的酒通常有什么区别？', '同樣是葡萄，種在「冷涼產區」與「溫暖產區」釀出的酒通常有什麼區別？', 'How do cool-climate wines generally differ from warm-climate wines?'),
    [
      T('冷凉产区酸度更高、酒体较轻；温暖产区果味更熟、酒精度更高', '冷涼產區酸度更高、酒體較輕；溫暖產區果味更熟、酒精度更高', 'Cool climates yield higher acidity and lighter body; warm climates riper fruit and higher ABV'),
      T('冷凉产区酒精度更高、果味更甜熟', '冷涼產區酒精度更高、果味更甜熟', 'Cool climates produce higher alcohol and jammy fruit'),
      T('温暖产区酸度尖锐且无法完全成熟', '溫暖產區酸度尖銳且無法完全成熟', 'Warm climates have sharper acidity'),
      T('气候对葡萄酒风格几乎没有影响', '氣候對葡萄酒風格幾乎沒有影響', 'Climate barely affects wine style')
    ], 0,
    T('阳光与热量促进糖分积累并消耗酸度，这是理解全球产区风格差异的第一把钥匙。', '陽光與熱量促進糖分積累並消耗酸度，這是理解全球產區風格差異的第一把鑰匙。', 'Heat increases sugar (potential alcohol) while lowering natural acidity.')
  ),
  Q('b-serving-temp', 'basics',
    T('关于不同类型葡萄酒的适饮温度，以下哪项最符合侍酒常识？', '關於不同類型葡萄酒的適飲溫度，以下哪項最符合侍酒常識？', 'Which serving temperature rule is standard sommelier practice?'),
    [
      T('起泡酒与清爽干白需充分冰镇（6–10 °C），饱满干红略微冰镇（16–18 °C）', '氣泡酒與清爽乾白需充分冰鎮（6–10 °C），飽滿乾紅略微冰鎮（16–18 °C）', 'Chill sparkling and crisp whites (6–10 °C); serve full reds cool (16–18 °C)'),
      T('干红越暖越好，30 °C 最能释放香气', '乾紅越暖越好，30 °C 最能釋放香氣', 'Serve reds warm at 30 °C'),
      T('所有葡萄酒都应放在 0 °C 冰柜里喝', '所有葡萄酒都應放在 0 °C 冰櫃裡喝', 'Serve all wines near 0 °C'),
      T('白葡萄酒和红葡萄酒饮用温度完全相同', '白葡萄酒和紅葡萄酒飲用溫度完全相同', 'Whites and reds share the exact same temperature')
    ], 0,
    T('现代室内“室温”往往在 24–26 °C，对红酒偏高，稍微降温至 16–18 °C 口感会更紧致优雅。', '現代室內「室溫」往往在 24–26 °C，對紅酒偏高，稍微降溫至 16–18 °C 口感會更緊緻優雅。', 'Modern room temperature is too warm for reds; 16–18 °C keeps alcohol in check.')
  ),

  /* ── 2. 香槟与起泡酒 (sparkling) ── */
  Q('s-champagne-rule', 'sparkling',
    T('所有带气泡的葡萄酒都可以叫香槟（Champagne）吗？', '所有帶氣泡的葡萄酒都可以叫香檳（Champagne）嗎？', 'Can every sparkling wine legally be called Champagne?'),
    [
      T('不能，只有法国香槟产区按法定规范酿造的起泡酒才能叫香槟', '不能，只有法國香檳產區按法定規範釀造的起泡酒才能叫香檳', 'No — only sparkling wine made under French Champagne appellation rules'),
      T('可以，只要使用瓶中二次发酵就能叫香槟', '可以，只要使用瓶中二次發酵就能叫香檳', 'Yes, any bottle-fermented sparkling wine qualifies'),
      T('可以，只要在法国境内生产就能叫香槟', '可以，只要在法國境內生產就能叫香檳', 'Yes, any French sparkling wine qualifies'),
      T('可以，只要用霞多丽酿造的起泡酒都叫香槟', '可以，只要用霞多麗釀造的起泡酒都叫香檳', 'Yes, any Chardonnay sparkling wine qualifies')
    ], 0,
    T('香槟是受原产地法律严格保护的产区名，意大利 Prosecco、西班牙 Cava 都是起泡酒但不是香槟。', '香檳是受原產地法律嚴格保護的產區名，意大利 Prosecco、西班牙 Cava 都是氣泡酒但不是香檳。', 'Champagne is a legally protected region; Prosecco and Cava are distinct sparkling styles.')
  ),
  Q('s-champagne-grapes', 'sparkling',
    T('香槟最经典、最核心的三大法定葡萄品种是什么？', '香檳最經典、最核心的三大法定葡萄品種是什麼？', 'What are the three classic grape varieties of Champagne?'),
    [
      T('霞多丽、黑皮诺、莫尼耶', '霞多麗、黑皮諾、莫尼耶', 'Chardonnay, Pinot Noir, Meunier'),
      T('赤霞珠、梅洛、长相思', '赤霞珠、梅洛、長相思', 'Cabernet Sauvignon, Merlot, Sauvignon Blanc'),
      T('雷司令、西拉、歌海娜', '雷司令、西拉、歌海娜', 'Riesling, Syrah, Grenache'),
      T('歌蕾拉、桑娇维塞、内比奥罗', '歌蕾拉、桑嬌維塞、內比奧羅', 'Glera, Sangiovese, Nebbiolo')
    ], 0,
    T('霞多丽贡献酸度与精细感，黑皮诺赋予骨架结构，莫尼耶带来圆润果香。', '霞多麗貢獻酸度與精細感，黑皮諾賦予骨架結構，莫尼耶帶來圓潤果香。', 'Chardonnay gives elegance, Pinot Noir structure, and Meunier approachable fruit.')
  ),
  Q('s-traditional-vs-tank', 'sparkling',
    T('香槟与意大利 Prosecco 在起泡工艺上的核心区别是什么？', '香檳與意大利 Prosecco 在氣泡工藝上的核心區別是什麼？', 'What is the main production difference between Champagne and Prosecco?'),
    [
      T('香槟在瓶中二次发酵并带酒泥陈年；Prosecco 多在密闭大罐中二次发酵', '香檳在瓶中二次發酵並帶酒泥陳年；Prosecco 多在密閉大缸中二次發酵', 'Champagne ferments in bottle on lees; Prosecco ferments in a sealed tank'),
      T('香槟是人工充气；Prosecco 是自然发酵', '香檳是人工充氣；Prosecco 是自然發酵', 'Champagne is carbonated; Prosecco is natural'),
      T('两者工艺完全相同，只是国家不同', '兩者工藝完全相同，只是國家不同', 'Identical method, different countries'),
      T('Prosecco 必须在新橡木桶中二次发酵', 'Prosecco 必須在新橡木桶中二次發酵', 'Prosecco ferments in new oak')
    ], 0,
    T('瓶中二次发酵带酒泥陈年造就香槟的烤面包、坚果香；罐中法则保留 Prosecco 新鲜清爽的青苹果与白花香。', '瓶中二次發酵帶酒泥陳年造就香檳的烤麵包、堅果香；缸中法則保留 Prosecco 新鮮清爽的青蘋果與白花香。', 'Bottle lees ageing gives Champagne brioche notes; tank method keeps Prosecco fresh and fruity.')
  ),
  Q('s-extra-dry-vs-brut', 'sparkling',
    T('酒单上香槟标注 Brut 和 Extra Dry，哪一个喝起来更甜？', '酒單上香檳標註 Brut 和 Extra Dry，哪一個喝起來更甜？', 'Which Champagne sweetness level is sweeter: Brut or Extra Dry?'),
    [
      T('Extra Dry 更甜（12–17 g/L）', 'Extra Dry 更甜（12–17 g/L）', 'Extra Dry (12–17 g/L)'),
      T('Brut 更甜（12–17 g/L）', 'Brut 更甜（12–17 g/L）', 'Brut (12–17 g/L)'),
      T('两者完全一样干', '兩者完全一樣乾', 'Both are equally dry'),
      T('Extra Dry 一点糖都不含', 'Extra Dry 一點糖都不含', 'Extra Dry contains zero sugar')
    ], 0,
    T('Brut 残糖为 0–12 g/L，Extra Dry 为 12–17 g/L；Extra Dry 这个名字最容易误导初学者。', 'Brut 殘糖為 0–12 g/L，Extra Dry 為 12–17 g/L；Extra Dry 這個名字最容易誤導初學者。', 'Brut sits below 12 g/L while Extra Dry is 12–17 g/L — a classic naming trap.')
  ),
  Q('s-brut-nature', 'sparkling',
    T('香槟残糖分级中，代表“零补糖、自然极干”的术语是什么？', '香檳殘糖分級中，代表「零補糖、自然極乾」的術語是什麼？', 'Which term indicates zero added dosage and the driest Champagne style?'),
    [
      T('Brut Nature（0–3 g/L）', 'Brut Nature（0–3 g/L）', 'Brut Nature (0–3 g/L)'),
      T('Demi-Sec（32–50 g/L）', 'Demi-Sec（32–50 g/L）', 'Demi-Sec (32–50 g/L)'),
      T('Extra Dry（12–17 g/L）', 'Extra Dry（12–17 g/L）', 'Extra Dry (12–17 g/L)'),
      T('Doux（>50 g/L）', 'Doux（>50 g/L）', 'Doux (>50 g/L)')
    ], 0,
    T('从干到甜依次为：Brut Nature → Extra Brut → Brut → Extra Dry → Sec → Demi-Sec → Doux。', '從乾到甜依次為：Brut Nature → Extra Brut → Brut → Extra Dry → Sec → Demi-Sec → Doux。', 'Order from driest to sweetest: Brut Nature, Extra Brut, Brut, Extra Dry, Sec, Demi-Sec, Doux.')
  ),
  Q('s-bdb', 'sparkling',
    T('香槟酒标上写着 Blanc de Blancs（白中白），代表什么意思？', '香檳酒標上寫著 Blanc de Blancs（白中白），代表什麼意思？', 'What does Blanc de Blancs mean on a Champagne label?'),
    [
      T('100% 用白葡萄（香槟中即霞多丽）酿造的白香槟', '100% 用白葡萄（香檳中即霞多麗）釀造的白香檳', 'White Champagne made 100% from white grapes (Chardonnay)'),
      T('不带任何气泡的静止白葡萄酒', '不帶任何氣泡的靜止白葡萄酒', 'Still white wine without bubbles'),
      T('只用红葡萄酿造的白香槟', '只用紅葡萄釀造的白香檳', 'White Champagne made from red grapes'),
      T('必须经过新橡木桶发酵的甜型香槟', '必須經過新橡木桶發酵的甜型香檳', 'Sweet oak-fermented Champagne')
    ], 0,
    T('白中白香槟以清冽细腻、白垩矿感和高酸著称，非常受顶级酒店酒单青睐。', '白中白香檳以清冽細膩、白堊礦感和高酸著稱，非常受頂級酒店酒單青睞。', 'Blanc de Blancs is prized for linear acidity, chalky minerality, and finesse.')
  ),
  Q('s-bdn', 'sparkling',
    T('香槟酒标上的 Blanc de Noirs（黑中白）是用什么葡萄酿造的？', '香檳酒標上的 Blanc de Noirs（黑中白）是用什麼葡萄釀造的？', 'What grapes are used to make Blanc de Noirs Champagne?'),
    [
      T('黑皮诺或莫尼耶等红葡萄轻压不浸皮酿成的白香槟', '黑皮諾或莫尼耶等紅葡萄輕壓不浸皮釀成的白香檳', 'Dark grapes (Pinot Noir / Meunier) pressed gently into white wine'),
      T('100% 霞多丽白葡萄', '100% 霞多麗白葡萄', '100% Chardonnay'),
      T('赤霞珠与梅洛混酿红起泡酒', '赤霞珠與梅洛混釀紅氣泡酒', 'Red sparkling blend of Cabernet and Merlot'),
      T('晒干后的黑葡萄干', '曬乾後的黑提子乾', 'Dried black raisins')
    ], 0,
    T('红葡萄果肉是清澈的，迅速轻压去除果皮即可酿出酒体更饱满浓郁的白色香槟。', '紅葡萄果肉是清澈的，迅速輕壓去除果皮即可釀出酒體更飽滿濃郁的白色香檳。', 'Gentle pressing avoids skin pigment, yielding richer, fuller-bodied white Champagne.')
  ),
  Q('s-cava', 'sparkling',
    T('西班牙著名的起泡酒 Cava（卡瓦）通常采用什么工艺酿造？', '西班牙著名的氣泡酒 Cava（卡瓦）通常採用什麼工藝釀造？', 'Which method is used to make Spanish Cava?'),
    [
      T('与香槟相同的传统瓶中二次发酵法', '與香檳相同的傳統瓶中二次發酵法', 'The traditional bottle-fermentation method'),
      T('直接往静止白酒里打二氧化碳', '直接往靜止白酒裡打二氧化碳', 'Direct carbonation injection'),
      T('像 Prosecco 一样的密闭大罐法', '像 Prosecco 一樣的密閉大缸法', 'Sealed-tank Charmat method'),
      T('蒸馏后再勾兑气泡水', '蒸餾後再勾兌氣泡水', 'Distillation blended with soda')
    ], 0,
    T('Cava 采用传统法酿造，往往带有柑橘、苹果与一定酵母坚果香气，性价比极高。', 'Cava 採用傳統法釀造，往往帶有柑橘、蘋果與一定酵母堅果香氣，性價比極高。', 'Cava uses traditional bottle fermentation, delivering yeast complexity at great value.')
  ),
  Q('s-moscato', 'sparkling',
    T('在酒单上看到意大利 Moscato d’Asti，它通常是什么风格？', '在酒單上看到意大利 Moscato d’Asti，它通常是什麼風格？', 'What style is Italy’s Moscato d’Asti?'),
    [
      T('甜润、低酒精度（约 5.5%）、微起泡、充满蜜桃与花香', '甜潤、低酒精度（約 5.5%）、微氣泡、充滿蜜桃與花香', 'Sweet, low-alcohol (~5.5% ABV), lightly sparkling, floral peach'),
      T('极干、高酸、烤面包香气浓郁', '極乾、高酸、烤麵包香氣濃郁', 'Bone-dry, high-acid, brioche-heavy'),
      T('15% 酒精度、高单宁干红', '15% 酒精度、高單寧乾紅', '15% ABV tannic dry red'),
      T('无气泡的浓郁橡木桶干白', '無氣泡的濃郁橡木桶乾白', 'Still oaked full-bodied white')
    ], 0,
    T('莫斯卡托通过低温中止发酵保留天然果甜与低酒精度，极易入口，适合搭甜点或作轻松开胃酒。', '莫斯卡托通過低溫中止發酵保留天然果甜與低酒精度，極易入口，適合搭甜品或作輕鬆開胃酒。', 'Arrested cool fermentation keeps alcohol low and floral peach sweetness bright.')
  ),
  Q('s-lees-brioche', 'sparkling',
    T('香槟里迷人的烤面包、饼干和烤榛子风味是怎么产生的？', '香檳裡迷人的烤麵包、餅乾和烤榛子風味是怎麼產生的？', 'What creates the brioche, biscuit, and toasted nut notes in Champagne?'),
    [
      T('瓶中带酵母酒泥长期陈年（酵母自溶）', '瓶中帶酵母酒泥長期陳年（酵母自溶）', 'Ageing in bottle on dead yeast lees (autolysis)'),
      T('在发酵罐里加入了烤吐司香料', '在發酵缸裡加入了烤多士香料', 'Adding toasted bread flavouring'),
      T('葡萄本身天生带有面包味', '葡萄本身天生帶有麵包味', 'Natural bread aroma inside grape skins'),
      T('高温加热杀菌产生焦味', '高溫加熱殺菌產生焦味', 'High-heat pasteurisation')
    ], 0,
    T('瓶中二次发酵结束后，酵母与酒液长期接触自溶，陈年越久（如年份香槟、P2），烘焙复杂度越深。', '瓶中二次發酵結束後，酵母與酒液長期接觸自溶，陳年越久（如年份香檳、P2），烘焙複雜度越深。', 'Long lees contact builds creamy mousse and toasted brioche depth.')
  ),
  Q('s-franciacorta', 'sparkling',
    T('高端酒店酒廊常见的意大利 Franciacorta DOCG 属于哪一类酒？', '高端酒店酒廊常見的意大利 Franciacorta DOCG 屬於哪一類酒？', 'What kind of wine is Italy’s Franciacorta DOCG?'),
    [
      T('采用传统瓶中二次发酵的高品质意大利起泡酒', '採用傳統瓶中二次發酵的高品質意大利氣泡酒', 'Traditional-method bottle-fermented Italian sparkling wine'),
      T('托斯卡纳高单宁干红', '托斯卡納高單寧乾紅', 'Tannic Tuscan dry red'),
      T('意大利南部加强型甜酒', '意大利南部加強型甜酒', 'Southern Italian fortified sweet wine'),
      T('廉价罐中法甜起泡酒', '廉價缸中法甜氣泡酒', 'Sweet tank-method sparkling')
    ], 0,
    T('弗朗齐亚科塔常被称为“意大利香槟”，以霞多丽和黑皮诺按传统法精酿。', '弗朗齊亞科塔常被稱為「意大利香檳」，以霞多麗和黑皮諾按傳統法精釀。', 'Franciacorta uses Champagne grapes and bottle fermentation in Lombardy.')
  ),

  /* ── 3. 葡萄品种 (grapes) ── */
  Q('g-chardonnay-oak', 'grapes',
    T('为什么同为霞多丽（Chardonnay），夏布利喝起来清冽像柠檬，而纳帕谷或默尔索常有黄油烤面包感？', '為什麼同為霞多麗（Chardonnay），夏布利喝起來清冽像檸檬，而納帕谷或默爾索常有牛油烤麵包感？', 'Why can Chardonnay taste crisp and citrusy in Chablis yet buttery and toasty in Napa or Meursault?'),
    [
      T('气候温度、是否使用橡木桶与苹果酸乳酸发酵（MLF）造就了风格分化', '氣候溫度、是否使用橡木桶與蘋果酸乳酸發酵（MLF）造就了風格分化', 'Climate, oak ageing, and malolactic fermentation shape the style'),
      T('其实它们是完全不同的两种葡萄', '其實它們是完全不同的兩種葡萄', 'They are actually two unrelated grape species'),
      T('纳帕谷霞多丽在装瓶前添加了淡奶油', '納帕谷霞多麗在裝瓶前添加了淡忌廉', 'Cream is added before bottling in Napa'),
      T('夏布利使用的是未成熟的红葡萄', '夏布利使用的是未成熟的紅葡萄', 'Chablis uses unripe red grapes')
    ], 0,
    T('霞多丽是极佳的“酿酒师画布”，无桶冷凉型清爽矿感，桶陈加 MLF 则圆润饱满。', '霞多麗是極佳的「釀酒師畫布」，無桶冷涼型清爽礦感，桶陳加 MLF 則圓潤飽滿。', 'Chardonnay reflects climate and winemaking choices more dramatically than almost any white grape.')
  ),
  Q('g-sauvignon-blanc', 'grapes',
    T('百香果、青柠与鲜切青草香气，外加清爽高酸，最典型地指向哪种白葡萄？', '熱情果、青檸與鮮切青草香氣，外加清爽高酸，最典型地指向哪種白葡萄？', 'Passionfruit, lime, cut grass, and zesty acidity point most clearly to which grape?'),
    [
      T('长相思（Sauvignon Blanc）', '長相思（Sauvignon Blanc）', 'Sauvignon Blanc'),
      T('霞多丽（Chardonnay）', '霞多麗（Chardonnay）', 'Chardonnay'),
      T('维欧尼（Viognier）', '維歐尼（Viognier）', 'Viognier'),
      T('灰皮诺（Pinot Gris）', '灰皮諾（Pinot Gris）', 'Pinot Gris')
    ], 0,
    T('新西兰马尔堡与法国卢瓦尔河桑塞尔是长相思的两大世界标杆。', '紐西蘭馬爾堡與法國盧瓦爾河桑塞爾是長相思的兩大世界標杆。', 'Marlborough and Sancerre are the two global benchmarks for Sauvignon Blanc.')
  ),
  Q('g-riesling-sweet', 'grapes',
    T('关于雷司令（Riesling），以下哪句判断最准确？', '關於雷司令（Riesling），以下哪句判斷最準確？', 'Which statement about Riesling is most accurate?'),
    [
      T('酸度鲜明，既可以酿成极干型（如澳洲伊顿谷、阿尔萨斯），也可酿成半甜或贵腐甜酒', '酸度鮮明，既可以釀成極乾型（如澳洲伊頓谷、阿爾薩斯），也可釀成半甜或貴腐甜酒', 'High-acid and versatile: ranges from bone-dry to off-dry and luscious sweet'),
      T('雷司令全部都是高糖度甜白', '雷司令全部都是高糖度甜白', 'All Riesling is sweet'),
      T('雷司令是一种低酸、厚重的红葡萄', '雷司令是一種低酸、厚重的紅葡萄', 'Riesling is a low-acid red grape'),
      T('雷司令只能用来酿造起泡酒', '雷司令只能用來釀造氣泡酒', 'Riesling is only for sparkling wine')
    ], 0,
    T('不能单凭“雷司令”三个字断定它是甜的，必须结合产区或酒标 Dry/Trocken 标识判断。', '不能單憑「雷司令」三個字斷定它是甜的，必須結合產區或酒標 Dry/Trocken 標識判斷。', 'Never assume Riesling is sweet without checking region or dryness cues.')
  ),
  Q('g-gewurz', 'grapes',
    T('荔枝、玫瑰花瓣与浓郁辛香最典型地对应哪种芳香型白葡萄？', '荔枝、玫瑰花瓣與濃郁辛香最典型地對應哪種芳香型白葡萄？', 'Lychee, rose petal, and sweet spice are signatures of which white grape?'),
    [
      T('琼瑶浆（Gewürztraminer）', '瓊瑤漿（Gewürztraminer）', 'Gewürztraminer'),
      T('长相思（Sauvignon Blanc）', '長相思（Sauvignon Blanc）', 'Sauvignon Blanc'),
      T('灰皮诺（Pinot Gris）', '灰皮諾（Pinot Gris）', 'Pinot Gris'),
      T('赛美蓉（Sémillon）', '賽美蓉（Sémillon）', 'Sémillon')
    ], 0,
    T('法国阿尔萨斯的琼瑶浆辨识度极高，酒体较丰腴，配微辣亚洲菜非常出彩。', '法國阿爾薩斯的瓊瑤漿辨識度極高，酒體較豐腴，配微辣亞洲菜非常出彩。', 'Alsace Gewürztraminer is famously aromatic and pairs well with spiced Asian dishes.')
  ),
  Q('g-pinot-noir', 'grapes',
    T('颜色通常较浅、单宁柔和、酸度活泼、带有红樱桃与草莓香气的经典红葡萄是？', '顏色通常較淺、單寧柔和、酸度活潑、帶有紅車厘子與士多啤梨香氣的經典紅葡萄是？', 'Which red grape is known for pale colour, soft tannins, high acidity, and red cherry notes?'),
    [
      T('黑皮诺（Pinot Noir）', '黑皮諾（Pinot Noir）', 'Pinot Noir'),
      T('赤霞珠（Cabernet Sauvignon）', '赤霞珠（Cabernet Sauvignon）', 'Cabernet Sauvignon'),
      T('西拉（Syrah）', '西拉（Syrah）', 'Syrah'),
      T('马尔贝克（Malbec）', '馬爾貝克（Malbec）', 'Malbec')
    ], 0,
    T('黑皮诺果皮薄，是勃艮第红酒与香槟的核心，风格优雅细腻，适合偏轻盈的菜肴。', '黑皮諾果皮薄，是勃艮第紅酒與香檳的核心，風格優雅細膩，適合偏輕盈的菜餚。', 'Thin-skinned Pinot Noir drives Burgundy reds and yields silky, aromatic wines.')
  ),
  Q('g-cabernet', 'grapes',
    T('黑加仑、雪松、铅笔芯香气，外加高单宁与饱满酒体，最典型地指向哪种红葡萄？', '黑加侖、雪松、鉛筆芯香氣，外加高單寧與飽滿酒體，最典型地指向哪種紅葡萄？', 'Blackcurrant, cedar, graphite, firm tannins, and full body point to which grape?'),
    [
      T('赤霞珠（Cabernet Sauvignon）', '赤霞珠（Cabernet Sauvignon）', 'Cabernet Sauvignon'),
      T('黑皮诺（Pinot Noir）', '黑皮諾（Pinot Noir）', 'Pinot Noir'),
      T('佳美（Gamay）', '佳美（Gamay）', 'Gamay'),
      T('歌海娜（Grenache）', '歌海娜（Grenache）', 'Grenache')
    ], 0,
    T('赤霞珠果皮厚、单宁骨架强，是波尔多左岸与纳帕谷顶级红酒的绝对主力。', '赤霞珠果皮厚、單寧骨架強，是波爾多左岸與納帕谷頂級紅酒的絕對主力。', 'Thick-skinned Cabernet Sauvignon anchors Left Bank Bordeaux and Napa Valley.')
  ),
  Q('g-merlot', 'grapes',
    T('与赤霞珠相比，梅洛（Merlot）通常呈现怎样的口感特点？', '與赤霞珠相比，梅洛（Merlot）通常呈現怎樣的口感特點？', 'Compared with Cabernet Sauvignon, how does Merlot generally taste?'),
    [
      T('单宁更柔和顺滑，多熟黑李与巧克力果香，更易早饮', '單寧更柔和順滑，多熟黑李與朱古力果香，更易早飲', 'Softer tannins, plush plum and cocoa notes, more approachable young'),
      T('单宁更尖锐干涩、颜色极浅', '單寧更尖銳乾澀、顏色極淺', 'Harsher tannins and very pale hue'),
      T('只能用来酿造白葡萄酒', '只能用來釀造白葡萄酒', 'Used only for white wine'),
      T('酸度比雷司令还高', '酸度比雷司令還高', 'Higher acidity than Riesling')
    ], 0,
    T('波尔多混酿常把梅洛与赤霞珠搭档，用梅洛的柔顺果肉填补赤霞珠的硬朗骨架。', '波爾多混釀常把梅洛與赤霞珠搭檔，用梅洛的柔順果肉填補赤霞珠的硬朗骨架。', 'Bordeaux blends pair Merlot’s plushness with Cabernet’s structured backbone.')
  ),
  Q('g-syrah', 'grapes',
    T('酒标上的 Syrah（法国北罗讷）与 Shiraz（澳大利亚）其实是？', '酒標上的 Syrah（法國北羅納）與 Shiraz（澳洲）其實是？', 'What is the relationship between French Syrah and Australian Shiraz?'),
    [
      T('完全相同的同一个葡萄品种，常见黑莓与黑胡椒风味', '完全相同的同一個葡萄品種，常見黑莓與黑胡椒風味', 'The exact same grape variety, showing blackberry and black pepper'),
      T('一个是红葡萄，一个是白葡萄', '一個是紅葡萄，一個是白葡萄', 'One is red and the other is white'),
      T('完全无关的两种葡萄', '完全無關的兩種葡萄', 'Two unrelated varieties'),
      T('Shiraz 指的是加强型甜酒', 'Shiraz 指的是加強型甜酒', 'Shiraz refers to fortified sweet wine')
    ], 0,
    T('同种异名；冷凉北罗讷偏胡椒咸鲜，温暖澳洲巴罗萨则偏熟黑莓果酱与甜美橡木香。', '同種異名；冷涼北羅納偏胡椒鹹鮮，溫暖澳洲巴羅薩則偏熟黑莓果醬與甜美橡木香。', 'Same grape: savoury pepper in Northern Rhône, lush ripe blackberry in Australia.')
  ),
  Q('g-nebbiolo', 'grapes',
    T('“干玫瑰花瓣、红樱桃、焦油”，颜色偏浅却拥有极高酸度与强劲单宁，这是哪一种意大利名贵红葡萄？', '「乾玫瑰花瓣、紅車厘子、焦油」，顏色偏淺卻擁有極高酸度與強勁單寧，這是哪一種意大利名貴紅葡萄？', 'Pale in colour yet fiercely high in acid and tannin with rose and tar notes — which Italian grape?'),
    [
      T('内比奥罗（Nebbiolo，酿造 Barolo 与 Barbaresco）', '內比奧羅（Nebbiolo，釀造 Barolo 與 Barbaresco）', 'Nebbiolo (Barolo & Barbaresco)'),
      T('桑娇维塞（Sangiovese）', '桑嬌維塞（Sangiovese）', 'Sangiovese'),
      T('梅洛（Merlot）', '梅洛（Merlot）', 'Merlot'),
      T('马尔贝克（Malbec）', '馬爾貝克（Malbec）', 'Malbec')
    ], 0,
    T('内比奥罗是皮埃蒙特的王者，颜色虽浅但陈年潜力极强，与阿尔巴白松露是天作之合。', '內比奧羅是皮埃蒙特的王者，顏色雖淺但陳年潛力極強，與阿爾巴白松露是天作之合。', 'Nebbiolo drives Barolo and Barbaresco — deceptive pale colour, towering structure.')
  ),
  Q('g-sangiovese', 'grapes',
    T('意大利托斯卡纳基安蒂（Chianti）与布鲁奈罗（Brunello）的核心葡萄品种是什么？', '意大利托斯卡納基安蒂（Chianti）與布魯奈羅（Brunello）的核心葡萄品種是什麼？', 'Which grape anchors Tuscany’s Chianti and Brunello di Montalcino?'),
    [
      T('桑娇维塞（Sangiovese）', '桑嬌維塞（Sangiovese）', 'Sangiovese'),
      T('内比奥罗（Nebbiolo）', '內比奧羅（Nebbiolo）', 'Nebbiolo'),
      T('丹魄（Tempranillo）', '丹魄（Tempranillo）', 'Tempranillo'),
      T('科维纳（Corvina）', '科維納（Corvina）', 'Corvina')
    ], 0,
    T('桑娇维塞以明快的酸樱桃、草本气息与高酸闻名，配番茄意面和意式肉酱绝佳。', '桑嬌維塞以明快的酸車厘子、草本氣息與高酸聞名，配番茄意粉和意式肉醬絕佳。', 'Sangiovese brings sour cherry and crisp acidity that match tomato-based Italian cuisine.')
  ),
  Q('g-malbec', 'grapes',
    T('阿根廷门多萨（Mendoza）高海拔产区最著名的招牌红葡萄是什么？', '阿根廷門多薩（Mendoza）高海拔產區最著名的招牌紅葡萄是什麼？', 'Which red grape is the signature of Argentina’s high-altitude Mendoza region?'),
    [
      T('马尔贝克（Malbec）', '馬爾貝克（Malbec）', 'Malbec'),
      T('佳美娜（Carmenère）', '佳美娜（Carmenère）', 'Carmenère'),
      T('黑皮诺（Pinot Noir）', '黑皮諾（Pinot Noir）', 'Pinot Noir'),
      T('丹魄（Tempranillo）', '丹魄（Tempranillo）', 'Tempranillo')
    ], 0,
    T('门多萨马尔贝克色泽深紫，带黑李、紫罗兰与柔和单宁，是炭烤牛排的经典拍档。', '門多薩馬爾貝克色澤深紫，帶黑李、紫羅蘭與柔和單寧，是炭烤牛扒的經典拍檔。', 'Mendoza Malbec delivers deep purple fruit, violet aromatics, and steak-friendly tannins.')
  ),
  Q('g-tempranillo', 'grapes',
    T('西班牙里奥哈（Rioja）与杜埃罗河岸最核心的红葡萄品种是什么？', '西班牙里奧哈（Rioja）與杜埃羅河岸最核心的紅葡萄品種是什麼？', 'Which red grape anchors Spain’s Rioja and Ribera del Duero?'),
    [
      T('丹魄（Tempranillo）', '丹魄（Tempranillo）', 'Tempranillo'),
      T('歌海娜（Grenache）', '歌海娜（Grenache）', 'Grenache'),
      T('马尔贝克（Malbec）', '馬爾貝克（Malbec）', 'Malbec'),
      T('桑娇维塞（Sangiovese）', '桑嬌維塞（Sangiovese）', 'Sangiovese')
    ], 0,
    T('丹魄经橡木桶陈年后会发展出迷人的红樱桃、香草、皮革与烟草风味。', '丹魄經橡木桶陳年後會發展出迷人的紅車厘子、雲呢拿、皮革與煙草風味。', 'Oak-aged Tempranillo develops classic cherry, vanilla, leather, and tobacco notes.')
  ),
  Q('g-carmenere', 'grapes',
    T('智利最具辨识度的特色红葡萄品种，常带黑李子与微微青椒香料气息的是？', '智利最具辨識度的特色紅葡萄品種，常帶黑李子與微微青椒香料氣息的是？', 'Which signature Chilean red grape is known for black plum and subtle roasted pepper spice?'),
    [
      T('佳美娜（Carmenère）', '佳美娜（Carmenère）', 'Carmenère'),
      T('内比奥罗（Nebbiolo）', '內比奧羅（Nebbiolo）', 'Nebbiolo'),
      T('雷司令（Riesling）', '雷司令（Riesling）', 'Riesling'),
      T('设拉子（Shiraz）', '設拉子（Shiraz）', 'Shiraz')
    ], 0,
    T('佳美娜原产波尔多，如今在智利空加瓜谷等产区重获新生，成为智利标志性品种。', '佳美娜原產波爾多，如今在智利空加瓜谷等產區重獲新生，成為智利標誌性品種。', 'Originally from Bordeaux, Carmenère thrives in Chile’s Colchagua and Maipo valleys.')
  ),

  /* ── 4. 核心产区 (regions) ── */
  Q('r-bordeaux-banks', 'regions',
    T('法国波尔多左岸与右岸红酒最经典的主导葡萄区别是什么？', '法國波爾多左岸與右岸紅酒最經典的主導葡萄區別是什麼？', 'What is the classic grape split between Bordeaux’s Left Bank and Right Bank?'),
    [
      T('左岸以赤霞珠为主，右岸以梅洛为主', '左岸以赤霞珠為主，右岸以梅洛為主', 'Left Bank is Cabernet Sauvignon-led; Right Bank is Merlot-led'),
      T('左岸以黑皮诺为主，右岸以霞多丽为主', '左岸以黑皮諾為主，右岸以霞多麗為主', 'Left Bank Pinot Noir; Right Bank Chardonnay'),
      T('左岸全酿白酒，右岸全酿红酒', '左岸全釀白酒，右岸全釀紅酒', 'Left Bank only whites; Right Bank only reds'),
      T('两岸都强制 100% 单一品种不许混酿', '兩岸都強制 100% 單一品種不許混釀', 'Blending is banned on both banks')
    ], 0,
    T('左岸（波雅克、玛歌、圣朱利安）砾石土利于赤霞珠；右岸（波美侯、圣爱美浓）黏土更适合梅洛。', '左岸（波雅克、瑪歌、聖朱利安）礫石土利於赤霞珠；右岸（波美侯、聖愛美濃）黏土更適合梅洛。', 'Gravelly Left Bank favours Cabernet; clay-rich Right Bank favours Merlot.')
  ),
  Q('r-burgundy-grapes', 'regions',
    T('在餐厅看到法国勃艮第（Burgundy）红酒和白酒，酒标通常不写品种，它们默认分别是什么葡萄？', '在餐廳看到法國勃艮第（Burgundy）紅酒和白酒，酒標通常不寫品種，它們默認分別是什麼葡萄？', 'When a Burgundy bottle omits the grape name, which grapes do Red and White Burgundy default to?'),
    [
      T('红酒是黑皮诺，白酒是霞多丽', '紅酒是黑皮諾，白酒是霞多麗', 'Pinot Noir for red; Chardonnay for white'),
      T('红酒是赤霞珠，白酒是长相思', '紅酒是赤霞珠，白酒是長相思', 'Cabernet for red; Sauvignon Blanc for white'),
      T('红酒是西拉，白酒是雷司令', '紅酒是西拉，白酒是雷司令', 'Syrah for red; Riesling for white'),
      T('红酒是梅洛，白酒是灰皮诺', '紅酒是梅洛，白酒是灰皮諾', 'Merlot for red; Pinot Gris for white')
    ], 0,
    T('记住“勃艮第红黑皮诺、白霞多丽”，就能瞬间看懂默尔索、夏布利、普里尼、夜丘等一大批高端酒标。', '記住「勃艮第紅黑皮諾、白霞多麗」，就能瞬間看懂默爾索、夏布利、普里尼、夜丘等一大批高端酒標。', 'Knowing Burgundy = Pinot Noir (red) & Chardonnay (white) unlocks hundreds of French labels.')
  ),
  Q('r-bordeaux-vs-burgundy', 'regions',
    T('波尔多与勃艮第在分级理念上最核心的区别是什么？', '波爾多與勃艮第在分級理念上最核心的區別是什麼？', 'What is the core difference between Bordeaux and Burgundy classifications?'),
    [
      T('波尔多 1855 分级归属“酒庄”；勃艮第分级归属“葡萄园地块”', '波爾多 1855 分級歸屬「酒莊」；勃艮第分級歸屬「葡萄園地塊」', 'Bordeaux classifies estates (Châteaux); Burgundy classifies vineyard parcels'),
      T('波尔多只酿单一品种；勃艮第主打多品种混酿', '波爾多只釀單一品種；勃艮第主打多品種混釀', 'Bordeaux is single-varietal; Burgundy is blended'),
      T('两者都按酒瓶价格高低每年重排等级', '兩者都按酒瓶價格高低每年重排等級', 'Both re-rank annually by retail price'),
      T('勃艮第没有特级园（Grand Cru）分级', '勃艮第沒有特級園（Grand Cru）分級', 'Burgundy has no Grand Cru tier')
    ], 0,
    T('波尔多看酒庄（如拉菲、玛歌），勃艮第看地块与村庄（如默尔索一级园、夏布利特级园）。', '波爾多看酒莊（如拉菲、瑪歌），勃艮第看地塊與村莊（如默爾索一級園、夏布利特級園）。', 'Bordeaux is estate-driven; Burgundy is parcel-driven.')
  ),
  Q('r-chablis', 'regions',
    T('著名产区夏布利（Chablis）位于法国哪里，酿造什么类型的酒？', '著名產區夏布利（Chablis）位於法國哪裡，釀造什麼類型的酒？', 'Where is Chablis located and what wine does it make?'),
    [
      T('勃艮第最北端，100% 霞多丽高酸矿感干白', '勃艮第最北端，100% 霞多麗高酸礦感乾白', 'Northern Burgundy — crisp, mineral 100% Chardonnay'),
      T('波尔多南部，贵腐甜白', '波爾多南部，貴腐甜白', 'Southern Bordeaux — sweet botrytis white'),
      T('普罗旺斯，干型桃红', '普羅旺斯，乾型桃紅', 'Provence — dry rosé'),
      T('罗讷河谷，浓郁西拉红酒', '羅納河谷，濃郁西拉紅酒', 'Rhône Valley — full-bodied Syrah')
    ], 0,
    T('夏布利以冷凉气候和石灰岩海洋化石土壤闻名，是搭配生蚝的殿堂级干白。', '夏布利以冷涼氣候和石灰岩海洋化石土壤聞名，是搭配生蠔的殿堂級乾白。', 'Cool Kimmeridgian limestone makes Chablis the benchmark oyster wine.')
  ),
  Q('r-sancerre', 'regions',
    T('酒单上高频出现的法国桑塞尔（Sancerre）干白是用什么葡萄酿造的？', '酒單上高頻出現的法國桑塞爾（Sancerre）乾白是用什麼葡萄釀造的？', 'Which grape makes France’s famous Sancerre Blanc?'),
    [
      T('长相思（Sauvignon Blanc）', '長相思（Sauvignon Blanc）', 'Sauvignon Blanc'),
      T('霞多丽（Chardonnay）', '霞多麗（Chardonnay）', 'Chardonnay'),
      T('雷司令（Riesling）', '雷司令（Riesling）', 'Riesling'),
      T('灰皮诺（Pinot Gris）', '灰皮諾（Pinot Gris）', 'Pinot Gris')
    ], 0,
    T('桑塞尔位于卢瓦尔河谷，相比新西兰马尔堡更强调燧石矿感与柑橘清冽。', '桑塞爾位於盧瓦爾河谷，相比紐西蘭馬爾堡更強調燧石礦感與柑橘清冽。', 'Loire Valley Sancerre offers flinty, citrus-driven Sauvignon Blanc.')
  ),
  Q('r-napa', 'regions',
    T('美国加州纳帕谷（Napa Valley）最负盛名、高端酒单出镜率最高的两大品种是什么？', '美國加州納帕谷（Napa Valley）最負盛名、高端酒單出鏡率最高的兩大品種是什麼？', 'Which two grapes define Napa Valley’s luxury wine lists?'),
    [
      T('赤霞珠与霞多丽', '赤霞珠與霞多麗', 'Cabernet Sauvignon and Chardonnay'),
      T('内比奥罗与桑娇维塞', '內比奧羅與桑嬌維塞', 'Nebbiolo and Sangiovese'),
      T('歌蕾拉与莫斯卡托', '歌蕾拉與莫斯卡托', 'Glera and Moscato'),
      T('丹魄与佳美娜', '丹魄與佳美娜', 'Tempranillo and Carmenère')
    ], 0,
    T('纳帕谷日照充沛，出产果味浓郁、酒体饱满的顶级赤霞珠（如 Opus One、Caymus）与桶陈霞多丽。', '納帕谷日照充沛，出產果味濃郁、酒體飽滿的頂級赤霞珠（如 Opus One、Caymus）與桶陳霞多麗。', 'Warm Napa sunshine builds opulent Cabernet Sauvignon and rich Chardonnay.')
  ),
  Q('r-marlborough', 'regions',
    T('新西兰马尔堡（Marlborough）让全世界记住的招牌白葡萄酒是什么？', '紐西蘭馬爾堡（Marlborough）讓全世界記住的招牌白葡萄酒是什麼？', 'Which white wine put Marlborough, New Zealand on the global map?'),
    [
      T('长相思（如 Cloudy Bay）', '長相思（如 Cloudy Bay）', 'Sauvignon Blanc (e.g. Cloudy Bay)'),
      T('贵腐甜白', '貴腐甜白', 'Botrytis sweet white'),
      T('重桶黄油霞多丽', '重桶牛油霞多麗', 'Heavily oaked Chardonnay'),
      T('传统法香槟', '傳統法香檳', 'Traditional Champagne')
    ], 0,
    T('马尔堡昼夜温差大，赋予长相思爆发力极强的百香果、醋栗与青草香气。', '馬爾堡晝夜溫差大，賦予長相思爆發力極強的熱情果、醋栗與青草香氣。', 'Wide diurnal shifts give Marlborough Sauvignon Blanc explosive tropical and herbal aromatics.')
  ),
  Q('r-rhone', 'regions',
    T('法国罗讷河谷（Rhône Valley）红酒最典型的葡萄代表是什么？', '法國羅納河谷（Rhône Valley）紅酒最典型的葡萄代表是什麼？', 'Which red grapes define France’s Rhône Valley?'),
    [
      T('西拉、歌海娜、慕合怀特（GSM 混酿或北罗纯西拉）', '西拉、歌海娜、慕合懷特（GSM 混釀或北羅純西拉）', 'Syrah, Grenache, and Mourvèdre'),
      T('黑皮诺与佳美', '黑皮諾與佳美', 'Pinot Noir and Gamay'),
      T('内比奥罗与科维纳', '內比奧羅與科維納', 'Nebbiolo and Corvina'),
      T('丹魄与马尔贝克', '丹魄與馬爾貝克', 'Tempranillo and Malbec')
    ], 0,
    T('北罗讷以纯西拉著称，南罗讷（如教皇新堡、Côtes du Rhône）以歌海娜主导的 GSM 混酿闻名。', '北羅納以純西拉著稱，南羅納（如教皇新堡、Côtes du Rhône）以歌海娜主導的 GSM 混釀聞名。', 'Northern Rhône is pure Syrah; Southern Rhône centres on Grenache-based GSM blends.')
  ),
  Q('r-rioja', 'regions',
    T('著名红酒产区里奥哈（Rioja）位于哪个国家？', '著名紅酒產區里奧哈（Rioja）位於哪個國家？', 'Which country is the Rioja wine region located in?'),
    [
      T('西班牙', '西班牙', 'Spain'),
      T('意大利', '意大利', 'Italy'),
      T('智利', '智利', 'Chile'),
      T('葡萄牙', '葡萄牙', 'Portugal')
    ], 0,
    T('里奥哈是西班牙最经典的 DOCa 产区，以橡木桶陈年的丹魄红酒闻名全球。', '里奧哈是西班牙最經典的 DOCa 產區，以橡木桶陳年的丹魄紅酒聞名全球。', 'Rioja is Spain’s flagship DOCa region for oak-aged Tempranillo.')
  ),
  Q('r-ningxia', 'regions',
    T('中国最受国际酒评界关注、屡获大奖的精品葡萄酒核心产区之一是？', '中國最受國際酒評界關注、屢獲大獎的精品葡萄酒核心產區之一是？', 'Which Chinese wine region is widely acclaimed for structured Cabernet and Marselan?'),
    [
      T('宁夏贺兰山东麓', '寧夏賀蘭山東麓', 'Ningxia Helan Mountain East'),
      T('海南三亚', '海南三亞', 'Sanya, Hainan'),
      T('广东珠江口', '廣東珠江口', 'Pearl River Delta'),
      T('黑龙江漠河', '黑龍江漠河', 'Mohe, Heilongjiang')
    ], 0,
    T('宁夏贺兰山东麓日照充足、干燥少雨、昼夜温差大，出产结构扎实的赤霞珠、梅洛与马瑟兰。', '寧夏賀蘭山東麓日照充足、乾燥少雨、晝夜溫差大，出產結構紮實的赤霞珠、梅洛與馬瑟蘭。', 'Sunny, dry, high-altitude gravel benches make Ningxia China’s premier fine-wine region.')
  ),

  /* ── 5. 酒标与甜酒 (labels) ── */
  Q('l-vintage', 'labels',
    T('酒标上标注的年份（如 2019），通常代表什么时间？', '酒標上標註的年份（如 2019），通常代表什麼時間？', 'What does a vintage year (e.g. 2019) on a wine label refer to?'),
    [
      T('酿造这瓶酒的葡萄采收年份', '釀造這瓶酒的葡萄採收年份', 'The year the grapes were harvested'),
      T('葡萄酒装瓶出厂的年份', '葡萄酒裝瓶出廠的年份', 'The year the wine was bottled'),
      T('酒庄成立建厂的年份', '酒莊成立建廠的年份', 'The year the estate was founded'),
      T('餐厅购入这瓶酒的年份', '餐廳購入這瓶酒的年份', 'The year the restaurant bought it')
    ], 0,
    T('年份记录了当季葡萄生长与采收的气候条件，是判断风味和陈年状态的关键线索。', '年份記錄了當季葡萄生長與採收的氣候條件，是判斷風味和陳年狀態的關鍵線索。', 'Vintage marks the harvest year and reflects that growing season’s weather.')
  ),
  Q('l-nv', 'labels',
    T('香槟酒单上常见的缩写 “NV” 代表什么意思？', '香檳酒單上常見的縮寫「NV」代表什麼意思？', 'What does “NV” stand for on a Champagne list?'),
    [
      T('Non-Vintage，无年份跨年份调配', 'Non-Vintage，無年份跨年份調配', 'Non-Vintage — blended from multiple harvest years'),
      T('New Vineyard，新开垦的葡萄园', 'New Vineyard，新開墾的葡萄園', 'New Vineyard'),
      T('Natural Vine，自然酒无过滤', 'Natural Vine，自然酒無過濾', 'Natural Vine'),
      T('No Value，入门廉价酒', 'No Value，入門廉價酒', 'Entry-level budget wine')
    ], 0,
    T('跨年份调配可以让香槟酒庄每年都保持稳定的标志性风格，像 Krug Grande Cuvée 也是顶级 NV。', '跨年份調配可以讓香檳酒莊每年都保持穩定的標誌性風格，像 Krug Grande Cuvée 也是頂級 NV。', 'NV blends multiple harvests for consistent house style — even at prestige level like Krug.')
  ),
  Q('l-chateau-domaine', 'labels',
    T('法国酒标上的 Château 和 Domaine 分别最常见于哪两个产区？', '法國酒標上的 Château 和 Domaine 分別最常見於哪兩個產區？', 'Where are the French terms Château and Domaine most commonly seen?'),
    [
      T('Château 常见于波尔多；Domaine 常见于勃艮第', 'Château 常見於波爾多；Domaine 常見於勃艮第', 'Château in Bordeaux; Domaine in Burgundy'),
      T('Château 专指甜酒；Domaine 专指香槟', 'Château 專指甜酒；Domaine 專指香檳', 'Château for sweet wine; Domaine for Champagne'),
      T('Château 是西班牙语；Domaine 是意大利语', 'Château 是西班牙語；Domaine 是意大利語', 'Spanish and Italian estate terms'),
      T('两者都代表葡萄品种名称', '兩者都代表葡萄品種名稱', 'Both are grape variety names')
    ], 0,
    T('两者都指酒庄/生产者，只是波尔多习惯称古堡（Château），勃艮第习惯称酒庄（Domaine）。', '兩者都指酒莊/生產者，只是波爾多習慣稱古堡（Château），勃艮第習慣稱酒莊（Domaine）。', 'Both mean wine estate, reflecting Bordeaux vs Burgundy regional naming traditions.')
  ),
  Q('l-aoc-docg', 'labels',
    T('酒标上的 AOC / AOP（法国）与 DOCG（意大利）代表什么？', '酒標上的 AOC / AOP（法國）與 DOCG（意大利）代表什麼？', 'What do AOC/AOP (France) and DOCG (Italy) signify on a label?'),
    [
      T('受国家法律保护的法定原产地与产区酿造规范', '受國家法律保護的法定原產地與產區釀造規範', 'Legally controlled origin and production appellations'),
      T('葡萄酒的残糖甜度等级', '葡萄酒的殘糖甜度等級', 'Sweetness dosage levels'),
      T('酒庄自己的营销商标', '酒莊自己的營銷商標', 'Private marketing trademarks'),
      T('酒瓶容量的计量单位', '酒瓶容量的計量單位', 'Bottle volume standards')
    ], 0,
    T('法定原产地制度严格规定了允许种植的葡萄品种、最高产量与陈年要求。', '法定原產地制度嚴格規定了允許種植的葡萄品種、最高產量與陳年要求。', 'Appellation laws regulate geography, grapes, yields, and winemaking standards.')
  ),
  Q('l-second-wine', 'labels',
    T('波尔多顶级名庄的 “Second Wine（副牌酒）” 通常是什么概念？', '波爾多頂級名莊的「Second Wine（副牌酒）」通常是什麼概念？', 'What is a Bordeaux estate’s “Second Wine”?'),
    [
      T('同酒庄用较年轻藤蔓或未入正牌批次酿造，风格相近且更早适饮', '同酒莊用較年輕藤蔓或未入正牌批次釀造，風格相近且更早適飲', 'Made by the same estate from younger vines or other lots; approachable earlier'),
      T('把正牌喝剩的酒重新灌装', '把正牌喝剩的酒重新灌裝', 'Leftover grand vin rebottled'),
      T('酒庄用买来的其他国家葡萄酿造', '酒莊用買來的其他國家葡萄釀造', 'Made from imported foreign grapes'),
      T('酒精度减半的无醇葡萄酒', '酒精度減半的無醇葡萄酒', 'Low-alcohol version of the grand vin')
    ], 0,
    T('像国泰酒单上的 Echo de Lynch-Bages 就是靓茨伯的副牌，能在更年轻时体验名庄风土。', '像國泰酒單上的 Echo de Lynch-Bages 就是靚茨伯的副牌，能在更年輕時體驗名莊風土。', 'Second wines offer an estate’s signature style with earlier drinkability.')
  ),
  Q('l-sauternes', 'labels',
    T('法国苏玳（Sauternes，如滴金酒庄）与匈牙利托卡伊（Tokaji）顶级甜白的核心工艺是什么？', '法國蘇玳（Sauternes，如滴金酒莊）與匈牙利托卡伊（Tokaji）頂級甜白的核心工藝是什麼？', 'What natural process concentrates sugar in Sauternes and Tokaji sweet wines?'),
    [
      T('贵腐菌（Noble Rot）使葡萄在枝头失水浓缩糖分与风味', '貴腐菌（Noble Rot）使葡萄在枝頭失水濃縮糖分與風味', 'Noble rot (Botrytis) dehydrates grapes on the vine'),
      T('在酿好的干白里直接加蜂蜜', '在釀好的乾白裡直接加蜂蜜', 'Adding honey to finished dry white wine'),
      T('采收后用炭火烘干葡萄', '採收後用炭火烘乾葡萄', 'Fire-drying grapes after harvest'),
      T('只用冰冻压榨法', '只用冰凍壓榨法', 'Pressing frozen grapes only')
    ], 0,
    T('贵腐菌在浓缩糖分的同时保留惊人高酸，并带来标志性的杏干、藏红花与橙酱香气。', '貴腐菌在濃縮糖分的同時保留驚人高酸，並帶來標誌性的杏乾、藏紅花與橙醬香氣。', 'Botrytis concentrates sugar, acidity, and iconic apricot-saffron complexity.')
  ),
  Q('l-icewine', 'labels',
    T('加拿大尼亚加拉与德国冰酒（Icewine）是如何获得高甜度与纯净果香的？', '加拿大尼亞加拉與德國冰酒（Icewine）是如何獲得高甜度與純淨果香的？', 'How do Canadian and German Icewines achieve intense sweetness and pure fruit?'),
    [
      T('葡萄挂枝自然结冰后采收压榨，水分以冰晶留下，只流出高糖果汁', '葡萄掛枝自然結冰後採收壓榨，水分以冰晶留下，只流出高糖果汁', 'Grapes freeze naturally on the vine and are pressed frozen so water stays behind as ice'),
      T('喝之前把普通白葡萄酒放进冷冻室', '喝之前把普通白葡萄酒放進冷凍室', 'Freezing regular white wine in a freezer'),
      T('在橡木桶中陈年 20 年氧化浓缩', '在橡木桶中陳年 20 年氧化濃縮', '20-year oxidative barrel ageing'),
      T('加入冰糖二次发酵', '加入冰糖二次發酵', 'Adding rock sugar for secondary fermentation')
    ], 0,
    T('天然冰酒不能靠人工冷库结冰，必须自然低温挂枝结冰，产量稀少且酸甜清冽。', '天然冰酒不能靠人工冷庫結冰，必須自然低溫掛枝結冰，產量稀少且酸甜清冽。', 'True Icewine must freeze naturally on the vine, producing crystalline sweet-acid balance.')
  ),
  Q('l-amarone-recioto', 'labels',
    T('意大利威尼托的 Amarone（干红）与 Recioto（甜红）有什么共同的酿造起点？', '意大利威尼托的 Amarone（乾紅）與 Recioto（甜紅）有什麼共同的釀造起點？', 'What winemaking step do Italian Amarone and Recioto share?'),
    [
      T('都先将采收后的葡萄风干浓缩糖分（Appassimento），只是 Amarone 发酵至干，Recioto 保留甜度', '都先將採收後的葡萄風乾濃縮糖分（Appassimento），只是 Amarone 發酵至乾，Recioto 保留甜度', 'Both dry harvested grapes (Appassimento); Amarone ferments dry while Recioto stays sweet'),
      T('都采用瓶中二次发酵产生气泡', '都採用瓶中二次發酵產生氣泡', 'Both use bottle fermentation for bubbles'),
      T('都使用 100% 霞多丽酿造', '都使用 100% 霞多麗釀造', 'Both are made from 100% Chardonnay'),
      T('都加入白兰地加强至 20% 酒精度', '都加入白蘭地加強至 20% 酒精度', 'Both are fortified with brandy')
    ], 0,
    T('风干工艺让 Amarone 饱含黑樱桃干与巧克力香气且酒精度高，而提前中止发酵就成了甜润的 Recioto。', '風乾工藝讓 Amarone 飽含黑車厘子乾與朱古力香氣且酒精度高，而提前中止發酵就成了甜潤的 Recioto。', 'Appassimento concentrates both; full fermentation yields Amarone, halted fermentation yields Recioto.')
  ),
  Q('l-tawny-port', 'labels',
    T('波特酒（Port）为什么酒精度通常高达 19%–20% 且口感甜润？', '波特酒（Port）為什麼酒精度通常高達 19%–20% 且口感甜潤？', 'Why is Port both sweet and around 19–20% ABV?'),
    [
      T('发酵中途加入葡萄烈酒中止发酵，同时提高酒精度并留住天然葡萄甜度', '發酵中途加入葡萄烈酒中止發酵，同時提高酒精度並留住天然葡萄甜度', 'Grape spirit is added mid-fermentation, stopping yeast and preserving natural sweetness'),
      T('自然酵母可以一直发酵到 20% 酒精度', '自然酵母可以一直發酵到 20% 酒精度', 'Natural yeast ferments straight to 20%'),
      T('酿成干红后再额外加糖和伏特加', '釀成乾紅後再額外加糖和伏特加', 'Sugar and vodka are mixed into dry red'),
      T('葡萄在沙漠中晒成葡萄干酿造', '葡萄在沙漠中曬成提子乾釀造', 'Made from desert raisins')
    ], 0,
    T('这就是经典的“加强酒（Fortified Wine）”工艺，20 年茶色波特还经小橡木桶长期氧化出核桃与焦糖香。', '這就是經典的「加強酒（Fortified Wine）」工藝，20 年茶色波特還經小橡木桶長期氧化出核桃與焦糖香。', 'Fortification halts fermentation, locking in grape sugar alongside warming spirit.')
  ),
  Q('l-reserva', 'labels',
    T('西班牙里奥哈红酒酒标上的 Reserva（珍藏级）主要说明了什么？', '西班牙里奧哈紅酒酒標上的 Reserva（珍藏級）主要說明了什麼？', 'What does “Reserva” signify on a Rioja red wine label?'),
    [
      T('符合产区法定较长橡木桶与瓶中陈年时间要求（至少 3 年）', '符合產區法定較長橡木桶與瓶中陳年時間要求（至少 3 年）', 'Meets strict minimum oak and bottle ageing laws (at least 3 years)'),
      T('表示这款酒是甜酒', '表示這款酒是甜酒', 'Indicates a sweet wine'),
      T('表示这款酒不含任何二氧化硫', '表示這款酒不含任何二氧化硫', 'Indicates zero sulfites'),
      T('表示只能在本酒庄现场饮用', '表示只能在本酒莊現場飲用', 'Reserved for winery consumption only')
    ], 0,
    T('西班牙里奥哈按陈年时长分为 Crianza（2 年）、Reserva（3 年）、Gran Reserva（5 年）。', '西班牙里奧哈按陳年時長分為 Crianza（2 年）、Reserva（3 年）、Gran Reserva（5 年）。', 'Rioja’s ageing ladder climbs from Crianza (2y) to Reserva (3y) and Gran Reserva (5y).')
  ),

  /* ── 6. 餐酒搭配 (pairing) ── */
  Q('p-oysters', 'pairing',
    T('生蚝配柠檬汁最经典、最不易出错的配酒方向是？', '生蠔配檸檬汁最經典、最不易出錯的配酒方向是？', 'What is the most classic wine pairing for fresh oysters with lemon?'),
    [
      T('高酸矿感干白或白中白香槟（如夏布利、长相思）', '高酸礦感乾白或白中白香檳（如夏布利、長相思）', 'High-acid mineral white or Blanc de Blancs Champagne (Chablis, Sancerre)'),
      T('高单宁重桶赤霞珠干红', '高單寧重桶赤霞珠乾紅', 'Heavily oaked, tannic Cabernet Sauvignon'),
      T('20 年茶色波特加强甜酒', '20 年茶色波特加強甜酒', '20-Year Tawny Port'),
      T('15.5% 高酒精度阿玛罗尼干红', '15.5% 高酒精度阿瑪羅尼乾紅', '15.5% ABV Amarone')
    ], 0,
    T('高单宁红酒遇到生蚝的海鲜铁质容易产生金属腥味，而高酸香槟与夏布利能完美提鲜。', '高單寧紅酒遇到生蠔的海鮮鐵質容易產生金屬腥味，而高酸香檳與夏布利能完美提鮮。', 'Tannic reds clash metallically with oysters; crisp mineral whites and Champagne lift them.')
  ),
  Q('p-steak', 'pairing',
    T('炭烤肉眼牛排搭配波尔多左岸赤霞珠或纳帕谷干红为什么特别和谐？', '炭烤肉眼牛扒搭配波爾多左岸赤霞珠或納帕谷乾紅為什麼特別和諧？', 'Why do grilled ribeye steaks pair so well with tannic Cabernet Sauvignon?'),
    [
      T('牛肉中的蛋白质与脂肪能软化单宁，高单宁反过来化解油腻', '牛肉中的蛋白質與脂肪能軟化單寧，高單寧反過來化解油膩', 'Protein and fat soften firm tannins, while tannins cleanse richness'),
      T('牛肉会让红酒瞬间变甜', '牛肉會讓紅酒瞬間變甜', 'Beef turns dry red wine sweet'),
      T('牛排的高温会消除酒精度', '牛扒的高溫會消除酒精度', 'Heat from the steak burns off alcohol'),
      T('只是西餐厅长期形成的视觉习惯', '只是西餐廳長期形成的視覺習慣', 'Purely visual restaurant tradition')
    ], 0,
    T('蛋白质、脂肪与盐分都能柔和口腔里的单宁收敛感，让红酒的果香与层次更舒展。', '蛋白質、脂肪與鹽分都能柔和口腔裡的單寧收斂感，讓紅酒的果香與層次更舒展。', 'Fat, protein, and salt soften tannin grip and bring out fruit richness.')
  ),
  Q('p-dessert', 'pairing',
    T('餐后甜点搭配葡萄酒时，最基本也最重要的黄金法则是？', '餐後甜品搭配葡萄酒時，最基本也最重要的黃金法則是？', 'What is the golden rule when pairing wine with dessert?'),
    [
      T('酒的甜度至少应与甜点相当，最好比甜点更甜', '酒的甜度至少應與甜品相當，最好比甜品更甜', 'The wine should be at least as sweet as — ideally sweeter than — the dessert'),
      T('甜点很甜，所以必须配极干型红酒来中和', '甜品很甜，所以必須配極乾型紅酒來中和', 'Pair sweet desserts with bone-dry red wine to balance'),
      T('甜点只能配常温白葡萄酒', '甜品只能配常溫白葡萄酒', 'Only serve warm white wine with dessert'),
      T('甜点不能搭配任何高酸度的甜酒', '甜品不能搭配任何高酸度的甜酒', 'Avoid acidity in dessert wines')
    ], 0,
    T('食物比酒甜会让干酒显得又酸又苦、果味全失；苏玳贵腐甜白、冰酒或茶色波特才是正解。', '食物比酒甜會讓乾酒顯得又酸又苦、果味全失；蘇玳貴腐甜白、冰酒或茶色波特才是正解。', 'Food sweeter than the wine strips fruit and sharpens bitterness; match sweetness with Sauternes or Port.')
  ),
  Q('p-spicy', 'pairing',
    T('吃川菜、湘菜或泰式辣菜想配葡萄酒，最稳妥的选择思路是？', '吃川菜、湘菜或泰式辣菜想配葡萄酒，最穩妥的選擇思路是？', 'What is the safest wine strategy for spicy Sichuan or Thai dishes?'),
    [
      T('冰镇、低酒精度、略带微甜的高酸白葡萄酒（如雷司令）', '冰鎮、低酒精度、略帶微甜的高酸白葡萄酒（如雷司令）', 'Chilled, lower-alcohol, off-dry high-acid white (e.g. Riesling)'),
      T('高酒精度、高单宁的重型干红', '高酒精度、高單寧的重型乾紅', 'High-alcohol, heavily tannic dry red'),
      T('常温饮用的橡木桶浓烈赤霞珠', '常溫飲用的橡木桶濃烈赤霞珠', 'Warm, oaky Cabernet Sauvignon'),
      T('烈性加强葡萄酒', '烈性加強葡萄酒', 'High-ABV fortified wine')
    ], 0,
    T('辣味会放大酒精灼热感与单宁苦涩感，低酒精度 + 冰镇 + 一丝甜润最能安抚辣度。', '辣味會放大酒精灼熱感與單寧苦澀感，低酒精度 + 冰鎮 + 一絲甜潤最能安撫辣度。', 'Chilli intensifies alcohol burn and tannin; chilled off-dry Riesling cools the palate.')
  ),
  Q('p-tomato', 'pairing',
    T('搭配酸度较高的番茄肉酱意面或玛格丽特披萨，为什么意大利基安蒂（Chianti）表现出色？', '搭配酸度較高的番茄肉醬意粉或瑪格麗特薄餅，為什麼意大利基安蒂（Chianti）表現出色？', 'Why does Italian Chianti pair effortlessly with tomato-sauce pasta?'),
    [
      T('桑娇维塞本身酸度高，能与番茄酸度匹敌而不显平淡', '桑嬌維塞本身酸度高，能與番茄酸度匹敵而不顯平淡', 'Sangiovese’s high natural acidity matches tomato acidity without tasting flat'),
      T('基安蒂是甜型红酒', '基安蒂是甜型紅酒', 'Chianti is a sweet red'),
      T('基安蒂几乎没有酸度', '基安蒂幾乎沒有酸度', 'Chianti has almost no acidity'),
      T('基安蒂带有强烈气泡', '基安蒂帶有強烈氣泡', 'Chianti is sparkling')
    ], 0,
    T('餐酒搭配中“以酸配酸”非常关键，酒的酸度若低于食物，酒体就会瞬间显得松垮乏味。', '餐酒搭配中「以酸配酸」非常關鍵，酒的酸度若低於食物，酒體就會瞬間顯得鬆垮乏味。', 'Wine should match or exceed food acidity so it stays vibrant rather than flabby.')
  ),
  Q('p-cream-sauce', 'pairing',
    T('面对奶油白酱意面、奶油烤龙虾等浓郁白肉海鲜菜肴，哪种白葡萄酒最容易出彩？', '面對忌廉白醬意粉、忌廉烤龍蝦等濃郁白肉海鮮菜餚，哪種白葡萄酒最容易出彩？', 'Which white wine style shines alongside creamy pasta or butter-poached lobster?'),
    [
      T('经橡木桶陈酿、酒体较饱满的霞多丽（如默尔索、纳帕霞多丽）', '經橡木桶陳釀、酒體較飽滿的霞多麗（如默爾索、納帕霞多麗）', 'Fuller-bodied oaked Chardonnay (e.g. Meursault or Napa)'),
      T('极轻酒体、无香气的淡白', '極輕酒體、無香氣的淡白', 'Ultra-light neutral white'),
      T('高单宁年轻巴罗洛', '高單寧年輕巴羅洛', 'Young, fiercely tannic Barolo'),
      T('高甜度冰酒', '高甜度冰酒', 'Intensely sweet Icewine')
    ], 0,
    T('选酒时酱汁往往比食材名称更重要：奶油酱汁与圆润桶陈霞多丽的质感与风味高度呼应。', '選酒時醬汁往往比食材名稱更重要：忌廉醬汁與圓潤桶陳霞多麗的質感與風味高度呼應。', 'Match the sauce: creamy sauces mirror the plush texture of oaked Chardonnay.')
  ),
  Q('p-foie-gras', 'pairing',
    T('法餐经典名菜香煎鹅肝最负盛名的“教科书级”配酒是？', '法餐經典名菜香煎鵝肝最負盛名的「教科書級」配酒是？', 'What is the textbook classic wine pairing for seared foie gras?'),
    [
      T('法国苏玳贵腐甜白（如 Château d’Yquem）或托卡伊贵腐', '法國蘇玳貴腐甜白（如 Château d’Yquem）或托卡伊貴腐', 'Sauternes (e.g. Château d’Yquem) or Tokaji Aszú'),
      T('新西兰马尔堡极干长相思', '紐西蘭馬爾堡極乾長相思', 'Bone-dry Marlborough Sauvignon Blanc'),
      T('年轻高单宁赤霞珠', '年輕高單寧赤霞珠', 'Young tannic Cabernet'),
      T('清淡干型桃红', '清淡乾型桃紅', 'Light dry rosé')
    ], 0,
    T('贵腐甜白的丰润甘美与锋利酸度既能托住鹅肝的丰腴油脂，又能瞬间解腻。', '貴腐甜白的豐潤甘美與鋒利酸度既能托住鵝肝的豐腴油脂，又能瞬間解膩。', 'Sauternes’ lush sweetness and piercing acidity cut right through rich foie gras.')
  ),
  Q('p-umami', 'pairing',
    T('吃富含鲜味（Umami，如菌菇、酱油、干贝）的菜肴时，为什么加一点盐能改善配酒体验？', '吃富含鮮味（Umami，如菌菇、醬油、瑤柱）的菜餚時，為什麼加一點鹽能改善配酒體驗？', 'Why does a pinch of salt improve wine pairing with umami-rich dishes like mushrooms?'),
    [
      T('鲜味会放大酒的苦涩与单宁，而盐分能中和这种影响、柔和单宁', '鮮味會放大酒的苦澀與單寧，而鹽分能中和這種影響、柔和單寧', 'Umami sharpens bitterness and tannin, whereas salt softens them and boosts fruit'),
      T('盐分能让干酒变成起泡酒', '鹽分能讓乾酒變成氣泡酒', 'Salt turns still wine sparkling'),
      T('盐分会直接降低酒精度', '鹽分會直接降低酒精度', 'Salt reduces alcohol content'),
      T('鲜味本身会让红酒变得过甜', '鮮味本身會讓紅酒變得過甜', 'Umami makes red wine overly sweet')
    ], 0,
    T('在餐酒搭配中，盐和酸是葡萄酒最好的朋友，甜和鲜味则最考验选酒功力。', '在餐酒搭配中，鹽和酸是葡萄酒最好的朋友，甜和鮮味則最考驗選酒功力。', 'Salt and acid are wine-friendly; sweetness and umami require thoughtful matching.')
  ),

  /* ── 7. 扩充基础与核心重点题（侍酒、酿造、产区、世界酒单常识） ── */
  Q('e-decanter-why', 'basics',
    T('在餐厅喝红酒时，侍酒师使用醒酒器（Decanter）最常见的两个目的是什么？', '在餐廳喝紅酒時，侍酒師使用醒酒器（Decanter）最常見的兩個目的是什麼？', 'What are the two main reasons sommeliers decant red wine?'),
    [
      T('让年轻紧闭的红酒接触氧气舒展香气，或为老年份红酒分离瓶底沉淀', '讓年輕緊閉的紅酒接觸氧氣舒展香氣，或為老年份紅酒分離瓶底沉澱', 'Aerate tight young reds and separate sediment from mature vintages'),
      T('给红酒增加二氧化碳气泡', '給紅酒增加二氧化碳氣泡', 'Add carbonation to flat reds'),
      T('降低红酒的酒精度数', '降低紅酒的酒精讀數', 'Lower the alcohol content'),
      T('纯粹为了拍照好看，对口感没有任何影响', '純粹為了拍照好看，對口感沒有任何影響', 'Purely decorative with no effect on taste')
    ], 0,
    T('年轻波尔多、巴罗洛醒酒能柔化单宁释放果香；20 年以上老酒则需轻柔换瓶去渣，不宜过度久醒。', '年輕波爾多、巴羅洛醒酒能柔化單寧釋放果香；20 年以上老酒則需輕柔換瓶去渣，不宜過度久醒。', 'Young tannic reds open up with air; old vintages are gently decanted off sediment.')
  ),
  Q('e-oak-flavor', 'basics',
    T('新橡木桶陈酿最常给葡萄酒带来哪一组典型风味？', '新橡木桶陳釀最常給葡萄酒帶來哪一組典型風味？', 'Which group of flavours does new oak barrel ageing most commonly contribute?'),
    [
      T('香草、烘烤、丁香、雪松或焦糖椰子香', '雲呢拿、烘烤、丁香、雪松或焦糖椰子香', 'Vanilla, toast, clove, cedar, or coconut'),
      T('青草、青柠与尖锐苹果酸', '青草、青檸與尖銳蘋果酸', 'Cut grass, lime, and sharp malic acid'),
      T('强烈的海盐与新鲜生蚝味', '強烈的海鹽與新鮮生蠔味', 'Intense sea salt and raw oyster'),
      T('碳酸气泡与苏打味', '碳酸氣泡與梳打味', 'Fizzy soda bubbles')
    ], 0,
    T('法国橡木桶偏向细腻香草、烘烤与雪松；美国橡木桶则常带更奔放的甜香草与椰子气息。', '法國橡木桶偏向細膩雲呢拿、烘烤與雪松；美國橡木桶則常帶更奔放的甜雲呢拿與椰子氣息。', 'French oak brings subtle toast and cedar; American oak offers bolder vanilla and coconut.')
  ),
  Q('e-screwcap-cork', 'basics',
    T('在高端酒单上看到新西兰长相思或澳洲雷司令使用螺旋盖（Screwcap），这代表它是廉价酒吗？', '在高端酒單上看到紐西蘭長相思或澳洲雷司令使用螺旋蓋（Screwcap），這代表它是廉價酒嗎？', 'Does a screwcap on an Australian Riesling or New Zealand Sauvignon Blanc mean it is cheap wine?'),
    [
      T('不是，螺旋盖能杜绝软木塞污染并锁住纯净果香，澳新名庄广泛采用', '不是，螺旋蓋能杜絕軟木塞污染並鎖住純淨果香，澳新名莊廣泛採用', 'No — screwcaps eliminate cork taint and preserve pure fruit, widely used by top estates'),
      T('是，只有低端餐酒才会用螺旋盖', '是，只有低端餐酒才會用螺旋蓋', 'Yes, only budget wines use screwcaps'),
      T('是，螺旋盖酒无法存放超过一个月', '是，螺旋蓋酒無法存放超過一個月', 'Yes, screwcap wines spoil within a month'),
      T('螺旋盖只用于无酒精葡萄汁', '螺旋蓋只用於無酒精葡萄汁', 'Screwcaps are only for grape juice')
    ], 0,
    T('像 Cloudy Bay、Pewsey Vale 等标杆名庄都采用螺旋盖来保持清冽新鲜度并避免 TCA 霉味。', '像 Cloudy Bay、Pewsey Vale 等標杆名莊都採用螺旋蓋來保持清冽新鮮度並避免 TCA 霉味。', 'Benchmark estates like Cloudy Bay and Pewsey Vale use screwcaps for purity and consistency.')
  ),
  Q('e-corked-tca', 'basics',
    T('侍酒师请客人试酒（Tasting）时，如果闻到明显的“湿纸板、发霉地下室”刺鼻味，最可能遇到了什么问题？', '侍酒師請客人試酒（Tasting）時，如果聞到明顯的「濕紙板、發霉地下室」刺鼻味，最可能遇到了什麼問題？', 'If a newly opened bottle smells strongly of wet cardboard and damp basement, what is the likely fault?'),
    [
      T('软木塞污染（Corked / TCA），可以直接礼貌要求更换新瓶', '軟木塞污染（Corked / TCA），可以直接禮貌要求更換新瓶', 'Cork taint (TCA) — politely ask the sommelier for a fresh bottle'),
      T('这是顶级老酒才有的高级松露香', '這是頂級老酒才有的高級松露香', 'Noble old-vine truffle aroma'),
      T('酒的温度太凉了，捂热就行', '酒的溫度太涼了，捂熱就行', 'The wine is merely too cold'),
      T('这是正常现象，醒两小时就会消失', '這是正常現象，醒兩小時就會消失', 'Normal fault that disappears after decanting')
    ], 0,
    T('试酒的核心目的是检查酒质是否有软木塞污染或过度氧化等缺陷，而非单纯好不好喝。', '試酒的核心目的是檢查酒質是否有軟木塞污染或過度氧化等缺陷，而非單純好不好喝。', 'Tasting at the table exists primarily to verify the bottle is free of cork taint or oxidation.')
  ),
  Q('e-sediment', 'basics',
    T('陈年十余年的波尔多红酒或年份波特酒瓶底出现深色沉淀物，是否代表这瓶酒变质了？', '陳年十餘年的波爾多紅酒或年份波特酒瓶底出現深色沉澱物，是否代表這瓶酒變質了？', 'Does dark sediment at the bottom of an aged Bordeaux or Vintage Port mean the wine has spoiled?'),
    [
      T('不是，那是色素与单宁随陈年自然析出的结晶沉淀，换瓶过滤即可', '不是，那是色素與單寧隨陳年自然析出的結晶沉澱，換瓶過濾即可', 'No — it is natural pigment and tannin precipitating with age; simply decant off it'),
      T('是，说明已经发霉必须整瓶倒掉', '是，說明已經發霉必須整瓶倒掉', 'Yes, it has moulded and must be discarded'),
      T('说明酒庄灌装时混入了泥沙', '說明酒莊灌裝時混入了泥沙', 'Soil accidentally entered the bottle'),
      T('说明这瓶酒被兑入了糖浆', '說明這瓶酒被兌入了糖漿', 'Syrup was mixed into the wine')
    ], 0,
    T('未经过度过滤的优质红酒陈年后自然产生沉淀，饮用前直立静置并轻柔换瓶即可。', '未經過度過濾的優質紅酒陳年後自然產生沉澱，飲用前直立靜置並輕柔換瓶即可。', 'Unfiltered fine reds naturally throw sediment over time; stand upright before decanting.')
  ),
  Q('e-color-age-red', 'basics',
    T('随着瓶中陈年时间增长，红葡萄酒的颜色边缘通常会发生什么视觉变化？', '隨著瓶中陳年時間增長，紅葡萄酒的顏色邊緣通常會發生什麼視覺變化？', 'As a red wine ages in bottle, how does its colour typically evolve?'),
    [
      T('从紫红、宝石红逐渐转为石榴红、砖红色', '從紫紅、寶石紅逐漸轉為石榴紅、磚紅色', 'From purple/ruby gradually toward garnet and tawny-brick'),
      T('颜色越陈越深黑发紫', '顏色越陳越深黑發紫', 'Gets darker and more purple over time'),
      T('逐渐变成完全透明无色', '逐漸變成完全透明無色', 'Turns completely clear like water'),
      T('永远保持出厂时的鲜亮紫红色', '永遠保持出廠時的鮮亮紫紅色', 'Stays bright purple indefinitely')
    ], 0,
    T('相反，白葡萄酒陈年则会从浅柠檬绿逐渐加深为金黄色乃至琥珀色。', '相反，白葡萄酒陳年則會從淺檸檬綠逐漸加深為金黃色乃至琥珀色。', 'Conversely, white wines deepen from pale lemon toward gold and amber with age.')
  ),
  Q('e-glass-hold', 'basics',
    T('拿葡萄酒杯时，为什么推荐握住杯脚（杯梗）而不是手掌托着杯肚？', '拿葡萄酒杯時，為什麼推薦握住杯腳（杯梗）而不是手掌托著杯肚？', 'Why should you hold a wine glass by the stem rather than the bowl?'),
    [
      T('避免手掌体温过快捂热酒液，同时保持杯壁透亮便于观色', '避免手掌體溫過快捂熱酒液，同時保持杯壁透亮便於觀色', 'Prevents hand heat from warming the wine and keeps the bowl clean for inspecting colour'),
      T('杯肚玻璃太薄一碰就碎', '杯肚玻璃太薄一碰就碎', 'The bowl shatters on contact'),
      T('握杯肚会让酒精度迅速挥发', '握杯肚會讓酒精度迅速揮發', 'Holding the bowl evaporates alcohol'),
      T('只有喝香槟才需要握杯脚', '只有喝香檳才需要握杯腳', 'Only Champagne glasses have stems')
    ], 0,
    T('握杯脚既实用又方便轻柔摇杯释放香气，是西餐与酒廊最基本的侍酒礼仪。', '握杯腳既實用又方便輕柔搖杯釋放香氣，是西餐與酒廊最基本的侍酒禮儀。', 'Holding the stem maintains serving temperature and makes swirling effortless.')
  ),
  Q('e-cabin-taste', 'basics',
    T('为什么航空公司（如国泰、新航、阿联酋）在挑选万米高空头等/商务舱酒单时，特别注重高果香与清晰酸度？', '為什麼航空公司（如國泰、新航、阿聯酋）在挑選萬米高空頭等/商務艙酒單時，特別注重高果香與清晰酸度？', 'Why do airlines favour expressive fruit and vibrant acidity when curating inflight wine lists?'),
    [
      T('高空客舱低气压与干燥空气会明显削弱嗅觉与味蕾敏感度，果香丰沛、单宁柔和的酒在空中表现更好', '高空客艙低氣壓與乾燥空氣會明顯削弱嗅覺與味蕾敏感度，果香豐沛、單寧柔和的酒在空中表現更好', 'Low cabin pressure and dry air dull aroma perception and accentuate tannin harshness'),
      T('高空会让葡萄酒自动变得更甜', '高空會讓葡萄酒自動變得更甜', 'Altitude automatically makes wine sweeter'),
      T('高空不能打开红葡萄酒', '高空不能打開紅葡萄酒', 'Red wine cannot be opened at altitude'),
      T('纯粹因为果香型酒更便宜', '純粹因為果香型酒更便宜', 'Simply because fruity wines cost less')
    ], 0,
    T('在 35,000 英尺高空，人的味觉感知会下降约 20–30%，单宁显得更涩，因此航司会优先选成熟年份名庄与高表现力香槟。', '在 35,000 英尺高空，人的味覺感知會下降約 20–30%，單寧顯得更澀，因此航司會優先選成熟年份名莊與高表現力香檳。', 'Dry, low-pressure cabins mute fruit and sharpen tannins, so airlines choose expressive, mature pours.')
  ),
  Q('e-old-vs-new-world', 'regions',
    T('葡萄酒常说的“旧世界（Old World）”与“新世界（New World）”在酒标命名上最常见的习惯区别是？', '葡萄酒常說的「舊世界（Old World）」與「新世界（New World）」在酒標命名上最常見的習慣區別是？', 'What is the most common labelling difference between Old World and New World wines?'),
    [
      T('旧世界（法/意/西）常标产区名；新世界（美/澳/新/智/阿）常直接标葡萄品种名', '舊世界（法/意/西）常標產區名；新世界（美/澳/新/智/阿）常直接標葡萄品種名', 'Old World labels lead with region; New World labels usually highlight grape variety'),
      T('旧世界只酿红酒；新世界只酿白酒', '舊世界只釀紅酒；新世界只釀白酒', 'Old World only makes red; New World only white'),
      T('旧世界不用橡木桶；新世界全用橡木桶', '舊世界不用橡木桶；新世界全用橡木桶', 'Old World never uses oak'),
      T('新世界葡萄酒一律不标年份', '新世界葡萄酒一律不標年份', 'New World wines omit vintages')
    ], 0,
    T('记住这点，看到波尔多、勃艮第、基安蒂就知道去找产区对应品种；看到纳帕、马尔堡则直接看品种名。', '記住這點，看到波爾多、勃艮第、基安蒂就知道去找產區對應品種；看到納帕、馬爾堡則直接看品種名。', 'Old World = place first (Chablis, Chianti); New World = grape first (Sauvignon Blanc, Malbec).')
  ),
  Q('e-first-growths', 'regions',
    T('波尔多 1855 分级中最负盛名的“五大一级庄”除了拉菲、玛歌、奥比昂、拉图外，第五座是？', '波爾多 1855 分級中最負盛名的「五大一級莊」除了拉菲、瑪歌、奧比昂、拉圖外，第五座是？', 'Alongside Lafite, Margaux, Haut-Brion, and Latour, which estate completes Bordeaux’s five 1855 First Growths?'),
    [
      T('木桐酒庄（Château Mouton Rothschild，1973 年晋升一级庄）', '木桐酒莊（Château Mouton Rothschild，1973 年晉升一級莊）', 'Château Mouton Rothschild (elevated in 1973)'),
      T('滴金酒庄（Château d’Yquem）', '滴金酒莊（Château d’Yquem）', 'Château d’Yquem'),
      T('白马酒庄（Château Cheval Blanc）', '白馬酒莊（Château Cheval Blanc）', 'Château Cheval Blanc'),
      T('靓茨伯庄园（Château Lynch-Bages）', '靚茨伯莊園（Château Lynch-Bages）', 'Château Lynch-Bages')
    ], 0,
    T('木桐是 1855 年以来唯一一次破例从二级庄升为一级庄的传奇名庄，每年由世界知名艺术家创作酒标。', '木桐是 1855 年以來唯一一次破例從二級莊升為一級莊的傳奇名莊，每年由世界知名藝術家創作酒標。', 'Mouton Rothschild was famously promoted from Second to First Growth in 1973.')
  ),
  Q('e-super-tuscan', 'regions',
    T('“超级托斯卡纳（Super Tuscan，如 Sassicaia、Tignanello、Ornellaia、Masseto）”之所以闻名世界，是因为？', '「超級托斯卡納（Super Tuscan，如 Sassicaia、Tignanello、Ornellaia、Masseto）」之所以聞名世界，是因為？', 'Why did “Super Tuscan” wines like Sassicaia, Tignanello, and Masseto revolutionize Italian wine?'),
    [
      T('打破传统基安蒂旧规，引入赤霞珠、梅洛等波尔多品种或全新法国小橡木桶酿造顶级佳酿', '打破傳統基安蒂舊規，引入赤霞珠、梅洛等波爾多品種或全新法國小橡木桶釀造頂級佳釀', 'They broke rigid local laws to use Bordeaux grapes and French barriques for world-class reds'),
      T('它们都是高糖度的起泡甜酒', '它們都是高糖度的氣泡甜酒', 'They are sweet sparkling wines'),
      T('它们全部产自意大利最北部的阿尔卑斯雪山', '它們全部產自意大利最北部的阿爾卑斯雪山', 'They are made in the Alps'),
      T('它们只用 100% 白葡萄酿造', '它們只用 100% 白葡萄釀造', 'They use 100% white grapes')
    ], 0,
    T('当年它们因不合旧法规只能降级标作餐酒或 IGT，如今已成为意大利最昂贵、最受追捧的顶级酒款。', '當年它們因不合舊法規只能降級標作餐酒或 IGT，如今已成為意大利最昂貴、最受追捧的頂級酒款。', 'Once forced into humble table-wine/IGT tiers, Super Tuscans now rank among Italy’s finest icons.')
  ),
  Q('e-provence-rose', 'regions',
    T('像 Miraval、Whispering Angel 这类风靡全球奢华酒店泳池与酒廊的干型浅色桃红，最著名的故乡是？', '像 Miraval、Whispering Angel 這類風靡全球奢華酒店泳池與酒廊的乾型淺色桃紅，最著名的故鄉是？', 'Which French region is the global capital of pale, bone-dry rosé like Miraval and Whispering Angel?'),
    [
      T('法国普罗旺斯（Provence）', '法國普羅旺斯（Provence）', 'Provence, France'),
      T('法国香槟（Champagne）', '法國香檳（Champagne）', 'Champagne, France'),
      T('法国夏布利（Chablis）', '法國夏布利（Chablis）', 'Chablis, France'),
      T('德国摩泽尔（Mosel）', '德國摩澤爾（Mosel）', 'Mosel, Germany')
    ], 0,
    T('普罗旺斯地中海气候与歌海娜、神索等品种造就了干爽、白桃与海盐矿感兼备的经典桃红风格。', '普羅旺斯地中海氣候與歌海娜、神索等品種造就了乾爽、白桃與海鹽礦感兼備的經典桃紅風格。', 'Provence sets the global template for pale, crisp, saline dry rosé.')
  ),
  Q('e-alsace-bottle', 'labels',
    T('在餐厅酒柜里看到修长纤细的“笛型瓶（Flute Bottle）”，里面最常装的是哪类葡萄酒？', '在餐廳酒櫃裡看到修長纖細的「笛型瓶（Flute Bottle）」，裡面最常裝的是哪類葡萄酒？', 'A tall, slender flute-shaped bottle most commonly holds wines from which regions?'),
    [
      T('德国摩泽尔或法国阿尔萨斯的雷司令、琼瑶浆等芳香型白葡萄酒', '德國摩澤爾或法國阿爾薩斯的雷司令、瓊瑤漿等芳香型白葡萄酒', 'Aromatic whites from Germany (Mosel) or France (Alsace), such as Riesling'),
      T('法国波尔多左岸赤霞珠', '法國波爾多左岸赤霞珠', 'Left Bank Bordeaux Cabernet'),
      T('葡萄牙 20 年茶色波特酒', '葡萄牙 20 年茶色波特酒', '20-Year Tawny Port'),
      T('意大利巴罗洛红酒', '意大利巴羅洛紅酒', 'Italian Barolo')
    ], 0,
    T('瓶型也是读酒利器：高肩瓶常见波尔多/赤霞珠，斜肩瓶常见勃艮第/黑皮诺/霞多丽，修长笛型瓶常见雷司令。', '瓶型也是讀酒利器：高肩瓶常見波爾多/赤霞珠，斜肩瓶常見勃艮第/黑皮諾/霞多麗，修長笛型瓶常見雷司令。', 'Bottle shapes signal style: high-shoulder Bordeaux, sloped Burgundy, and slender Alsace/German flutes.')
  ),
  Q('e-champagne-vintage', 'sparkling',
    T('为什么像 Dom Pérignon、Cristal、Salon 这类“年份香槟（Vintage Champagne）”并不是每年都会出产？', '為什麼像 Dom Pérignon、Cristal、Salon 這類「年份香檳（Vintage Champagne）」並不是每年都會出產？', 'Why are prestige Vintage Champagnes like Dom Pérignon, Cristal, and Salon not produced every year?'),
    [
      T('只有在气候格外理想的优秀年份，酒庄才会用该单一年的优质葡萄单独酿造年份香槟', '只有在氣候格外理想的優秀年份，酒莊才會用該單一年的優質葡萄單獨釀造年份香檳', 'Houses only declare a vintage when the single harvest achieves exceptional quality'),
      T('法律禁止香槟区连续两年酿酒', '法律禁止香檳區連續兩年釀酒', 'Law forbids consecutive harvests'),
      T('因为葡萄树隔年才结果', '因為葡萄樹隔年才結果', 'Vines only bear fruit every other year'),
      T('酒庄故意停产制造饥饿营销', '酒莊故意停產製造飢餓營銷', 'Pure artificial scarcity unrelated to weather')
    ], 0,
    T('香槟产区纬度高气候冷凉，年份波动大，一般年份葡萄会混入无年份（NV）基酒，好年份才单独出年份酒。', '香檳產區緯度高氣候冷涼，年份波動大，一般年份葡萄會混入無年份（NV）基酒，好年份才單獨出年份酒。', 'Champagne’s cool northern climate varies widely; only standout harvests earn a vintage release.')
  ),
  Q('e-champagne-glass', 'sparkling',
    T('如今顶级餐厅与侍酒师喝高端年份香槟（如 Krug、Dom Pérignon）时，为什么更倾向用郁金香杯或白葡萄酒杯而非极窄的细长笛杯？', '如今頂級餐廳與侍酒師喝高端年份香檳（如 Krug、Dom Pérignon）時，為什麼更傾向用鬱金香杯或白葡萄酒杯而非極窄的細長笛杯？', 'Why do top sommeliers now serve prestige Champagne in tulip or white-wine glasses instead of narrow flutes?'),
    [
      T('宽一点的杯肚能充分聚拢并释放烤面包、坚果与花果等复杂香气，细长笛杯会把香气锁死', '寬一點的杯肚能充分聚攏並釋放烤麵包、堅果與花果等複雜香氣，細長笛杯會把香氣鎖死', 'A wider bowl allows complex brioche, nut, and orchard aromas to open up, whereas narrow flutes trap them'),
      T('因为细长笛杯装的酒量太少', '因為細長笛杯裝的酒量太少', 'Flutes hold too little wine'),
      T('因为白葡萄酒杯能让气泡瞬间全部消失', '因為白葡萄酒杯能讓氣泡瞬間全部消失', 'To flatten all the bubbles instantly'),
      T('因为郁金香杯更容易清洗', '因為鬱金香杯更容易清洗', 'Only because tulips are easier to wash')
    ], 0,
    T('记住：高端香槟本质上是“带气泡的顶级白葡萄酒”，需要空间呼吸。', '記住：高端香檳本質上是「帶氣泡的頂級白葡萄酒」，需要空間呼吸。', 'Great Champagne is fine white wine with bubbles — it needs room to breathe.')
  ),
  Q('e-magnum', 'labels',
    T('酒单上看到的 “Magnum（大瓶装）” 容量是多少，为什么藏家格外偏爱它？', '酒單上看到的「Magnum（大瓶裝）」容量是多少，為什麼藏家格外偏愛它？', 'What volume is a Magnum bottle, and why do collectors prize it for ageing?'),
    [
      T('1.5 升（两瓶标准装）；液面与瓶口氧气比例更小，陈年演进更缓慢优雅', '1.5 升（兩瓶標準裝）；液面與瓶口氧氣比例更小，陳年演進更緩慢優雅', '1.5 L (two standard bottles); lower oxygen-to-wine ratio lets it age more slowly and gracefully'),
      T('375 毫升（半瓶装），适合一人独饮', '375 毫升（半瓶裝），適合一人獨飲', '375 ml half-bottle for solo drinking'),
      T('500 毫升，专用于匈牙利托卡伊', '500 毫升，專用於匈牙利托卡伊', '500 ml used only for Tokaji'),
      T('750 毫升，只是玻璃更厚', '750 毫升，只是玻璃更厚', '750 ml with thicker glass')
    ], 0,
    T('标准装是 750 ml，半瓶装是 375 ml（常见于苏玳甜酒），Magnum 则是 1.5 L，被誉为最适合顶级香槟与波尔多陈年的完美尺寸。', '標準裝是 750 ml，半瓶裝是 375 ml（常見於蘇玳甜酒），Magnum 則是 1.5 L，被譽為最適合頂級香檳與波爾多陳年的完美尺寸。', 'Standard = 750 ml, Half = 375 ml, Magnum = 1.5 L — the gold standard for slow ageing.')
  ),
  Q('e-japan-koshu', 'grapes',
    T('在全日空头等/商务舱或东京安缦酒店酒单上常见的日本本土代表白葡萄是什么？', '在全日空頭等/商務艙或東京安縵酒店酒單上常見的日本本土代表白葡萄是什麼？', 'Which indigenous Japanese white grape frequently appears on ANA flights and Tokyo luxury hotel lists?'),
    [
      T('甲州（Koshu），风格清雅细腻、带柚子柑橘香，绝配寿司刺身', '甲州（Koshu），風格清雅細膩、帶柚子柑橘香，絕配壽司刺身', 'Koshu — delicate yuzu and citrus character, ideal with sushi and sashimi'),
      T('赤霞珠（Cabernet Sauvignon）', '赤霞珠（Cabernet Sauvignon）', 'Cabernet Sauvignon'),
      T('内比奥罗（Nebbiolo）', '內比奧羅（Nebbiolo）', 'Nebbiolo'),
      T('歌蕾拉（Glera）', '歌蕾拉（Glera）', 'Glera')
    ], 0,
    T('山梨县甲州干白酒精度偏低、矿感细腻、不抢鱼生鲜甜，是日本葡萄酒走向世界的一张名片。', '山梨縣甲州乾白酒精度偏低、礦感細膩、不搶魚生鮮甜，是日本葡萄酒走向世界的一張名片。', 'Yamanashi Koshu offers subtle citrus and gentle alcohol that harmonises with delicate Japanese cuisine.')
  ),
  Q('e-austria-gv', 'grapes',
    T('奥地利最具代表性的招牌白葡萄，常带青苹果、白胡椒辛香与清爽高酸的是？', '奧地利最具代表性的招牌白葡萄，常帶青蘋果、白胡椒辛香與清爽高酸的是？', 'Which signature Austrian white grape is famous for green apple, crisp acidity, and white pepper?'),
    [
      T('绿维特利纳（Grüner Veltliner）', '綠維特利納（Grüner Veltliner）', 'Grüner Veltliner'),
      T('维欧尼（Viognier）', '維歐尼（Viognier）', 'Viognier'),
      T('赛美蓉（Sémillon）', '賽美蓉（Sémillon）', 'Sémillon'),
      T('莫斯卡托（Moscato）', '莫斯卡托（Moscato）', 'Moscato')
    ], 0,
    T('绿维特利纳是公认的“蔬菜与炸物配餐神器”，芦笋、沙拉和炸小牛排都能轻松驾驭。', '綠維特利納是公認的「蔬菜與炸物配餐神器」，蘆筍、沙律和炸小牛排都能輕鬆駕馭。', 'Grüner Veltliner is a sommelier favourite for tricky pairings like asparagus and fried dishes.')
  ),
  Q('e-greece-assyrtiko', 'grapes',
    T('希腊圣托里尼火山岩岛屿最著名的极高酸、海盐矿感白葡萄是什么？', '希臘聖托里尼火山岩島嶼最著名的極高酸、海鹽礦感白葡萄是什麼？', 'Which volcanic-soil white grape from Santorini, Greece is famed for razor acidity and sea-salt minerality?'),
    [
      T('阿斯提可（Assyrtiko）', '阿斯提可（Assyrtiko）', 'Assyrtiko'),
      T('长相思（Sauvignon Blanc）', '長相思（Sauvignon Blanc）', 'Sauvignon Blanc'),
      T('琼瑶浆（Gewürztraminer）', '瓊瑤漿（Gewürztraminer）', 'Gewürztraminer'),
      T('黑皮诺（Pinot Noir）', '黑皮諾（Pinot Noir）', 'Pinot Noir')
    ], 0,
    T('圣托里尼老藤阿斯提可即使在烈日炎热的岛屿也能保持惊人高酸与火山燧石咸鲜，是米其林海鲜名店常客。', '聖托里尼老藤阿斯提可即使在烈日炎熱的島嶼也能保持驚人高酸與火山燧石鹹鮮，是米芝蓮海鮮名店常客。', 'Santorini Assyrtiko retains piercing acidity and volcanic salinity even under hot Aegean sun.')
  ),
  Q('e-china-aoyun', 'regions',
    T('屡登全球奢华酒店与米其林酒单的中国香格里拉高海拔旗舰红酒“敖云（Ao Yun）”由哪一产区与集团打造？', '屢登全球奢華酒店與米芝蓮酒單的中國香格里拉高海拔旗艦紅酒「敖雲（Ao Yun）」由哪一產區與集團打造？', 'Where is China’s flagship high-altitude red wine Ao Yun produced?'),
    [
      T('中国云南香格里拉梅里雪山脚下（海拔 2200–2600 米，LVMH 打造）', '中國雲南香格里拉梅里雪山腳下（海拔 2200–2600 米，LVMH 打造）', 'Shangri-La, Yunnan at 2,200–2,600 m elevation (by LVMH)'),
      T('中国海南海口海滨葡萄园', '中國海南海口海濱葡萄園', 'Coastal Haikou, Hainan'),
      T('中国东北长白山冰酒产区', '中國東北長白山冰酒產區', 'Changbai Mountain, Northeast China'),
      T('中国上海崇明岛', '中國上海崇明島', 'Chongming Island, Shanghai')
    ], 0,
    T('敖云意为“翱翔云端”，在喜马拉雅山麓高海拔梯田种植赤霞珠与品丽珠，已成为中国精品红酒的世界名片。', '敖雲意為「翱翔雲端」，在喜馬拉雅山麓高海拔梯田種植赤霞珠與品麗珠，已成為中國精品紅酒的世界名片。', 'Grown across four Himalayan-foothill villages in Yunnan, Ao Yun is China’s most famous luxury Bordeaux-style red.')
  ),
  Q('e-poultry-pairing', 'pairing',
    T('点了一道烤鸭胸、烤乳鸽或菌菇烩鸡，若想喝红酒又怕单宁太重压过菜肴，哪种红酒最贴合？', '點了一道烤鴨胸、烤乳鴿或菌菇燴雞，若想喝紅酒又怕單寧太重壓過菜餚，哪種紅酒最貼合？', 'For roast duck breast, pigeon, or mushroom chicken, which red wine matches best without overwhelming the dish?'),
    [
      T('勃艮第或新西兰黑皮诺（单宁柔和、酸度明快、带森林菌菇与红果香）', '勃艮第或紐西蘭黑皮諾（單寧柔和、酸度明快、帶森林菌菇與紅果香）', 'Burgundy or New Zealand Pinot Noir (silky tannins, bright acidity, earthy red fruit)'),
      T('极年轻高单宁的澳洲浓烈设拉子', '極年輕高單寧的澳洲濃烈設拉子', 'Young, blockbuster Australian Shiraz'),
      T('高甜度波特酒', '高甜度波特酒', 'Sweet Vintage Port'),
      T('冰镇极干夏布利', '冰鎮極乾夏布利', 'Bone-dry Chablis')
    ], 0,
    T('黑皮诺的活泼酸度能切开鸭皮油脂，轻盈单宁与禽肉质感丝丝入扣。', '黑皮諾的活潑酸度能切開鴨皮油脂，輕盈單寧與禽肉質感絲絲入扣。', 'Pinot Noir’s bright acidity slices through duck fat while its gentle tannins respect poultry.')
  ),
  Q('e-chinese-pairing', 'pairing',
    T('吃粤菜清蒸东星斑、虾饺等鲜甜清淡菜肴时，选酒最容易踩的雷区是什么？', '吃粵菜清蒸東星斑、蝦餃等鮮甜清淡菜餚時，選酒最容易踩的雷區是什麼？', 'What is the biggest wine-pairing mistake with delicate steamed Cantonese fish and dim sum?'),
    [
      T('选了高单宁重橡木桶干红，容易让鲜甜海鲜泛出苦涩金属味', '選了高單寧重橡木桶乾紅，容易讓鮮甜海鮮泛出苦澀金屬味', 'Choosing heavy, tannic oaked red wine, which turns delicate fish bitter and metallic'),
      T('选了清爽高酸香槟或夏布利干白', '選了清爽高酸香檳或夏布利乾白', 'Choosing crisp Champagne or Chablis'),
      T('选了日本甲州干白或普罗旺斯桃红', '選了日本甲州乾白或普羅旺斯桃紅', 'Choosing Japanese Koshu or Provence rosé'),
      T('把白葡萄酒适当冰镇后饮用', '把白葡萄酒適當冰鎮後飲用', 'Serving white wine chilled')
    ], 0,
    T('清蒸海鲜配香槟、夏布利、甲州或清新雷司令最能衬托鱼肉本身的甘甜。', '清蒸海鮮配香檳、夏布利、甲州或清新雷司令最能襯托魚肉本身的甘甜。', 'Steamed fish sings alongside Champagne, Chablis, Koshu, or crisp dry Riesling.')
  ),
  Q('e-cheese-pairing', 'pairing',
    T('蓝纹奶酪（如洛克福 Roquefort、斯蒂尔顿 Stilton）浓烈咸香，西餐最经典的绝配是？', '藍紋芝士（如洛克福 Roquefort、斯蒂爾頓 Stilton）濃烈鹹香，西餐最經典的絕配是？', 'What is the classic fine-dining pairing for pungent, salty blue cheese like Roquefort or Stilton?'),
    [
      T('苏玳贵腐甜白或陈年茶色波特（甜咸碰撞产生神奇和谐）', '蘇玳貴腐甜白或陳年茶色波特（甜鹹碰撞產生神奇和諧）', 'Sauternes or aged Tawny Port (classic sweet-and-salty contrast)'),
      T('清淡寡味的极轻酒体干白', '清淡寡味的極輕酒體乾白', 'Ultra-light neutral dry white'),
      T('年轻酸涩的干型桃红', '年輕酸澀的乾型桃紅', 'Crisp young dry rosé'),
      T('无酒精气泡水', '無酒精氣泡水', 'Sparkling water only')
    ], 0,
    T('咸味奶酪配甜润高酸的贵腐酒或坚果风味波特酒，是欧洲米其林餐厅餐后奶酪车的经典保留节目。', '鹹味芝士配甜潤高酸的貴腐酒或堅果風味波特酒，是歐洲米芝蓮餐廳餐後芝士車的經典保留節目。', 'Sweet-and-salty tension between blue cheese and Sauternes or Port is a classic Michelin finale.')
  ),
  Q('e-terroir', 'regions',
    T('葡萄酒领域最常提到的法语词 “Terroir（风土）” 涵盖哪些核心要素？', '葡萄酒領域最常提到的法語詞「Terroir（風土）」涵蓋哪些核心要素？', 'What does the French wine term “Terroir” encompass?'),
    [
      T('当地气候、土壤、地形坡度与微环境等自然生长条件的总和', '當地氣候、土壤、地形坡度與微環境等自然生長條件的總和', 'The combined natural environment: climate, soil, slope, and microclimate'),
      T('仅仅指葡萄酒瓶的玻璃材质', '僅僅指葡萄酒瓶的玻璃材質', 'Only the glass used for the bottle'),
      T('酿酒师的个人国籍', '釀酒師的個人國籍', 'The winemaker’s nationality'),
      T('酒庄餐厅的装潢风格', '酒莊餐廳的裝潢風格', 'The estate’s architectural decor')
    ], 0,
    T('同样的黑皮诺种在勃艮第不同坡向与土层上，风味就能天差地别，这就是风土的魅力。', '同樣的黑皮諾種在勃艮第不同坡向與土層上，風味就能天差地別，這就是風土的魅力。', 'Terroir explains why the same grape tastes unmistakably different from one vineyard to the next.')
  ),
  Q('e-biodynamic', 'basics',
    T('高端酒单（如 Domaine Leflaive、Château Pontet-Canet）常标注“生物动力法（Biodynamic）”，它指的是？', '高端酒單（如 Domaine Leflaive、Château Pontet-Canet）常標註「生物動力法（Biodynamic）」，它指的是？', 'What does “Biodynamic” mean on top wine lists like Domaine Leflaive or Château Pontet-Canet?'),
    [
      T('在有机种植基础上，不使用化学合成农药，并依循自然生态循环与历法管理葡萄园', '在有機種植基礎上，不使用化學合成農藥，並依循自然生態循環與曆法管理葡萄園', 'Organic farming without synthetic chemicals, treating the vineyard as a holistic self-sustaining ecosystem'),
      T('用全自动机器人在室内无土栽培葡萄', '用全自動機器人在室內無土栽培葡萄', 'Hydroponic robotic indoor grape farming'),
      T('用电力加速葡萄酒在 24 小时内陈年', '用電力加速葡萄酒在 24 小時內陳年', 'Using electric currents to age wine in 24 hours'),
      T('在酒里添加益生菌发酵', '在酒裡添加益生菌發酵', 'Adding probiotics to finished wine')
    ], 0,
    T('全球越来越多顶级名庄转向有机与生物动力种植，以追求更纯净的果味表达与土壤生命力。', '全球越來越多頂級名莊轉向有機與生物動力種植，以追求更純淨的果味表達與土壤生命力。', 'Many of the world’s top estates farm organically or biodynamically for vibrant, site-expressive fruit.')
  ),
  Q('e-cuvee-prestige', 'sparkling',
    T('香槟酒庄的 “Prestige Cuvée（顶级特酿）”，例如 Dom Pérignon、Cristal、La Grande Dame，通常代表什么？', '香檳酒莊的「Prestige Cuvée（頂級特釀）」，例如 Dom Pérignon、Cristal、La Grande Dame，通常代表什麼？', 'What does a Champagne house’s “Prestige Cuvée” (like Dom Pérignon or Cristal) represent?'),
    [
      T('酒庄精选最顶级葡萄园果实、历经更长酒泥陈年打造的最高旗舰代表作', '酒莊精選最頂級葡萄園果實、歷經更長酒泥陳年打造的最高旗艦代表作', 'The house’s flagship top wine crafted from its finest grapes and extended lees ageing'),
      T('酒庄售价最低的入门级畅销款', '酒莊售價最低的入門級暢銷款', 'The house’s entry-level house pour'),
      T('只供应给航空公司的定制廉价酒', '只供應給航空公司的定制廉價酒', 'Budget wine bottled only for airlines'),
      T('必须含糖超过 50 g/L 的甜香槟', '必須含糖超過 50 g/L 的甜香檳', 'Sweet Champagne above 50 g/L sugar')
    ], 0,
    T('头等舱与奢华酒店香槟单的顶层往往就是各大香槟名庄的 Prestige Cuvée 旗舰款。', '頭等艙與奢華酒店香檳單的頂層往往就是各大香檳名莊的 Prestige Cuvée 旗艦款。', 'Prestige Cuvées sit at the summit of First Class and luxury hotel Champagne lists.')
  ),
  Q('e-barolo-vs-barbaresco', 'regions',
    T('意大利皮埃蒙特的双雄 Barolo 与 Barbaresco 均由 100% 内比奥罗酿造，两者风格通常如何区分？', '意大利皮埃蒙特的雙雄 Barolo 與 Barbaresco 均由 100% 內比奧羅釀造，兩者風格通常如何區分？', 'Both made from 100% Nebbiolo in Piedmont, how do Barolo and Barbaresco generally compare?'),
    [
      T('Barolo 通常更雄浑强劲、陈年要求更长；Barbaresco 往往更早柔化、风格细腻优雅', 'Barolo 通常更雄渾強勁、陳年要求更長；Barbaresco 往往更早柔化、風格細膩優雅', 'Barolo is typically more powerful with longer statutory ageing; Barbaresco is often silkier earlier'),
      T('Barolo 是白葡萄酒；Barbaresco 是红葡萄酒', 'Barolo 是白葡萄酒；Barbaresco 是紅葡萄酒', 'Barolo is white; Barbaresco is red'),
      T('Barbaresco 是甜型起泡酒', 'Barbaresco 是甜型氣泡酒', 'Barbaresco is sweet sparkling'),
      T('Barolo 产自托斯卡纳，不在皮埃蒙特', 'Barolo 產自托斯卡納，不在皮埃蒙特', 'Barolo is in Tuscany, not Piedmont')
    ], 0,
    T('传统上常把巴罗洛比作“酒中之王”，巴巴莱斯科比作“酒中之后”，两者皆为意大利最高 DOCG 产区。', '傳統上常把巴羅洛比作「酒中之王」，巴巴萊斯科比作「酒中之后」，兩者皆為意大利最高 DOCG 產區。', 'Traditionally dubbed the King (Barolo) and Queen (Barbaresco) of Piedmontese wine.')
  ),
  Q('e-south-africa-constance', 'labels',
    T('南非传奇甜酒 Klein Constantia Vin de Constance 的独特之处在于？', '南非傳奇甜酒 Klein Constantia Vin de Constance 的獨特之處在於？', 'What makes South Africa’s legendary Vin de Constance distinctive?'),
    [
      T('不加烈、通常不依赖贵腐，而是让小粒白麝香葡萄在枝头自然风干晚收，酸甜平衡且充满柑橘生姜香', '不加烈、通常不依賴貴腐，而是讓小粒白麝香葡萄在枝頭自然風乾晚收，酸甜平衡且充滿柑橘生薑香', 'Unfortified natural sweet wine from vine-raisined Muscat grapes, balancing citrus, ginger, and bright acid'),
      T('它是高单宁干红赤霞珠', '它是高單寧乾紅赤霞珠', 'It is a tannic dry Cabernet'),
      T('它是加烈到 22% 的干型雪莉酒', '它是加烈到 22% 的乾型雪莉酒', 'It is a 22% dry Sherry'),
      T('它是罐中法桃红起泡酒', '它是缸中法桃紅氣泡酒', 'It is a tank-method rosé sparkling')
    ], 0,
    T('早在 18–19 世纪便风靡欧洲皇室与拿破仑酒窖，至今仍是全球顶级米其林餐厅甜酒单常青树。', '早在 18–19 世紀便風靡歐洲皇室與拿破崙酒窖，至今仍是全球頂級米芝蓮餐廳甜酒單常青樹。', 'Prized by European courts since the 18th century, Vin de Constance remains a fine-dining dessert classic.')
  ),
  Q('e-sweet-not-cloying', 'basics',
    T('为什么像滴金（Château d’Yquem）、托卡伊贵腐或冰酒虽然含糖极高，喝起来却丝毫不显甜腻？', '為什麼像滴金（Château d’Yquem）、托卡伊貴腐或冰酒雖然含糖極高，喝起來卻絲毫不顯甜膩？', 'Why do great sweet wines like Sauternes, Tokaji, and Icewine taste vibrant rather than cloyingly syrupy?'),
    [
      T('它们同时拥有极高的天然酸度，酸甜形成立体张力与清爽收尾', '它們同時擁有極高的天然酸度，酸甜形成立體張力與清爽收尾', 'Electric natural acidity balances the high sugar for a lifted, crisp finish'),
      T('因为它们其实完全不含糖', '因為它們其實完全不含糖', 'Because they contain no sugar'),
      T('因为侍酒师上桌前兑了一半冰水', '因為侍酒師上桌前兌了一半冰水', 'They are diluted with ice water'),
      T('因为它们含有极高苦涩单宁', '因為它們含有極高苦澀單寧', 'Heavy bitter tannins mask the sugar')
    ], 0,
    T('“高甜配高酸”是一切伟大甜酒的灵魂，缺乏酸度的甜酒只会显得沉闷发腻。', '「高甜配高酸」是一切偉大甜酒的靈魂，缺乏酸度的甜酒只會顯得沉悶發膩。', 'High acidity is the backbone of every great sweet wine, preventing it from feeling heavy.')
  ),
  Q('e-primary-secondary-tertiary', 'basics',
    T('品酒时常把香气分为一类、二类、三类香气，其中陈年多年发展出的松露、皮革、湿树叶、坚果属于？', '品酒時常把香氣分為一類、二類、三類香氣，其中陳年多年發展出的松露、皮革、濕樹葉、堅果屬於？', 'In wine tasting, aromas of truffle, leather, forest floor, and dried nuts developed through ageing belong to which category?'),
    [
      T('三类香气（陈年香气 Tertiary）', '三類香氣（陳年香氣 Tertiary）', 'Tertiary aromas (from maturation and bottle age)'),
      T('一类香气（葡萄品种花果香 Primary）', '一類香氣（葡萄品種花果香 Primary）', 'Primary aromas (grape fruit & flowers)'),
      T('二类香气（发酵与橡木桶香 Secondary）', '二類香氣（發酵與橡木桶香 Secondary）', 'Secondary aromas (fermentation & oak)'),
      T('缺陷异味（Faults）', '缺陷異味（Faults）', 'Wine faults')
    ], 0,
    T('一类来自葡萄本身（花果草本），二类来自酿造过程（酵母、黄油、橡木），三类来自岁月陈年（皮革、松露、干果）。', '一類來自葡萄本身（花果草本），二類來自釀造過程（酵母、牛油、橡木），三類來自歲月陳年（皮革、松露、乾果）。', 'Primary = grape; Secondary = winemaking (yeast, oak, MLF); Tertiary = ageing complexity.')
  )
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const STYLE_LABELS = {
  sparkling: T('起泡酒 / 香槟', '氣泡酒 / 香檳', 'Sparkling / Champagne'),
  white: T('白葡萄酒', '白葡萄酒', 'White wine'),
  red: T('红葡萄酒', '紅葡萄酒', 'Red wine'),
  rose: T('桃红葡萄酒', '桃紅葡萄酒', 'Rosé wine'),
  sweet: T('甜酒 / 加强酒', '甜酒 / 加強酒', 'Sweet / Fortified wine')
};

const COUNTRY_LABELS = {
  france: T('法国', '法國', 'France'),
  italy: T('意大利', '意大利', 'Italy'),
  spain: T('西班牙', '西班牙', 'Spain'),
  germany: T('德国', '德國', 'Germany'),
  austria: T('奥地利', '奧地利', 'Austria'),
  greece: T('希腊', '希臘', 'Greece'),
  australia: T('澳大利亚', '澳洲', 'Australia'),
  nz: T('新西兰', '紐西蘭', 'New Zealand'),
  usa: T('美国', '美國', 'United States'),
  chile: T('智利', '智利', 'Chile'),
  argentina: T('阿根廷', '阿根廷', 'Argentina'),
  southafrica: T('南非', '南非', 'South Africa'),
  portugal: T('葡萄牙', '葡萄牙', 'Portugal'),
  hungary: T('匈牙利', '匈牙利', 'Hungary'),
  canada: T('加拿大', '加拿大', 'Canada'),
  china: T('中国', '中國', 'China'),
  japan: T('日本', '日本', 'Japan'),
  uk: T('英国', '英國', 'United Kingdom'),
  lebanon: T('黎巴嫩', '黎巴嫩', 'Lebanon')
};

function maskStyleClues(name) {
  return name
    .replace(/\b(Champagne|Prosecco|Rosé|Rosado|Blanc de Blancs|Brut|Port|Tawny|Icewine|Aszú|Rouge|Blanc|Sauvignon Blanc|Riesling|Merlot|Cabernet Sauvignon|Shiraz|Malbec)\b/gi, '—')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildQuestionPool(wines) {
  const dynamic = [];
  const allCountries = Object.keys(COUNTRY_LABELS);
  const allStyles = Object.keys(STYLE_LABELS);

  for (const w of wines) {
    // 1. Country recognition (foundational geography)
    const wrongCountries = shuffle(allCountries.filter((c) => c !== w.country)).slice(0, 3);
    dynamic.push({
      id: `dyn-country-${w.id}`,
      topic: 'venues',
      wine: w,
      prompt: T(
        `出现在「${w.venue[0]}」酒单中的这款名酒，产自哪个国家？`,
        `出現在「${w.venue[1]}」酒單中的這款名酒，產自哪個國家？`,
        `Featured at ${w.venue[2]}, which country does this bottle come from?`
      ),
      subtitle: w.name,
      options: [COUNTRY_LABELS[w.country], ...wrongCountries.map((c) => COUNTRY_LABELS[c])],
      answer: 0,
      explain: T(
        `${w.name} 产自${w.region[0]}，核心品种为${w.grape[0]}。`,
        `${w.name} 產自${w.region[1]}，核心品種為${w.grape[1]}。`,
        `${w.name} comes from ${w.region[2]} (${w.grape[2]}).`
      )
    });

    // 2. Style recognition (with style words masked so it's a real check)
    const masked = maskStyleClues(w.name);
    if (masked.length >= 4) {
      const wrongStyles = shuffle(allStyles.filter((s) => s !== w.style)).slice(0, 3);
      dynamic.push({
        id: `dyn-style-${w.id}`,
        topic: 'venues',
        wine: w,
        prompt: T(
          `酒单上看到「${masked}」（${w.region[0]}），它属于哪一大类葡萄酒？`,
          `酒單上看到「${masked}」（${w.region[1]}），它屬於哪一大類葡萄酒？`,
          `Spotted on a list from ${w.region[2]}, which major style is “${masked}”?`
        ),
        options: [STYLE_LABELS[w.style], ...wrongStyles.map((s) => STYLE_LABELS[s])],
        answer: 0,
        explain: T(
          `${w.name} 属于${STYLE_LABELS[w.style][0]}（${w.classification[0]}），风味：${w.aromas[0]}。`,
          `${w.name} 屬於${STYLE_LABELS[w.style][1]}（${w.classification[1]}），風味：${w.aromas[1]}。`,
          `${w.name} is a ${STYLE_LABELS[w.style][2]} (${w.classification[2]}).`
        )
      });
    }
  }

  return [...STATIC_QUESTIONS, ...EXTRA_CORE_QUESTIONS, ...dynamic];
}

export function drawRandomSession(pool, topic = 'all', count = 15, wrongIds = []) {
  let filtered = topic === 'wrong'
    ? pool.filter((q) => wrongIds.includes(q.id))
    : topic === 'all'
      ? pool
      : pool.filter((q) => q.topic === topic);

  if (!filtered.length) filtered = pool;

  const picked = shuffle(filtered).slice(0, Math.min(count, filtered.length));
  return picked.map((q) => {
    const order = shuffle(q.options.map((_, idx) => idx));
    return {
      ...q,
      optionOrder: order,
      mixedOptions: order.map((idx) => q.options[idx]),
      correctIndex: order.indexOf(q.answer)
    };
  });
}

export function hydrateSession(pool, savedItems) {
  if (!Array.isArray(savedItems) || !savedItems.length) return null;
  const byId = new Map(pool.map((q) => [q.id, q]));
  const restored = [];
  for (const item of savedItems) {
    if (!item || typeof item.id !== 'string' || !Array.isArray(item.order)) continue;
    const q = byId.get(item.id);
    if (!q || item.order.length !== q.options.length) continue;
    if (item.order.some((i) => typeof i !== 'number' || i < 0 || i >= q.options.length)) continue;
    restored.push({
      ...q,
      optionOrder: item.order,
      mixedOptions: item.order.map((idx) => q.options[idx]),
      correctIndex: item.order.indexOf(q.answer)
    });
  }
  return restored.length ? restored : null;
}
