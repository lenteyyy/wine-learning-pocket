const T = (s, h, e) => [s, h, e];

export const ATLAS_CHAPTERS = [
  { id: 'ch-styles', num: '01', label: T('五大分类', '五大分類', 'Five styles') },
  { id: 'ch-tasting', num: '02', label: T('五维品鉴', '五維品鑑', 'Tasting & BLIC') },
  { id: 'ch-sparkling', num: '03', label: T('香槟起泡', '香檳氣泡', 'Sparkling') },
  { id: 'ch-whites', num: '04', label: T('白葡萄', '白葡萄', 'Whites') },
  { id: 'ch-reds', num: '05', label: T('红葡萄', '紅葡萄', 'Reds') },
  { id: 'ch-regions', num: '06', label: T('产区风土', '產區風土', 'Regions') },
  { id: 'ch-labels', num: '07', label: T('酒标拆解', '酒標拆解', 'Labels') },
  { id: 'ch-sweet', num: '08', label: T('甜酒工艺', '甜酒工藝', 'Sweet wines') },
  { id: 'ch-pairing', num: '09', label: T('餐酒搭配', '餐酒搭配', 'Pairing') },
  { id: 'ch-vinification', num: '10', label: T('酿造与桶陈', '釀造與桶陳', 'Vinification & Oak') },
  { id: 'ch-service', num: '11', label: T('侍酒与缺陷', '侍酒與缺陷', 'Service & Faults') },
  { id: 'ch-classification', num: '12', label: T('分级与陈年', '分級與陳年', 'Hierarchies & Age') }
];

export const WINE_CATEGORIES_OVERVIEW = [
  {
    style: 'red',
    name: T('红葡萄酒', '紅葡萄酒', 'Red Wine'),
    en: 'Red Wine',
    method: T('红葡萄带皮发酵萃取色素与单宁', '紅葡萄帶皮發酵萃取色素與單寧', 'Fermented on skins for colour and tannin'),
    profile: T('红黑果香 / 结构与收敛感', '紅黑果香 / 結構與收斂感', 'Red and dark fruit, tannic grip')
  },
  {
    style: 'white',
    name: T('白葡萄酒', '白葡萄酒', 'White Wine'),
    en: 'White Wine',
    method: T('去皮压榨发酵，单宁极低', '去皮壓榨發酵，單寧極低', 'Pressed off skins with minimal tannin'),
    profile: T('高酸清爽 / 花果与矿感', '高酸清爽 / 花果與礦感', 'Crisp acidity, floral, citrus, mineral')
  },
  {
    style: 'rose',
    name: T('桃红葡萄酒', '桃紅葡萄酒', 'Rosé'),
    en: 'Rosé',
    method: T('红葡萄轻柔压榨或极短浸皮', '紅葡萄輕柔壓榨或極短浸皮', 'Gentle pressing or brief skin contact'),
    profile: T('白酒清爽度 / 草莓与柑橘', '白酒清爽度 / 士多啤梨與柑橘', 'White-wine freshness, red berry lift')
  },
  {
    style: 'sparkling',
    name: T('起泡酒与香槟', '氣泡酒與香檳', 'Sparkling'),
    en: 'Sparkling Wine',
    method: T('二次发酵锁住天然二氧化碳', '二次發酵鎖住天然二氧化碳', 'Secondary fermentation traps CO₂'),
    profile: T('细密气泡 / 酵母烘焙或脆果', '細密氣泡 / 酵母烘焙或脆果', 'Fine mousse, brioche or crisp orchard')
  },
  {
    style: 'sweet',
    name: T('甜酒与加强酒', '甜酒與加強酒', 'Dessert & Fortified'),
    en: 'Dessert Wine',
    method: T('贵腐、风干、冰冻或加烈保留残糖', '貴腐、風乾、冰凍或加烈保留殘糖', 'Botrytis, drying, freezing, or fortification'),
    profile: T('蜂蜜杏干 / 焦糖坚果 / 高酸托底', '蜂蜜杏乾 / 焦糖堅果 / 高酸托底', 'Honey, dried apricot, caramelised nut')
  }
];

export const TASTING_METRICS = [
  {
    name: T('酸度', '酸度', 'Acidity'),
    en: 'Acidity',
    feel: T('类似柠檬带来的口腔生津感', '類似檸檬帶來的口腔生津感', 'Mouth-watering brightness like fresh lemon'),
    source: T('冷凉气候与早采保留更高酸度', '冷涼氣候與早採保留更高酸度', 'Cool climates and earlier harvest')
  },
  {
    name: T('单宁', '單寧', 'Tannin'),
    en: 'Tannin',
    feel: T('类似浓茶带来的牙龈干涩收敛感', '類似濃茶帶來的牙齦乾澀收斂感', 'Drying, astringent grip like strong black tea'),
    source: T('葡萄皮、籽、梗及新橡木桶萃取', '葡萄皮、籽、梗及新橡木桶萃取', 'Grape skins, seeds, stems, and new oak')
  },
  {
    name: T('甜度', '甜度', 'Sweetness'),
    en: 'Sweetness',
    feel: T('舌尖感知的残糖甜润；干型即低残糖，果香不等于甜', '舌尖感知的殘糖甜潤；乾型即低殘糖，果香不等於甜', 'Residual sugar on palate; dry wine can still be intensely fruity'),
    source: T('发酵未完全转化或补糖保留', '發酵未完全轉化或補糖保留', 'Unfermented grape sugar or dosage')
  },
  {
    name: T('酒体', '酒體', 'Body'),
    en: 'Body',
    feel: T('脱脂牛奶与全脂牛奶在口中的重量感差异', '脫脂牛奶與全脂牛奶在口中的重量感差異', 'Weight on the palate from skim milk to whole cream'),
    source: T('酒精度、萃取物、残糖与橡木桶共同决定，与价格无关', '酒精度、萃取物、殘糖與橡木桶共同決定，與價格無關', 'Alcohol, extract, sugar, and oak; independent of price')
  },
  {
    name: T('余味', '餘韻', 'Finish'),
    en: 'Finish',
    feel: T('咽下后香气与酸度在口中持续的秒数', '嚥下後香氣與酸度在口中持續的秒數', 'Length of clean flavour persistence after swallowing'),
    source: T('衡量名庄浓缩度与平衡度的核心尺标', '衡量名莊濃縮度與平衡度的核心尺標', 'Key benchmark of concentration and balance')
  }
];

export const TASTING_STEPS = [
  { num: '01', title: T('观色 Appearance', '觀色 Appearance', 'Appearance'), detail: T('清澈度、色泽深浅与边缘砖红或金黄演进', '清澈度、色澤深淺與邊緣磚紅或金黃演進', 'Clarity, depth, and rim colour evolution') },
  { num: '02', title: T('闻香 Nose', '聞香 Nose', 'Nose'), detail: T('区分一类花果、二类酿造橡木、三类陈年演化', '區分一類花果、二類釀造橡木、三類陳年演化', 'Primary fruit, secondary oak/lees, tertiary age') },
  { num: '03', title: T('品尝 Palate', '品嚐 Palate', 'Palate'), detail: T('同步评估酸度、单宁、甜度、酒体与酒精度平衡', '同步評估酸度、單寧、甜度、酒體與酒精度平衡', 'Assess acidity, tannin, sweetness, body, alcohol') },
  { num: '04', title: T('评估 BLIC', '評估 BLIC', 'BLIC Quality'), detail: T('WSET 四维打分：平衡 Balance、余味 Length、浓郁 Intensity、复杂 Complexity', 'WSET 四維打分：平衡、餘韻、濃郁度與複雜度', 'WSET BLIC: Balance, Length, Intensity, Complexity') }
];

