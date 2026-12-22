const T = (s, h, e) => [s, h, e];

export const SPARKLING_CHAPTERS = [
  { id: 'sp-terroir', num: '01', label: T('产区风土', '產區風土', 'Terroir') },
  { id: 'sp-method', num: '02', label: T('传统法七步', '傳統法七步', 'Traditional Method') },
  { id: 'sp-methods', num: '03', label: T('六大起泡工艺', '六大氣泡工藝', 'Six Methods') },
  { id: 'sp-grapes', num: '04', label: T('品种与酒型', '品種與酒型', 'Grapes & Styles') },
  { id: 'sp-codes', num: '05', label: T('酒标与酒农密码', '酒標與酒農密碼', 'Label Codes') },
  { id: 'sp-world', num: '06', label: T('全球起泡版图', '全球氣泡版圖', 'Global Map') },
  { id: 'sp-service', num: '07', label: T('侍酒、杯型与搭餐', '侍酒、杯型與搭餐', 'Service & Pairing') },
  { id: 'sp-cellar', num: '08', label: T('全库起泡酒单', '全庫氣泡酒單', 'Bubbles Cellar') }
];

export const CHAMPAGNE_SUBREGIONS = [
  {
    name: T('兰斯山脉', '蘭斯山脈', 'Montagne de Reims'),
    grape: T('黑皮诺主导（Pinot Noir）', '黑皮諾主導（Pinot Noir）', 'Pinot Noir-led'),
    soil: T('深厚贝伦白垩土与石灰岩斜坡', '深厚貝倫白堊土與石灰岩斜坡', 'Deep Belemnite chalk slopes'),
    villages: T('Ambonnay / Bouzy / Verzy / Verzenay / Mailly', 'Ambonnay / Bouzy / Verzy / Verzenay / Mailly', 'Ambonnay, Bouzy, Verzy, Verzenay'),
    style: T('酒体饱满有力、骨架深邃、烤坚果与成熟核果张力十足，适合长年陈年。', '酒體飽滿有力、骨架深邃、烤堅果與成熟核果張力十足，適合長年陳年。', 'Full-bodied, structured, nutty, and built for decades of ageing.')
  },
  {
    name: T('白丘', '白丘', 'Côte des Blancs'),
    grape: T('100% 霞多丽圣地（Chardonnay）', '100% 霞多麗聖地（Chardonnay）', 'Chardonnay heartland'),
    soil: T('纯白露头白垩岩，极佳排水与矿物反射', '純白露頭白堊岩，極佳排水與礦物反射', 'Exposed pure white chalk'),
    villages: T('Le Mesnil-sur-Oger / Avize / Cramant / Oger / Chouilly', 'Le Mesnil-sur-Oger / Avize / Cramant / Oger / Chouilly', 'Le Mesnil, Avize, Cramant, Oger'),
    style: T('全球白中白巅峰：青柠、白垩粉笔、白花与刀锋般精准酸度，陈年后化出焦糖榛子。', '全球白中白巔峰：青檸、白堊粉筆、白花與刀鋒般精準酸度，陳年後化出焦糖榛子。', 'Pinnacle Blanc de Blancs: chalk, lime, white blossom, razor acidity.')
  },
  {
    name: T('马恩河谷', '馬恩河谷', 'Vallée de la Marne'),
    grape: T('莫尼耶（Meunier）与阿伊黑皮诺', '莫尼耶（Meunier）與阿伊黑皮諾', 'Meunier & Aÿ Pinot Noir'),
    soil: T('黏土、泥灰岩与河谷斜坡白垩土', '黏土、泥灰岩與河谷斜坡白堊土', 'Clay, marl & riverside chalk'),
    villages: T('Aÿ / Mareuil-sur-Aÿ / Cumières / Hautvillers', 'Aÿ / Mareuil-sur-Aÿ / Cumières / Hautvillers', 'Aÿ, Mareuil-sur-Aÿ, Cumières, Hautvillers'),
    style: T('果香奔放圆润、平易近人，同时孕育 Bollinger、Philipponnat 与唐培里侬修道院发源地。', '果香奔放圓潤、平易近人，同時孕育 Bollinger、Philipponnat 與唐培里儂修道院發源地。', 'Generous orchard fruit and charm; home to Aÿ legends and Hautvillers.')
  },
  {
    name: T('塞扎讷丘', '塞扎訥丘', 'Côte de Sézanne'),
    grape: T('霞多丽主导', '霞多麗主導', 'Chardonnay-led'),
    soil: T('白垩与黏土混层，气候略暖于白丘', '白堊與黏土混層，氣候略暖於白丘', 'Chalk-clay, slightly warmer'),
    villages: T('Congy / Villenauxe-la-Grande / Bethon', 'Congy / Villenauxe-la-Grande / Bethon', 'Congy, Bethon'),
    style: T('比白丘更早展现熟白桃与圆润果味，诞生了 Ulysse Collin 等炙手可热的膜拜酒农。', '比白丘更早展現熟白桃與圓潤果味，誕生了 Ulysse Collin 等炙手可熱的膜拜酒農。', 'Riper white peach and supple charm; home to cult growers like Ulysse Collin.')
  },
  {
    name: T('巴尔丘（奥布）', '巴爾丘（奧布）', 'Côte des Bar (Aube)'),
    grape: T('黑皮诺为主（紧邻夏布利）', '黑皮諾為主（緊鄰夏布利）', 'Pinot Noir-led (near Chablis)'),
    soil: T('启莫里阶海洋化石石灰岩（同夏布利土壤）', '啟莫里階海洋化石石灰岩（同夏布利土壤）', 'Kimmeridgian fossil limestone'),
    villages: T('Les Riceys / Urville / Celles-sur-Ource', 'Les Riceys / Urville / Celles-sur-Ource', 'Les Riceys, Urville'),
    style: T('风味纯净咸鲜、果香饱满而少严苛青涩，是 Cédric Bouchard 与 Drappier 的崛起腹地。', '風味純淨鹹鮮、果香飽滿而少嚴苛青澀，是 Cédric Bouchard 與 Drappier 的崛起腹地。', 'Pure, vinous, saline Pinot Noir; home to Cédric Bouchard and Drappier.')
  }
];

