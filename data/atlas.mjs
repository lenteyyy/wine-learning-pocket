const T = (s, h, e) => [s, h, e];

export const ATLAS_CHAPTERS = [
  { id: 'ch-styles', label: T('01 五大分类', '01 五大分類', '01 Five styles') },
  { id: 'ch-tasting', label: T('02 五维品鉴', '02 五維品鑑', '02 Tasting') },
  { id: 'ch-sparkling', label: T('03 香槟起泡', '03 香檳氣泡', '03 Sparkling') },
  { id: 'ch-whites', label: T('04 白葡萄', '04 白葡萄', '04 Whites') },
  { id: 'ch-reds', label: T('05 红葡萄', '05 紅葡萄', '05 Reds') },
  { id: 'ch-regions', label: T('06 产区风土', '06 產區風土', '06 Regions') },
  { id: 'ch-labels', label: T('07 酒标拆解', '07 酒標拆解', '07 Labels') },
  { id: 'ch-sweet', label: T('08 甜酒工艺', '08 甜酒工藝', '08 Sweet wines') },
  { id: 'ch-pairing', label: T('09 餐酒搭配', '09 餐酒搭配', '09 Pairing') }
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
  { num: '02', title: T('闻香 Nose', '聞香 Nose', 'Nose'), detail: T('一类花果、二类橡木与酵母、三类陈年松露皮革', '一類花果、二類橡木與酵母、三類陳年松露皮革', 'Primary fruit, secondary oak/lees, tertiary age') },
  { num: '03', title: T('品尝 Palate', '品嚐 Palate', 'Palate'), detail: T('同步评估酸度、单宁、甜度、酒体与酒精度平衡', '同步評估酸度、單寧、甜度、酒體與酒精度平衡', 'Assess acidity, tannin, sweetness, body, alcohol') },
  { num: '04', title: T('总结 Conclusion', '總結 Conclusion', 'Conclusion'), detail: T('判断平衡度、余味长度、复杂度与适饮窗口', '判斷平衡度、餘韻長度、複雜度與適飲窗口', 'Balance, finish length, complexity, drinking window') }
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
  { key: 'second-wine', term: 'Second Wine', category: T('副牌', '副牌', 'Second label'), meaning: T('顶级名庄用较年轻藤蔓或未入正牌批次酿造的副牌酒，风格相近且更早适饮。', '頂級名莊用較年輕藤蔓或未入正牌批次釀造的副牌酒，風格相近且更早適飲。', 'Estate second label from younger vines; accessible earlier than grand vin.'), example: 'Echo de Lynch-Bages / La Dame de Montrose' }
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