export const AROMA_TIERS = [
  {
    tier: 'Primary',
    name: T('一类香气 · 品种与风土', '一類香氣 · 品種與風土', 'Primary Aromas · Grape & Terroir'),
    source: T('源自葡萄果皮本身与发酵释放', '源自葡萄果皮本身與發酵釋放', 'Derived directly from the grape variety and fermentation'),
    examples: T('青苹果、白桃、百香果、黑加仑、酸樱桃、紫罗兰、黑胡椒、湿燧石矿感', '青蘋果、白桃、熱情果、黑加侖、酸車厘子、紫羅蘭、黑胡椒、濕燧石礦感', 'Green apple, white peach, passionfruit, cassis, sour cherry, violet, pepper, flint')
  },
  {
    tier: 'Secondary',
    name: T('二类香气 · 酿造与桶陈', '二類香氣 · 釀造與桶陳', 'Secondary Aromas · Winemaking'),
    source: T('源自橡木桶、苹果酸乳酸发酵（MLF）与酒泥自溶', '源自橡木桶、蘋果酸乳酸發酵（MLF）與酒泥自溶', 'Created by oak maturation, malolactic conversion, and lees autolysis'),
    examples: T('香草、丁香、雪松、烤面包、黄油奶油、烤榛子、布里欧修酵母饼干', '雲呢拿、丁香、雪松、烤麵包、牛油忌廉、烤榛子、牛油麵包酵母餅乾', 'Vanilla, clove, cedar, toast, butter, cream, toasted hazelnut, brioche')
  },
  {
    tier: 'Tertiary',
    name: T('三类香气 · 岁月与瓶陈', '三類香氣 · 歲月與瓶陳', 'Tertiary Aromas · Bottle Ageing'),
    source: T('源自数年至数十年的缓慢微氧化与瓶中演化', '源自數年至數十年的緩慢微氧化與瓶中演化', 'Developed slowly through years of bottle maturation or oxidative ageing'),
    examples: T('黑松露、森林落叶、潮湿蘑菇、皮革烟草、干无花果、蜂蜜杏脯、焦糖太妃', '黑松露、森林落葉、潮濕蘑菇、皮革煙草、乾無花果、蜂蜜杏脯、焦糖太妃', 'Truffle, forest floor, mushroom, leather, tobacco, dried fig, honey, caramel')
  }
];

export const SPARKLING_STYLES = [
  {
    name: T('Champagne 香槟', 'Champagne 香檳', 'Champagne'),
    method: T('瓶中二次发酵传统法 + 长期酒泥陈年', '瓶中二次發酵傳統法 + 長期酒泥陳年', 'Traditional bottle method + long lees ageing'),
    notes: T('柑橘 / 烤布里欧修 / 烤榛子 / 锐利高酸', '柑橘 / 烤牛油麵包 / 烤榛子 / 銳利高酸', 'Citrus, brioche, hazelnut, razor acidity')
  },
  {
    name: T('Franciacorta / Cava', 'Franciacorta / Cava', 'Franciacorta & Cava'),
    method: T('意大利伦巴第与西班牙法定传统瓶中二次发酵', '意大利倫巴第與西班牙法定傳統瓶中二次發酵', 'Bottle-fermented Metodo Classico / Cava'),
    notes: T('金苹果 / 柠檬凝乳 / 细密酵母烘烤香', '金蘋果 / 檸檬凝乳 / 細密酵母烘烤香', 'Golden apple, lemon curd, fine biscuit')
  },
  {
    name: T('Prosecco 普罗塞克', 'Prosecco 普羅塞克', 'Prosecco'),
    method: T('意大利威尼托密闭大罐二次发酵（罐中法）', '意大利威尼托密閉大缸二次發酵（缸中法）', 'Sealed-tank Charmat method in Veneto'),
    notes: T('青苹果 / 白梨 / 紫藤白花 / 清爽直接', '青蘋果 / 白梨 / 紫藤白花 / 清爽直接', 'Green apple, pear, white blossom, fresh')
  },
  {
    name: T('Moscato d’Asti 莫斯卡托', 'Moscato d’Asti 莫斯卡托', 'Moscato d’Asti'),
    method: T('皮埃蒙特低温中止发酵，酒精度约 5.5%', '皮埃蒙特低溫中止發酵，酒精度約 5.5%', 'Cool arrested fermentation (~5.5% ABV)'),
    notes: T('水蜜桃 / 荔枝 / 橙花 / 甜润微起泡', '水蜜桃 / 荔枝 / 橙花 / 甜潤微氣泡', 'White peach, lychee, orange blossom, frizzante')
  }
];

export const CHAMPAGNE_TYPES = [
  { term: 'Blended', meaning: T('多品种混酿（霞多丽、黑皮诺、莫尼耶）', '多品種混釀（霞多麗、黑皮諾、莫尼耶）', 'Classic three-grape blend'), style: T('平衡复杂，各大酒庄主力旗舰', '平衡複雜，各大酒莊主力旗艦', 'Balanced, layered house signature') },
  { term: 'Blanc de Blancs', meaning: T('白中白，100% 霞多丽酿造', '白中白，100% 霞多麗釀造', '100% white grapes (Chardonnay)'), style: T('清冽细腻、白垩矿感、极高酸度', '清冽細膩、白堊礦感、極高酸度', 'Chalky, linear, electric acidity') },
  { term: 'Blanc de Noirs', meaning: T('黑中白，黑皮诺或莫尼耶轻压不浸皮', '黑中白，黑皮諾或莫尼耶輕壓不浸皮', 'White wine from dark grapes'), style: T('酒体饱满、熟果与香料感浓郁', '酒體飽滿、熟果與香料感濃郁', 'Vinous, broad, rich orchard fruit') },
  { term: 'Rosé', meaning: T('桃红香槟，法定允许浸皮或调配红基酒', '桃紅香檳，法定允許浸皮或調配紅基酒', 'Maceration or red-wine blending'), style: T('野草莓、覆盆子、餐酒适配极广', '野士多啤梨、紅桑子、餐酒適配極廣', 'Wild strawberry, raspberry, versatile') }
];

export const CHAMPAGNE_DOSAGE = [
  { term: 'Brut Nature', sugar: '0–3 g/L', fill: 6, note: T('自然极干，不补糖', '自然極乾，不補糖', 'Zero dosage, bone dry') },
  { term: 'Extra Brut', sugar: '0–6 g/L', fill: 14, note: T('特干，高酸矿感突出', '特乾，高酸礦感突出', 'Extra dry, taut minerality') },
  { term: 'Brut', sugar: '0–12 g/L', fill: 28, note: T('干型基准，酒店与贵宾室最常见', '乾型基準，酒店與貴賓室最常見', 'Classic dry benchmark') },
  { term: 'Extra Dry', sugar: '12–17 g/L', fill: 44, note: T('额外干型，实际比 Brut 更甜', '額外乾型，實際比 Brut 更甜', 'Noticeably sweeter than Brut') },
  { term: 'Sec', sugar: '17–32 g/L', fill: 62, note: T('干型偏甜，圆润柔和', '乾型偏甜，圓潤柔和', 'Medium-dry, rounded') },
  { term: 'Demi-Sec', sugar: '32–50 g/L', fill: 82, note: T('半甜，配水果塔与奶油甜点', '半甜，配水果撻與忌廉甜品', 'Off-sweet for pastry') },
  { term: 'Doux', sugar: '> 50 g/L', fill: 100, note: T('浓郁甜型香槟', '濃郁甜型香檳', 'Rich dessert Champagne') }
];