export const CHAMPAGNE_TIERS = [
  {
    head: T('17 个特级村 · Grand Cru', '17 個特級村 · Grand Cru', '17 Grand Cru Villages'),
    sub: T('历史评级 100% · 仅占全产区约 9% 面积', '歷史評級 100% · 僅佔全產區約 9% 面積', '100% Échelle des Crus · ~9% of vineyards'),
    body: T('香槟分级以“整座村庄”而非单一地块划分。白丘 6 村（Le Mesnil、Avize、Cramant、Oger、Chouilly、Oiry）与兰斯山/马恩河谷 11 村（Aÿ、Ambonnay、Bouzy、Verzy、Verzenay 等）构筑顶级名庄的基石。', '香檳分級以「整座村莊」而非單一地塊劃分。白丘 6 村與蘭斯山/馬恩河谷 11 村構築頂級名莊的基石。', 'Champagne ranks whole villages rather than single plots — 17 Grand Crus anchor the finest cuvées.')
  },
  {
    head: T('42 个一级村 · Premier Cru', '42 個一級村 · Premier Cru', '42 Premier Cru Villages'),
    sub: T('历史评级 90%–99% · 精品酒农卧虎藏龙', '歷史評級 90%–99% · 精品酒農臥虎藏龍', '90–99% Échelle des Crus · Grower gems'),
    body: T('如 Vertus、Mareuil-sur-Aÿ、Cumières、Rilly-la-Montagne 等一级村坐拥极佳白垩坡地，Billecart-Salmon、Larmandier-Bernier、Vilmart、Georges Laval 等名家屡屡酿出不输特级村的传奇佳酿。', '如 Vertus、Mareuil-sur-Aÿ、Cumières、Rilly-la-Montagne 等一級村坐擁極佳白堊坡地，名家輩出。', 'Villages like Vertus, Mareuil-sur-Aÿ, and Cumières produce world-class grower Champagnes.')
  }
];

