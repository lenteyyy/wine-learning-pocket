import { EXTRA_CORE_QUESTIONS } from './quiz-extra.mjs?v=20261222e';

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
      T("红葡萄带皮发酵", "紅葡萄帶皮發酵", "Fermentation with red grape skins"),
      T("去皮压榨清汁发酵", "去皮壓榨清汁發酵", "Pressing juice off the skins before fermentation"),
      T("装瓶前加入食用色素", "裝瓶前加入食用色素", "Adding natural colour before bottling"),
      T("低温冷冻浓缩", "低溫冷凍濃縮", "Freezing grapes before pressing")
    ], 0,
    T('红葡萄果肉大多无色，色素与单宁都集中在果皮和葡萄籽中。', '紅葡萄果肉大多無色，色素與單寧都集中在果皮和葡萄籽中。', 'Grape pulp is mostly clear; colour and tannins are extracted from skins during maceration.')
  ),
  Q('b-white-skin', 'basics',
    T('白葡萄酒为什么几乎没有单宁涩感？', '白葡萄酒為什麼幾乎沒有單寧澀感？', 'Why do white wines typically have very little tannin?'),
    [
      T("发酵前压榨，减少果皮接触", "發酵前壓榨，減少果皮接觸", "The grape juice spends little time on skins"),
      T("发酵前加糖，减少酵母活性", "發酵前加糖，減少酵母活性", "The juice receives sugar before fermentation"),
      T("发酵时降温，减少酒精生成", "發酵時降溫，減少酒精生成", "The wine ferments at a lower temperature"),
      T("发酵后过滤，减少酒石结晶", "發酵後過濾，減少酒石結晶", "The wine is filtered to remove crystals")
    ], 0,
    T('绝大多数白葡萄酒采用去皮清汁发酵，因此口感以酸度、果香与清爽感为主。', '絕大多數白葡萄酒採用去皮清汁發酵，因此口感以酸度、果香與清爽感為主。', 'Pressing off the skins keeps tannin minimal so acidity and aroma lead.')
  ),
  Q('b-rose-make', 'basics',
    T('普罗旺斯等优质干型桃红葡萄酒的粉红色通常怎么来？', '普羅旺斯等優質乾型桃紅葡萄酒的粉紅色通常怎麼來？', 'How is the pale pink hue of dry Provence rosé typically made?'),
    [
      T("红葡萄短浸皮或轻柔压榨", "紅葡萄短浸皮或輕柔壓榨", "Brief skin contact or gentle pressing"),
      T("成品红酒与白酒直接混合", "成品紅酒與白酒直接混合", "Mixing finished red and white wines"),
      T("只使用果肉为粉红的葡萄", "只使用果肉為粉紅的葡萄", "Using only grapes with pink-coloured pulp"),
      T("红葡萄酒在橡木桶中褪色", "紅葡萄酒在橡木桶中褪色", "Fading finished red wine in oak barrels")
    ], 0,
    T('欧盟法规禁止静止桃红用红白酒直接勾兑（桃红香槟除外），主要靠短时间浸皮着色。', '歐盟法規禁止靜止桃紅用紅白酒直接勾兌（桃紅香檳除外），主要靠短時間浸皮著色。', 'EU rules prohibit blending still red and white for rosé; brief skin contact creates the hue.')
  ),
  Q('b-acidity-feel', 'basics',
    T('品酒时说的“酸度（Acidity）”在口腔里最直观的感受是什么？', '品酒時說的「酸度（Acidity）」在口腔裡最直觀的感受是什麼？', 'What is the clearest physical sign of high acidity in wine?'),
    [
      T("两颊生津，像喝柠檬汁", "兩頰生津，像喝檸檬汁", "Fresh lemon-like salivation"),
      T("类似浓茶带来的牙龈干涩感", "類似濃茶帶來的牙齦乾澀感", "Dry, gripping gums like strong tea"),
      T("喉咙后部的温热灼烧感", "喉嚨後部的溫熱灼燒感", "A warm sensation in the throat"),
      T("舌尖明显的糖浆黏稠感", "舌尖明顯的糖漿黏稠感", "A sweet syrupy coating on the tongue")
    ], 0,
    T('高酸度会让口腔迅速分泌唾液，带来清爽、解腻的活力。', '高酸度會讓口腔迅速分泌唾液，帶來清爽、解膩的活力。', 'Acidity triggers salivation and keeps wine crisp and food-friendly.')
  ),
  Q('b-tannin-feel', 'basics',
    T('品酒时说的“单宁（Tannin）”最像日常哪种饮品的口感？', '品酒時說的「單寧（Tannin）」最像日常哪種飲品的口感？', 'Which everyday drink sensation best mirrors tannin in red wine?'),
    [
      T("浓红茶带来的收敛和干涩", "濃紅茶帶來的收斂和乾澀", "The dry, gripping feeling of strong tea"),
      T("柠檬水带来的酸爽和生津", "檸檬水帶來的酸爽和生津", "The tart, mouth-watering feel of lemon"),
      T("苏打水带来的气泡和刺激", "梳打水帶來的氣泡和刺激", "The lively, prickling feel of soda water"),
      T("蜂蜜水带来的甜味和黏稠", "蜜糖水帶來的甜味和黏稠", "The sweet, coating feel of honey water")
    ], 0,
    T('单宁不是味道而是触感，会在牙龈和舌面带来干涩、收敛的结构感。', '單寧不是味道而是觸感，會在牙齦和舌面帶來乾澀、收斂的結構感。', 'Tannin is a tactile sensation of grip and dryness on the gums and tongue.')
  ),
  Q('b-body-feel', 'basics',
    T('品酒中的“酒体（Body）”通常用什么生活体验来类比？', '品酒中的「酒體（Body）」通常用什麼生活體驗來類比？', 'What everyday comparison best explains “body” in wine?'),
    [
      T("脱脂奶与全脂奶的口感轻重", "脫脂奶與全脂奶的口感輕重", "The weight of skim milk versus whole milk"),
      T("浅色酒与深色酒的颜色差异", "淺色酒與深色酒的顏色差異", "The colour of pale versus deep red wine"),
      T("薄玻璃瓶与厚玻璃瓶的重量", "薄玻璃瓶與厚玻璃瓶的重量", "The weight of a thin versus thick bottle"),
      T("平价酒与昂贵酒的标价差异", "平價酒與昂貴酒的標價差異", "The price of a budget versus premium wine")
    ], 0,
    T('酒体描述的是口中的重量与饱满度，由酒精度、残糖、萃取物与橡木桶共同决定，与品质高低无关。', '酒體描述的是口中的重量與飽滿度，由酒精度、殘糖、萃取物與橡木桶共同決定，與品質高低無關。', 'Body is perceived weight on the palate and does not equate to quality or price.')
  ),
  Q('b-dry-fruity', 'basics',
    T('一款闻起来充满熟桃子、热带水果香气的白葡萄酒，喝起来一定是甜的吗？', '一款聞起來充滿熟桃子、熱帶水果香氣的白葡萄酒，喝起來一定是甜的嗎？', 'If a white wine smells intensely of ripe peach and tropical fruit, must it taste sweet?'),
    [
      T("不一定，果香浓郁也可以是干型", "不一定，果香濃郁也可以是乾型", "No, an intensely fruity wine can still be dry"),
      T("一定是，果香浓郁代表残糖很高", "一定是，果香濃郁代表殘糖很高", "Yes, fruit aromas always indicate sugar"),
      T("一定是，白葡萄酒的果香来自糖", "一定是，白葡萄酒的果香來自糖", "Yes, fruit aromas in white wine come from sugar"),
      T("不一定，但新世界白酒必定是甜的", "不一定，但新世界白酒必定是甜的", "No, but New World white wines are always sweet")
    ], 0,
    T('干型（Dry）指发酵后残糖很低；成熟果香来自葡萄品种与气候，与甜度是两个独立维度。', '乾型（Dry）指發酵後殘糖很低；成熟果香來自葡萄品種與氣候，與甜度是兩個獨立維度。', 'Dryness means low residual sugar; fruitiness is aroma and completely separate.')
  ),
  Q('b-finish', 'basics',
    T('侍酒师常称赞一款名庄酒“余味（Finish）很长”，具体指什么？', '侍酒師常稱讚一款名莊酒「餘韻（Finish）很長」，具體指什麼？', 'When a sommelier praises a wine’s “long finish”, what are they describing?'),
    [
      T("咽下后风味在口中持续的时间", "嚥下後風味在口中持續的時間", "How long flavours linger after swallowing"),
      T("装瓶前葡萄酒在橡木桶的时间", "裝瓶前葡萄酒在橡木桶的時間", "How long the wine spends ageing in oak"),
      T("开瓶后葡萄酒在醒酒器的时间", "開瓶後葡萄酒在醒酒器的時間", "How long the wine spends in a decanter"),
      T("倒杯后起泡酒在杯中冒泡的时间", "倒杯後氣泡酒在杯中冒泡的時間", "How long the wine keeps bubbling in the glass")
    ], 0,
    T('纯净且持久的余味是衡量高端葡萄酒品质与平衡度的重要标准。', '純淨且持久的餘韻是衡量高端葡萄酒品質與平衡度的重要標準。', 'A clean, lingering finish is a hallmark of high-quality wine.')
  ),
  Q('b-tasting-order', 'basics',
    T('WSET 与专业品鉴的标准四步顺序是什么？', 'WSET 與專業品鑑的標準四步順序是什麼？', 'What is the standard four-step professional wine tasting order?'),
    [
      T("观色 → 闻香 → 品尝 → 总结", "觀色 → 聞香 → 品嘗 → 總結", "Appearance → Nose → Palate → Conclusion"),
      T("品尝 → 观色 → 闻香 → 醒酒", "品嚐 → 觀色 → 聞香 → 醒酒", "Palate → Appearance → Nose → Decant"),
      T("闻香 → 加冰 → 品尝 → 观色", "聞香 → 加冰 → 品嚐 → 觀色", "Nose → Chill → Palate → Appearance"),
      T("摇杯 → 一口咽下 → 看酒标", "搖杯 → 一口嚥下 → 看酒標", "Swirl → Swallow → Read label")
    ], 0,
    T('先观色判断色泽与演进，再闻香捕捉层次，随后入口评估结构，最后综合判断平衡与余味。', '先觀色判斷色澤與演進，再聞香捕捉層次，隨後入口評估結構，最後綜合判斷平衡與餘韻。', 'Appearance, Nose, Palate, and Conclusion build a systematic assessment.')
  ),
  Q('b-rose-sweetness', 'basics',
    T('颜色粉嫩的桃红葡萄酒（Rosé）一定是甜酒吗？', '顏色粉嫩的桃紅葡萄酒（Rosé）一定是甜酒嗎？', 'Are pink-coloured rosé wines always sweet?'),
    [
      T("不是，桃红可以是干型或甜型", "不是，桃紅可以是乾型或甜型", "No, rosé can be either dry or sweet"),
      T("是的，桃红葡萄酒都是甜型", "是的，桃紅葡萄酒都是甜型", "Yes, all rosé wines are sweet"),
      T("不是，但只有起泡桃红是干型", "不是，但只有氣泡桃紅是乾型", "No, but only sparkling rosé is dry"),
      T("是的，颜色越浅代表甜度越高", "是的，顏色越淺代表甜度越高", "Yes, paler colour always means more sweetness")
    ], 0,
    T('颜色深浅与甜度无关，像普罗旺斯和里奥哈的经典桃红皆为清爽干型。', '顏色深淺與甜度無關，像普羅旺斯和里奧哈的經典桃紅皆為清爽乾型。', 'Colour does not dictate sweetness; Provence and Rioja rosés are typically dry.')
  ),
  Q('b-cool-warm-climate', 'basics',
    T('同样是葡萄，种在“冷凉产区”与“温暖产区”酿出的酒通常有什么区别？', '同樣是葡萄，種在「冷涼產區」與「溫暖產區」釀出的酒通常有什麼區別？', 'How do cool-climate wines generally differ from warm-climate wines?'),
    [
      T("冷凉产区通常酸度较高，温暖产区果味较成熟", "冷涼產區通常酸度較高，溫暖產區果味較成熟", "Cool climates generally favour acidity; warm climates favour ripeness"),
      T("冷凉产区通常酒精较高，温暖产区果味较清淡", "冷涼產區通常酒精較高，溫暖產區果味較清淡", "Cool climates generally favour alcohol; warm climates favour freshness"),
      T("冷凉产区通常单宁更高，温暖产区葡萄无法成熟", "冷涼產區通常單寧更高，溫暖產區葡萄無法成熟", "Cool climates always raise tannin; warm climates prevent ripening"),
      T("冷凉产区通常残糖更高，温暖产区只能酿甜酒", "冷涼產區通常殘糖更高，溫暖產區只能釀甜酒", "Cool climates always raise sugar; warm climates produce only sweet wine")
    ], 0,
    T('阳光与热量促进糖分积累并消耗酸度，这是理解全球产区风格差异的第一把钥匙。', '陽光與熱量促進糖分積累並消耗酸度，這是理解全球產區風格差異的第一把鑰匙。', 'Heat increases sugar (potential alcohol) while lowering natural acidity.')
  ),
  Q('b-serving-temp', 'basics',
    T('关于不同类型葡萄酒的适饮温度，以下哪项最符合侍酒常识？', '關於不同類型葡萄酒的適飲溫度，以下哪項最符合侍酒常識？', 'Which serving temperature rule is standard sommelier practice?'),
    [
      T("起泡酒约 6–10 °C，饱满红酒约 16–18 °C", "氣泡酒約 6–10 °C，飽滿紅酒約 16–18 °C", "Sparkling at 6–10 °C; full-bodied red at 16–18 °C"),
      T("起泡酒约 16–18 °C，饱满红酒约 6–10 °C", "氣泡酒約 16–18 °C，飽滿紅酒約 6–10 °C", "Sparkling at 16–18 °C; full-bodied red at 6–10 °C"),
      T("起泡酒约 0 °C，饱满红酒也约 0 °C", "氣泡酒約 0 °C，飽滿紅酒也約 0 °C", "Sparkling at around 0 °C; full-bodied red also at 0 °C"),
      T("起泡酒约 25–30 °C，饱满红酒约 25–30 °C", "氣泡酒約 25–30 °C，飽滿紅酒約 25–30 °C", "Sparkling at 25–30 °C; full-bodied red also at 25–30 °C")
    ], 0,
    T('现代室内“室温”往往在 24–26 °C，对红酒偏高，稍微降温至 16–18 °C 口感会更紧致优雅。', '現代室內「室溫」往往在 24–26 °C，對紅酒偏高，稍微降溫至 16–18 °C 口感會更緊緻優雅。', 'Modern room temperature is too warm for reds; 16–18 °C keeps alcohol in check.')
  ),

  /* ── 2. 香槟与起泡酒 (sparkling) ── */
  Q('s-champagne-rule', 'sparkling',
    T('所有带气泡的葡萄酒都可以叫香槟（Champagne）吗？', '所有帶氣泡的葡萄酒都可以叫香檳（Champagne）嗎？', 'Can every sparkling wine legally be called Champagne?'),
    [
      T("不能，须符合香槟产区法定规范", "不能，須符合香檳產區法定規範", "No, it must meet Champagne’s legal rules"),
      T("可以，只要在法国境内生产即可", "可以，只要在法國境內生產即可", "Yes, provided it is made anywhere in France"),
      T("可以，只要采用瓶中二次发酵", "可以，只要採用瓶中二次發酵", "Yes, provided it is fermented in the bottle"),
      T("可以，只要以霞多丽为原料酿造", "可以，只要以霞多麗為原料釀造", "Yes, provided it is made from Chardonnay")
    ], 0,
    T('香槟是受原产地法律严格保护的产区名，意大利 Prosecco、西班牙 Cava 都是起泡酒但不是香槟。', '香檳是受原產地法律嚴格保護的產區名，意大利 Prosecco、西班牙 Cava 都是氣泡酒但不是香檳。', 'Champagne is a legally protected region; Prosecco and Cava are distinct sparkling styles.')
  ),
  Q('s-champagne-grapes', 'sparkling',
    T('香槟最经典、最核心的三大法定葡萄品种是什么？', '香檳最經典、最核心的三大法定葡萄品種是什麼？', 'What are the three classic grape varieties of Champagne?'),
    [
      T("霞多丽、黑皮诺、莫尼耶", "霞多麗、黑皮諾、莫尼耶", "Chardonnay, Pinot Noir, Meunier"),
      T("赤霞珠、梅洛、长相思", "赤霞珠、梅洛、長相思", "Cabernet Sauvignon, Merlot, Sauvignon Blanc"),
      T("雷司令、西拉、歌海娜", "雷司令、西拉、歌海娜", "Riesling, Syrah, Grenache"),
      T("歌蕾拉、桑娇维塞、内比奥罗", "歌蕾拉、桑嬌維塞、內比奧羅", "Glera, Sangiovese, Nebbiolo")
    ], 0,
    T('霞多丽贡献酸度与精细感，黑皮诺赋予骨架结构，莫尼耶带来圆润果香。', '霞多麗貢獻酸度與精細感，黑皮諾賦予骨架結構，莫尼耶帶來圓潤果香。', 'Chardonnay gives elegance, Pinot Noir structure, and Meunier approachable fruit.')
  ),
  Q('s-traditional-vs-tank', 'sparkling',
    T('香槟与意大利 Prosecco 在起泡工艺上的核心区别是什么？', '香檳與意大利 Prosecco 在氣泡工藝上的核心區別是什麼？', 'What is the main production difference between Champagne and Prosecco?'),
    [
      T("香槟在瓶中二次发酵，Prosecco 通常在罐中发酵", "香檳在瓶中二次發酵，Prosecco 通常在缸中發酵", "Champagne ferments in bottle; Prosecco usually in tank"),
      T("香槟在罐中二次发酵，Prosecco 通常在瓶中发酵", "香檳在缸中二次發酵，Prosecco 通常在瓶中發酵", "Champagne ferments in tank; Prosecco usually in bottle"),
      T("香槟靠人工充入气体，Prosecco 通常在瓶中发酵", "香檳靠人工充入氣體，Prosecco 通常在瓶中發酵", "Champagne is carbonated; Prosecco usually ferments in bottle"),
      T("香槟在罐中一次发酵，Prosecco 通常靠人工充气", "香檳在缸中一次發酵，Prosecco 通常靠人工充氣", "Champagne ferments once in tank; Prosecco is usually carbonated")
    ], 0,
    T('瓶中二次发酵带酒泥陈年造就香槟的烤面包、坚果香；罐中法则保留 Prosecco 新鲜清爽的青苹果与白花香。', '瓶中二次發酵帶酒泥陳年造就香檳的烤麵包、堅果香；缸中法則保留 Prosecco 新鮮清爽的青蘋果與白花香。', 'Bottle lees ageing gives Champagne brioche notes; tank method keeps Prosecco fresh and fruity.')
  ),
  Q('s-extra-dry-vs-brut', 'sparkling',
    T('酒单上香槟标注 Brut 和 Extra Dry，哪一个喝起来更甜？', '酒單上香檳標註 Brut 和 Extra Dry，哪一個喝起來更甜？', 'Which Champagne sweetness level is sweeter: Brut or Extra Dry?'),
    [
      T("Extra Dry较甜", "Extra Dry較甜", "Extra Dry is sweeter"),
      T("Brut较甜", "Brut較甜", "Brut is the sweeter one"),
      T("两者甜度相同", "兩者甜度相同", "Both have the same sweetness"),
      T("Extra Dry无糖", "Extra Dry無糖", "Extra Dry has no sugar at all")
    ], 0,
    T('Brut 残糖为 0–12 g/L，Extra Dry 为 12–17 g/L；Extra Dry 这个名字最容易误导初学者。', 'Brut 殘糖為 0–12 g/L，Extra Dry 為 12–17 g/L；Extra Dry 這個名字最容易誤導初學者。', 'Brut sits below 12 g/L while Extra Dry is 12–17 g/L — a classic naming trap.')
  ),
  Q('s-brut-nature', 'sparkling',
    T('香槟残糖分级中，代表“零补糖、自然极干”的术语是什么？', '香檳殘糖分級中，代表「零補糖、自然極乾」的術語是什麼？', 'Which term indicates zero added dosage and the driest Champagne style?'),
    [
      T("Brut Nature", "Brut Nature", "Brut Nature"),
      T("Demi-Sec", "Demi-Sec", "Demi-Sec"),
      T("Extra Dry", "Extra Dry", "Extra Dry"),
      T("Extra Brut", "Extra Brut", "Extra Brut")
    ], 0,
    T('从干到甜依次为：Brut Nature → Extra Brut → Brut → Extra Dry → Sec → Demi-Sec → Doux。', '從乾到甜依次為：Brut Nature → Extra Brut → Brut → Extra Dry → Sec → Demi-Sec → Doux。', 'Order from driest to sweetest: Brut Nature, Extra Brut, Brut, Extra Dry, Sec, Demi-Sec, Doux.')
  ),
  Q('s-bdb', 'sparkling',
    T('香槟酒标上写着 Blanc de Blancs（白中白），代表什么意思？', '香檳酒標上寫著 Blanc de Blancs（白中白），代表什麼意思？', 'What does Blanc de Blancs mean on a Champagne label?'),
    [
      T("以白葡萄酿成的白香槟，常用霞多丽", "以白葡萄釀成的白香檳，常用霞多麗", "White Champagne made from white grapes"),
      T("以黑葡萄酿成的白香槟，常用黑皮诺", "以黑葡萄釀成的白香檳，常用黑皮諾", "White Champagne made from black grapes"),
      T("以白葡萄酿成的不带气泡的静止酒", "以白葡萄釀成的不帶氣泡的靜止酒", "Still white wine made from white grapes"),
      T("以黑葡萄酿成的红色起泡葡萄酒", "以黑葡萄釀成的紅色氣泡葡萄酒", "Red sparkling wine made from black grapes")
    ], 0,
    T('白中白香槟以清冽细腻、白垩矿感和高酸著称，非常受顶级酒店酒单青睐。', '白中白香檳以清冽細膩、白堊礦感和高酸著稱，非常受頂級酒店酒單青睞。', 'Blanc de Blancs is prized for linear acidity, chalky minerality, and finesse.')
  ),
  Q('s-bdn', 'sparkling',
    T('香槟酒标上的 Blanc de Noirs（黑中白）是用什么葡萄酿造的？', '香檳酒標上的 Blanc de Noirs（黑中白）是用什麼葡萄釀造的？', 'What grapes are used to make Blanc de Noirs Champagne?'),
    [
      T("用黑皮诺或莫尼耶等黑葡萄酿成白酒", "用黑皮諾或莫尼耶等黑葡萄釀成白酒", "Black grapes such as Pinot Noir and Meunier"),
      T("用霞多丽或白皮诺等白葡萄酿成白酒", "用霞多麗或白皮諾等白葡萄釀成白酒", "White grapes such as Chardonnay and Pinot Blanc"),
      T("用赤霞珠或梅洛等黑葡萄酿成红酒", "用赤霞珠或梅洛等黑葡萄釀成紅酒", "Black grapes such as Cabernet and Merlot"),
      T("用雷司令或麝香等白葡萄酿成甜酒", "用雷司令或麝香等白葡萄釀成甜酒", "White grapes such as Riesling and Muscat")
    ], 0,
    T('红葡萄果肉是清澈的，迅速轻压去除果皮即可酿出酒体更饱满浓郁的白色香槟。', '紅葡萄果肉是清澈的，迅速輕壓去除果皮即可釀出酒體更飽滿濃郁的白色香檳。', 'Gentle pressing avoids skin pigment, yielding richer, fuller-bodied white Champagne.')
  ),
  Q('s-cava', 'sparkling',
    T('西班牙著名的起泡酒 Cava（卡瓦）通常采用什么工艺酿造？', '西班牙著名的氣泡酒 Cava（卡瓦）通常採用什麼工藝釀造？', 'Which method is used to make Spanish Cava?'),
    [
      T("传统法：在瓶中进行二次发酵", "傳統法：在瓶中進行二次發酵", "Traditional method: second fermentation in bottle"),
      T("罐中法：在密闭罐中二次发酵", "缸中法：在密閉缸中二次發酵", "Tank method: second fermentation in a sealed tank"),
      T("注气法：向静止酒中注入气体", "注氣法：向靜止酒中注入氣體", "Carbonation method: gas added to still wine"),
      T("蒸馏法：蒸馏后再混合气泡水", "蒸餾法：蒸餾後再混合氣泡水", "Distillation method: spirit blended with soda water")
    ], 0,
    T('Cava 采用传统法酿造，往往带有柑橘、苹果与一定酵母坚果香气，性价比极高。', 'Cava 採用傳統法釀造，往往帶有柑橘、蘋果與一定酵母堅果香氣，性價比極高。', 'Cava uses traditional bottle fermentation, delivering yeast complexity at great value.')
  ),
  Q('s-moscato', 'sparkling',
    T('在酒单上看到意大利 Moscato d’Asti，它通常是什么风格？', '在酒單上看到意大利 Moscato d’Asti，它通常是什麼風格？', 'What style is Italy’s Moscato d’Asti?'),
    [
      T("低酒精、微起泡、甜润花果香", "低酒精、微氣泡、甜潤花果香", "Low alcohol, lightly sparkling, sweet, floral"),
      T("高酒精、无气泡、干型高单宁", "高酒精、無氣泡、乾型高單寧", "High alcohol, still, dry and high in tannin"),
      T("低酒精、无气泡、干型带橡木味", "低酒精、無氣泡、乾型帶橡木味", "Low alcohol, still, dry and marked by oak"),
      T("高酒精、强气泡、干型面包香", "高酒精、強氣泡、乾型麵包香", "High alcohol, fully sparkling, dry and bready")
    ], 0,
    T('莫斯卡托通过低温中止发酵保留天然果甜与低酒精度，极易入口，适合搭甜点或作轻松开胃酒。', '莫斯卡托通過低溫中止發酵保留天然果甜與低酒精度，極易入口，適合搭甜品或作輕鬆開胃酒。', 'Arrested cool fermentation keeps alcohol low and floral peach sweetness bright.')
  ),
  Q('s-lees-brioche', 'sparkling',
    T('香槟里迷人的烤面包、饼干和烤榛子风味是怎么产生的？', '香檳裡迷人的烤麵包、餅乾和烤榛子風味是怎麼產生的？', 'What creates the brioche, biscuit, and toasted nut notes in Champagne?'),
    [
      T("酒泥陈年产生酵母自溶的风味", "酒泥陳年產生酵母自溶的風味", "Ageing on yeast lees, causing autolysis"),
      T("在葡萄汁中加入烘烤面包香料", "在葡萄汁中加入烘烤麵包香料", "Adding toasted-bread flavour to grape juice"),
      T("葡萄果皮本身含有烤面包香气", "葡萄果皮本身含有烤麵包香氣", "Extracting toast aromas from grape skins"),
      T("高温杀菌过程产生烤面包风味", "高溫殺菌過程產生烤麵包風味", "Heating the wine during pasteurisation")
    ], 0,
    T('瓶中二次发酵结束后，酵母与酒液长期接触自溶，陈年越久（如年份香槟、P2），烘焙复杂度越深。', '瓶中二次發酵結束後，酵母與酒液長期接觸自溶，陳年越久（如年份香檳、P2），烘焙複雜度越深。', 'Long lees contact builds creamy mousse and toasted brioche depth.')
  ),
  Q('s-franciacorta', 'sparkling',
    T('高端酒店酒廊常见的意大利 Franciacorta DOCG 属于哪一类酒？', '高端酒店酒廊常見的意大利 Franciacorta DOCG 屬於哪一類酒？', 'What kind of wine is Italy’s Franciacorta DOCG?'),
    [
      T("意大利传统方法酿造的瓶发起泡酒", "意大利傳統方法釀造的瓶發氣泡酒", "Italian sparkling wine made by the traditional method"),
      T("意大利托斯卡纳产区的高单宁红酒", "意大利托斯卡納產區的高單寧紅酒", "Italian red wine from the Tuscan growing region"),
      T("意大利南部产区的加强型甜葡萄酒", "意大利南部產區的加強型甜葡萄酒", "Italian fortified sweet wine from the southern regions"),
      T("意大利皮埃蒙特产区的静止白葡萄酒", "意大利皮埃蒙特產區的靜止白葡萄酒", "Italian still white wine from the Piedmont region")
    ], 0,
    T('弗朗齐亚科塔常被称为“意大利香槟”，以霞多丽和黑皮诺按传统法精酿。', '弗朗齊亞科塔常被稱為「意大利香檳」，以霞多麗和黑皮諾按傳統法精釀。', 'Franciacorta uses Champagne grapes and bottle fermentation in Lombardy.')
  ),

  /* ── 3. 葡萄品种 (grapes) ── */
  Q('g-chardonnay-oak', 'grapes',
    T('为什么同为霞多丽（Chardonnay），夏布利喝起来清冽像柠檬，而纳帕谷或默尔索常有黄油烤面包感？', '為什麼同為霞多麗（Chardonnay），夏布利喝起來清冽像檸檬，而納帕谷或默爾索常有牛油烤麵包感？', 'Why can Chardonnay taste crisp and citrusy in Chablis yet buttery and toasty in Napa or Meursault?'),
    [
      T("气候、橡木桶与乳酸发酵不同", "氣候、橡木桶與乳酸發酵不同", "Differences in climate, oak use and MLF"),
      T("其实它们是完全不同的两种葡萄", "其實它們是完全不同的兩種葡萄", "They are actually two unrelated grape species"),
      T("纳帕谷霞多丽在装瓶前添加了淡奶油", "納帕谷霞多麗在裝瓶前添加了淡忌廉", "Cream is added before bottling in Napa"),
      T("夏布利使用的是未成熟的红葡萄", "夏布利使用的是未成熟的紅葡萄", "Chablis uses unripe red grapes")
    ], 0,
    T('霞多丽是极佳的“酿酒师画布”，无桶冷凉型清爽矿感，桶陈加 MLF 则圆润饱满。', '霞多麗是極佳的「釀酒師畫布」，無桶冷涼型清爽礦感，桶陳加 MLF 則圓潤飽滿。', 'Chardonnay reflects climate and winemaking choices more dramatically than almost any white grape.')
  ),
  Q('g-sauvignon-blanc', 'grapes',
    T('百香果、青柠与鲜切青草香气，外加清爽高酸，最典型地指向哪种白葡萄？', '熱情果、青檸與鮮切青草香氣，外加清爽高酸，最典型地指向哪種白葡萄？', 'Passionfruit, lime, cut grass, and zesty acidity point most clearly to which grape?'),
    [
      T("长相思", "長相思", "Sauvignon Blanc"),
      T("霞多丽", "霞多麗", "Chardonnay"),
      T("白诗南", "白詩南", "Chenin Blanc"),
      T("灰皮诺", "灰皮諾", "Pinot Grigio")
    ], 0,
    T('新西兰马尔堡与法国卢瓦尔河桑塞尔是长相思的两大世界标杆。', '紐西蘭馬爾堡與法國盧瓦爾河桑塞爾是長相思的兩大世界標杆。', 'Marlborough and Sancerre are the two global benchmarks for Sauvignon Blanc.')
  ),
  Q('g-riesling-sweet', 'grapes',
    T('关于雷司令（Riesling），以下哪句判断最准确？', '關於雷司令（Riesling），以下哪句判斷最準確？', 'Which statement about Riesling is most accurate?'),
    [
      T("酸度鲜明，可酿成干型或甜型", "酸度鮮明，可釀成乾型或甜型", "High in acidity, made in dry and sweet styles"),
      T("酸度鲜明，只能酿成高糖甜酒", "酸度鮮明，只能釀成高糖甜酒", "High in acidity, made only in very sweet styles"),
      T("酸度较低，通常酿成厚重红酒", "酸度較低，通常釀成厚重紅酒", "Low in acidity, usually made as full-bodied red"),
      T("酸度较低，只能用来酿起泡酒", "酸度較低，只能用來釀氣泡酒", "Low in acidity, used only for sparkling wine")
    ], 0,
    T('不能单凭“雷司令”三个字断定它是甜的，必须结合产区或酒标 Dry/Trocken 标识判断。', '不能單憑「雷司令」三個字斷定它是甜的，必須結合產區或酒標 Dry/Trocken 標識判斷。', 'Never assume Riesling is sweet without checking region or dryness cues.')
  ),
  Q('g-gewurz', 'grapes',
    T('荔枝、玫瑰花瓣与浓郁辛香最典型地对应哪种芳香型白葡萄？', '荔枝、玫瑰花瓣與濃郁辛香最典型地對應哪種芳香型白葡萄？', 'Lychee, rose petal, and sweet spice are signatures of which white grape?'),
    [
      T("琼瑶浆", "瓊瑤漿", "Gewürztraminer"),
      T("长相思", "長相思", "Sauvignon Blanc"),
      T("白诗南", "白詩南", "Chenin Blanc"),
      T("灰皮诺", "灰皮諾", "Pinot Grigio")
    ], 0,
    T('法国阿尔萨斯的琼瑶浆辨识度极高，酒体较丰腴，配微辣亚洲菜非常出彩。', '法國阿爾薩斯的瓊瑤漿辨識度極高，酒體較豐腴，配微辣亞洲菜非常出彩。', 'Alsace Gewürztraminer is famously aromatic and pairs well with spiced Asian dishes.')
  ),
  Q('g-pinot-noir', 'grapes',
    T('颜色通常较浅、单宁柔和、酸度活泼、带有红樱桃与草莓香气的经典红葡萄是？', '顏色通常較淺、單寧柔和、酸度活潑、帶有紅車厘子與士多啤梨香氣的經典紅葡萄是？', 'Which red grape is known for pale colour, soft tannins, high acidity, and red cherry notes?'),
    [
      T("黑皮诺", "黑皮諾", "Pinot Noir"),
      T("佳美娜", "佳美娜", "Carmenère"),
      T("皮诺塔吉", "皮諾塔吉", "Pinotage"),
      T("马尔贝克", "馬爾貝克", "Malbec")
    ], 0,
    T('黑皮诺果皮薄，是勃艮第红酒与香槟的核心，风格优雅细腻，适合偏轻盈的菜肴。', '黑皮諾果皮薄，是勃艮第紅酒與香檳的核心，風格優雅細膩，適合偏輕盈的菜餚。', 'Thin-skinned Pinot Noir drives Burgundy reds and yields silky, aromatic wines.')
  ),
  Q('g-cabernet', 'grapes',
    T('黑加仑、雪松、铅笔芯香气，外加高单宁与饱满酒体，最典型地指向哪种红葡萄？', '黑加侖、雪松、鉛筆芯香氣，外加高單寧與飽滿酒體，最典型地指向哪種紅葡萄？', 'Blackcurrant, cedar, graphite, firm tannins, and full body point to which grape?'),
    [
      T("赤霞珠", "赤霞珠", "Cabernet Sauvignon"),
      T("黑皮诺", "黑皮諾", "Pinot Noir"),
      T("品丽珠", "品麗珠", "Cabernet Franc"),
      T("国产多瑞加", "國產多瑞加", "Touriga Nacional")
    ], 0,
    T('赤霞珠果皮厚、单宁骨架强，是波尔多左岸与纳帕谷顶级红酒的绝对主力。', '赤霞珠果皮厚、單寧骨架強，是波爾多左岸與納帕谷頂級紅酒的絕對主力。', 'Thick-skinned Cabernet Sauvignon anchors Left Bank Bordeaux and Napa Valley.')
  ),
  Q('g-merlot', 'grapes',
    T('与赤霞珠相比，梅洛（Merlot）通常呈现怎样的口感特点？', '與赤霞珠相比，梅洛（Merlot）通常呈現怎樣的口感特點？', 'Compared with Cabernet Sauvignon, how does Merlot generally taste?'),
    [
      T("单宁较柔和，多熟李子果香", "單寧較柔和，多熟李子果香", "Softer tannins with ripe plum fruit"),
      T("单宁更尖锐干涩、颜色极浅", "單寧更尖銳乾澀、顏色極淺", "Harsher tannins and very pale hue"),
      T("只能用来酿造白葡萄酒", "只能用來釀造白葡萄酒", "Used only for white wine"),
      T("酸度比雷司令还高", "酸度比雷司令還高", "Higher acidity than Riesling")
    ], 0,
    T('波尔多混酿常把梅洛与赤霞珠搭档，用梅洛的柔顺果肉填补赤霞珠的硬朗骨架。', '波爾多混釀常把梅洛與赤霞珠搭檔，用梅洛的柔順果肉填補赤霞珠的硬朗骨架。', 'Bordeaux blends pair Merlot’s plushness with Cabernet’s structured backbone.')
  ),
  Q('g-syrah', 'grapes',
    T('酒标上的 Syrah（法国北罗讷）与 Shiraz（澳大利亚）其实是？', '酒標上的 Syrah（法國北羅納）與 Shiraz（澳洲）其實是？', 'What is the relationship between French Syrah and Australian Shiraz?'),
    [
      T("同一葡萄品种的不同名称", "同一葡萄品種的不同名稱", "Two names for the same grape variety"),
      T("一个是红葡萄，一个是白葡萄", "一個是紅葡萄，一個是白葡萄", "One is red and the other is white"),
      T("完全无关的两种葡萄", "完全無關的兩種葡萄", "Two unrelated varieties"),
      T("Shiraz 指的是加强型甜酒", "Shiraz 指的是加強型甜酒", "Shiraz refers to fortified sweet wine")
    ], 0,
    T('同种异名；冷凉北罗讷偏胡椒咸鲜，温暖澳洲巴罗萨则偏熟黑莓果酱与甜美橡木香。', '同種異名；冷涼北羅納偏胡椒鹹鮮，溫暖澳洲巴羅薩則偏熟黑莓果醬與甜美橡木香。', 'Same grape: savoury pepper in Northern Rhône, lush ripe blackberry in Australia.')
  ),
  Q('g-nebbiolo', 'grapes',
    T('“干玫瑰花瓣、红樱桃、焦油”，颜色偏浅却拥有极高酸度与强劲单宁，这是哪一种意大利名贵红葡萄？', '「乾玫瑰花瓣、紅車厘子、焦油」，顏色偏淺卻擁有極高酸度與強勁單寧，這是哪一種意大利名貴紅葡萄？', 'Pale in colour yet fiercely high in acid and tannin with rose and tar notes — which Italian grape?'),
    [
      T("内比奥罗", "內比奧羅", "Nebbiolo"),
      T("桑娇维塞", "桑嬌維塞", "Sangiovese"),
      T("皮诺塔吉", "皮諾塔吉", "Pinotage"),
      T("马尔贝克", "馬爾貝克", "Malbec")
    ], 0,
    T('内比奥罗是皮埃蒙特的王者，颜色虽浅但陈年潜力极强，与阿尔巴白松露是天作之合。', '內比奧羅是皮埃蒙特的王者，顏色雖淺但陳年潛力極強，與阿爾巴白松露是天作之合。', 'Nebbiolo drives Barolo and Barbaresco — deceptive pale colour, towering structure.')
  ),
  Q('g-sangiovese', 'grapes',
    T('意大利托斯卡纳基安蒂（Chianti）与布鲁奈罗（Brunello）的核心葡萄品种是什么？', '意大利托斯卡納基安蒂（Chianti）與布魯奈羅（Brunello）的核心葡萄品種是什麼？', 'Which grape anchors Tuscany’s Chianti and Brunello di Montalcino?'),
    [
      T("桑娇维塞", "桑嬌維塞", "Sangiovese"),
      T("内比奥罗", "內比奧羅", "Nebbiolo"),
      T("皮诺塔吉", "皮諾塔吉", "Pinotage"),
      T("科维纳", "科維納", "Corvina")
    ], 0,
    T('桑娇维塞以明快的酸樱桃、草本气息与高酸闻名，配番茄意面和意式肉酱绝佳。', '桑嬌維塞以明快的酸車厘子、草本氣息與高酸聞名，配番茄意粉和意式肉醬絕佳。', 'Sangiovese brings sour cherry and crisp acidity that match tomato-based Italian cuisine.')
  ),
  Q('g-malbec', 'grapes',
    T('阿根廷门多萨（Mendoza）高海拔产区最著名的招牌红葡萄是什么？', '阿根廷門多薩（Mendoza）高海拔產區最著名的招牌紅葡萄是什麼？', 'Which red grape is the signature of Argentina’s high-altitude Mendoza region?'),
    [
      T("马尔贝克", "馬爾貝克", "Malbec"),
      T("佳美娜", "佳美娜", "Carmenère"),
      T("黑皮诺", "黑皮諾", "Pinot Noir"),
      T("皮诺塔吉", "皮諾塔吉", "Pinotage")
    ], 0,
    T('门多萨马尔贝克色泽深紫，带黑李、紫罗兰与柔和单宁，是炭烤牛排的经典拍档。', '門多薩馬爾貝克色澤深紫，帶黑李、紫羅蘭與柔和單寧，是炭烤牛扒的經典拍檔。', 'Mendoza Malbec delivers deep purple fruit, violet aromatics, and steak-friendly tannins.')
  ),
  Q('g-tempranillo', 'grapes',
    T('西班牙里奥哈（Rioja）与杜埃罗河岸最核心的红葡萄品种是什么？', '西班牙里奧哈（Rioja）與杜埃羅河岸最核心的紅葡萄品種是什麼？', 'Which red grape anchors Spain’s Rioja and Ribera del Duero?'),
    [
      T("丹魄", "丹魄", "Tempranillo"),
      T("梅洛", "梅洛", "Merlot"),
      T("佳美娜", "佳美娜", "Carmenère"),
      T("黑皮诺", "黑皮諾", "Pinot Noir")
    ], 0,
    T('丹魄经橡木桶陈年后会发展出迷人的红樱桃、香草、皮革与烟草风味。', '丹魄經橡木桶陳年後會發展出迷人的紅車厘子、雲呢拿、皮革與煙草風味。', 'Oak-aged Tempranillo develops classic cherry, vanilla, leather, and tobacco notes.')
  ),
  Q('g-carmenere', 'grapes',
    T('智利最具辨识度的特色红葡萄品种，常带黑李子与微微青椒香料气息的是？', '智利最具辨識度的特色紅葡萄品種，常帶黑李子與微微青椒香料氣息的是？', 'Which signature Chilean red grape is known for black plum and subtle roasted pepper spice?'),
    [
      T("佳美娜", "佳美娜", "Carmenère"),
      T("内比奥罗", "內比奧羅", "Nebbiolo"),
      T("雷司令", "雷司令", "Riesling"),
      T("设拉子", "設拉子", "Shiraz")
    ], 0,
    T('佳美娜原产波尔多，如今在智利空加瓜谷等产区重获新生，成为智利标志性品种。', '佳美娜原產波爾多，如今在智利空加瓜谷等產區重獲新生，成為智利標誌性品種。', 'Originally from Bordeaux, Carmenère thrives in Chile’s Colchagua and Maipo valleys.')
  ),

  /* ── 4. 核心产区 (regions) ── */
  Q('r-bordeaux-banks', 'regions',
    T('法国波尔多左岸与右岸红酒最经典的主导葡萄区别是什么？', '法國波爾多左岸與右岸紅酒最經典的主導葡萄區別是什麼？', 'What is the classic grape split between Bordeaux’s Left Bank and Right Bank?'),
    [
      T("左岸偏赤霞珠，右岸偏梅洛", "左岸偏赤霞珠，右岸偏梅洛", "Left bank: Cabernet; right bank: Merlot"),
      T("左岸以黑皮诺为主，右岸以霞多丽为主", "左岸以黑皮諾為主，右岸以霞多麗為主", "Left Bank Pinot Noir; Right Bank Chardonnay"),
      T("左岸全酿白酒，右岸全酿红酒", "左岸全釀白酒，右岸全釀紅酒", "Left Bank only whites; Right Bank only reds"),
      T("两岸都强制 100% 单一品种不许混酿", "兩岸都強制 100% 單一品種不許混釀", "Blending is banned on both banks")
    ], 0,
    T('左岸（波雅克、玛歌、圣朱利安）砾石土利于赤霞珠；右岸（波美侯、圣爱美浓）黏土更适合梅洛。', '左岸（波雅克、瑪歌、聖朱利安）礫石土利於赤霞珠；右岸（波美侯、聖愛美濃）黏土更適合梅洛。', 'Gravelly Left Bank favours Cabernet; clay-rich Right Bank favours Merlot.')
  ),
  Q('r-burgundy-grapes', 'regions',
    T('在餐厅看到法国勃艮第（Burgundy）红酒和白酒，酒标通常不写品种，它们默认分别是什么葡萄？', '在餐廳看到法國勃艮第（Burgundy）紅酒和白酒，酒標通常不寫品種，它們默認分別是什麼葡萄？', 'When a Burgundy bottle omits the grape name, which grapes do Red and White Burgundy default to?'),
    [
      T("红酒多黑皮诺，白酒多霞多丽", "紅酒多黑皮諾，白酒多霞多麗", "Mostly Pinot Noir reds and Chardonnay whites"),
      T("红酒是赤霞珠，白酒是长相思", "紅酒是赤霞珠，白酒是長相思", "Cabernet for red; Sauvignon Blanc for white"),
      T("红酒是西拉，白酒是雷司令", "紅酒是西拉，白酒是雷司令", "Syrah for red; Riesling for white"),
      T("红酒是梅洛，白酒是灰皮诺", "紅酒是梅洛，白酒是灰皮諾", "Merlot for red; Pinot Gris for white")
    ], 0,
    T('记住“勃艮第红黑皮诺、白霞多丽”，就能瞬间看懂默尔索、夏布利、普里尼、夜丘等一大批高端酒标。', '記住「勃艮第紅黑皮諾、白霞多麗」，就能瞬間看懂默爾索、夏布利、普里尼、夜丘等一大批高端酒標。', 'Knowing Burgundy = Pinot Noir (red) & Chardonnay (white) unlocks hundreds of French labels.')
  ),
  Q('r-bordeaux-vs-burgundy', 'regions',
    T('波尔多与勃艮第在分级理念上最核心的区别是什么？', '波爾多與勃艮第在分級理念上最核心的區別是什麼？', 'What is the core difference between Bordeaux and Burgundy classifications?'),
    [
      T("波尔多分酒庄，勃艮第分地块", "波爾多分酒莊，勃艮第分地塊", "Bordeaux ranks estates; Burgundy ranks vineyards"),
      T("波尔多单品种，勃艮第多混酿", "波爾多單品種，勃艮第多混釀", "Bordeaux is single-varietal; Burgundy is blended"),
      T("两者都按售价每年重新排级别", "兩者都按售價每年重新排級別", "Both re-rank annually by retail price"),
      T("勃艮第体系里没有特级园等级", "勃艮第體系里沒有特級園等級", "Burgundy has no Grand Cru tier")
    ], 0,
    T('波尔多看酒庄（如拉菲、玛歌），勃艮第看地块与村庄（如默尔索一级园、夏布利特级园）。', '波爾多看酒莊（如拉菲、瑪歌），勃艮第看地塊與村莊（如默爾索一級園、夏布利特級園）。', 'Bordeaux is estate-driven; Burgundy is parcel-driven.')
  ),
  Q('r-chablis', 'regions',
    T('著名产区夏布利（Chablis）位于法国哪里，酿造什么类型的酒？', '著名產區夏布利（Chablis）位於法國哪裡，釀造什麼類型的酒？', 'Where is Chablis located and what wine does it make?'),
    [
      T("勃艮第，霞多丽干白", "勃艮第，霞多麗乾白", "Burgundy, dry Chardonnay"),
      T("波尔多南部，贵腐甜白", "波爾多南部，貴腐甜白", "Bordeaux, sweet botrytised white"),
      T("普罗旺斯，干型桃红", "普羅旺斯，乾型桃紅", "Provence, dry pale rosé"),
      T("罗讷河谷，浓郁西拉红酒", "羅納河谷，濃郁西拉紅酒", "Rhône, full-bodied dry Syrah")
    ], 0,
    T('夏布利以冷凉气候和石灰岩海洋化石土壤闻名，是搭配生蚝的殿堂级干白。', '夏布利以冷涼氣候和石灰岩海洋化石土壤聞名，是搭配生蠔的殿堂級乾白。', 'Cool Kimmeridgian limestone makes Chablis the benchmark oyster wine.')
  ),
  Q('r-sancerre', 'regions',
    T('酒单上高频出现的法国桑塞尔（Sancerre）干白是用什么葡萄酿造的？', '酒單上高頻出現的法國桑塞爾（Sancerre）乾白是用什麼葡萄釀造的？', 'Which grape makes France’s famous Sancerre Blanc?'),
    [
      T("长相思", "長相思", "Sauvignon Blanc"),
      T("霞多丽", "霞多麗", "Chardonnay"),
      T("白诗南", "白詩南", "Chenin Blanc"),
      T("灰皮诺", "灰皮諾", "Pinot Grigio")
    ], 0,
    T('桑塞尔位于卢瓦尔河谷，相比新西兰马尔堡更强调燧石矿感与柑橘清冽。', '桑塞爾位於盧瓦爾河谷，相比紐西蘭馬爾堡更強調燧石礦感與柑橘清冽。', 'Loire Valley Sancerre offers flinty, citrus-driven Sauvignon Blanc.')
  ),
  Q('r-napa', 'regions',
    T('美国加州纳帕谷（Napa Valley）最负盛名、高端酒单出镜率最高的两大品种是什么？', '美國加州納帕谷（Napa Valley）最負盛名、高端酒單出鏡率最高的兩大品種是什麼？', 'Which two grapes define Napa Valley’s luxury wine lists?'),
    [
      T("赤霞珠与霞多丽", "赤霞珠與霞多麗", "Cabernet and Chardonnay"),
      T("内比奥罗与桑娇维塞", "內比奧羅與桑嬌維塞", "Nebbiolo and Sangiovese"),
      T("歌蕾拉与莫斯卡托", "歌蕾拉與莫斯卡托", "Glera and white Moscato"),
      T("丹魄与佳美娜", "丹魄與佳美娜", "Tempranillo and Carmenère")
    ], 0,
    T('纳帕谷日照充沛，出产果味浓郁、酒体饱满的顶级赤霞珠（如 Opus One、Caymus）与桶陈霞多丽。', '納帕谷日照充沛，出產果味濃郁、酒體飽滿的頂級赤霞珠（如 Opus One、Caymus）與桶陳霞多麗。', 'Warm Napa sunshine builds opulent Cabernet Sauvignon and rich Chardonnay.')
  ),
  Q('r-marlborough', 'regions',
    T('新西兰马尔堡（Marlborough）让全世界记住的招牌白葡萄酒是什么？', '紐西蘭馬爾堡（Marlborough）讓全世界記住的招牌白葡萄酒是什麼？', 'Which white wine put Marlborough, New Zealand on the global map?'),
    [
      T("清爽高酸长相思", "清爽高酸長相思", "Crisp, high-acid Sauvignon Blanc"),
      T("贵腐甜白", "貴腐甜白", "Botrytis sweet white"),
      T("重桶黄油霞多丽", "重桶牛油霞多麗", "Heavily oaked Chardonnay"),
      T("传统法香槟", "傳統法香檳", "Traditional Champagne")
    ], 0,
    T('马尔堡昼夜温差大，赋予长相思爆发力极强的百香果、醋栗与青草香气。', '馬爾堡晝夜溫差大，賦予長相思爆發力極強的熱情果、醋栗與青草香氣。', 'Wide diurnal shifts give Marlborough Sauvignon Blanc explosive tropical and herbal aromatics.')
  ),
  Q('r-rhone', 'regions',
    T('法国罗讷河谷（Rhône Valley）红酒最典型的葡萄代表是什么？', '法國羅納河谷（Rhône Valley）紅酒最典型的葡萄代表是什麼？', 'Which red grapes define France’s Rhône Valley?'),
    [
      T("西拉、歌海娜与慕合怀特", "西拉、歌海娜與慕合懷特", "Syrah, Grenache and Mourvèdre"),
      T("黑皮诺、佳美与皮诺塔吉", "黑皮諾、佳美與皮諾塔吉", "Pinot Noir, Gamay and Pinotage"),
      T("内比奥罗、科维纳与巴贝拉", "內比奧羅、科維納與巴貝拉", "Nebbiolo, Corvina and Barbera"),
      T("丹魄、马尔贝克与佳美娜", "丹魄、馬爾貝克與佳美娜", "Tempranillo, Malbec and Carmenère")
    ], 0,
    T('北罗讷以纯西拉著称，南罗讷（如教皇新堡、Côtes du Rhône）以歌海娜主导的 GSM 混酿闻名。', '北羅納以純西拉著稱，南羅納（如教皇新堡、Côtes du Rhône）以歌海娜主導的 GSM 混釀聞名。', 'Northern Rhône is pure Syrah; Southern Rhône centres on Grenache-based GSM blends.')
  ),
  Q('r-rioja', 'regions',
    T('著名红酒产区里奥哈（Rioja）位于哪个国家？', '著名紅酒產區里奧哈（Rioja）位於哪個國家？', 'Which country is the Rioja wine region located in?'),
    [
      T("西班牙", "西班牙", "Spain"),
      T("意大利", "意大利", "Italy"),
      T("智利", "智利", "Chile"),
      T("葡萄牙", "葡萄牙", "Portugal")
    ], 0,
    T('里奥哈是西班牙最经典的 DOCa 产区，以橡木桶陈年的丹魄红酒闻名全球。', '里奧哈是西班牙最經典的 DOCa 產區，以橡木桶陳年的丹魄紅酒聞名全球。', 'Rioja is Spain’s flagship DOCa region for oak-aged Tempranillo.')
  ),
  Q('r-ningxia', 'regions',
    T('中国最受国际酒评界关注、屡获大奖的精品葡萄酒核心产区之一是？', '中國最受國際酒評界關注、屢獲大獎的精品葡萄酒核心產區之一是？', 'Which Chinese wine region is widely acclaimed for structured Cabernet and Marselan?'),
    [
      T("宁夏贺兰山东麓", "寧夏賀蘭山東麓", "Helan foothills, Ningxia"),
      T("海南三亚地区", "海南三亞地區", "Sanya district, Hainan"),
      T("广东珠江三角洲", "廣東珠江三角洲", "Pearl River Delta, Guangdong"),
      T("黑龙江漠河地区", "黑龍江漠河地區", "Mohe district, Heilongjiang")
    ], 0,
    T('宁夏贺兰山东麓日照充足、干燥少雨、昼夜温差大，出产结构扎实的赤霞珠、梅洛与马瑟兰。', '寧夏賀蘭山東麓日照充足、乾燥少雨、晝夜溫差大，出產結構紮實的赤霞珠、梅洛與馬瑟蘭。', 'Sunny, dry, high-altitude gravel benches make Ningxia China’s premier fine-wine region.')
  ),

  /* ── 5. 酒标与甜酒 (labels) ── */
  Q('l-vintage', 'labels',
    T('酒标上标注的年份（如 2019），通常代表什么时间？', '酒標上標註的年份（如 2019），通常代表什麼時間？', 'What does a vintage year (e.g. 2019) on a wine label refer to?'),
    [
      T("葡萄采收的年份", "葡萄採收的年份", "The year the grapes were harvested"),
      T("葡萄酒装瓶出厂的年份", "葡萄酒裝瓶出廠的年份", "The year the wine was bottled"),
      T("酒庄成立建厂的年份", "酒莊成立建廠的年份", "The year the estate was founded"),
      T("餐厅购入这瓶酒的年份", "餐廳購入這瓶酒的年份", "The year the restaurant bought it")
    ], 0,
    T('年份记录了当季葡萄生长与采收的气候条件，是判断风味和陈年状态的关键线索。', '年份記錄了當季葡萄生長與採收的氣候條件，是判斷風味和陳年狀態的關鍵線索。', 'Vintage marks the harvest year and reflects that growing season’s weather.')
  ),
  Q('l-nv', 'labels',
    T('香槟酒单上常见的缩写 “NV” 代表什么意思？', '香檳酒單上常見的縮寫「NV」代表什麼意思？', 'What does “NV” stand for on a Champagne list?'),
    [
      T("无年份调配酒", "無年份調配酒", "Non-vintage blend"),
      T("新葡萄园酿的酒", "新葡萄園釀的酒", "New vineyard wine"),
      T("自然种植无过滤酒", "自然種植無過濾酒", "Natural-vine wine"),
      T("低价入门级餐酒", "低價入門級餐酒", "No-value budget wine")
    ], 0,
    T('跨年份调配可以让香槟酒庄每年都保持稳定的标志性风格，像 Krug Grande Cuvée 也是顶级 NV。', '跨年份調配可以讓香檳酒莊每年都保持穩定的標誌性風格，像 Krug Grande Cuvée 也是頂級 NV。', 'NV blends multiple harvests for consistent house style — even at prestige level like Krug.')
  ),
  Q('l-chateau-domaine', 'labels',
    T('法国酒标上的 Château 和 Domaine 分别最常见于哪两个产区？', '法國酒標上的 Château 和 Domaine 分別最常見於哪兩個產區？', 'Where are the French terms Château and Domaine most commonly seen?'),
    [
      T("前者常见波尔多，后者常见勃艮第", "前者常見波爾多，後者常見勃艮第", "Château in Bordeaux; Domaine in Burgundy"),
      T("前者只指甜酒，后者只指香槟", "前者只指甜酒，後者只指香檳", "Château for sweet wine; Domaine for Champagne"),
      T("前者是西班牙语，后者是意大利语", "前者是西班牙語，後者是意大利語", "Spanish and Italian estate terms"),
      T("前者与后者都表示葡萄品种", "前者與後者都表示葡萄品種", "Both are grape variety names")
    ], 0,
    T('两者都指酒庄/生产者，只是波尔多习惯称古堡（Château），勃艮第习惯称酒庄（Domaine）。', '兩者都指酒莊/生產者，只是波爾多習慣稱古堡（Château），勃艮第習慣稱酒莊（Domaine）。', 'Both mean wine estate, reflecting Bordeaux vs Burgundy regional naming traditions.')
  ),
  Q('l-aoc-docg', 'labels',
    T('酒标上的 AOC / AOP（法国）与 DOCG（意大利）代表什么？', '酒標上的 AOC / AOP（法國）與 DOCG（意大利）代表什麼？', 'What do AOC/AOP (France) and DOCG (Italy) signify on a label?'),
    [
      T("法定产地与酿造规范", "法定產地與釀造規範", "Origin and production rules"),
      T("葡萄酒的残糖分级", "葡萄酒的殘糖分級", "Residual sweetness categories"),
      T("酒庄自创的营销商标", "酒莊自創的營銷商標", "Private marketing trademarks"),
      T("酒瓶容量的计量标准", "酒瓶容量的計量標準", "Bottle capacity measurements")
    ], 0,
    T('法定原产地制度严格规定了允许种植的葡萄品种、最高产量与陈年要求。', '法定原產地制度嚴格規定了允許種植的葡萄品種、最高產量與陳年要求。', 'Appellation laws regulate geography, grapes, yields, and winemaking standards.')
  ),
  Q('l-second-wine', 'labels',
    T('波尔多顶级名庄的 “Second Wine（副牌酒）” 通常是什么概念？', '波爾多頂級名莊的「Second Wine（副牌酒）」通常是什麼概念？', 'What is a Bordeaux estate’s “Second Wine”?'),
    [
      T("酒庄另选批次酿造的副牌", "酒莊另選批次釀造的副牌", "A separate selection made by the estate"),
      T("把正牌喝剩的酒重新灌装", "把正牌喝剩的酒重新灌裝", "Leftover grand vin rebottled"),
      T("酒庄用买来的其他国家葡萄酿造", "酒莊用買來的其他國家葡萄釀造", "Made from imported foreign grapes"),
      T("酒精度减半的无醇葡萄酒", "酒精度減半的無醇葡萄酒", "Low-alcohol version of the grand vin")
    ], 0,
    T('像国泰酒单上的 Echo de Lynch-Bages 就是靓茨伯的副牌，能在更年轻时体验名庄风土。', '像國泰酒單上的 Echo de Lynch-Bages 就是靚茨伯的副牌，能在更年輕時體驗名莊風土。', 'Second wines offer an estate’s signature style with earlier drinkability.')
  ),
  Q('l-sauternes', 'labels',
    T('法国苏玳（Sauternes，如滴金酒庄）与匈牙利托卡伊（Tokaji）顶级甜白的核心工艺是什么？', '法國蘇玳（Sauternes，如滴金酒莊）與匈牙利托卡伊（Tokaji）頂級甜白的核心工藝是什麼？', 'What natural process concentrates sugar in Sauternes and Tokaji sweet wines?'),
    [
      T("贵腐菌使葡萄失水浓缩", "貴腐菌使葡萄失水濃縮", "Noble rot concentrates grapes"),
      T("在酿好的干白里直接加蜂蜜", "在釀好的乾白裡直接加蜂蜜", "Honey is added after fermentation"),
      T("采收后用炭火烘干葡萄", "採收後用炭火烘乾葡萄", "Grapes are dried over a fire"),
      T("只用冰冻压榨法", "只用冰凍壓榨法", "Only frozen grapes are pressed")
    ], 0,
    T('贵腐菌在浓缩糖分的同时保留惊人高酸，并带来标志性的杏干、藏红花与橙酱香气。', '貴腐菌在濃縮糖分的同時保留驚人高酸，並帶來標誌性的杏乾、藏紅花與橙醬香氣。', 'Botrytis concentrates sugar, acidity, and iconic apricot-saffron complexity.')
  ),
  Q('l-icewine', 'labels',
    T('加拿大尼亚加拉与德国冰酒（Icewine）是如何获得高甜度与纯净果香的？', '加拿大尼亞加拉與德國冰酒（Icewine）是如何獲得高甜度與純淨果香的？', 'How do Canadian and German Icewines achieve intense sweetness and pure fruit?'),
    [
      T("枝头自然结冰后采收压榨", "枝頭自然結冰後採收壓榨", "Pressing grapes naturally frozen on the vine"),
      T("普通白酒喝前放冷冻室", "普通白酒喝前放冷凍室", "Freezing regular white wine in a freezer"),
      T("橡木桶中氧化陈年浓缩", "橡木桶中氧化陳年濃縮", "20-year oxidative barrel ageing"),
      T("加入冰糖后再二次发酵", "加入冰糖後再二次發酵", "Adding rock sugar for secondary fermentation")
    ], 0,
    T('天然冰酒不能靠人工冷库结冰，必须自然低温挂枝结冰，产量稀少且酸甜清冽。', '天然冰酒不能靠人工冷庫結冰，必須自然低溫掛枝結冰，產量稀少且酸甜清冽。', 'True Icewine must freeze naturally on the vine, producing crystalline sweet-acid balance.')
  ),
  Q('l-amarone-recioto', 'labels',
    T('意大利威尼托的 Amarone（干红）与 Recioto（甜红）有什么共同的酿造起点？', '意大利威尼托的 Amarone（乾紅）與 Recioto（甜紅）有什麼共同的釀造起點？', 'What winemaking step do Italian Amarone and Recioto share?'),
    [
      T("都先将采收后的葡萄风干", "都先將採收後的葡萄風乾", "Both begin with grapes dried after harvest"),
      T("都采用瓶中二次发酵产生气泡", "都採用瓶中二次發酵產生氣泡", "Both use bottle fermentation for bubbles"),
      T("都使用 100% 霞多丽酿造", "都使用 100% 霞多麗釀造", "Both are made from 100% Chardonnay"),
      T("都加入白兰地加强至 20% 酒精度", "都加入白蘭地加強至 20% 酒精度", "Both are fortified with brandy")
    ], 0,
    T('风干工艺让 Amarone 饱含黑樱桃干与巧克力香气且酒精度高，而提前中止发酵就成了甜润的 Recioto。', '風乾工藝讓 Amarone 飽含黑車厘子乾與朱古力香氣且酒精度高，而提前中止發酵就成了甜潤的 Recioto。', 'Appassimento concentrates both; full fermentation yields Amarone, halted fermentation yields Recioto.')
  ),
  Q('l-tawny-port', 'labels',
    T('波特酒（Port）为什么酒精度通常高达 19%–20% 且口感甜润？', '波特酒（Port）為什麼酒精度通常高達 19%–20% 且口感甜潤？', 'Why is Port both sweet and around 19–20% ABV?'),
    [
      T("发酵时加烈，留糖并增酒精", "發酵時加烈，留糖並增酒精", "Grape spirit halts fermentation"),
      T("酵母自然发酵到百分之二十", "酵母自然發酵到百分之二十", "Natural yeast ferments to 20%"),
      T("干红中加糖与伏特加调配", "乾紅中加糖與伏特加調配", "Sugar and vodka are added to wine"),
      T("沙漠中晒干葡萄后直接发酵", "沙漠中曬乾葡萄後直接發酵", "Desert-grown raisins supply the sugar")
    ], 0,
    T('这就是经典的“加强酒（Fortified Wine）”工艺，20 年茶色波特还经小橡木桶长期氧化出核桃与焦糖香。', '這就是經典的「加強酒（Fortified Wine）」工藝，20 年茶色波特還經小橡木桶長期氧化出核桃與焦糖香。', 'Fortification halts fermentation, locking in grape sugar alongside warming spirit.')
  ),
  Q('l-reserva', 'labels',
    T('西班牙里奥哈红酒酒标上的 Reserva（珍藏级）主要说明了什么？', '西班牙里奧哈紅酒酒標上的 Reserva（珍藏級）主要說明了什麼？', 'What does “Reserva” signify on a Rioja red wine label?'),
    [
      T("达到产区规定的陈年时长", "達到產區規定的陳年時長", "Required ageing periods"),
      T("表示这款酒是甜酒", "表示這款酒是甜酒", "A designation for sweet wine"),
      T("表示这款酒不含任何二氧化硫", "表示這款酒不含任何二氧化硫", "A guarantee of no sulfites"),
      T("表示只能在本酒庄现场饮用", "表示只能在本酒莊現場飲用", "Restricted to drinking at the winery")
    ], 0,
    T('西班牙里奥哈按陈年时长分为 Crianza（2 年）、Reserva（3 年）、Gran Reserva（5 年）。', '西班牙里奧哈按陳年時長分為 Crianza（2 年）、Reserva（3 年）、Gran Reserva（5 年）。', 'Rioja’s ageing ladder climbs from Crianza (2y) to Reserva (3y) and Gran Reserva (5y).')
  ),

  /* ── 6. 餐酒搭配 (pairing) ── */
  Q('p-oysters', 'pairing',
    T('生蚝配柠檬汁最经典、最不易出错的配酒方向是？', '生蠔配檸檬汁最經典、最不易出錯的配酒方向是？', 'What is the most classic wine pairing for fresh oysters with lemon?'),
    [
      T("高酸干白或干型白中白香槟", "高酸乾白或乾型白中白香檳", "Dry Chablis or Blanc de Blancs"),
      T("高单宁重桶赤霞珠干红", "高單寧重桶赤霞珠乾紅", "Heavily oaked Cabernet Sauvignon"),
      T("20 年茶色波特加强甜酒", "20 年茶色波特加強甜酒", "Rich aged Tawny fortified wine"),
      T("15.5% 高酒精度阿玛罗尼干红", "15.5% 高酒精度阿瑪羅尼乾紅", "High-alcohol dry Amarone red")
    ], 0,
    T('高单宁红酒遇到生蚝的海鲜铁质容易产生金属腥味，而高酸香槟与夏布利能完美提鲜。', '高單寧紅酒遇到生蠔的海鮮鐵質容易產生金屬腥味，而高酸香檳與夏布利能完美提鮮。', 'Tannic reds clash metallically with oysters; crisp mineral whites and Champagne lift them.')
  ),
  Q('p-steak', 'pairing',
    T('炭烤肉眼牛排搭配波尔多左岸赤霞珠或纳帕谷干红为什么特别和谐？', '炭烤肉眼牛扒搭配波爾多左岸赤霞珠或納帕谷乾紅為什麼特別和諧？', 'Why do grilled ribeye steaks pair so well with tannic Cabernet Sauvignon?'),
    [
      T("肉类蛋白与脂肪缓和单宁涩感", "肉類蛋白與脂肪緩和單寧澀感", "Meat protein and fat soften tannic astringency"),
      T("牛肉会让红酒瞬间变甜", "牛肉會讓紅酒瞬間變甜", "Beef turns dry red wine sweet"),
      T("牛排的高温会消除酒精度", "牛扒的高溫會消除酒精度", "Heat from the steak burns off alcohol"),
      T("只是西餐厅长期形成的视觉习惯", "只是西餐廳長期形成的視覺習慣", "Purely visual restaurant tradition")
    ], 0,
    T('蛋白质、脂肪与盐分都能柔和口腔里的单宁收敛感，让红酒的果香与层次更舒展。', '蛋白質、脂肪與鹽分都能柔和口腔裡的單寧收斂感，讓紅酒的果香與層次更舒展。', 'Fat, protein, and salt soften tannin grip and bring out fruit richness.')
  ),
  Q('p-dessert', 'pairing',
    T('餐后甜点搭配葡萄酒时，最基本也最重要的黄金法则是？', '餐後甜品搭配葡萄酒時，最基本也最重要的黃金法則是？', 'What is the golden rule when pairing wine with dessert?'),
    [
      T("酒的甜度至少与甜点相当", "酒的甜度至少與甜點相當", "Wine should be at least as sweet as dessert"),
      T("甜点很甜，所以必须配极干型红酒来中和", "甜品很甜，所以必須配極乾型紅酒來中和", "Pair sweet desserts with bone-dry red wine to balance"),
      T("甜点只能配常温白葡萄酒", "甜品只能配常溫白葡萄酒", "Only serve warm white wine with dessert"),
      T("甜点不能搭配任何高酸度的甜酒", "甜品不能搭配任何高酸度的甜酒", "Avoid acidity in dessert wines")
    ], 0,
    T('食物比酒甜会让干酒显得又酸又苦、果味全失；苏玳贵腐甜白、冰酒或茶色波特才是正解。', '食物比酒甜會讓乾酒顯得又酸又苦、果味全失；蘇玳貴腐甜白、冰酒或茶色波特才是正解。', 'Food sweeter than the wine strips fruit and sharpens bitterness; match sweetness with Sauternes or Port.')
  ),
  Q('p-spicy', 'pairing',
    T('吃川菜、湘菜或泰式辣菜想配葡萄酒，最稳妥的选择思路是？', '吃川菜、湘菜或泰式辣菜想配葡萄酒，最穩妥的選擇思路是？', 'What is the safest wine strategy for spicy Sichuan or Thai dishes?'),
    [
      T("冰镇低酒精微甜白葡萄酒", "冰鎮低酒精微甜白葡萄酒", "Chilled, lower-alcohol off-dry white"),
      T("高酒精高单宁浓郁干红", "高酒精高單寧濃郁乾紅", "Warm, high-alcohol tannic red"),
      T("常温重桶浓烈赤霞珠红酒", "常溫重桶濃烈赤霞珠紅酒", "Strongly oaked dry Cabernet"),
      T("高酒精强劲的加强葡萄酒", "高酒精強勁的加強葡萄酒", "Powerful high-alcohol fortified wine")
    ], 0,
    T('辣味会放大酒精灼热感与单宁苦涩感，低酒精度 + 冰镇 + 一丝甜润最能安抚辣度。', '辣味會放大酒精灼熱感與單寧苦澀感，低酒精度 + 冰鎮 + 一絲甜潤最能安撫辣度。', 'Chilli intensifies alcohol burn and tannin; chilled off-dry Riesling cools the palate.')
  ),
  Q('p-tomato', 'pairing',
    T('搭配酸度较高的番茄肉酱意面或玛格丽特披萨，为什么意大利基安蒂（Chianti）表现出色？', '搭配酸度較高的番茄肉醬意粉或瑪格麗特薄餅，為什麼意大利基安蒂（Chianti）表現出色？', 'Why does Italian Chianti pair effortlessly with tomato-sauce pasta?'),
    [
      T("酒的高酸度与番茄相匹配", "酒的高酸度與番茄相匹配", "Its acidity matches tomatoes"),
      T("基安蒂是甜型红酒", "基安蒂是甜型紅酒", "Its sweetness offsets tomatoes"),
      T("基安蒂几乎没有酸度", "基安蒂幾乎沒有酸度", "Its low acidity softens tomatoes"),
      T("基安蒂带有强烈气泡", "基安蒂帶有強烈氣泡", "Its bubbles cleanse tomato sauce")
    ], 0,
    T('餐酒搭配中“以酸配酸”非常关键，酒的酸度若低于食物，酒体就会瞬间显得松垮乏味。', '餐酒搭配中「以酸配酸」非常關鍵，酒的酸度若低於食物，酒體就會瞬間顯得鬆垮乏味。', 'Wine should match or exceed food acidity so it stays vibrant rather than flabby.')
  ),
  Q('p-cream-sauce', 'pairing',
    T('面对奶油白酱意面、奶油烤龙虾等浓郁白肉海鲜菜肴，哪种白葡萄酒最容易出彩？', '面對忌廉白醬意粉、忌廉烤龍蝦等濃郁白肉海鮮菜餚，哪種白葡萄酒最容易出彩？', 'Which white wine style shines alongside creamy pasta or butter-poached lobster?'),
    [
      T("饱满过桶的干型霞多丽", "飽滿過桶的乾型霞多麗", "Full-bodied, oak-aged dry Chardonnay"),
      T("轻盈寡淡的干型白葡萄酒", "輕盈寡淡的乾型白葡萄酒", "Ultra-light neutral white"),
      T("年轻高单宁巴罗洛干红", "年輕高單寧巴羅洛乾紅", "Young, fiercely tannic Barolo"),
      T("浓甜高残糖的维达尔冰酒", "濃甜高殘糖的維達爾冰酒", "Intensely sweet Icewine")
    ], 0,
    T('选酒时酱汁往往比食材名称更重要：奶油酱汁与圆润桶陈霞多丽的质感与风味高度呼应。', '選酒時醬汁往往比食材名稱更重要：忌廉醬汁與圓潤桶陳霞多麗的質感與風味高度呼應。', 'Match the sauce: creamy sauces mirror the plush texture of oaked Chardonnay.')
  ),
  Q('p-foie-gras', 'pairing',
    T('法餐经典名菜香煎鹅肝最负盛名的“教科书级”配酒是？', '法餐經典名菜香煎鵝肝最負盛名的「教科書級」配酒是？', 'What is the textbook classic wine pairing for seared foie gras?'),
    [
      T("苏玳或托卡伊贵腐甜白", "蘇玳或托卡伊貴腐甜白", "Sauternes or sweet Tokaji"),
      T("马尔堡极干型长相思白酒", "馬爾堡極乾型長相思白酒", "Dry Marlborough Sauvignon Blanc"),
      T("年轻高单宁赤霞珠干红", "年輕高單寧赤霞珠乾紅", "Young tannic Cabernet Sauvignon"),
      T("清淡干型普罗旺斯桃红", "清淡乾型普羅旺斯桃紅", "Light, crisp, dry Provence rosé")
    ], 0,
    T('贵腐甜白的丰润甘美与锋利酸度既能托住鹅肝的丰腴油脂，又能瞬间解腻。', '貴腐甜白的豐潤甘美與鋒利酸度既能托住鵝肝的豐腴油脂，又能瞬間解膩。', 'Sauternes’ lush sweetness and piercing acidity cut right through rich foie gras.')
  ),
  Q('p-umami', 'pairing',
    T('吃富含鲜味（Umami，如菌菇、酱油、干贝）的菜肴时，为什么加一点盐能改善配酒体验？', '吃富含鮮味（Umami，如菌菇、醬油、瑤柱）的菜餚時，為什麼加一點鹽能改善配酒體驗？', 'Why does a pinch of salt improve wine pairing with umami-rich dishes like mushrooms?'),
    [
      T("盐能缓和鲜味放大的苦涩", "鹽能緩和鮮味放大的苦澀", "Salt can soften bitterness"),
      T("盐能让静止葡萄酒产生气泡", "鹽能讓靜止葡萄酒產生氣泡", "Salt can create wine bubbles"),
      T("盐能直接降低酒液酒精度", "鹽能直接降低酒液酒精度", "Salt can lower wine’s alcohol"),
      T("鲜味能让干红变得明显更甜", "鮮味能讓乾紅變得明顯更甜", "Umami makes dry red wine sweet")
    ], 0,
    T('在餐酒搭配中，盐和酸是葡萄酒最好的朋友，甜和鲜味则最考验选酒功力。', '在餐酒搭配中，鹽和酸是葡萄酒最好的朋友，甜和鮮味則最考驗選酒功力。', 'Salt and acid are wine-friendly; sweetness and umami require thoughtful matching.')
  ),

  /* ── 7. 扩充基础与核心重点题（侍酒、酿造、产区、世界酒单常识） ── */
  Q('e-decanter-why', 'basics',
    T('在餐厅喝红酒时，侍酒师使用醒酒器（Decanter）最常见的两个目的是什么？', '在餐廳喝紅酒時，侍酒師使用醒酒器（Decanter）最常見的兩個目的是什麼？', 'What are the two main reasons sommeliers decant red wine?'),
    [
      T("让酒透气，或分离瓶底沉淀", "讓酒透氣，或分離瓶底沈澱", "Aerating wine or separating its sediment"),
      T("给静止红酒增加碳酸气泡", "給靜止紅酒增加碳酸氣泡", "Add carbonation to flat reds"),
      T("降低红酒原本的酒精度数", "降低紅酒原本的酒精度數", "Lower the alcohol content"),
      T("纯粹用于拍照和装饰餐桌", "純粹用於拍照和裝飾餐桌", "Purely decorative with no effect on taste")
    ], 0,
    T('年轻波尔多、巴罗洛醒酒能柔化单宁释放果香；20 年以上老酒则需轻柔换瓶去渣，不宜过度久醒。', '年輕波爾多、巴羅洛醒酒能柔化單寧釋放果香；20 年以上老酒則需輕柔換瓶去渣，不宜過度久醒。', 'Young tannic reds open up with air; old vintages are gently decanted off sediment.')
  ),
  Q('e-oak-flavor', 'basics',
    T('新橡木桶陈酿最常给葡萄酒带来哪一组典型风味？', '新橡木桶陳釀最常給葡萄酒帶來哪一組典型風味？', 'Which group of flavours does new oak barrel ageing most commonly contribute?'),
    [
      T("香草、丁香、烘烤与椰子", "雲呢拿、丁香、烘烤與椰子", "Vanilla, toast and coconut"),
      T("青草、青柠与尖锐苹果酸", "青草、青檸與尖銳蘋果酸", "Cut grass, lime and malic acid"),
      T("强烈的海盐与新鲜生蚝味", "強烈的海鹽與新鮮生蠔味", "Sea salt and fresh oyster"),
      T("碳酸气泡与苏打味", "碳酸氣泡與梳打味", "Carbonated soda and fizzy water")
    ], 0,
    T('法国橡木桶偏向细腻香草、烘烤与雪松；美国橡木桶则常带更奔放的甜香草与椰子气息。', '法國橡木桶偏向細膩雲呢拿、烘烤與雪松；美國橡木桶則常帶更奔放的甜雲呢拿與椰子氣息。', 'French oak brings subtle toast and cedar; American oak offers bolder vanilla and coconut.')
  ),
  Q('e-screwcap-cork', 'basics',
    T('在高端酒单上看到新西兰长相思或澳洲雷司令使用螺旋盖（Screwcap），这代表它是廉价酒吗？', '在高端酒單上看到紐西蘭長相思或澳洲雷司令使用螺旋蓋（Screwcap），這代表它是廉價酒嗎？', 'Does a screwcap on an Australian Riesling or New Zealand Sauvignon Blanc mean it is cheap wine?'),
    [
      T("不是，高品质酒也使用螺旋盖", "不是，高品質酒也使用螺旋蓋", "No, premium wines also use screwcaps"),
      T("是，只有低端餐酒才会用螺旋盖", "是，只有低端餐酒才會用螺旋蓋", "Yes, only budget wines use screwcaps"),
      T("是，螺旋盖酒无法存放超过一个月", "是，螺旋蓋酒無法存放超過一個月", "Yes, screwcap wines spoil within a month"),
      T("螺旋盖只用于无酒精葡萄汁", "螺旋蓋只用於無酒精葡萄汁", "Screwcaps are only for grape juice")
    ], 0,
    T('像 Cloudy Bay、Pewsey Vale 等标杆名庄都采用螺旋盖来保持清冽新鲜度并避免 TCA 霉味。', '像 Cloudy Bay、Pewsey Vale 等標杆名莊都採用螺旋蓋來保持清冽新鮮度並避免 TCA 霉味。', 'Benchmark estates like Cloudy Bay and Pewsey Vale use screwcaps for purity and consistency.')
  ),
  Q('e-corked-tca', 'basics',
    T('侍酒师请客人试酒（Tasting）时，如果闻到明显的“湿纸板、发霉地下室”刺鼻味，最可能遇到了什么问题？', '侍酒師請客人試酒（Tasting）時，如果聞到明顯的「濕紙板、發霉地下室」刺鼻味，最可能遇到了什麼問題？', 'If a newly opened bottle smells strongly of wet cardboard and damp basement, what is the likely fault?'),
    [
      T("软木塞污染，可请侍酒师核查", "軟木塞污染，可請侍酒師核查", "Cork taint; ask the sommelier to check"),
      T("这是顶级老酒才有的高级松露香", "這是頂級老酒才有的高級松露香", "Noble old-vine truffle aroma"),
      T("酒的温度太凉了，捂热就行", "酒的溫度太涼了，捂熱就行", "The wine is merely too cold"),
      T("这是正常现象，醒两小时就会消失", "這是正常現象，醒兩小時就會消失", "Normal fault that disappears after decanting")
    ], 0,
    T('试酒的核心目的是检查酒质是否有软木塞污染或过度氧化等缺陷，而非单纯好不好喝。', '試酒的核心目的是檢查酒質是否有軟木塞污染或過度氧化等缺陷，而非單純好不好喝。', 'Tasting at the table exists primarily to verify the bottle is free of cork taint or oxidation.')
  ),
  Q('e-sediment', 'basics',
    T('陈年十余年的波尔多红酒或年份波特酒瓶底出现深色沉淀物，是否代表这瓶酒变质了？', '陳年十餘年的波爾多紅酒或年份波特酒瓶底出現深色沉澱物，是否代表這瓶酒變質了？', 'Does dark sediment at the bottom of an aged Bordeaux or Vintage Port mean the wine has spoiled?'),
    [
      T("不是，色素和单宁会自然沉淀", "不是，色素和單寧會自然沈澱", "No, pigments and tannins precipitate naturally"),
      T("是，说明已经发霉必须整瓶倒掉", "是，說明已經發霉必須整瓶倒掉", "Yes, it has moulded and must be discarded"),
      T("说明酒庄灌装时混入了泥沙", "說明酒莊灌裝時混入了泥沙", "Soil accidentally entered the bottle"),
      T("说明这瓶酒被兑入了糖浆", "說明這瓶酒被兌入了糖漿", "Syrup was mixed into the wine")
    ], 0,
    T('未经过度过滤的优质红酒陈年后自然产生沉淀，饮用前直立静置并轻柔换瓶即可。', '未經過度過濾的優質紅酒陳年後自然產生沉澱，飲用前直立靜置並輕柔換瓶即可。', 'Unfiltered fine reds naturally throw sediment over time; stand upright before decanting.')
  ),
  Q('e-color-age-red', 'basics',
    T('随着瓶中陈年时间增长，红葡萄酒的颜色边缘通常会发生什么视觉变化？', '隨著瓶中陳年時間增長，紅葡萄酒的顏色邊緣通常會發生什麼視覺變化？', 'As a red wine ages in bottle, how does its colour typically evolve?'),
    [
      T("逐渐转为石榴红与砖红", "逐漸轉為石榴紅與磚紅", "Gradually towards garnet and brick red"),
      T("颜色越陈越深黑发紫", "顏色越陳越深黑發紫", "Gets darker and more purple over time"),
      T("逐渐变成完全透明无色", "逐漸變成完全透明無色", "Turns completely clear like water"),
      T("永远保持出厂时的鲜亮紫红色", "永遠保持出廠時的鮮亮紫紅色", "Stays bright purple indefinitely")
    ], 0,
    T('相反，白葡萄酒陈年则会从浅柠檬绿逐渐加深为金黄色乃至琥珀色。', '相反，白葡萄酒陳年則會從淺檸檬綠逐漸加深為金黃色乃至琥珀色。', 'Conversely, white wines deepen from pale lemon toward gold and amber with age.')
  ),
  Q('e-glass-hold', 'basics',
    T('拿葡萄酒杯时，为什么推荐握住杯脚（杯梗）而不是手掌托着杯肚？', '拿葡萄酒杯時，為什麼推薦握住杯腳（杯梗）而不是手掌托著杯肚？', 'Why should you hold a wine glass by the stem rather than the bowl?'),
    [
      T("减少手温影响，也便于观色", "減少手溫影響，也便於觀色", "Limiting hand warmth and keeping glass clear"),
      T("杯肚玻璃太薄一碰就碎", "杯肚玻璃太薄一碰就碎", "The bowl shatters on contact"),
      T("握杯肚会让酒精度迅速挥发", "握杯肚會讓酒精度迅速揮發", "Holding the bowl evaporates alcohol"),
      T("只有喝香槟才需要握杯脚", "只有喝香檳才需要握杯腳", "Only Champagne glasses have stems")
    ], 0,
    T('握杯脚既实用又方便轻柔摇杯释放香气，是西餐与酒廊最基本的侍酒礼仪。', '握杯腳既實用又方便輕柔搖杯釋放香氣，是西餐與酒廊最基本的侍酒禮儀。', 'Holding the stem maintains serving temperature and makes swirling effortless.')
  ),
  Q('e-cabin-taste', 'basics',
    T('为什么航空公司（如国泰、新航、阿联酋）在挑选万米高空头等/商务舱酒单时，特别注重高果香与清晰酸度？', '為什麼航空公司（如國泰、新航、阿聯酋）在挑選萬米高空頭等/商務艙酒單時，特別注重高果香與清晰酸度？', 'Why do airlines favour expressive fruit and vibrant acidity when curating inflight wine lists?'),
    [
      T("客舱环境会降低感官敏感度", "客艙環境會降低感官敏感度", "Cabin conditions can reduce sensory sensitivity"),
      T("高空会让葡萄酒自动变得更甜", "高空會讓葡萄酒自動變得更甜", "Altitude automatically makes wine sweeter"),
      T("高空不能打开红葡萄酒", "高空不能打開紅葡萄酒", "Red wine cannot be opened at altitude"),
      T("纯粹因为果香型酒更便宜", "純粹因為果香型酒更便宜", "Simply because fruity wines cost less")
    ], 0,
    T('在 35,000 英尺高空，人的味觉感知会下降约 20–30%，单宁显得更涩，因此航司会优先选成熟年份名庄与高表现力香槟。', '在 35,000 英尺高空，人的味覺感知會下降約 20–30%，單寧顯得更澀，因此航司會優先選成熟年份名莊與高表現力香檳。', 'Dry, low-pressure cabins mute fruit and sharpen tannins, so airlines choose expressive, mature pours.')
  ),
  Q('e-old-vs-new-world', 'regions',
    T('葡萄酒常说的“旧世界（Old World）”与“新世界（New World）”在酒标命名上最常见的习惯区别是？', '葡萄酒常說的「舊世界（Old World）」與「新世界（New World）」在酒標命名上最常見的習慣區別是？', 'What is the most common labelling difference between Old World and New World wines?'),
    [
      T("旧世界常标产区，新世界常标品种", "舊世界常標產區，新世界常標品種", "Old: region; New: grape"),
      T("旧世界只酿红酒；新世界只酿白酒", "舊世界只釀紅酒；新世界只釀白酒", "Old: red only; New: white only"),
      T("旧世界不用橡木桶；新世界全用橡木桶", "舊世界不用橡木桶；新世界全用橡木桶", "Old: no oak; New: all oak"),
      T("新世界葡萄酒一律不标年份", "新世界葡萄酒一律不標年份", "Old: vintages; New: no vintages")
    ], 0,
    T('记住这点，看到波尔多、勃艮第、基安蒂就知道去找产区对应品种；看到纳帕、马尔堡则直接看品种名。', '記住這點，看到波爾多、勃艮第、基安蒂就知道去找產區對應品種；看到納帕、馬爾堡則直接看品種名。', 'Old World = place first (Chablis, Chianti); New World = grape first (Sauvignon Blanc, Malbec).')
  ),
  Q('e-first-growths', 'regions',
    T('波尔多 1855 分级中最负盛名的“五大一级庄”除了拉菲、玛歌、奥比昂、拉图外，第五座是？', '波爾多 1855 分級中最負盛名的「五大一級莊」除了拉菲、瑪歌、奧比昂、拉圖外，第五座是？', 'Alongside Lafite, Margaux, Haut-Brion, and Latour, which estate completes Bordeaux’s five 1855 First Growths?'),
    [
      T("木桐酒庄", "木桐酒莊", "Château Mouton Rothschild"),
      T("滴金酒庄", "滴金酒莊", "Château d’Yquem"),
      T("白马酒庄", "白馬酒莊", "Château Cheval Blanc"),
      T("靓茨伯庄园", "靚茨伯莊園", "Château Lynch-Bages")
    ], 0,
    T('木桐是 1855 年以来唯一一次破例从二级庄升为一级庄的传奇名庄，每年由世界知名艺术家创作酒标。', '木桐是 1855 年以來唯一一次破例從二級莊升為一級莊的傳奇名莊，每年由世界知名藝術家創作酒標。', 'Mouton Rothschild was famously promoted from Second to First Growth in 1973.')
  ),
  Q('e-super-tuscan', 'regions',
    T('“超级托斯卡纳（Super Tuscan，如 Sassicaia、Tignanello、Ornellaia、Masseto）”之所以闻名世界，是因为？', '「超級托斯卡納（Super Tuscan，如 Sassicaia、Tignanello、Ornellaia、Masseto）」之所以聞名世界，是因為？', 'Why did “Super Tuscan” wines like Sassicaia, Tignanello, and Masseto revolutionize Italian wine?'),
    [
      T("突破传统品种或酿造规则", "突破傳統品種或釀造規則", "Departing from traditional rules"),
      T("它们都是高糖度的起泡甜酒", "它們都是高糖度的氣泡甜酒", "Making only sweet sparkling wine"),
      T("它们全部产自意大利最北部的阿尔卑斯雪山", "它們全部產自意大利最北部的阿爾卑斯雪山", "Growing all grapes in the Alps"),
      T("它们只用 100% 白葡萄酿造", "它們只用 100% 白葡萄釀造", "Using exclusively white grape varieties")
    ], 0,
    T('当年它们因不合旧法规只能降级标作餐酒或 IGT，如今已成为意大利最昂贵、最受追捧的顶级酒款。', '當年它們因不合舊法規只能降級標作餐酒或 IGT，如今已成為意大利最昂貴、最受追捧的頂級酒款。', 'Once forced into humble table-wine/IGT tiers, Super Tuscans now rank among Italy’s finest icons.')
  ),
  Q('e-provence-rose', 'regions',
    T('像 Miraval、Whispering Angel 这类风靡全球奢华酒店泳池与酒廊的干型浅色桃红，最著名的故乡是？', '像 Miraval、Whispering Angel 這類風靡全球奢華酒店泳池與酒廊的乾型淺色桃紅，最著名的故鄉是？', 'Which French region is the global capital of pale, bone-dry rosé like Miraval and Whispering Angel?'),
    [
      T("法国普罗旺斯", "法國普羅旺斯", "Provence, France"),
      T("法国香槟", "法國香檳", "Champagne, France"),
      T("法国夏布利", "法國夏布利", "Chablis, France"),
      T("德国摩泽尔", "德國摩澤爾", "Mosel, Germany")
    ], 0,
    T('普罗旺斯地中海气候与歌海娜、神索等品种造就了干爽、白桃与海盐矿感兼备的经典桃红风格。', '普羅旺斯地中海氣候與歌海娜、神索等品種造就了乾爽、白桃與海鹽礦感兼備的經典桃紅風格。', 'Provence sets the global template for pale, crisp, saline dry rosé.')
  ),
  Q('e-alsace-bottle', 'labels',
    T('在餐厅酒柜里看到修长纤细的“笛型瓶（Flute Bottle）”，里面最常装的是哪类葡萄酒？', '在餐廳酒櫃裡看到修長纖細的「笛型瓶（Flute Bottle）」，裡面最常裝的是哪類葡萄酒？', 'A tall, slender flute-shaped bottle most commonly holds wines from which regions?'),
    [
      T("雷司令、琼瑶浆等芳香白酒", "雷司令、瓊瑤漿等芳香白酒", "Aromatic Riesling or Gewürztraminer"),
      T("法国波尔多左岸赤霞珠", "法國波爾多左岸赤霞珠", "Tannic Left Bank Bordeaux Cabernet"),
      T("葡萄牙 20 年茶色波特酒", "葡萄牙 20 年茶色波特酒", "Rich twenty-year-old Tawny Port"),
      T("意大利巴罗洛红酒", "意大利巴羅洛紅酒", "Firm, dry Italian Barolo red")
    ], 0,
    T('瓶型也是读酒利器：高肩瓶常见波尔多/赤霞珠，斜肩瓶常见勃艮第/黑皮诺/霞多丽，修长笛型瓶常见雷司令。', '瓶型也是讀酒利器：高肩瓶常見波爾多/赤霞珠，斜肩瓶常見勃艮第/黑皮諾/霞多麗，修長笛型瓶常見雷司令。', 'Bottle shapes signal style: high-shoulder Bordeaux, sloped Burgundy, and slender Alsace/German flutes.')
  ),
  Q('e-champagne-vintage', 'sparkling',
    T('为什么像 Dom Pérignon、Cristal、Salon 这类“年份香槟（Vintage Champagne）”并不是每年都会出产？', '為什麼像 Dom Pérignon、Cristal、Salon 這類「年份香檳（Vintage Champagne）」並不是每年都會出產？', 'Why are prestige Vintage Champagnes like Dom Pérignon, Cristal, and Salon not produced every year?'),
    [
      T("酒庄只在认可的年份单独酿造", "酒莊只在認可的年份單獨釀造", "Producers declare only selected suitable vintages"),
      T("法律禁止香槟区连续两年酿酒", "法律禁止香檳區連續兩年釀酒", "Law forbids consecutive harvests"),
      T("因为葡萄树隔年才结果", "因為葡萄樹隔年才結果", "Vines only bear fruit every other year"),
      T("酒庄故意停产制造饥饿营销", "酒莊故意停產製造飢餓營銷", "Pure artificial scarcity unrelated to weather")
    ], 0,
    T('香槟产区纬度高气候冷凉，年份波动大，一般年份葡萄会混入无年份（NV）基酒，好年份才单独出年份酒。', '香檳產區緯度高氣候冷涼，年份波動大，一般年份葡萄會混入無年份（NV）基酒，好年份才單獨出年份酒。', 'Champagne’s cool northern climate varies widely; only standout harvests earn a vintage release.')
  ),
  Q('e-champagne-glass', 'sparkling',
    T('如今顶级餐厅与侍酒师喝高端年份香槟（如 Krug、Dom Pérignon）时，为什么更倾向用郁金香杯或白葡萄酒杯而非极窄的细长笛杯？', '如今頂級餐廳與侍酒師喝高端年份香檳（如 Krug、Dom Pérignon）時，為什麼更傾向用鬱金香杯或白葡萄酒杯而非極窄的細長笛杯？', 'Why do top sommeliers now serve prestige Champagne in tulip or white-wine glasses instead of narrow flutes?'),
    [
      T("较宽杯肚让复杂香气充分展开", "較寬杯肚讓複雜香氣充分展開", "A wider bowl releases aromas"),
      T("因为细长笛杯装的酒量太少", "因為細長笛杯裝的酒量太少", "Flutes cannot hold a full serving"),
      T("因为白葡萄酒杯能让气泡瞬间全部消失", "因為白葡萄酒杯能讓氣泡瞬間全部消失", "Wide bowls remove every bubble"),
      T("因为郁金香杯更容易清洗", "因為鬱金香杯更容易清洗", "Tulip glasses are easier to wash")
    ], 0,
    T('记住：高端香槟本质上是“带气泡的顶级白葡萄酒”，需要空间呼吸。', '記住：高端香檳本質上是「帶氣泡的頂級白葡萄酒」，需要空間呼吸。', 'Great Champagne is fine white wine with bubbles — it needs room to breathe.')
  ),
  Q('e-magnum', 'labels',
    T('酒单上看到的 “Magnum（大瓶装）” 容量是多少，为什么藏家格外偏爱它？', '酒單上看到的「Magnum（大瓶裝）」容量是多少，為什麼藏家格外偏愛它？', 'What volume is a Magnum bottle, and why do collectors prize it for ageing?'),
    [
      T("1.5 升，通常陈年较慢", "1.5 升，通常陳年較慢", "1.5 litres, generally ageing more slowly"),
      T("375 毫升，适合一人独饮", "375 毫升，適合一人獨飲", "375 ml half-bottle for solo drinking"),
      T("500 毫升，专用于匈牙利托卡伊", "500 毫升，專用於匈牙利托卡伊", "500 ml used only for Tokaji"),
      T("750 毫升，只是玻璃更厚", "750 毫升，只是玻璃更厚", "750 ml with thicker glass")
    ], 0,
    T('标准装是 750 ml，半瓶装是 375 ml（常见于苏玳甜酒），Magnum 则是 1.5 L，被誉为最适合顶级香槟与波尔多陈年的完美尺寸。', '標準裝是 750 ml，半瓶裝是 375 ml（常見於蘇玳甜酒），Magnum 則是 1.5 L，被譽為最適合頂級香檳與波爾多陳年的完美尺寸。', 'Standard = 750 ml, Half = 375 ml, Magnum = 1.5 L — the gold standard for slow ageing.')
  ),
  Q('e-japan-koshu', 'grapes',
    T('在全日空头等/商务舱或东京安缦酒店酒单上常见的日本本土代表白葡萄是什么？', '在全日空頭等/商務艙或東京安縵酒店酒單上常見的日本本土代表白葡萄是什麼？', 'Which indigenous Japanese white grape frequently appears on ANA flights and Tokyo luxury hotel lists?'),
    [
      T("甲州", "甲州", "Koshu"),
      T("歌蕾拉", "歌蕾拉", "Glera"),
      T("佳美", "佳美", "Gamay"),
      T("西拉", "西拉", "Syrah")
    ], 0,
    T('山梨县甲州干白酒精度偏低、矿感细腻、不抢鱼生鲜甜，是日本葡萄酒走向世界的一张名片。', '山梨縣甲州乾白酒精度偏低、礦感細膩、不搶魚生鮮甜，是日本葡萄酒走向世界的一張名片。', 'Yamanashi Koshu offers subtle citrus and gentle alcohol that harmonises with delicate Japanese cuisine.')
  ),
  Q('e-austria-gv', 'grapes',
    T('奥地利最具代表性的招牌白葡萄，常带青苹果、白胡椒辛香与清爽高酸的是？', '奧地利最具代表性的招牌白葡萄，常帶青蘋果、白胡椒辛香與清爽高酸的是？', 'Which signature Austrian white grape is famous for green apple, crisp acidity, and white pepper?'),
    [
      T("绿维特利纳", "綠維特利納", "Grüner Veltliner"),
      T("阿尔巴利诺", "阿爾巴利諾", "Albariño"),
      T("长相思", "長相思", "Sauvignon Blanc"),
      T("白诗南", "白詩南", "Chenin Blanc")
    ], 0,
    T('绿维特利纳是公认的“蔬菜与炸物配餐神器”，芦笋、沙拉和炸小牛排都能轻松驾驭。', '綠維特利納是公認的「蔬菜與炸物配餐神器」，蘆筍、沙律和炸小牛排都能輕鬆駕馭。', 'Grüner Veltliner is a sommelier favourite for tricky pairings like asparagus and fried dishes.')
  ),
  Q('e-greece-assyrtiko', 'grapes',
    T('希腊圣托里尼火山岩岛屿最著名的极高酸、海盐矿感白葡萄是什么？', '希臘聖托里尼火山岩島嶼最著名的極高酸、海鹽礦感白葡萄是什麼？', 'Which volcanic-soil white grape from Santorini, Greece is famed for razor acidity and sea-salt minerality?'),
    [
      T("阿斯提可", "阿斯提可", "Assyrtiko"),
      T("长相思", "長相思", "Sauvignon Blanc"),
      T("琼瑶浆", "瓊瑤漿", "Gewürztraminer"),
      T("黑皮诺", "黑皮諾", "Pinot Noir")
    ], 0,
    T('圣托里尼老藤阿斯提可即使在烈日炎热的岛屿也能保持惊人高酸与火山燧石咸鲜，是米其林海鲜名店常客。', '聖托里尼老藤阿斯提可即使在烈日炎熱的島嶼也能保持驚人高酸與火山燧石鹹鮮，是米芝蓮海鮮名店常客。', 'Santorini Assyrtiko retains piercing acidity and volcanic salinity even under hot Aegean sun.')
  ),
  Q('e-china-aoyun', 'regions',
    T('屡登全球奢华酒店与米其林酒单的中国香格里拉高海拔旗舰红酒“敖云（Ao Yun）”由哪一产区与集团打造？', '屢登全球奢華酒店與米芝蓮酒單的中國香格里拉高海拔旗艦紅酒「敖雲（Ao Yun）」由哪一產區與集團打造？', 'Where is China’s flagship high-altitude red wine Ao Yun produced?'),
    [
      T("云南香格里拉，LVMH 集团", "雲南香格里拉，LVMH 集團", "Shangri-La, Yunnan; LVMH"),
      T("海南海口，波尔多拉菲集团", "海南海口，波爾多拉菲集團", "Haikou, Hainan; the Lafite group"),
      T("东北长白山，香槟酩悦集团", "東北長白山，香檳酩悅集團", "Changbai, northeast China; Moët"),
      T("上海崇明岛，澳大利亚奔富", "上海崇明島，澳大利亞奔富", "Chongming, Shanghai; Penfolds")
    ], 0,
    T('敖云意为“翱翔云端”，在喜马拉雅山麓高海拔梯田种植赤霞珠与品丽珠，已成为中国精品红酒的世界名片。', '敖雲意為「翱翔雲端」，在喜馬拉雅山麓高海拔梯田種植赤霞珠與品麗珠，已成為中國精品紅酒的世界名片。', 'Grown across four Himalayan-foothill villages in Yunnan, Ao Yun is China’s most famous luxury Bordeaux-style red.')
  ),
  Q('e-poultry-pairing', 'pairing',
    T('点了一道烤鸭胸、烤乳鸽或菌菇烩鸡，若想喝红酒又怕单宁太重压过菜肴，哪种红酒最贴合？', '點了一道烤鴨胸、烤乳鴿或菌菇燴雞，若想喝紅酒又怕單寧太重壓過菜餚，哪種紅酒最貼合？', 'For roast duck breast, pigeon, or mushroom chicken, which red wine matches best without overwhelming the dish?'),
    [
      T("柔和高酸的果香黑皮诺", "柔和高酸的果香黑皮諾", "Gentle, fresh Pinot Noir"),
      T("年轻强劲的澳洲设拉子", "年輕強勁的澳洲設拉子", "Powerful young Australian Shiraz"),
      T("浓甜高残糖的年份波特", "濃甜高殘糖的年份波特", "Very sweet fortified Vintage Port"),
      T("冰镇极干型夏布利白酒", "冰鎮極乾型夏布利白酒", "Lean, bone-dry chilled Chablis")
    ], 0,
    T('黑皮诺的活泼酸度能切开鸭皮油脂，轻盈单宁与禽肉质感丝丝入扣。', '黑皮諾的活潑酸度能切開鴨皮油脂，輕盈單寧與禽肉質感絲絲入扣。', 'Pinot Noir’s bright acidity slices through duck fat while its gentle tannins respect poultry.')
  ),
  Q('e-chinese-pairing', 'pairing',
    T('吃粤菜清蒸东星斑、虾饺等鲜甜清淡菜肴时，选酒最容易踩的雷区是什么？', '吃粵菜清蒸東星斑、蝦餃等鮮甜清淡菜餚時，選酒最容易踩的雷區是什麼？', 'What is the biggest wine-pairing mistake with delicate steamed Cantonese fish and dim sum?'),
    [
      T("选高单宁、重橡木桶干红", "選高單寧、重橡木桶乾紅", "Choosing a tannic, oaky red"),
      T("选了清爽高酸香槟或夏布利干白", "選了清爽高酸香檳或夏布利乾白", "Choosing crisp Champagne or Chablis"),
      T("选了日本甲州干白或普罗旺斯桃红", "選了日本甲州乾白或普羅旺斯桃紅", "Choosing dry Koshu or Provence rosé"),
      T("把白葡萄酒适当冰镇后饮用", "把白葡萄酒適當冰鎮後飲用", "Chilling white wine before service")
    ], 0,
    T('清蒸海鲜配香槟、夏布利、甲州或清新雷司令最能衬托鱼肉本身的甘甜。', '清蒸海鮮配香檳、夏布利、甲州或清新雷司令最能襯托魚肉本身的甘甜。', 'Steamed fish sings alongside Champagne, Chablis, Koshu, or crisp dry Riesling.')
  ),
  Q('e-cheese-pairing', 'pairing',
    T('蓝纹奶酪（如洛克福 Roquefort、斯蒂尔顿 Stilton）浓烈咸香，西餐最经典的绝配是？', '藍紋芝士（如洛克福 Roquefort、斯蒂爾頓 Stilton）濃烈鹹香，西餐最經典的絕配是？', 'What is the classic fine-dining pairing for pungent, salty blue cheese like Roquefort or Stilton?'),
    [
      T("苏玳甜白或陈年茶色波特", "蘇玳甜白或陳年茶色波特", "Sweet Sauternes or Tawny Port"),
      T("轻盈酒体且香气寡淡干白", "輕盈酒體且香氣寡淡乾白", "Very light, neutral dry white"),
      T("年轻高酸的干型桃红酒", "年輕高酸的乾型桃紅酒", "Young, crisp, bone-dry rosé"),
      T("无糖无酒精的清爽气泡水", "無糖無酒精的清爽氣泡水", "Plain, unsweetened sparkling water")
    ], 0,
    T('咸味奶酪配甜润高酸的贵腐酒或坚果风味波特酒，是欧洲米其林餐厅餐后奶酪车的经典保留节目。', '鹹味芝士配甜潤高酸的貴腐酒或堅果風味波特酒，是歐洲米芝蓮餐廳餐後芝士車的經典保留節目。', 'Sweet-and-salty tension between blue cheese and Sauternes or Port is a classic Michelin finale.')
  ),
  Q('e-terroir', 'regions',
    T('葡萄酒领域最常提到的法语词 “Terroir（风土）” 涵盖哪些核心要素？', '葡萄酒領域最常提到的法語詞「Terroir（風土）」涵蓋哪些核心要素？', 'What does the French wine term “Terroir” encompass?'),
    [
      T("气候、土壤、地形等生长条件", "氣候、土壤、地形等生長條件", "Climate, soil and terrain"),
      T("仅仅指葡萄酒瓶的玻璃材质", "僅僅指葡萄酒瓶的玻璃材質", "The bottle’s glass composition"),
      T("酿酒师的个人国籍", "釀酒師的個人國籍", "The winemaker’s nationality alone"),
      T("酒庄餐厅的装潢风格", "酒莊餐廳的裝潢風格", "The winery restaurant’s interior design")
    ], 0,
    T('同样的黑皮诺种在勃艮第不同坡向与土层上，风味就能天差地别，这就是风土的魅力。', '同樣的黑皮諾種在勃艮第不同坡向與土層上，風味就能天差地別，這就是風土的魅力。', 'Terroir explains why the same grape tastes unmistakably different from one vineyard to the next.')
  ),
  Q('e-biodynamic', 'basics',
    T('高端酒单（如 Domaine Leflaive、Château Pontet-Canet）常标注“生物动力法（Biodynamic）”，它指的是？', '高端酒單（如 Domaine Leflaive、Château Pontet-Canet）常標註「生物動力法（Biodynamic）」，它指的是？', 'What does “Biodynamic” mean on top wine lists like Domaine Leflaive or Château Pontet-Canet?'),
    [
      T("有机基础上的生态与历法管理", "有機基礎上的生態與曆法管理", "Organic, ecological vineyard management"),
      T("用全自动机器人在室内无土栽培葡萄", "用全自動機器人在室內無土栽培葡萄", "Robotic indoor hydroponic grape farming"),
      T("用电力加速葡萄酒在 24 小时内陈年", "用電力加速葡萄酒在 24 小時內陳年", "Electrical currents to age wine quickly"),
      T("在酒里添加益生菌发酵", "在酒裡添加益生菌發酵", "Adding probiotics to finished wine")
    ], 0,
    T('全球越来越多顶级名庄转向有机与生物动力种植，以追求更纯净的果味表达与土壤生命力。', '全球越來越多頂級名莊轉向有機與生物動力種植，以追求更純淨的果味表達與土壤生命力。', 'Many of the world’s top estates farm organically or biodynamically for vibrant, site-expressive fruit.')
  ),
  Q('e-cuvee-prestige', 'sparkling',
    T('香槟酒庄的 “Prestige Cuvée（顶级特酿）”，例如 Dom Pérignon、Cristal、La Grande Dame，通常代表什么？', '香檳酒莊的「Prestige Cuvée（頂級特釀）」，例如 Dom Pérignon、Cristal、La Grande Dame，通常代表什麼？', 'What does a Champagne house’s “Prestige Cuvée” (like Dom Pérignon or Cristal) represent?'),
    [
      T("酒庄精选打造的旗舰特酿", "酒莊精選打造的旗艦特釀", "The house’s specially selected flagship cuvée"),
      T("酒庄售价最低的入门级畅销款", "酒莊售價最低的入門級暢銷款", "The house’s entry-level house pour"),
      T("只供应给航空公司的定制廉价酒", "只供應給航空公司的定制廉價酒", "Budget wine bottled only for airlines"),
      T("必须含糖超过 50 g/L 的甜香槟", "必須含糖超過 50 g/L 的甜香檳", "Sweet Champagne above 50 g/L sugar")
    ], 0,
    T('头等舱与奢华酒店香槟单的顶层往往就是各大香槟名庄的 Prestige Cuvée 旗舰款。', '頭等艙與奢華酒店香檳單的頂層往往就是各大香檳名莊的 Prestige Cuvée 旗艦款。', 'Prestige Cuvées sit at the summit of First Class and luxury hotel Champagne lists.')
  ),
  Q('e-barolo-vs-barbaresco', 'regions',
    T('意大利皮埃蒙特的双雄 Barolo 与 Barbaresco 均由 100% 内比奥罗酿造，两者风格通常如何区分？', '意大利皮埃蒙特的雙雄 Barolo 與 Barbaresco 均由 100% 內比奧羅釀造，兩者風格通常如何區分？', 'Both made from 100% Nebbiolo in Piedmont, how do Barolo and Barbaresco generally compare?'),
    [
      T("前者更强劲，后者常较早柔化", "前者更強勁，後者常較早柔化", "Barolo often firmer, Barbaresco gentler"),
      T("前者为白酒，后者为红葡萄酒", "前者為白酒，後者為紅葡萄酒", "Barolo is white, Barbaresco is red"),
      T("前者为干红，后者为甜起泡酒", "前者為乾紅，後者為甜起泡酒", "Barolo is dry, Barbaresco sparkling"),
      T("前者在托斯卡纳，后者在皮埃蒙特", "前者在托斯卡納，後者在皮埃蒙特", "Barolo is Tuscan, Barbaresco Piedmontese")
    ], 0,
    T('传统上常把巴罗洛比作“酒中之王”，巴巴莱斯科比作“酒中之后”，两者皆为意大利最高 DOCG 产区。', '傳統上常把巴羅洛比作「酒中之王」，巴巴萊斯科比作「酒中之后」，兩者皆為意大利最高 DOCG 產區。', 'Traditionally dubbed the King (Barolo) and Queen (Barbaresco) of Piedmontese wine.')
  ),
  Q('e-south-africa-constance', 'labels',
    T('南非传奇甜酒 Klein Constantia Vin de Constance 的独特之处在于？', '南非傳奇甜酒 Klein Constantia Vin de Constance 的獨特之處在於？', 'What makes South Africa’s legendary Vin de Constance distinctive?'),
    [
      T("不加烈的晚收麝香甜酒", "不加烈的晚收麝香甜酒", "Unfortified late-harvest Muscat"),
      T("它是高单宁干红赤霞珠", "它是高單寧乾紅赤霞珠", "Highly tannic dry Cabernet"),
      T("它是加烈到 22% 的干型雪莉酒", "它是加烈到 22% 的乾型雪莉酒", "Very dry, high-alcohol Sherry"),
      T("它是罐中法桃红起泡酒", "它是缸中法桃紅氣泡酒", "Sweet tank-method sparkling rosé")
    ], 0,
    T('早在 18–19 世纪便风靡欧洲皇室与拿破仑酒窖，至今仍是全球顶级米其林餐厅甜酒单常青树。', '早在 18–19 世紀便風靡歐洲皇室與拿破崙酒窖，至今仍是全球頂級米芝蓮餐廳甜酒單常青樹。', 'Prized by European courts since the 18th century, Vin de Constance remains a fine-dining dessert classic.')
  ),
  Q('e-sweet-not-cloying', 'basics',
    T('为什么像滴金（Château d’Yquem）、托卡伊贵腐或冰酒虽然含糖极高，喝起来却丝毫不显甜腻？', '為什麼像滴金（Château d’Yquem）、托卡伊貴腐或冰酒雖然含糖極高，喝起來卻絲毫不顯甜膩？', 'Why do great sweet wines like Sauternes, Tokaji, and Icewine taste vibrant rather than cloyingly syrupy?'),
    [
      T("天然高酸度平衡高甜度", "天然高酸度平衡高甜度", "High natural acidity balances the sweetness"),
      T("因为它们其实完全不含糖", "因為它們其實完全不含糖", "Because they contain no sugar"),
      T("因为侍酒师上桌前兑了一半冰水", "因為侍酒師上桌前兌了一半冰水", "They are diluted with ice water"),
      T("因为它们含有极高苦涩单宁", "因為它們含有極高苦澀單寧", "Heavy bitter tannins mask the sugar")
    ], 0,
    T('“高甜配高酸”是一切伟大甜酒的灵魂，缺乏酸度的甜酒只会显得沉闷发腻。', '「高甜配高酸」是一切偉大甜酒的靈魂，缺乏酸度的甜酒只會顯得沉悶發膩。', 'High acidity is the backbone of every great sweet wine, preventing it from feeling heavy.')
  ),
  Q('e-primary-secondary-tertiary', 'basics',
    T('品酒时常把香气分为一类、二类、三类香气，其中陈年多年发展出的松露、皮革、湿树叶、坚果属于？', '品酒時常把香氣分為一類、二類、三類香氣，其中陳年多年發展出的松露、皮革、濕樹葉、堅果屬於？', 'In wine tasting, aromas of truffle, leather, forest floor, and dried nuts developed through ageing belong to which category?'),
    [
      T("三类香气：陈年香气", "三類香氣：陳年香氣", "Tertiary: ageing aromas"),
      T("一类香气：葡萄香气", "一類香氣：葡萄香氣", "Primary: grape aromas"),
      T("二类香气：酿造香气", "二類香氣：釀造香氣", "Secondary: winemaking aromas"),
      T("缺陷异味：变质气息", "缺陷異味：變質氣息", "Faults: spoilage aromas")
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
  sparkling: T('起泡葡萄酒', '氣泡葡萄酒', 'Sparkling wines'),
  white: T('静止白葡萄酒', '靜止白葡萄酒', 'Still white wines'),
  red: T('静止红葡萄酒', '靜止紅葡萄酒', 'Still red wines'),
  rose: T('静止桃红葡萄酒', '靜止桃紅葡萄酒', 'Still rosé wines'),
  sweet: T('甜酒与加强酒', '甜酒與加強酒', 'Sweet / fortified')
};

const EXPLANATION_STYLE_LABELS = {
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

// Choose plausible alternatives while reducing length-based clues in all languages.
const alternativeCache = new WeakMap();

function balancedAlternatives(correctKey, labels) {
  let cache = alternativeCache.get(labels);
  if (!cache) { cache = new Map(); alternativeCache.set(labels, cache); }
  if (cache.has(correctKey)) {
    const groups = cache.get(correctKey);
    return [...groups[Math.floor(Math.random() * groups.length)]];
  }
  const candidates = Object.keys(labels).filter((key) => key !== correctKey);
  const choices = [];
  for (let i = 0; i < candidates.length; i++) {
    for (let j = i + 1; j < candidates.length; j++) {
      for (let k = j + 1; k < candidates.length; k++) {
        const group = [candidates[i], candidates[j], candidates[k]];
        let score = 0;
        for (let lang = 0; lang < 3; lang++) {
          const lengths = [correctKey, ...group].map((key) => [...labels[key][lang]].length);
          const correct = lengths[0];
          const ties = lengths.filter((n) => n === correct).length;
          if (ties === 1 && (correct === Math.min(...lengths) || correct === Math.max(...lengths))) score += 100;
          score += Math.max(...lengths) - Math.min(...lengths);
        }
        choices.push({ group, score });
      }
    }
  }
  const best = Math.min(...choices.map((choice) => choice.score));
  const finalists = choices.filter((choice) => choice.score === best);
  const groups = finalists.map((choice) => choice.group);
  cache.set(correctKey, groups);
  return [...groups[Math.floor(Math.random() * groups.length)]];
}

export function buildQuestionPool(wines) {
  const dynamic = [];

  for (const w of wines) {
    // 1. Country recognition (foundational geography)
    const wrongCountries = balancedAlternatives(w.country, COUNTRY_LABELS);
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
      const wrongStyles = balancedAlternatives(w.style, STYLE_LABELS);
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
          `${w.name} 属于${EXPLANATION_STYLE_LABELS[w.style][0]}（${w.classification[0]}），风味：${w.aromas[0]}。`,
          `${w.name} 屬於${EXPLANATION_STYLE_LABELS[w.style][1]}（${w.classification[1]}），風味：${w.aromas[1]}。`,
          `${w.name} is a ${EXPLANATION_STYLE_LABELS[w.style][2]} (${w.classification[2]}).`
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