export const WHITE_GRAPES = [
  {
    name: T('雷司令 Riesling', '雷司令 Riesling', 'Riesling'),
    regions: T('德国摩泽尔 / 法国阿尔萨斯 / 澳洲伊顿谷', '德國摩澤爾 / 法國阿爾薩斯 / 澳洲伊頓谷', 'Mosel, Alsace, Eden Valley'),
    aromas: T('青苹果 / 青柠 / 白桃 / 陈年汽油矿感', '青蘋果 / 青檸 / 白桃 / 陳年汽油礦感', 'Green apple, lime, white peach, slate'),
    acidity: 5, tannin: 0, body: 2,
    query: 'Riesling'
  },
  {
    name: T('长相思 Sauvignon Blanc', '長相思 Sauvignon Blanc', 'Sauvignon Blanc'),
    regions: T('新西兰马尔堡 / 卢瓦尔河桑塞尔 / 波尔多', '紐西蘭馬爾堡 / 盧瓦爾河桑塞爾 / 波爾多', 'Marlborough, Sancerre, Bordeaux'),
    aromas: T('百香果 / 鲜切青草 / 青柠 / 燧石', '熱情果 / 鮮切青草 / 青檸 / 燧石', 'Passionfruit, cut grass, lime, flint'),
    acidity: 5, tannin: 0, body: 2,
    query: 'Sauvignon Blanc'
  },
  {
    name: T('灰皮诺 Pinot Gris', '灰皮諾 Pinot Gris', 'Pinot Gris / Pinot Grigio'),
    regions: T('法国阿尔萨斯 / 德国 / 意大利东北部', '法國阿爾薩斯 / 德國 / 意大利東北部', 'Alsace, Germany, Northern Italy'),
    aromas: T('鲜梨 / 青苹果 / 白花 / 辛香收尾', '鮮梨 / 青蘋果 / 白花 / 辛香收尾', 'Fresh pear, apple, white blossom'),
    acidity: 3, tannin: 0, body: 3,
    query: 'white'
  },
  {
    name: T('霞多丽 Chardonnay', '霞多麗 Chardonnay', 'Chardonnay'),
    regions: T('勃艮第 / 香槟白丘 / 美国纳帕谷', '勃艮第 / 香檳白丘 / 美國納帕谷', 'Burgundy, Champagne, Napa Valley'),
    aromas: T('白桃 / 柠檬 / 烤榛子 / 奶油香草', '白桃 / 檸檬 / 烤榛子 / 忌廉雲呢拿', 'White peach, citrus, hazelnut, butter'),
    acidity: 4, tannin: 0, body: 4,
    query: 'Chardonnay'
  },
  {
    name: T('琼瑶浆 Gewürztraminer', '瓊瑤漿 Gewürztraminer', 'Gewürztraminer'),
    regions: T('法国阿尔萨斯 / 意大利上阿迪杰', '法國阿爾薩斯 / 意大利上阿迪傑', 'Alsace, Alto Adige'),
    aromas: T('荔枝 / 玫瑰花瓣 / 姜汁香料', '荔枝 / 玫瑰花瓣 / 薑汁香料', 'Lychee, rose petal, sweet ginger'),
    acidity: 2, tannin: 0, body: 4,
    query: 'white'
  },
  {
    name: T('维欧尼 Viognier', '維歐尼 Viognier', 'Viognier'),
    regions: T('北罗讷河谷孔得里约 / 澳洲', '北羅納河谷孔得里約 / 澳洲', 'Condrieu, Australia'),
    aromas: T('熟杏桃 / 金银花 / 丰腴油润质感', '熟杏桃 / 金銀花 / 豐腴油潤質感', 'Ripe apricot, honeysuckle, lush texture'),
    acidity: 2, tannin: 0, body: 4,
    query: 'white'
  },
  {
    name: T('小芒森 Petit Manseng', '小芒森 Petit Manseng', 'Petit Manseng'),
    regions: T('法国西南产区朱朗松 / 中国山东蓬莱', '法國西南產區朱朗松 / 中國山東蓬萊', 'Jurançon, Penglai'),
    aromas: T('菠萝 / 芒果 / 蜂蜜柑橘 / 惊人高酸', '菠蘿 / 芒果 / 蜂蜜柑橘 / 驚人高酸', 'Pineapple, mango, electric acidity'),
    acidity: 5, tannin: 0, body: 4,
    query: 'white'
  }
];

export const CHARDONNAY_COMPARE = [
  {
    head: T('清爽无桶型 Unoaked', '清爽無桶型 Unoaked', 'Unoaked Chardonnay'),
    sub: T('夏布利 / 冷凉产区不锈钢罐发酵', '夏布利 / 冷涼產區不鏽鋼罐發酵', 'Chablis & cool-climate stainless steel'),
    body: T('青苹果、柠檬皮与湿润白垩矿感，酸度锋利，质地干净清冽。', '青蘋果、檸檬皮與濕潤白堊礦感，酸度鋒利，質地乾淨清冽。', 'Green apple, lemon zest, chalky tension, crisp linear finish.')
  },
  {
    head: T('浓郁桶陈型 Oaked + MLF', '濃郁桶陳型 Oaked + MLF', 'Oaked Chardonnay + MLF'),
    sub: T('默尔索 / 纳帕谷橡木桶与苹果酸乳酸发酵', '默爾索 / 納帕谷橡木桶與蘋果酸乳酸發酵', 'Meursault & Napa Valley oak + MLF'),
    body: T('烤榛子、香草、黄油与熟白桃，口感圆润丰腴，酒体饱满。', '烤榛子、雲呢拿、牛油與熟白桃，口感圓潤豐腴，酒體飽滿。', 'Toasted hazelnut, vanilla, butter, ripe peach, plush full body.')
  }
];

export const RED_GRAPES = [
  {
    name: T('黑皮诺 Pinot Noir', '黑皮諾 Pinot Noir', 'Pinot Noir'),
    regions: T('勃艮第夜丘 / 香槟 / 新西兰中奥塔哥', '勃艮第夜丘 / 香檳 / 紐西蘭中奧塔哥', 'Côte de Nuits, Champagne, Central Otago'),
    aromas: T('红樱桃 / 野草莓 / 玫瑰与茶叶', '紅車厘子 / 野士多啤梨 / 玫瑰與茶葉', 'Red cherry, strawberry, rose, tea leaf'),
    acidity: 5, tannin: 2, body: 2,
    query: 'Pinot Noir'
  },
  {
    name: T('梅洛 Merlot', '梅洛 Merlot', 'Merlot'),
    regions: T('波尔多右岸 / 托斯卡纳保格利 / 智利', '波爾多右岸 / 托斯卡納保格利 / 智利', 'Right Bank Bordeaux, Bolgheri, Chile'),
    aromas: T('熟黑李 / 蓝莓 / 丝绒可可', '熟黑李 / 藍莓 / 絲絨可可', 'Ripe plum, blueberry, velvety cocoa'),
    acidity: 3, tannin: 3, body: 4,
    query: 'Merlot'
  },
  {
    name: T('桑娇维塞 Sangiovese', '桑嬌維塞 Sangiovese', 'Sangiovese'),
    regions: T('托斯卡纳基安蒂 / 布鲁奈罗', '托斯卡納基安蒂 / 布魯奈羅', 'Chianti, Brunello di Montalcino'),
    aromas: T('酸樱桃 / 干番茄叶 / 紫罗兰', '酸車厘子 / 乾番茄葉 / 紫羅蘭', 'Sour cherry, dried herbs, violet'),
    acidity: 5, tannin: 4, body: 3,
    query: 'Sangiovese'
  },
  {
    name: T('佳美娜 Carmenère', '佳美娜 Carmenère', 'Carmenère'),
    regions: T('智利空加瓜谷 / 卡恰布谷', '智利空加瓜谷 / 卡恰布谷', 'Colchagua Valley, Cachapoal'),
    aromas: T('黑李子 / 烘烤青椒 / 黑胡椒', '黑李子 / 烘烤青椒 / 黑胡椒', 'Black plum, roasted bell pepper, spice'),
    acidity: 3, tannin: 3, body: 4,
    query: 'Chile'
  },
  {
    name: T('丹魄 Tempranillo', '丹魄 Tempranillo', 'Tempranillo'),
    regions: T('西班牙里奥哈 / 杜埃罗河岸', '西班牙里奧哈 / 杜埃羅河岸', 'Rioja, Ribera del Duero'),
    aromas: T('红樱桃 / 皮革 / 烟草与香草', '紅車厘子 / 皮革 / 煙草與雲呢拿', 'Cherry, leather, tobacco, sweet oak'),
    acidity: 4, tannin: 4, body: 4,
    query: 'Tempranillo'
  },
  {
    name: T('马尔贝克 Malbec', '馬爾貝克 Malbec', 'Malbec'),
    regions: T('阿根廷门多萨乌科谷 / 法国卡奥尔', '阿根廷門多薩烏科谷 / 法國卡奧爾', 'Uco Valley Mendoza, Cahors'),
    aromas: T('黑莓 / 紫罗兰 / 烘烤摩卡', '黑莓 / 紫羅蘭 / 烘烤摩卡', 'Blackberry, violet, dark mocha'),
    acidity: 4, tannin: 4, body: 4,
    query: 'Malbec'
  },
  {
    name: T('西拉 / 设拉子 Syrah', '西拉 / 設拉子 Syrah', 'Syrah / Shiraz'),
    regions: T('北罗讷河谷 / 澳大利亚巴罗萨谷', '北羅納河谷 / 澳洲巴羅薩谷', 'Northern Rhône, Barossa Valley'),
    aromas: T('黑莓 / 黑胡椒 / 烟熏肉香', '黑莓 / 黑胡椒 / 煙燻肉香', 'Blackberry, cracked black pepper, smoke'),
    acidity: 4, tannin: 4, body: 5,
    query: 'Shiraz'
  },
  {
    name: T('赤霞珠 Cabernet Sauvignon', '赤霞珠 Cabernet Sauvignon', 'Cabernet Sauvignon'),
    regions: T('波尔多左岸 / 纳帕谷 / 托斯卡纳保格利', '波爾多左岸 / 納帕谷 / 托斯卡納保格利', 'Left Bank Bordeaux, Napa, Bolgheri'),
    aromas: T('黑加仑 / 雪松 / 石墨与烟草', '黑加侖 / 雪松 / 石墨與煙草', 'Cassis, cedar, graphite, tobacco'),
    acidity: 4, tannin: 5, body: 5,
    query: 'Cabernet Sauvignon'
  },
  {
    name: T('内比奥罗 Nebbiolo', '內比奧羅 Nebbiolo', 'Nebbiolo'),
    regions: T('意大利皮埃蒙特 巴罗洛 / 巴巴莱斯科', '意大利皮埃蒙特 巴羅洛 / 巴巴萊斯科', 'Barolo, Barbaresco'),
    aromas: T('干玫瑰花瓣 / 酸樱桃 / 焦油与白松露', '乾玫瑰花瓣 / 酸車厘子 / 焦油與白松露', 'Dried rose, sour cherry, tar, truffle'),
    acidity: 5, tannin: 5, body: 4,
    query: 'Nebbiolo'
  },
  {
    name: T('科维纳 Corvina', '科維納 Corvina', 'Corvina'),
    regions: T('意大利威尼托 瓦尔波利切拉', '意大利威尼托 瓦爾波利切拉', 'Valpolicella, Veneto'),
    aromas: T('酒渍黑樱桃 / 葡萄干 / 辛香料', '酒漬黑車厘子 / 提子乾 / 辛香料', 'Marasca cherry, dried fig, warm spice'),
    acidity: 4, tannin: 4, body: 5,
    query: 'Corvina'
  }
];