export const TRADITIONAL_METHOD_STEPS = [
  {
    key: 'press',
    num: '01',
    title: T('手工整串轻压', '手工整串輕壓', 'Gentle Whole-Bunch Press'),
    metric: T('4,000 kg 葡萄 → 2,050 L 头汁 Cuvée', '4,000 kg 葡萄 → 2,050 L 頭汁 Cuvée', '4,000 kg → 2,050 L Cuvée'),
    detail: T('香槟法规强制人工采收并整串轻柔压榨，避免红葡萄果皮渗色与单宁苦味。最纯净的高酸头道汁称为 Cuvée（顶级香槟常 100% 只用头汁），后段 500 L 称为 Taille（尾汁）。', '香檳法規強制人工採收並整串輕柔壓榨，避免紅葡萄果皮滲色與單寧苦味。最純淨的高酸頭道汁稱為 Cuvée，後段 500 L 稱為 Taille。', 'Mandatory hand-harvesting and gentle whole-cluster pressing keep juice pale and pure; the finest houses use only first-press Cuvée.')
  },
  {
    key: 'first',
    num: '02',
    title: T('基酒一次发酵', '基酒一次發酵', 'Primary Fermentation'),
    metric: T('约 10.5–11% 高酸静止干白', '約 10.5–11% 高酸靜止乾白', '~10.5–11% crisp still base wine'),
    detail: T('不锈钢罐保留纯粹柑橘与白垩矿感（如 Salon、Taittinger）；小橡木桶发酵则带来微氧化与烤榛子丰腴架构（如 Krug、Bollinger、Selosse）。是否做苹果酸-乳酸发酵决定酒液是刀锋紧致还是丝滑圆润。', '不鏽鋼罐保留純粹柑橘與白堊礦感；小橡木桶發酵則帶來微氧化與烤榛子豐腴架構。是否做蘋果酸-乳酸發酵決定酒液是刀鋒緊緻還是絲滑圓潤。', 'Stainless steel preserves laser citrus purity; oak barrels build oxidative richness and spice (Krug, Bollinger, Selosse).')
  },
  {
    key: 'blend',
    num: '03',
    title: T('调配艺术', '調配藝術', 'Assemblage (Blending)'),
    metric: T('跨村庄 × 跨品种 × 跨年份基酒', '跨村莊 × 跨品種 × 跨年份基酒', 'Villages × Grapes × Reserve Wines'),
    detail: T('香槟最核心的灵魂技艺。酒庄通过调配数十至上百块葡萄园及历年珍藏基酒（Vin de Réserve），确保无年份香槟（NV）风格常年稳定；像 Krug Grande Cuvée 甚至调配超 120 款跨 10 余年份基酒。', '香檳最核心的靈魂技藝。酒莊透過調配數十至上百塊葡萄園及歷年珍藏基酒，確保無年份香檳風格常年穩定。', 'Master blenders marry dozens to over a hundred base and reserve wines for signature house harmony.')
  },
  {
    key: 'tirage',
    num: '04',
    title: T('装瓶二次发酵', '裝瓶二次發酵', 'Tirage & 2nd Fermentation'),
    metric: T('24 g/L 糖 + 酵母 → 5–6 bar 气压', '24 g/L 糖 + 酵母 → 5–6 bar 氣壓', '24 g/L sugar → 5–6 bar pressure'),
    detail: T('在调配好的静止基酒中加入酵母与糖液（Liqueur de Tirage），封上临时皇冠盖平放于恒温 11°C 白垩地窖。酵母耗糖产生约 +1.3% 酒精与细密二氧化碳，溶解于酒液形成约 6 个大气压。', '在調配好的靜止基酒中加入酵母與糖液，封上臨時皇冠蓋平放於恆溫 11°C 白堊地窖，產生細密二氧化碳與約 6 個大氣壓。', 'Adding yeast and sugar under crown cap triggers slow cold cellar fermentation, trapping fine CO₂ at 5–6 atmospheres.')
  },
  {
    key: 'lees',
    num: '05',
    title: T('酒泥自溶陈年', '酒泥自溶陳年', 'Sur Lie Autolysis'),
    metric: T('NV ≥ 15月 / 年份 ≥ 36月 / 顶级 8–15年', 'NV ≥ 15月 / 年份 ≥ 36月 / 頂級 8–15年', '15m NV / 36m Vintage / 8–15y Icons'),
    detail: T('二次发酵结束后，休眠酵母细胞在漫长岁月中缓慢分解（自溶 Autolysis），释放甘露糖蛋白与氨基酸，赋予顶级香槟标志性的烤布里欧修、饼干、烤榛子香气与奶油般细腻气泡。', '二次發酵結束後，休眠酵母細胞在漫長歲月中緩慢分解，賦予頂級香檳標誌性的烤布里歐修、餅乾、烤榛子香氣與奶油般細膩氣泡。', 'Slow yeast breakdown (autolysis) builds brioche, toasted hazelnut, and creamy mousse texture.')
  },
  {
    key: 'disgorge',
    num: '06',
    title: T('转瓶与冷冻除渣', '轉瓶與冷凍除渣', 'Riddling & Disgorgement'),
    metric: T('-27°C 冰封瓶颈 → 气压喷出酵母泥', '-27°C 冰封瓶頸 → 氣壓噴出酵母泥', '-27°C neck freeze → eject lees'),
    detail: T('通过人工木架（Pupitre）或陀螺仪转瓶机（Gyropalette）逐步将瓶身倒立，让酵母泥滑落至瓶口；随后浸入零下 27°C 盐水冻成冰塞，撬开皇冠盖借瓶内气压瞬间喷出沉淀，酒液立刻清澈晶亮。', '逐步倒立瓶身讓酵母泥滑落瓶口，再浸入零下 27°C 鹽水凍成冰塞，撬蓋借氣壓瞬間噴出沉澱。', 'Gradual riddling collects lees in the neck; flash-freezing ejects the sediment plug cleanly under pressure.')
  },
  {
    key: 'dosage',
    num: '07',
    title: T('补液定型封塞', '補液定型封塞', 'Dosage & Corking'),
    metric: T('0 g/L（极干）→ >50 g/L（甜型）', '0 g/L（極乾）→ >50 g/L（甜型）', '0 g/L (Brut Nature) → >50 g/L'),
    detail: T('除渣后会损失少量酒液，酒庄补入基酒与精准计量的糖液（Dosage）平衡极高酸度，随后压入蘑菇形香槟软木塞并套上铁丝网（Muselet），再静置数月让酒液融合方可出窖。', '除渣後補入基酒與精準糖液平衡酸度，隨後壓入蘑菇形軟木塞並套上鐵絲網，靜置融合方可出窖。', 'A measured splash of reserve wine and sugar sets the final dryness before corking and wire-caging.')
  }
];

export const GLOBAL_SPARKLING_METHODS = [
  {
    name: T('传统法', '傳統法', 'Traditional Method'),
    regions: T('香槟 / 弗朗齐亚科塔 / 特伦托 / 卡瓦 / 科尔皮纳特 / 英国起泡', '香檳 / 弗朗齊亞科塔 / 特倫托 / 卡瓦 / 科爾皮納特 / 英國起泡', 'Champagne, Franciacorta, Trentodoc, Cava, Corpinnat, England'),
    process: T('就在最终售卖的玻璃瓶内二次发酵并长期带酒泥陈年', '就在最終售賣的玻璃瓶內二次發酵並長期帶酒泥陳年', 'Second fermentation & long lees ageing inside the exact bottle sold'),
    style: T('气泡最绵密持久，自带烤面包、饼干、坚果与矿物复杂层次', '氣泡最綿密持久，自帶烤麵包、餅乾、堅果與礦物複雜層次', 'Finest persistent mousse with brioche, biscuit, hazelnut complexity')
  },
  {
    name: T('罐中法（查马法）', '罐中法（查馬法）', 'Tank / Charmat Method'),
    regions: T('意大利普罗塞克（Prosecco）/ 蓝布鲁斯科（Lambrusco）', '意大利普羅塞克（Prosecco）/ 藍布魯斯科（Lambrusco）', 'Prosecco, Lambrusco, everyday Sekt'),
    process: T('在大型密闭承压不锈钢罐内完成二次发酵，过滤后加压装瓶', '在大型密閉承壓不鏽鋼罐內完成二次發酵，過濾後加壓裝瓶', 'Second fermentation in pressurised stainless tanks, filtered under pressure'),
    style: T('主打新鲜青苹果、白梨、白花果香，几乎无厚重酵母味，清爽直率', '主打新鮮青蘋果、白梨、白花果香，幾乎無厚重酵母味，清爽直率', 'Fresh green apple, pear, white blossom — bright fruit without heavy yeast')
  },
  {
    name: T('阿斯蒂法', '阿斯蒂法', 'Asti Method'),
    regions: T('意大利皮埃蒙特 Moscato d’Asti / Asti DOCG', '意大利皮埃蒙特 Moscato d’Asti / Asti DOCG', 'Moscato d’Asti & Asti Spumante'),
    process: T('仅在高压罐中进行一次发酵，酒精度约 5.5% 时迅速低温过滤中止发酵', '僅在高壓罐中進行一次發酵，酒精度約 5.5% 時迅速低溫過濾中止發酵', 'Single tank fermentation halted cold at ~5.5% ABV to keep grape sugar & fizz'),
    style: T('酒精度极低、花香蜜桃荔枝扑鼻、香甜微起泡，餐后甜点与微醺首选', '酒精度極低、花香蜜桃荔枝撲鼻、香甜微氣泡，餐後甜點與微醺首選', 'Low-alcohol, grapey peach & blossom sweetness with gentle spritz')
  },
  {
    name: T('祖先法（自然起泡）', '祖先法（自然氣泡）', 'Ancestral / Pét-Nat'),
    regions: T('法国卢瓦尔 / 利穆 / 全球自然酒先锋产区', '法國盧瓦爾 / 利穆 / 全球自然酒先鋒產區', 'Loire, Limoux, global natural wine regions'),
    process: T('一次发酵尚未结束便直接封盖装瓶，利用葡萄残糖在瓶内自然产气，多不除渣', '一次發酵尚未結束便直接封蓋裝瓶，利用葡萄殘糖在瓶內自然產氣，多不除渣', 'Bottled mid-fermentation to finish naturally in bottle, usually undisgorged'),
    style: T('酒液微浑、口感鲜活野趣、果味多汁微酸，极具手工自然酒个性', '酒液微渾、口感鮮活野趣、果味多汁微酸，極具手工自然酒個性', 'Lightly hazy, lively, juicy, artisanal and refreshingly untamed')
  },
  {
    name: T('转移法', '轉移法', 'Transfer Method'),
    regions: T('部分大瓶装（>3L）与极小瓶装（187 ml 航司小瓶）起泡酒', '部分大瓶裝（>3L）與極小瓶裝（187 ml 航司小瓶）起泡酒', 'Mini 187 ml airline splits & oversized format bottles'),
    process: T('先在标准瓶内二次发酵陈年，再在高压罐中统一过滤并转装至目标瓶型', '先在標準瓶內二次發酵陳年，再在高壓罐中統一過濾並轉裝至目標瓶型', 'Bottle-fermented then emptied under pressure, filtered, and rebottled'),
    style: T('保留一定酒泥烘烤质感，同时避免超大/超小瓶人工除渣的高损耗', '保留一定酒泥烘烤質感，同時避免超大/超小瓶人工除渣的高損耗', 'Retains lees character while solving disgorgement for tiny or giant formats')
  },
  {
    name: T('人工注气法', '人工注氣法', 'Carbonation'),
    regions: T('极平价入门气泡饮品与部分非产区廉价起泡酒', '極平價入門氣泡飲品與部分非產區廉價氣泡酒', 'Entry-level budget sparkling beverages'),
    process: T('像制作苏打水一样直接向静止葡萄酒内注入二氧化碳气体', '像製作梳打水一樣直接向靜止葡萄酒內注入二氧化碳氣體', 'Direct CO₂ injection into still base wine like soda'),
    style: T('气泡粗大易消散，无发酵融合感，高端酒店与航司酒单极少采用', '氣泡粗大易消散，無發酵融合感，高端酒店與航司酒單極少採用', 'Coarse, short-lived bubbles — rarely seen on luxury wine lists')
  }
];