export const BORDEAUX_BURGUNDY = [
  {
    head: T('波尔多 Bordeaux', '波爾多 Bordeaux', 'Bordeaux'),
    sub: T('混酿体系 · 1855 酒庄固定分级', '混釀體系 · 1855 酒莊固定分級', 'Blended estates · Château-based 1855 rank'),
    body: T('左岸砾石土以赤霞珠主导，骨架雄浑；右岸黏土石灰岩以梅洛主导，圆润丰腴。看懂酒庄名即定位等级与陈年潜力。', '左岸礫石土以赤霞珠主導，骨架雄渾；右岸黏土石灰岩以梅洛主導，圓潤豐腴。看懂酒莊名即定位等級與陳年潛力。', 'Left Bank gravel favours structured Cabernet; Right Bank clay favours plush Merlot. Classification follows the estate.')
  },
  {
    head: T('勃艮第 Burgundy', '勃艮第 Burgundy', 'Burgundy'),
    sub: T('单一品种 · 葡萄园地块风土分级', '單一品種 · 葡萄園地塊風土分級', 'Single-varietal · Vineyard Climat hierarchy'),
    body: T('红酒唯黑皮诺，白酒唯霞多丽。由大区级、村庄级、一级园（1er Cru）至特级园（Grand Cru），同一名园常由多家酒庄共耕。', '紅酒唯黑皮諾，白酒唯霞多麗。由大區級、村莊級、一級園（1er Cru）至特級園（Grand Cru），同一名園常由多家酒莊共耕。', 'Pinot Noir for red, Chardonnay for white. Hierarchy climbs from Regional to Village, 1er Cru, and Grand Cru by parcel.')
  }
];

export const WORLD_REGIONS = [
  { name: T('香槟 Champagne', '香檳 Champagne', 'Champagne'), country: T('法国', '法國', 'France'), style: T('传统法顶级起泡酒', '傳統法頂級氣泡酒', 'Prestige bottle-fermented sparkling'), query: 'Champagne' },
  { name: T('波尔多 Bordeaux', '波爾多 Bordeaux', 'Bordeaux'), country: T('法国', '法國', 'France'), style: T('左岸赤霞珠 / 右岸梅洛 / 苏玳贵腐', '左岸赤霞珠 / 右岸梅洛 / 蘇玳貴腐', 'Left & Right Bank blends, Sauternes'), query: 'Bordeaux' },
  { name: T('勃艮第 Burgundy', '勃艮第 Burgundy', 'Burgundy'), country: T('法国', '法國', 'France'), style: T('黑皮诺与霞多丽风土圣殿', '黑皮諾與霞多麗風土聖殿', 'Benchmark Pinot Noir & Chardonnay'), query: 'Burgundy' },
  { name: T('罗讷河谷 Rhône', '羅納河谷 Rhône', 'Rhône Valley'), country: T('法国', '法國', 'France'), style: T('北罗西拉 / 南罗 GSM 混酿', '北羅西拉 / 南羅 GSM 混釀', 'Northern Syrah, Southern GSM blends'), query: 'Rhône' },
  { name: T('阿尔萨斯 Alsace', '阿爾薩斯 Alsace', 'Alsace'), country: T('法国', '法國', 'France'), style: T('干型雷司令 / 琼瑶浆 / 灰皮诺', '乾型雷司令 / 瓊瑤漿 / 灰皮諾', 'Dry Riesling, Gewürztraminer, Pinot Gris'), query: 'Riesling' },
  { name: T('托斯卡纳 Tuscany', '托斯卡納 Tuscany', 'Tuscany'), country: T('意大利', '意大利', 'Italy'), style: T('基安蒂桑娇维塞 / 保格利超级托斯卡纳', '基安蒂桑嬌維塞 / 保格利超級托斯卡納', 'Chianti Sangiovese & Super Tuscans'), query: 'Tuscany' },
  { name: T('皮埃蒙特 Piedmont', '皮埃蒙特 Piedmont', 'Piedmont'), country: T('意大利', '意大利', 'Italy'), style: T('巴罗洛 / 巴巴莱斯科内比奥罗', '巴羅洛 / 巴巴萊斯科內比奧羅', 'Barolo & Barbaresco Nebbiolo'), query: 'Piedmont' },
  { name: T('里奥哈 Rioja', '里奧哈 Rioja', 'Rioja'), country: T('西班牙', '西班牙', 'Spain'), style: T('橡木桶陈年丹魄珍藏级', '橡木桶陳年丹魄珍藏級', 'Oak-aged Tempranillo Reserva'), query: 'Rioja' },
  { name: T('纳帕谷 Napa Valley', '納帕谷 Napa Valley', 'Napa Valley'), country: T('美国', '美國', 'USA'), style: T('浓郁赤霞珠 / 重桶霞多丽', '濃郁赤霞珠 / 重桶霞多麗', 'Opulent Cabernet & oaked Chardonnay'), query: 'Napa' },
  { name: T('马尔堡 Marlborough', '馬爾堡 Marlborough', 'Marlborough'), country: T('新西兰', '紐西蘭', 'New Zealand'), style: T('高酸百香果草本长相思', '高酸熱情果草本長相思', 'Vibrant, aromatic Sauvignon Blanc'), query: 'Marlborough' },
  { name: T('门多萨 Mendoza', '門多薩 Mendoza', 'Mendoza'), country: T('阿根廷', '阿根廷', 'Argentina'), style: T('安第斯高海拔马尔贝克', '安第斯高海拔馬爾貝克', 'High-altitude Malbec'), query: 'Mendoza' },
  { name: T('宁夏贺兰山东麓', '寧夏賀蘭山東麓', 'Ningxia Helan'), country: T('中国', '中國', 'China'), style: T('砾石冲积扇赤霞珠与马瑟兰', '礫石沖積扇赤霞珠與馬瑟蘭', 'Gravel-bench Cabernet & Marselan'), query: 'Cabernet' }
];