export const CHAMPAGNE_GRAPE_CARDS = [
  {
    name: T('霞多丽 · Chardonnay', '霞多麗 · Chardonnay', 'Chardonnay'),
    share: T('约 31% 种植面积 · 白丘绝对主角', '約 31% 種植面積 · 白丘絕對主角', '~31% of plantings · Côte des Blancs'),
    role: T('赋予香槟精巧骨架、凌厉高酸、白花柑橘、白垩矿石感与最长寿的陈年曲线；100% 酿造即“白中白（Blanc de Blancs）”。', '賦予香檳精巧骨架、凌厲高酸、白花柑橘、白堊礦石感與最長壽的陳年曲線；100% 釀造即「白中白」。', 'Brings linear acidity, chalk minerality, citrus, and longevity; 100% = Blanc de Blancs.')
  },
  {
    name: T('黑皮诺 · Pinot Noir', '黑皮諾 · Pinot Noir', 'Pinot Noir'),
    share: T('约 38% 种植面积 · 兰斯山脉与巴尔丘主角', '約 38% 種植面積 · 蘭斯山脈與巴爾丘主角', '~38% of plantings · Montagne de Reims'),
    role: T('赋予香槟厚实酒体、中段力量感、红果香气与深邃余韵；是 Krug、Bollinger、Dom Pérignon 与黑中白（Blanc de Noirs）的核心脊梁。', '賦予香檳厚實酒體、中段力量感、紅果香氣與深邃餘韻；是 Krug、Bollinger 與黑中白的核心脊梁。', 'Delivers body, structure, red fruit, and depth; anchors Krug, Bollinger, and Blanc de Noirs.')
  },
  {
    name: T('莫尼耶 · Meunier', '莫尼耶 · Meunier', 'Meunier'),
    share: T('约 31% 种植面积 · 马恩河谷抗霜主力', '約 31% 種植面積 · 馬恩河谷抗霜主力', '~31% of plantings · Vallée de la Marne'),
    role: T('发芽晚、耐霜冻，为年轻香槟注入迷人果香与圆润质感；近年来 Jérôme Prévost、Egly-Ouriet 等名家更证明老藤 100% 莫尼耶同样深邃惊艳。', '發芽晚、耐霜凍，為年輕香檳注入迷人果香與圓潤質感；近年老藤 100% 莫尼耶更證明其驚人深度。', 'Frost-resilient and plushly fruited; old-vine 100% Meunier growers now rival Grand Crus.')
  },
  {
    name: T('四大古老遗产小品种 + 桃红双工艺', '四大古老遺產小品種 + 桃紅雙工藝', 'Heritage Grapes & Rosé Methods'),
    share: T('合计不足 0.3% · Arbane / Petit Meslier / Pinot Blanc / Pinot Gris', '合計不足 0.3% · Arbane / Petit Meslier / Pinot Blanc / Pinot Gris', '<0.3% combined · Rare heritage quartet'),
    role: T('香槟除三巨头外还允许这四种罕见古品种（如 Laherte Frères “Les 7”）。桃红香槟则分两派：主流“调配法”（白基酒混入 5–20% 静红酒）与稀缺“浸皮法 Saignée”（红葡萄带皮短浸，色泽深邃、果味浓郁）。', '香檳除三巨頭外還允許四種罕見古品種。桃紅香檳分「調配法」與稀缺「浸皮法 Saignée」兩派。', 'Four rare heirloom grapes remain legal. Rosé Champagne is crafted either by blending still red wine or rarer Saignée skin maceration.')
  }
];