export const LABEL_ANATOMY = [
  { key: 'producer', text: 'Fabien Coche', role: T('酒庄 / 生产者', '酒莊 / 生產者', 'Producer'), desc: T('勃艮第默尔索名家，决定酿造哲学与橡木桶风格。', '勃艮第默爾索名家，決定釀造哲學與橡木桶風格。', 'Renowned Meursault estate defining house style and oak elevage.') },
  { key: 'village', text: 'Meursault', role: T('村庄产区', '村莊產區', 'Village AOC'), desc: T('伯恩丘顶级干白村，隐含品种为 100% 霞多丽，酒标不再单写品种名。', '伯恩丘頂級乾白村，隱含品種為 100% 霞多麗，酒標不再單寫品種名。', 'Premier Côte de Beaune white village; implies 100% Chardonnay.') },
  { key: 'vineyard', text: 'Charmes', role: T('单一葡萄园地块', '單一葡萄園地塊', 'Climat / Vineyard'), desc: T('默尔索三大核心一级园之一，丰腴饱满且具矿石骨架。', '默爾索三大核心一級園之一，豐腴飽滿且具礦石骨架。', 'One of Meursault’s three flagship premier cru vineyards.') },
  { key: 'cru', text: '1er Cru', role: T('地块等级', '地塊等級', 'Classification'), desc: T('勃艮第一级园（Premier Cru），仅次于特级园（Grand Cru）。', '勃艮第一級園（Premier Cru），僅次於特級園（Grand Cru）。', 'Burgundy Premier Cru rank, directly below Grand Cru.') },
  { key: 'vintage', text: '2020', role: T('采收年份', '採收年份', 'Vintage'), desc: T('葡萄采收年份，决定当季成熟度、酸度张力与陈年窗口。', '葡萄採收年份，決定當季成熟度、酸度張力與陳年窗口。', 'Harvest year shaping ripeness, acidity, and ageing window.') }
];

export const LABEL_TOKENS = [
  { key: 'vintage', term: 'Vintage / Millésime', category: T('年份', '年份', 'Vintage'), meaning: T('单一采收年份酒，香槟仅在极佳年份酿造年份香槟。', '單一採收年份酒，香檳僅在極佳年份釀造年份香檳。', 'Single harvest year; in Champagne declared only in top years.'), example: 'Dom Pérignon Vintage 2012' },
  { key: 'nv', term: 'NV', category: T('年份', '年份', 'Non-vintage'), meaning: T('无年份跨年调配，用于维持酒庄恒定标志风格。', '無年份跨年調配，用於維持酒莊恆定標誌風格。', 'Multi-vintage blend maintaining a consistent house style.'), example: 'Krug Grande Cuvée / Bollinger Special Cuvée' },
  { key: 'cuvee', term: 'Cuvée', category: T('批次', '批次', 'Selection'), meaning: T('酒庄特定调配批次或头汁压榨的旗舰酒款。', '酒莊特定調配批次或頭汁壓榨的旗艦酒款。', 'Specific blend, lot, or first-press prestige bottling.'), example: 'Krug Grande Cuvée / Laurent-Perrier La Cuvée' },
  { key: 'chateau-domaine', term: 'Château / Domaine', category: T('酒庄', '酒莊', 'Estate'), meaning: T('Château 常见于波尔多独立酒庄；Domaine 常见于勃艮第自有葡萄园酿造者。', 'Château 常見於波爾多獨立酒莊；Domaine 常見於勃艮第自有葡萄園釀造者。', 'Château denotes Bordeaux estates; Domaine marks Burgundy estate growers.'), example: 'Château Margaux / Domaine Leflaive' },
  { key: 'grand-cru', term: 'Grand Cru / 1er Cru', category: T('分级', '分級', 'Hierarchy'), meaning: T('勃艮第与香槟中归属地块或村庄的顶级评定；波尔多 1855 则归属酒庄本身。', '勃艮第與香檳中歸屬地塊或村莊的頂級評定；波爾多 1855 則歸屬酒莊本身。', 'Tied to vineyards in Burgundy/Champagne, and to estates in 1855 Bordeaux.'), example: 'Château Lynch-Bages / Meursault-Charmes 1er Cru' },
  { key: 'aoc-docg', term: 'AOC / AOP / DOCG', category: T('法规', '法規', 'Appellation'), meaning: T('法国 AOC/AOP 与意大利 DOCG 为法定原产地最高保护体系，约束品种、产量与工艺。', '法國 AOC/AOP 與意大利 DOCG 為法定原產地最高保護體系，約束品種、產量與工藝。', 'Controlled origin laws regulating grapes, yields, and winemaking.'), example: 'Chianti DOCG / Barolo DOCG / Pauillac AOC' },
  { key: 'reserva', term: 'Reserva / Riserva', category: T('陈年', '陳年', 'Ageing'), meaning: T('里奥哈红酒 Reserva 须陈年至少 36 个月（含 12 个月橡木桶）；意大利 Riserva 同样代表延长陈年。', '里奧哈紅酒 Reserva 須陳年至少 36 個月（含 12 個月橡木桶）；意大利 Riserva 同樣代表延長陳年。', 'Extended statutory oak and bottle ageing in Spain and Italy.'), example: 'Muga Selección Especial Reserva' },
  { key: 'second-wine', term: 'Second Wine', category: T('副牌', '副牌', 'Second label'), meaning: T('顶级名庄用较年轻藤蔓或未入正牌批次酿造的副牌酒，风格相近且更早适饮。', '頂級名莊用較年輕藤蔓或未入正牌批次釀造的副牌酒，風格相近且更早適飲。', 'Estate second label from younger vines; accessible earlier than grand vin.'), example: 'Echo de Lynch-Bages / La Dame de Montrose' },
  { key: 'vieilles-vignes', term: 'Vieilles Vignes', category: T('老藤', '老藤', 'Old Vines'), meaning: T('法语“老藤”标注：虽无统一法定年限，但老藤根系深扎、坐果量低，往往带来更深邃浓缩的风味。', '法語「老藤」標註：老藤根系深扎、產量低，往往帶來更深邃濃縮的風味。', 'French for “old vines” — lower yields and deeper roots often give greater concentration.'), example: 'Bollinger Vieilles Vignes Françaises' },
  { key: 'sur-lie', term: 'Sur Lie', category: T('酒泥', '酒泥', 'Lees Ageing'), meaning: T('发酵结束后不急于过滤，让酒液与死亡酵母细胞（酒泥）长期接触，赋予奶油顺滑质感与微烘烤香气。', '發酵後讓酒液與酵母酒泥長期接觸，賦予奶油順滑質感與微烘烤香氣。', 'Aged on spent yeast lees for creamy texture, savoury weight, and subtle biscuit notes.'), example: 'Muscadet Sèvre et Maine Sur Lie / Yamanashi Koshu Sur Lie' },
  { key: 'mis-en-bouteille', term: 'Mis en Bouteille au Château', category: T('装瓶', '裝瓶', 'Estate Bottled'), meaning: T('意为“酒庄原装装瓶”，证明葡萄种植、酿造与装瓶均由酒庄自行把关，区别于散装转运灌装酒。', '意為「酒莊原裝裝瓶」，證明種植、釀造與裝瓶均由酒莊自行把關。', 'Estate-bottled at the château/domaine, guaranteeing full producer control from vine to bottle.'), example: 'Château Margaux / Domaine de la Romanée-Conti' },
  { key: 'trocken', term: 'Trocken / GG', category: T('德国', '德國', 'German Dry'), meaning: T('Trocken 代表德国干型葡萄酒（残糖通常 ≤ 9 g/L）；GG（Grosses Gewächs）代表 VDP 联盟特级园干型旗舰。', 'Trocken 代表德國乾型酒；GG（Grosses Gewächs）代表 VDP 特級園乾型旗艦。', 'Trocken signals dry German wine; GG (Grosses Gewächs) denotes VDP Grand Cru dry flagships.'), example: 'Egon Müller / Keller G-Max / Dr. Loosen GG' }
];

export const SWEET_METHODS = [
  {
    head: T('贵腐浓缩 Sauternes', '貴腐濃縮 Sauternes', 'Noble Rot (Sauternes)'),
    sub: T('波尔多苏玳 · 赛美蓉与长相思', '波爾多蘇玳 · 賽美蓉與長相思', 'Sauternes · Sémillon & Sauvignon Blanc'),
    body: T('晨雾滋生贵腐菌刺破果皮使水分蒸发，浓缩糖分、酸度与藏红花、杏干、蜂蜜香气。代表：Château d’Yquem。', '晨霧滋生貴腐菌刺破果皮使水分蒸發，濃縮糖分、酸度與藏紅花、杏乾、蜂蜜香氣。代表：Château d’Yquem。', 'Botrytis dehydrates berries on the vine, concentrating sugar, acidity, saffron, and apricot. Icon: Château d’Yquem.')
  },
  {
    head: T('风干甜红 Recioto', '風乾甜紅 Recioto', 'Dried-Grape Recioto'),
    sub: T('意大利威尼托 · 科维纳风干', '意大利威尼托 · 科維納風乾', 'Veneto · Appassimento Corvina'),
    body: T('与 Amarone 同样风干葡萄浓缩糖分，但在发酵完成前主动中止，保留丰沛黑樱桃甜润与丝滑单宁。', '與 Amarone 同樣風乾葡萄濃縮糖分，但在發酵完成前主動中止，保留豐沛黑車厘子甜潤與絲滑單寧。', 'Same dried grapes as Amarone, with fermentation halted early to retain luscious dark-cherry sweetness.')
  },
  {
    head: T('氧化加烈 Tawny Port', '氧化加烈 Tawny Port', 'Aged Tawny Port'),
    sub: T('葡萄牙杜罗河谷 · 小橡木桶陈年', '葡萄牙杜羅河谷 · 小橡木桶陳年', 'Douro Valley · Oxidative Pipe Ageing'),
    body: T('发酵中途加入葡萄烈酒留住天然甜度，于小木桶长期氧化出琥珀色泽、焦糖核桃与无花果干。代表：Graham’s 20 Year。', '發酵中途加入葡萄烈酒留住天然甜度，於小木桶長期氧化出琥珀色澤、焦糖核桃與無花果乾。代表：Graham’s 20 Year。', 'Fortified mid-fermentation then aged oxidatively in pipes for amber hue, walnut, and fig. Icon: Graham’s 20 Year.')
  },
  {
    head: T('自然冰冻 Icewine', '自然冰凍 Icewine', 'Icewine / Eiswein'),
    sub: T('德国 / 加拿大 · 零下 8 °C 冰采', '德國 / 加拿大 · 零下 8 °C 冰採', 'Germany & Canada · Frozen Harvest'),
    body: T('葡萄挂枝自然结冰后夜间采收压榨，冰晶留在压榨机内，只流出高糖高酸的纯净果汁，清冽透亮。', '葡萄掛枝自然結冰後夜間採收壓榨，冰晶留在壓榨機內，只流出高糖高酸的純淨果汁，清冽透亮。', 'Pressed while frozen solid so water stays as ice, yielding pure, razor-acid nectar.')
  }
];

export const PAIRING_MATRIX = [
  {
    food: T('生蚝 / 鱼子酱 / 白身刺身', '生蠔 / 魚子醬 / 白身刺身', 'Oysters, caviar, raw white fish'),
    wine: T('白中白香槟 / 夏布利 / 马尔堡长相思', '白中白香檳 / 夏布利 / 馬爾堡長相思', 'Blanc de Blancs Champagne, Chablis, Sauvignon Blanc'),
    logic: T('锐利高酸与白垩矿感切开海洋咸鲜', '銳利高酸與白堊礦感切開海洋鹹鮮', 'High acidity and chalky salinity cut oceanic brininess')
  },
  {
    food: T('炭烤肉眼牛排 / 迷迭香羊排', '炭烤肉眼牛扒 / 迷迭香羊扒', 'Chargrilled ribeye, roast lamb'),
    wine: T('波尔多左岸列级庄 / 纳帕赤霞珠 / 巴罗洛', '波爾多左岸列級莊 / 納帕赤霞珠 / 巴羅洛', 'Left Bank Bordeaux, Napa Cabernet, Barolo'),
    logic: T('蛋白质与脂肪结合软化高单宁结构', '蛋白質與脂肪結合軟化高單寧結構', 'Protein and fat bind and soften firm tannins')
  },
  {
    food: T('白松露意面 / 奶油烤龙虾', '白松露意粉 / 忌廉烤龍蝦', 'White truffle pasta, butter-poached lobster'),
    wine: T('默尔索桶陈霞多丽 / 年份香槟 / 巴罗洛', '默爾索桶陳霞多麗 / 年份香檳 / 巴羅洛', 'Oaked Meursault, Vintage Champagne, Barolo'),
    logic: T('酒泥奶油感或陈年松露气息与浓郁酱汁呼应', '酒泥忌廉感或陳年松露氣息與濃郁醬汁呼應', 'Lees creaminess or savoury tertiary notes mirror rich sauces')
  },
  {
    food: T('香煎鹅肝 / 蓝纹奶酪 / 焦糖布丁', '香煎鵝肝 / 藍紋芝士 / 焦糖燉蛋', 'Seared foie gras, blue cheese, crème brûlée'),
    wine: T('苏玳贵腐甜白 / 20年茶色波特 / 瑞巧多', '蘇玳貴腐甜白 / 20年茶色波特 / 瑞巧多', 'Sauternes, 20-Year Tawny Port, Recioto'),
    logic: T('酒液甜度高于菜肴，高酸化解油脂厚重', '酒液甜度高於菜餚，高酸化解油脂厚重', 'Wine sweetness exceeds the dish while acidity lifts richness')
  },
  {
    food: T('川味微辣海鲜 / 泰式青柠料理', '微辣海鮮 / 泰式青檸料理', 'Spiced seafood, Thai lime dishes'),
    wine: T('低酒精干型或半干雷司令 / 琼瑶浆 / 桃红', '低酒精乾型或半乾雷司令 / 瓊瑤漿 / 桃紅', 'Low-ABV Riesling, Gewürztraminer, Provence Rosé'),
    logic: T('克制酒精度避免辣味放大灼热感', '克制酒精度避免辣味放大灼熱感', 'Lower alcohol prevents chilli from amplifying heat')
  }
];