export const SPARKLING_LABEL_CODES = [
  {
    key: 'NM',
    term: 'NM · Négociant Manipulant',
    category: T('香槟大酒庄 / 酒商', '香檳大酒莊 / 酒商', 'Grande Marque House'),
    meaning: T('酒庄可向签约果农收购葡萄，并与自有葡萄园一起酿造调配。几乎所有举世闻名的大名庄（Krug、Dom Pérignon、Cristal、Bollinger、Pol Roger、Ruinart）皆属 NM。', '酒莊可向簽約果農收購葡萄並與自有園共同釀造調配，絕大多數全球知名香檳名莊皆屬 NM。', 'Buys grapes alongside estate fruit; covers nearly all iconic Grandes Marques (Krug, Dom Pérignon, Cristal, Bollinger).'),
    example: 'Krug / Dom Pérignon / Louis Roederer / Bollinger'
  },
  {
    key: 'RM',
    term: 'RM · Récoltant Manipulant',
    category: T('独立酒农香槟', '獨立酒農香檳', 'Grower Champagne'),
    meaning: T('至少 95% 葡萄来自酒庄自家葡萄园，并由酒农亲自酿造装瓶。强调单一村、单一地块微风土个性，近年在米其林三星与资深藏家间热度飙升。', '至少 95% 葡萄來自酒莊自家葡萄園並親自釀造裝瓶，強調單一地塊微風土個性。', 'Grows at least 95% of its own fruit and bottles on site — prized for singular terroir expression.'),
    example: 'Jacques Selosse / Egly-Ouriet / Ulysse Collin / Pierre Péters'
  },
  {
    key: 'CM',
    term: 'CM · Coopérative de Manipulation',
    category: T('合作社香槟', '合作社香檳', 'Grower Co-operative'),
    meaning: T('由多位本地果农联合组建合作社统一压榨、发酵与装瓶销售。规模效应带来稳定水准与出色性价比，其中不乏高端特级村系列。', '由多位本地果農聯合組建合作社統一釀造裝瓶，性價比出色。', 'Local growers pool grapes to vinify and bottle collectively, often offering strong value.'),
    example: 'Nicolas Feuillatte / Champagne Palmer & Co'
  },
  {
    key: 'RD',
    term: 'R.D. / P2 / Late Disgorged',
    category: T('延迟除渣珍酿', '延遲除渣珍釀', 'Extended Lees Ageing'),
    meaning: T('让年份香槟在瓶中带酒泥沉睡 10–18 年甚至更久后才除渣上市。相比早除渣版本，气泡更如天鹅绒般细密，兼具惊人新鲜酸度与松露榛子烤香。', '讓年份香檳帶酒泥沉睡 10–18 年後才除渣上市，兼具驚人新鮮酸度與松露榛子烤香。', 'Ages 10–18+ years on lees before disgorgement, pairing youthful freshness with deep truffle-nut complexity.'),
    example: 'Bollinger R.D. / Dom Pérignon P2 / Charles Heidsieck Blanc des Millénaires'
  },
  {
    key: 'SOLERA',
    term: 'Perpetual Reserve / Solera',
    category: T('永续基酒系统', '永續基酒系統', 'Solera / Réserve Perpétuelle'),
    meaning: T('每年抽出部分陈年基酒装瓶，再以当年新酒补满大桶或储罐，跨越数十年持续循环。赋予香槟迷人的氧化坚果、蜜渍柑橘与深厚层次。', '每年抽出部分陳年基酒並以新年份補滿，跨越數十年持續循環，賦予深厚堅果層次。', 'Continuous multi-vintage reserve refreshed every harvest for extraordinary depth and nutty complexity.'),
    example: 'Jacques Selosse Substance / Louis Roederer Collection / Henriot'
  },
  {
    key: 'CLOS',
    term: 'Clos / Lieu-dit',
    category: T('单一围墙园 / 单一地块', '單一圍牆園 / 單一地塊', 'Single Walled Plot'),
    meaning: T('Clos 指被古老石墙环绕、拥有独特微气候的稀世单一葡萄园；Lieu-dit 则标注具体历史地块名。在以混酿见长的香槟区，单一园作品极其稀有昂贵。', 'Clos 指石牆環繞的稀世單一園；Lieu-dit 標註歷史地塊名，在香檳區極為稀缺。', 'Clos denotes a historic stone-walled vineyard; Lieu-dit names a specific parcel — Champagne’s rarest terroir icons.'),
    example: 'Krug Clos du Mesnil / Krug Clos d’Ambonnay / Philipponnat Clos des Goisses'
  },
  {
    key: 'ZERO',
    term: 'Brut Nature / Zero Dosage',
    category: T('零补糖极干型', '零補糖極乾型', '0–3 g/L Residual Sugar'),
    meaning: T('除渣后完全不添加任何蔗糖，赤裸展现葡萄成熟度、白垩矿感与纯粹酸度。只有葡萄成熟极佳、风土优异的酒农或名庄才敢驾驭。', '除渣後完全不添加任何蔗糖，赤裸展現葡萄成熟度與白堊礦感。', 'Zero added sugar after disgorgement — demands pristine ripeness and showcases pure chalky tension.'),
    example: 'Louis Roederer Brut Nature Starck / Larmandier-Bernier Terre de Vertus'
  },
  {
    key: 'MAGNUM',
    term: 'Magnum (1.5 L)',
    category: T('大瓶装黄金规格', '大瓶裝黃金規格', 'Optimal Ageing Format'),
    meaning: T('容量为标准瓶 2 倍，但瓶颈氧气接触比例更小，酒液陈年演进更缓慢精细，气泡更加绵长丝滑。资深侍酒师公认“香槟最完美的瓶型就是 Magnum”。', '容量為標準瓶 2 倍但瓶頸氧氣比例更小，陳年演進更緩慢精細，公認香檳最完美瓶型。', 'Double the volume with half the oxygen-to-wine ratio — slower, silkier ageing and finer bubbles.'),
    example: 'Pol Roger Magnum / Krug Grande Cuvée Magnum / Taittinger Comtes Magnum'
  }
];