/* ── 第 10 章：酿造工艺、橡木桶与容器选择 ── */
export const VINIFICATION_TECHNIQUES = [
  {
    head: T('控温发酵与带皮浸渍 Maceration', '控溫發酵與帶皮浸漬 Maceration', 'Temperature Control & Maceration'),
    sub: T('白 12–18 °C 保果香 · 红 26–32 °C 萃单宁色素', '白 12–18 °C 保果香 · 紅 26–32 °C 萃單寧色素', 'White 12–18 °C for aromatics · Red 26–32 °C for tannin & colour'),
    body: T('白葡萄酒低温缓发酵以锁住花果挥发香；红葡萄酒较高温度并配合压帽（Pigeage）或淋皮（Remontage）从果皮萃取花青素与单宁，决定酒体深度与陈年骨架。', '白酒低溫緩發酵鎖住花果香；紅酒配合壓帽與淋皮從果皮萃取色素與單寧，決定結構與陳年骨幹。', 'Cool white ferments preserve delicate esters; warmer red ferments with punch-downs and pump-overs extract colour, anthocyanins, and structural tannin.')
  },
  {
    head: T('苹果酸乳酸发酵 Malolactic Conversion (MLF)', '蘋果酸乳酸發酵 MLF', 'Malolactic Conversion (MLF)'),
    sub: T('尖锐苹果酸 → 柔和乳酸 + 奶油双乙酰', '尖銳蘋果酸 → 柔和乳酸 + 奶油雙乙酰', 'Sharp malic acid → soft lactic acid + buttery diacetyl'),
    body: T('几乎所有红葡萄酒与浓郁型霞多丽（如默尔索、纳帕）都会经历 MLF，令口感圆润并产生黄油奶油香；夏布利、长相思与雷司令则常刻意阻断 MLF 以保留脆爽青苹果酸。', '幾乎所有紅酒與濃郁型霞多麗均經 MLF 令口感圓潤；長相思與雷司令則常阻斷 MLF 以保留爽脆酸度。', 'Universal in reds and plush Chardonnays (Meursault, Napa) for creamy roundness; blocked in Sauvignon Blanc and Riesling to preserve crisp green-apple zest.')
  },
  {
    head: T('法国橡木桶 vs 美国橡木桶', '法國橡木桶 vs 美國橡木桶', 'French Oak vs American Oak'),
    sub: T('225L 波尔多桶 / 228L 勃艮第桶 · 新桶比例与烘烤度', '225L 波爾多桶 / 228L 勃艮第桶 · 新桶比例與烘烤度', '225L Barrique / 228L Pièce · New-oak ratio & toast level'),
    body: T('法国橡木纹理致密、需劈裂取材，赋予细腻丁香、雪松、烤榛子与精致单宁；美国橡木纹理较宽、内酯含量高，带来奔放香草、甜椰子与烤咖啡香，常见于经典里奥哈与奔富。', '法國桶紋理致密、呈丁香雪松與烤榛子；美國桶內酯高、呈奔放香草椰子，常見於里奧哈與奔富。', 'Fine-grained French oak imparts subtle clove, cedar, and hazelnut; American oak is richer in lactones, bringing sweet vanilla and coconut to Rioja and Penfolds.')
  },
  {
    head: T('酒泥陈年与搅桶 Sur Lie & Bâtonnage', '酒泥陳年與攪桶 Sur Lie & Bâtonnage', 'Sur Lie Ageing & Bâtonnage'),
    sub: T('酵母自溶释放甘露糖蛋白 · 增厚中段质感', '酵母自溶釋放甘露糖蛋白 · 增厚中段質感', 'Yeast autolysis releases mannoproteins for mid-palate silk'),
    body: T('细酒泥（Fine Lees）静置陈年并定期用长棍搅桶（Bâtonnage），能在不增加新橡木味的前提下赋予白葡萄酒丝绸般丰腴口感与微妙烤面包香，是勃艮第白与香槟的核心秘密。', '細酒泥陳年配合定期攪桶，能賦予白酒絲滑豐腴中段質感與微妙烤麵包香，是勃艮第白與香檳的核心技藝。', 'Ageing on fine lees with periodic stirring builds creamy mid-palate texture and savoury biscuit depth without heavy oak toast.')
  },
  {
    head: T('整串发酵与二氧化碳浸渍 Carbonic', '整串發酵與二氧化碳浸漬 Carbonic', 'Whole-Cluster & Carbonic Maceration'),
    sub: T('无氧胞内发酵 · 零碎梗香料或香蕉泡泡糖果香', '無氧胞內發酵 · 帶梗香料或香蕉糖果果香', 'Intracellular fermentation · Stem spice or candied red fruit'),
    body: T('博若莱新酒采用完整未破皮葡萄在二氧化碳密闭罐中进行胞内发酵，单宁极低且奔放香蕉、覆盆子糖果香；勃艮第与北罗名庄则常保留 20%–100% 整串发酵，增添玫瑰花梗与胡椒复杂度。', '博若萊採用二氧化碳浸漬造就低單寧奔放果香；勃艮第與北羅名莊保留部分整串發酵以增添花梗與胡椒層次。', 'Carbonic maceration gives Beaujolais soft tannins and candied berry lift; partial whole-cluster ferments add floral stem spice to Burgundy and Northern Rhône.')
  },
  {
    head: T('不锈钢、水泥蛋与陶罐容器', '不鏽鋼、水泥蛋與陶罐容器', 'Stainless Steel, Concrete & Amphora'),
    sub: T('完全惰性纯净 vs 零木味微氧化', '完全惰性純淨 vs 零木味微氧化', 'Pure reductive steel vs oak-free micro-oxygenation'),
    body: T('不锈钢罐完全隔绝氧气且控温精准，最大化保留品种果香；蛋形水泥槽与赤陶罐（Amphora）既允许类似木桶的柔和微氧化柔化酒体，又不添加任何橡木香草味，愈发受顶奢酒庄青睐。', '不鏽鋼罐精準保留果香；水泥蛋與陶罐既允許溫和微氧化柔化結構，又不增添任何橡木味道。', 'Stainless steel locks in crisp purity; concrete eggs and terracotta amphorae permit gentle micro-oxygenation without imparting oak flavour.')
  }
];

/* ── 第 11 章：侍酒温度、醒酒器、杯型与五大酒品缺陷 ── */
export const SERVICE_GUIDE = [
  {
    step: '01',
    title: T('精准适饮温区', '精準適飲溫區', 'Serving Temperatures'),
    body: T('起泡与甜白 6–9 °C、清脆干白 7–10 °C、桶陈浓郁白 10–13 °C、黑皮诺等轻红 13–15 °C、波尔多/巴罗洛重红 16–18 °C；室温过热会放大酒精灼烧感。', '起泡甜白 6–9 °C、脆白 7–10 °C、桶白 10–13 °C、輕紅 13–15 °C、重紅 16–18 °C，切忌過熱放大酒精感。', 'Sparkling/sweet 6–9 °C, crisp whites 7–10 °C, oaked whites 10–13 °C, light reds 13–15 °C, full reds 16–18 °C.')
  },
  {
    step: '02',
    title: T('双轨醒酒逻辑', '雙軌醒酒邏輯', 'Dual Decanting Logic'),
    body: T('年轻高单宁名庄（波尔多列级庄、巴罗洛、纳帕）需提前 1–3 小时宽底醒酒器透气软化；15 年以上老年份酒只为滤除沉淀，应临饮前轻柔换瓶并防脆弱果香散失。', '年輕高單寧名莊宜提前 1–3 小時透氣；15 年以上老年份名莊只為換瓶去沉澱，切忌長時間過度氧化。', 'Aerate young tannic reds 1–3 h in a wide decanter; gently decant 15+ year old bottles just before service solely to leave sediment behind.')
  },
  {
    step: '03',
    title: T('三大专业杯型', '三大專業杯型', 'Essential Glassware'),
    body: T('波尔多高身郁金香杯引导酒液直达舌中平衡单宁；勃艮第宽腹大肚杯放大黑皮诺与高级霞多丽细腻花香；香槟用白葡萄酒杯或郁金香杯远胜过窄笛杯。', '波爾多高杯平衡單寧；勃艮第寬腹大肚杯放大細膩花香；香檳宜用鬱金香杯或白酒杯而非細窄笛杯。', 'Tall Bordeaux bowls tame tannins; wide Burgundy balloons amplify floral Pinot & Chardonnay; tulip glasses outperform narrow flutes for Champagne.')
  },
  {
    step: '04',
    title: T('开瓶保鲜与 Coravin', '開瓶保鮮與 Coravin', 'Preservation & Coravin'),
    body: T('开瓶后低温冷藏减缓氧化（脆白 2–3 天、单宁红 3–5 天、加强酒数周）；顶级餐厅以 Coravin 细针穿塞注入氩气，实现名庄单杯侍酒而整瓶不接触氧气。', '開瓶後冷藏減緩氧化；頂級餐廳以 Coravin 穿塞注入氬氣，實現名莊按杯供應而整瓶保鮮。', 'Chill opened bottles to slow oxidation; Coravin injects inert argon through the cork so grand crus can be poured by the glass.')
  }
];

export const WINE_FAULTS = [
  {
    name: T('木塞污染', '木塞污染', 'Cork Taint'),
    en: 'TCA (2,4,6-Trichloroanisole)',
    sign: T('湿纸板、发霉地下室、潮湿旧报纸气味，果香被彻底压扁且余味干涩发苦', '濕紙板、發霉地下室氣味，果香被徹底壓扁且餘韻乾澀發苦', 'Wet cardboard, damp basement, stripped fruit, dull bitter finish'),
    action: T('不可逆化学污染（约占天然木塞 1%–3%），在餐厅可直接请侍酒师更换新瓶', '不可逆化學污染，在餐廳可直接請侍酒師更換新瓶', 'Irreversible cork contamination — politely request a replacement bottle')
  },
  {
    name: T('过度氧化', '過度氧化', 'Oxidation'),
    en: 'Premature Oxidation / Premox',
    sign: T('红酒过早转为浑浊棕褐色、白酒变暗琥珀，闻起来像焦糖苹果核、干雪莉或醋栗酱', '紅酒過早變棕褐、白酒變暗琥珀，呈爛蘋果核或雪莉氧化味', 'Premature browning, bruised apple, sherry-like flatness, faded freshness'),
    action: T('常由木塞密封失效或高温储存导致（区别于刻意氧化的茶色波特与黄酒）', '常由木塞失效或高溫儲存導致（區別於刻意氧化的茶色波特）', 'Caused by failed closures or heat damage (distinct from intentional Tawny Port)')
  },
  {
    name: T('还原硫味', '還原硫味', 'Reduction'),
    en: 'Volatile Sulfur Compounds',
    sign: T('轻微时如划燃火柴与打火石矿感（勃艮第白迷人特征）；过重则呈臭鸡蛋、煮卷心菜或焦橡胶', '輕微如火石礦感；過重則呈臭雞蛋、煮椰菜或焦橡膠味', 'Light flint/struck match can be prized; excess smells of rotten egg or burnt rubber'),
    action: T('轻中度还原常在旋杯或醒酒 15 分钟接触氧气后自然消散，无须急于判死刑', '輕中度還原在醒酒接觸氧氣後常會自然消散', 'Mild reduction often blows off cleanly after swirling or 15 minutes in a decanter')
  },
  {
    name: T('挥发酸过高', '揮發酸過高', 'Volatile Acidity'),
    en: 'VA (Acetic Acid / Ethyl Acetate)',
    sign: T('刺鼻米醋酸味、酸泡菜或指甲油去除剂（丙酮）的尖锐化学气息', '刺鼻醋味或指甲油去除劑（丙酮）尖銳氣息', 'Sharp vinegar, pickled tang, or nail-polish remover (acetone) lift'),
    action: T('微量 VA 能为顶级甜酒或阿玛罗尼提鲜，但一旦刺鼻即属酿造失控缺陷', '微量可提鮮，一旦刺鼻即屬失控缺陷', 'Trace levels add lift in Amarone/Sauternes, but sharp vinegar indicates spoilage')
  },
  {
    name: T('酒香酵母', '酒香酵母', 'Brettanomyces'),
    en: 'Brett (4-EP / 4-EG)',
    sign: T('马厩、潮湿马鞍、创可贴、烟熏丁香与汗湿皮革气息', '馬廄、濕馬鞍、藥用膠布與汗濕皮革氣息', 'Barnyard, damp saddle, adhesive bandage, smoky medicinal leather'),
    action: T('极微量曾见于部分传统南罗与老派波尔多，过量会彻底掩盖品种果香与风土', '極微量見於少數老派酒款，過量會徹底掩蓋果香與風土', 'Tolerated in tiny traces by some traditionalists, but heavy Brett masks fruit and terroir')
  }
];

/* ── 第 12 章：世界顶级产区分级制度与陈年潜力 ── */
export const CLASSIFICATION_SYSTEMS = [
  {
    head: T('波尔多 1855 / 圣埃美隆 / 格拉夫分级', '波爾多 1855 / 聖埃美隆 / 格拉夫分級', 'Bordeaux 1855, Saint-Émilion & Graves'),
    sub: T('酒庄固定制 vs 十年动态重评', '酒莊固定制 vs 十年動態重評', 'Château-bound 1855 vs Decennial Re-ranking'),
    body: T('1855 分级绑定左岸梅多克 61 家红酒庄（含拉菲、拉图、玛歌、侯伯王、木桐五大一级庄）与苏玳贵腐（伊甘堡独列超一级）；右岸圣埃美隆每十年动态重评；佩萨克-雷奥良则沿用 1959 格拉夫列级体系。', '1855 分級綁定左岸五大一級莊與蘇玳超一級伊甘堡；聖埃美隆每十年重評；格拉夫以 1959 列級定調。', '1855 locks Left Bank ranks to estates (five First Growths + Yquem Premier Cru Supérieur); Saint-Émilion revises every decade; Graves uses its 1959 list.')
  },
  {
    head: T('勃艮第四级风土金字塔', '勃艮第四級風土金字塔', 'Burgundy Four-Tier Climat Pyramid'),
    sub: T('Grand Cru (1.4%) → 1er Cru (10%) → Villages → Régionale', 'Grand Cru (1.4%) → 1er Cru (10%) → Villages → Régionale', 'Grand Cru (1.4%) → 1er Cru (10%) → Villages → Regional'),
    body: T('全勃艮第仅 33 座特级园（产量仅占约 1.4%），酒标直接标注园名（如 Chambertin、Montrachet）无需写村名；一级园则以“村名 + 园名 + 1er Cru”呈现（如 Meursault-Charmes 1er Cru）。', '全勃艮第僅 33 座特級園佔產量約 1.4%，酒標直標園名；一級園以「村名＋園名＋1er Cru」呈現。', 'Only 33 Grands Crus (~1.4% of volume) carry vineyard names alone; Premiers Crus pair village + climat name (e.g. Meursault-Charmes 1er Cru).')
  },
  {
    head: T('德国 Prädikatswein 与 VDP 特级干型 GG', '德國 Prädikatswein 與 VDP 特級乾型 GG', 'German Prädikatswein & VDP GG'),
    sub: T('按采收含糖成熟度六级进阶 · GG 干型巅峰', '按採收含糖成熟度六級進階 · GG 乾型巔峰', 'Six Ripeness Tiers + VDP Grosses Gewächs'),
    body: T('法定优质酒按采收时葡萄自然含糖量依次递进：Kabinett（珍藏）→ Spätlese（晚采）→ Auslese（精选）→ BA（逐粒精选）→ TBA（枯萄精选）/ Eiswein（冰酒）；当代顶级干型雷司令则看 VDP 鹰标特级园 GG。', '按採收含糖量由 Kabinett 至 TBA/冰酒遞進；頂級乾型雷司令則看 VDP 特級園 GG 標誌。', 'Ripeness climbs from Kabinett → Spätlese → Auslese → BA → TBA / Eiswein; top dry Rieslings carry the VDP Grosses Gewächs (GG) mark.')
  },
  {
    head: T('意大利 DOCG / DOC / IGT 体系', '意大利 DOCG / DOC / IGT 體系', 'Italian DOCG, DOC & IGT'),
    sub: T('保证法定产区与超级托斯卡纳破局', '保證法定產區與超級托斯卡納破局', 'Guaranteed Origin & the Super Tuscan Revolution'),
    body: T('DOCG（如 Barolo、Brunello、Chianti Classico）设最高法规门槛并贴官方颈标；IGT 虽名义居下，但天娜（Tignanello）、西施佳雅早期皆因引入国际品种赤霞珠打破陈规而诞生传奇“超级托斯卡纳”。', 'DOCG 設最高法規與頸標；IGT 曾孕育打破品種限制的傳奇「超級托斯卡納」名莊。', 'DOCG enforces strict traditional rules with neck seals; IGT unlocked international blends, giving birth to iconic Super Tuscans.')
  },
  {
    head: T('西班牙里奥哈与杜埃罗法定陈年阶梯', '西班牙里奧哈與杜埃羅法定陳年階梯', 'Spanish Statutory Ageing Tiers'),
    sub: T('Joven → Crianza (24m) → Reserva (36m) → Gran Reserva (60m)', 'Joven → Crianza (24m) → Reserva (36m) → Gran Reserva (60m)', 'Joven → Crianza (24m) → Reserva (36m) → Gran Reserva (60m)'),
    body: T('西班牙以橡木桶与瓶陈总时长清晰划分风格：Crianza 红酒须陈 24 个月（含 12 月桶陈）；Reserva 须 36 个月（12 月桶）；Gran Reserva 须达 60 个月（至少 24 月桶 + 24 月瓶陈），仅在伟大年份酿造。', '西班牙按總陳年與桶陳月數嚴格分級：Crianza 24 個月、Reserva 36 個月、Gran Reserva 達 60 個月。', 'Clear ageing minimums for Rioja reds: Crianza 24 months (12 oak), Reserva 36 months (12 oak), Gran Reserva 60 months (24 oak + 24 bottle).')
  },
  {
    head: T('决定陈年潜力的五大结构支柱', '決定陳年潛力的五大結構支柱', 'Five Structural Pillars of Ageing'),
    sub: T('高酸 · 高单宁 · 高残糖 · 高浓缩度 · 高酒精度', '高酸 · 高單寧 · 高殘糖 · 高濃縮度 · 高酒精度', 'Acidity · Tannin · Sugar · Concentration · Alcohol'),
    body: T('全球超过 90% 的葡萄酒适合出厂 1–3 年内趁鲜饮用；唯有具备多项防腐结构柱的佳酿（如德国高酸雷司令、苏玳贵腐、左岸列级庄、巴罗洛、年份香槟与年份波特）能在数十年中演化出三类陈年奇香。', '全球逾九成餐酒宜趁鮮飲用；唯有兼具高酸、高單寧、高糖或高濃縮度的頂級佳釀可陳年數十年。', 'Over 90% of wines shine young; only wines backed by high acid, tannin, sugar, extract, or fortification evolve gracefully for decades.')
  }
];