export const GLOBAL_SPARKLING_REGIONS = [
  {
    country: T('法国', '法國', 'France'),
    name: T('香槟 Champagne AOC', '香檳 Champagne AOC', 'Champagne AOC'),
    style: T('全球起泡酒最高标杆：纯白垩土 + 冷凉高酸 + 漫长酒泥陈年，从清冽白中白到磅礴黑中白应有尽有。', '全球氣泡酒最高標杆：純白堊土 + 冷涼高酸 + 漫長酒泥陳年。', 'The global benchmark: chalk, electric acidity, and unmatched autolytic depth.'),
    query: 'Champagne'
  },
  {
    country: T('法国', '法國', 'France'),
    name: T('克雷芒 Crémant', '克雷芒 Crémant', 'Crémant de France'),
    style: T('香槟区之外的法国八大产区（勃艮第、阿尔萨斯、卢瓦尔、汝拉等）传统法起泡酒，性价比极高。', '香檳區之外法國八大產區傳統法氣泡酒，性價比極高。', 'Traditional-method French sparkling outside Champagne (Burgundy, Alsace, Loire).'),
    query: 'Crémant'
  },
  {
    country: T('意大利', '意大利', 'Italy'),
    name: T('弗朗齐亚科塔 Franciacorta DOCG', '弗朗齊亞科塔 Franciacorta DOCG', 'Franciacorta DOCG'),
    style: T('伦巴第伊塞奥湖畔传统法名区，采用霞多丽与黑皮诺，Satèn（丝绸白中白）与 Riserva 媲美香槟。', '倫巴第湖畔傳統法名區，Satèn 與 Riserva 媲美香檳。', 'Lombardy’s traditional-method jewel; creamy Satèn and long-aged Riservas.'),
    query: 'Franciacorta'
  },
  {
    country: T('意大利', '意大利', 'Italy'),
    name: T('特伦托 Trentodoc', '特倫托 Trentodoc', 'Trentodoc'),
    style: T('阿尔卑斯山高海拔冷凉坡地传统法起泡，由 Ferrari 领衔，酸度爽脆清冽、矿石感极强。', '阿爾卑斯高海拔傳統法氣泡，由 Ferrari 領銜，酸度爽脆礦石感強。', 'Alpine high-elevation traditional-method sparkling championed by Ferrari.'),
    query: 'Trento'
  },
  {
    country: T('意大利', '意大利', 'Italy'),
    name: T('普罗塞克丘陵 Prosecco Superiore', '普羅塞克丘陵 Prosecco Superiore', 'Valdobbiadene Prosecco DOCG'),
    style: T('核心陡坡 Valdobbiadene 与 Cartizze 园出产最精致的格雷拉（Glera）起泡，白梨洋槐花香扑鼻。', '核心陡坡 Valdobbiadene 與 Cartizze 園出產最精緻的格雷拉氣泡。', 'Steep-slope Glera from Valdobbiadene & Cartizze — fragrant pear and acacia.'),
    query: 'Prosecco'
  },
  {
    country: T('西班牙', '西班牙', 'Spain'),
    name: T('科尔皮纳特 & 卡瓦 Corpinnat / Cava', '科爾皮納特 & 卡瓦 Corpinnat / Cava', 'Corpinnat & Cava'),
    style: T('本土品种 Xarel·lo、Macabeo、Parellada 传统法酿造；顶级 Corpinnat 联盟坚持 100% 有机手工与超长瓶陈。', '本土品種傳統法釀造；頂級 Corpinnat 堅持 100% 有機手工與超長瓶陳。', 'Organic, hand-harvested, ultra-long-aged Catalan traditional-method icons.'),
    query: 'Corpinnat'
  },
  {
    country: T('英国', '英國', 'United Kingdom'),
    name: T('英格兰南部白垩带 English Sparkling', '英格蘭南部白堊帶 English Sparkling', 'Sussex, Kent & Hampshire'),
    style: T('与香槟共享同一条白垩地质带，气候更冷凉，Nyetimber、Gusbourne、Hambledon 屡次在盲品惊艳全场。', '與香檳共享同一條白堊地質帶，盲品屢次驚艷全場。', 'Same chalk vein as Champagne — crisp, vibrant icons like Nyetimber and Gusbourne.'),
    query: 'Sussex'
  },
  {
    country: T('美国', '美國', 'United States'),
    name: T('加州纳帕 & 安德森谷 California Sparkling', '加州納帕 & 安德森谷 California Sparkling', 'Napa & Anderson Valley'),
    style: T('Schramsberg 与 Roederer Estate 在冷凉海岸雾带以传统法打造饱满优雅的北美顶级起泡。', 'Schramsberg 與 Roederer Estate 在冷涼霧帶打造北美頂級傳統法氣泡。', 'Cool foggy Anderson Valley and Napa traditional-method benchmarks.'),
    query: 'Schramsberg'
  },
  {
    country: T('澳大利亚', '澳洲', 'Australia'),
    name: T('塔斯马尼亚 Tasmania Sparkling', '塔斯曼尼亞 Tasmania Sparkling', 'Tasmania, Australia'),
    style: T('南半球最冷凉海岛之一，House of Arras 与 Jansz 以极长酒泥陈年赢得全球顶级起泡大奖。', '南半球最冷涼海島之一，超長酒泥陳年屢獲全球大獎。', 'Australia’s coolest island terroir, producing world-class vintage sparkling.'),
    query: 'Tasmania'
  }
];

export const SPARKLING_SERVICE = [
  {
    step: '01',
    title: T('精准适饮温度', '精準適飲溫度', 'Serving Temperature'),
    body: T('Prosecco 与清爽起泡 6–8°C；经典无年份香槟 8–10°C；顶级年份香槟与白中白 10–12°C；陈年氧化型名庄（如 Krug、Selosse）12–13°C 最能绽放坚果松露层次。', 'Prosecco 6–8°C；經典 NV 香檳 8–10°C；頂級年份與白中白 10–12°C；陳年名莊 12–13°C 層次最佳。', 'Prosecco 6–8°C; Classic NV 8–10°C; Vintage & Blanc de Blancs 10–12°C; Mature icons 12–13°C.')
  },
  {
    step: '02',
    title: T('郁金香杯胜过窄笛杯', '鬱金香杯勝過窄笛杯', 'Tulip Over Narrow Flute'),
    body: T('极窄笛杯虽然气泡上升漂亮，却会锁死香气。顶级侍酒师喝年份香槟或库克时一律选用郁金香香槟杯或标准白葡萄酒杯，让烤面包与白花香彻底舒展。', '極窄笛杯會鎖死香氣；頂級侍酒師喝年份香檳一律選用鬱金香杯或白葡萄酒杯，讓複雜香氣徹底舒展。', 'Narrow flutes trap aromas; tulip or white-wine glasses unlock brioche, floral, and mineral complexity.')
  },
  {
    step: '03',
    title: T('45° 静音优雅开瓶', '45° 靜音優雅開瓶', '45° Quiet Opening'),
    body: T('先冰水混合物冰透 20 分钟降压；去箔松丝后始终拇指紧按软木塞，瓶身倾斜 45° 缓慢转动瓶底而非转塞子，发出如“轻柔叹息”般的微响即可保住细密气泡。', '冰水混合物冰透 20 分鐘降壓；拇指緊按塞子、傾斜 45° 緩轉瓶身，發出輕柔嘆息聲最能保住細密氣泡。', 'Chill in half ice + half water, tilt 45°, hold the cork firm and twist the bottle for a quiet sigh.')
  },
  {
    step: '04',
    title: T('香槟万能搭餐法则', '香檳萬能搭餐法則', 'Universal Gastronomic Pairing'),
    body: T('高酸与绵密气泡天生能切开油脂、提亮鲜味：白中白配生蚝刺身与清蒸鱼；黑中白与年份香槟配松露烤鸡、天妇罗炸物、粤式点心与熟成帕玛森；桃红香槟配北京烤鸭与鹅肝。', '高酸與細泡天生切油提鮮：白中白配生蠔刺身；黑中白與年份香檳配松露烤雞、炸物、點心與熟成芝士；桃紅香檳配烤鴨。', 'Blanc de Blancs for oysters & sashimi; Vintage/Blanc de Noirs for fried food, dim sum & roast poultry; Rosé for duck.')
  }
];

export const SPARKLING_SUBFILTERS = [
  { id: 'all', label: T('全部起泡', '全部氣泡', 'All bubbles') },
  { id: 'prestige', label: T('顶级年份 / 特酿', '頂級年份 / 特釀', 'Prestige & Vintage') },
  { id: 'grower', label: T('独立酒农 RM', '獨立酒農 RM', 'Grower RM') },
  { id: 'bdb', label: T('白中白 BdB', '白中白 BdB', 'Blanc de Blancs') },
  { id: 'rose', label: T('桃红起泡', '桃紅氣泡', 'Rosé') },
  { id: 'global', label: T('全球其他产区', '全球其他產區', 'Beyond Champagne') }
];
