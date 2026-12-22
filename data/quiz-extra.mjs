const T = (s, h, e) => [s, h, e];
const Q = (id, topic, prompt, options, answer, explain) => ({
  id, topic, prompt, options, answer, explain
});

export const EXTRA_CORE_QUESTIONS = [
  /* ── 大幅扩充：基础与品鉴 (basics) ── */
  Q('b2-fermentation', 'basics',
    T('葡萄酒发酵的本质，是酵母把葡萄汁里的什么转化成了酒精和二氧化碳？', '葡萄酒發酵的本質，是酵母把葡萄汁裡的什麼轉化成了酒精和二氧化碳？', 'During alcoholic fermentation, what does yeast convert into alcohol and CO₂?'),
    [
      T("葡萄汁中的糖分", "葡萄汁中的糖分", "Sugars in grape juice"),
      T("葡萄皮中的单宁", "葡萄皮中的單寧", "Tannins in grape skins"),
      T("葡萄里的果酸", "葡萄裡的果酸", "Natural grape acids"),
      T("橡木桶里的木质素", "橡木桶裡的木質素", "Oak barrel lignin")
    ], 0,
    T('酵母吃掉葡萄天然糖分产生酒精和二氧化碳；糖分几乎耗尽即干型，提前中止发酵则留住甜度。', '酵母吃掉葡萄天然糖分產生酒精和二氧化碳；糖分幾乎耗盡即乾型，提前中止發酵則留住甜度。', 'Yeast consumes grape sugar to produce alcohol and CO₂; halting fermentation leaves residual sugar.')
  ),
  Q('b2-std-bottle', 'basics',
    T('餐厅与酒廊最常见的一瓶标准装（Standard Bottle）葡萄酒容量是多少？', '餐廳與酒廊最常見的一瓶標準裝（Standard Bottle）葡萄酒容量是多少？', 'What is the volume of a standard wine bottle?'),
    [
      T("750 毫升", "750 毫升", "750 ml"),
      T("500 毫升", "500 毫升", "500 ml"),
      T("1000 毫升", "1000 毫升", "1,000 ml"),
      T("375 毫升", "375 毫升", "375 ml")
    ], 0,
    T('750 ml 为全球通用标准装；375 ml 是半瓶装（常见于甜酒），1.5 L 为 Magnum 大瓶装。', '750 ml 為全球通用標準裝；375 ml 是半瓶裝（常見於甜酒），1.5 L 為 Magnum 大瓶裝。', '750 ml is standard; 375 ml is a half-bottle and 1.5 L is a Magnum.')
  ),
  Q('b2-store-horizontal', 'basics',
    T('为什么用天然软木塞封瓶的葡萄酒长期储存时需要“横放（平躺）”？', '為什麼用天然軟木塞封瓶的葡萄酒長期儲存時需要「橫放（平躺）」？', 'Why are cork-sealed bottles stored horizontally for long-term cellaring?'),
    [
      T("使软木塞保持湿润，减少干缩", "使軟木塞保持濕潤，減少乾縮", "To prevent cork shrinkage"),
      T("让沉淀物均匀浮在酒液中", "讓沉澱物均勻浮在酒液中", "To keep all sediment suspended"),
      T("只是酒窖架子装不下竖放的瓶子", "只是酒窖架子裝不下豎放的瓶子", "To fit bottles beneath low shelves"),
      T("横放能提高酒精度数", "橫放能提高酒精讀數", "To increase the wine’s alcohol level")
    ], 0,
    T('天然软木塞变干后会失去弹性漏进空气；螺旋盖封瓶的酒则竖放横放都可以。', '天然軟木塞變乾後會失去彈性漏進空氣；螺旋蓋封瓶的酒則豎放橫放都可以。', 'Dry corks shrink and admit oxygen; screwcap bottles can be stored upright or flat.')
  ),
  Q('b2-cellar-temp', 'basics',
    T('长期保存葡萄酒的理想酒窖恒温大约在什么区间？', '長期保存葡萄酒的理想酒窖恆溫大約在什麼區間？', 'What is the ideal constant temperature range for long-term wine storage?'),
    [
      T("稳定在 10–15 °C", "穩定在 10–15 °C", "Stable 10–15 °C"),
      T("稳定在 25–30 °C", "穩定在 25–30 °C", "Stable 25–30 °C"),
      T("稳定在 0–2 °C", "穩定在 0–2 °C", "Stable 0–2 °C"),
      T("随季节大幅波动", "隨季節大幅波動", "Wide seasonal swings")
    ], 0,
    T('高温与剧烈温差会加速氧化甚至顶出瓶塞，恒温避光是藏酒第一原则。', '高溫與劇烈溫差會加速氧化甚至頂出瓶塞，恆溫避光是藏酒第一原則。', 'Heat and temperature swings accelerate spoilage; cool, dark stability is essential.')
  ),
  Q('b2-swirl-why', 'basics',
    T('品酒前轻轻摇晃酒杯（摇杯）的真正科学作用是什么？', '品酒前輕輕搖晃酒杯（搖杯）的真正科學作用是什麼？', 'What is the practical purpose of gently swirling wine in the glass?'),
    [
      T("增加空气接触，帮助释放香气", "增加空氣接觸，幫助釋放香氣", "To release volatile aromas"),
      T("把酒里的酒精全部摇挥发掉", "把酒裡的酒精全部搖揮發掉", "To evaporate all the wine’s alcohol"),
      T("给红酒摇出更多气泡", "給紅酒搖出更多氣泡", "To create bubbles in still wine"),
      T("只是社交场合的装饰动作", "只是社交場合的裝飾動作", "To perform a purely social gesture")
    ], 0,
    T('因此倒酒一般只倒杯肚最宽处以下（约三分之一杯），就是为了给摇杯和聚香留出空间。', '因此倒酒一般只倒杯肚最寬處以下（約三分之一杯），就是為了給搖杯和聚香留出空間。', 'Pouring below the widest point leaves room to swirl and concentrate aromas.')
  ),
  Q('b2-pour-level', 'basics',
    T('侍酒师给静止红白葡萄酒倒酒时，为什么通常只倒到酒杯的约三分之一甚至更少？', '侍酒師給靜止紅白葡萄酒倒酒時，為什麼通常只倒到酒杯的約三分之一甚至更少？', 'Why do sommeliers pour still wine only about a third full?'),
    [
      T("留出摇杯与聚拢香气的空间", "留出搖杯與聚攏香氣的空間", "To allow swirling and aroma space"),
      T("为了节省餐厅的酒水成本", "為了節省餐廳的酒水成本", "To cut the restaurant’s wine costs"),
      T("倒满会让酒杯立刻破裂", "倒滿會讓酒杯立刻破裂", "To prevent a full glass shattering"),
      T("因为酒杯上半部不能碰酒液", "因為酒杯上半部不能碰酒液", "To keep wine away from the upper rim")
    ], 0,
    T('留白空间是“香气集气室”，满杯不仅没法摇杯，也很难闻出层次。', '留白空間是「香氣集氣室」，滿杯不僅沒法搖杯，也很難聞出層次。', 'Headspace acts as an aroma chamber for swirling and nosing.')
  ),
  Q('b2-open-sparkling', 'basics',
    T('在正式场合打开香槟或起泡酒，正确的专业做法是怎样的？', '在正式場合打開香檳或氣泡酒，正確的專業做法是怎樣的？', 'What is the proper sommelier technique for opening Champagne?'),
    [
      T("冰镇后按住塞子，缓慢转瓶", "冰鎮後按住塞子，緩慢轉瓶", "Hold the cork, slowly turn the bottle"),
      T("用力摇晃瓶身，让塞子“砰”地弹飞出去", "用力搖晃瓶身，讓塞子「砰」地彈飛出去", "Shake hard and let the cork fly out"),
      T("常温不冰镇直接开瓶最安全", "常溫不冰鎮直接開瓶最安全", "Open the bottle warm without chilling"),
      T("只拧软木塞，瓶身绝对不动", "只擰軟木塞，瓶身絕對不動", "Keep the bottle still and twist the cork")
    ], 0,
    T('冰镇可降低瓶内气压，转动瓶身比转塞子更好控力，优雅轻响也能保住细密气泡。', '冰鎮可降低瓶內氣壓，轉動瓶身比轉塞子更好控力，優雅輕響也能保住細密氣泡。', 'Chilling lowers pressure and twisting the bottle keeps full control and preserves bubbles.')
  ),
  Q('b2-alcohol-feel', 'basics',
    T('葡萄酒中的高酒精度（如 14.5%–15.5%）在品尝时最直接的感受是什么？', '葡萄酒中的高酒精度（如 14.5%–15.5%）在品嚐時最直接的感受是什麼？', 'How does high alcohol (14.5–15.5% ABV) feel on the palate?'),
    [
      T("口腔后部温热，酒体更饱满", "口腔後部溫熱，酒體更飽滿", "Warmth at the back of the mouth"),
      T("让口腔像含着冰块一样清凉", "讓口腔像含著冰塊一樣清涼", "Cooling icy sensation"),
      T("带来类似柠檬的强烈酸感", "帶來類似檸檬的強烈酸感", "Sharp lemony acidity"),
      T("带来明显的干涩收敛感", "帶來明顯的乾澀收斂感", "Drying tannic astringency")
    ], 0,
    T('平衡的高酒精带来饱满圆润，失衡的过高酒精则会显出灼烧感。', '平衡的高酒精帶來飽滿圓潤，失衡的過高酒精則會顯出灼燒感。', 'Balanced alcohol adds weight; excessive alcohol feels hot or burning.')
  ),
  Q('b2-white-age-color', 'basics',
    T('白葡萄酒在瓶中陈年多年后，颜色通常会如何演变？', '白葡萄酒在瓶中陳年多年後，顏色通常會如何演變？', 'How does a white wine’s colour change as it ages over many years?'),
    [
      T("从浅柠檬色加深至金黄或琥珀色", "從淺檸檬色加深至金黃或琥珀色", "Towards gold and amber"),
      T("从金黄色逐渐褪成纯透明水色", "從金黃色逐漸褪成純透明水色", "From gold to colourless water"),
      T("逐渐变成深宝石红色", "逐漸變成深寶石紅色", "From yellow to deep ruby red"),
      T("颜色十年完全不会有任何变化", "顏色十年完全不會有任何變化", "No colour change after many years")
    ], 0,
    T('红酒越陈越浅（紫红→砖红），白酒越陈越深（浅柠檬→金黄琥珀），这是极实用的观色口诀。', '紅酒越陳越淺（紫紅→磚紅），白酒越陳越深（淺檸檬→金黃琥珀），這是極實用的觀色口訣。', 'Reds lighten with age (purple to brick); whites darken with age (lemon to gold/amber).')
  ),
  Q('b2-oxidation-fault', 'basics',
    T('一瓶本应清爽新鲜的年轻白葡萄酒，倒出来却呈深棕色且闻起来像切开很久的烂苹果和雪莉醋味，最可能出了什么问题？', '一瓶本應清爽新鮮的年輕白葡萄酒，倒出來卻呈深棕色且聞起來像切開很久的爛蘋果和雪莉醋味，最可能出了什麼問題？', 'If a young crisp white pours brownish and smells of bruised apple and stale nuts, what happened?'),
    [
      T("过度氧化，失去新鲜果香", "過度氧化，失去新鮮果香", "Oxidation from excess air"),
      T("正常的年轻花果香气", "正常的年輕花果香氣", "Normal fresh youthful fruit"),
      T("冰镇温度过低导致的正常现象", "冰鎮溫度過低導致的正常現象", "Low serving temperature alone"),
      T("酒庄加入了过多二氧化碳", "酒莊加入了過多二氧化碳", "Excess gas added by the producer")
    ], 0,
    T('除了茶色波特、氧化型雪莉等刻意氧化风格外，常规新鲜干白出现褐变与烂苹果味即属氧化缺陷。', '除了茶色波特、氧化型雪莉等刻意氧化風格外，常規新鮮乾白出現褐變與爛蘋果味即屬氧化缺陷。', 'Unintended browning and bruised-apple notes signal oxidation.')
  ),
  Q('b2-open-preserve', 'basics',
    T('一瓶干红或干白开瓶没喝完，在家最实用、最有效的短期保鲜做法是？', '一瓶乾紅或乾白開瓶沒喝完，在家最實用、最有效的短期保鮮做法是？', 'What is the most practical way to preserve an opened bottle of wine at home for 2–3 days?'),
    [
      T("塞紧瓶口后放入冰箱冷藏", "塞緊瓶口後放入冰箱冷藏", "Reseal and refrigerate"),
      T("敞开瓶口后放阳台上日晒", "敞開瓶口後放陽台上日曬", "Leave open in direct sunlight"),
      T("整瓶冷冻到酒液完全结冰", "整瓶冷凍到酒液完全結冰", "Freeze the wine into a solid block"),
      T("直接往酒液中加白糖防腐", "直接往酒液中加白糖防腐", "Add a spoonful of sugar to preserve it")
    ], 0,
    T('低温大幅减慢氧化速度，即使红酒开瓶后没喝完也应放冰箱，下次喝前提前半小时拿出来回温即可。', '低溫大幅減慢氧化速度，即使紅酒開瓶後沒喝完也應放雪櫃，下次喝前提前半小時拿出來回溫即可。', 'Cold slows oxidation even for reds; simply let the glass warm slightly before drinking.')
  ),
  Q('b2-glass-shapes', 'basics',
    T('为什么波尔多杯通常高挑郁金香型，而勃艮第杯（黑皮诺杯）杯肚特别宽大圆润？', '為什麼波爾多杯通常高挑鬱金香型，而勃艮第杯（黑皮諾杯）杯肚特別寬大圓潤？', 'Why do Burgundy (Pinot Noir) glasses have much wider, rounder bowls than Bordeaux glasses?'),
    [
      T("杯形影响香气聚拢和入口体验", "杯形影響香氣聚攏和入口體驗", "To shape aroma and mouthfeel"),
      T("因为勃艮第人每次倒酒量是波尔多的三倍", "因為勃艮第人每次倒酒量是波爾多的三倍", "To hold triple-sized Burgundy servings"),
      T("因为波尔多红酒不能接触氧气", "因為波爾多紅酒不能接觸氧氣", "To prevent Bordeaux touching any air"),
      T("完全只是酒杯设计师随意画的形状", "完全只是酒杯設計師隨意畫的形狀", "Because the shapes are entirely random")
    ], 0,
    T('杯型影响酒液接触空气的面积与香气汇聚方式，宽肚勃艮第杯也很适合陈年桶陈霞多丽和巴罗洛。', '杯型影響酒液接觸空氣的面績與香氣匯聚方式，寬肚勃艮第杯也很適合陳年桶陳霞多麗和巴羅洛。', 'Bowl geometry shapes aroma release; wide Burgundy stems also flatter oaked Chardonnay and Barolo.')
  ),
  Q('b2-legs-tears', 'basics',
    T('摇杯后酒杯内壁缓缓滑落的“挂杯 / 酒泪（Legs / Tears）”真正反映了什么？', '搖杯後酒杯內壁緩緩滑落的「掛杯 / 酒淚（Legs / Tears）」真正反映了什麼？', 'What do “legs” or “tears” running down the inside of a wine glass actually indicate?'),
    [
      T("反映酒精等因素，不代表品质", "反映酒精等因素，不代表品質", "Alcohol and other factors, not quality"),
      T("滑落越慢代表售价越高品质越好", "滑落越慢代表售價越高品質越好", "Slower tears always mean higher quality"),
      T("出现酒泪表示杯壁没有洗干净", "出現酒淚表示杯壁沒有洗乾淨", "Tears show that the glass is dirty"),
      T("出现酒泪表示使用法国新桶陈年", "出現酒淚表示使用法國新桶陳年", "Tears prove the use of new French oak")
    ], 0,
    T('这是酒精与水表面张力差异引起的马兰戈尼效应，高酒精干红和甜酒挂杯都会很明显。', '這是酒精與水表面張力差異引起的馬蘭戈尼效應，高酒精乾紅和甜酒掛杯都會很明顯。', 'Caused by the Marangoni effect from alcohol/sugar differences, independent of quality.')
  ),
  Q('b2-stainless-vs-oak', 'basics',
    T('不锈钢罐发酵陈年与橡木桶发酵陈年相比，不锈钢罐最大的特点是什么？', '不鏽鋼罐發酵陳年與橡木桶發酵陳年相比，不鏽鋼罐最大的特點是什麼？', 'What is the main stylistic advantage of stainless-steel fermentation over oak barrels?'),
    [
      T("保留果香，不增加橡木味", "保留果香，不增加橡木味", "Keeps fruit, adds no oak"),
      T("增加强烈的香草烘烤味", "增加強烈的香草烘烤味", "Adds strong vanilla and toast"),
      T("大量增加橡木单宁涩感", "大量增加橡木單寧澀感", "Adds substantial woody tannins"),
      T("只能用于酿造甜葡萄酒", "只能用於釀造甜葡萄酒", "Can only produce dessert wine")
    ], 0,
    T('马尔堡长相思、德国干型雷司令和大多数夏布利都偏爱不锈钢罐以突出纯净脆爽。', '馬爾堡長相思、德國乾型雷司令和大多數夏布利都偏愛不鏽鋼罐以突出純淨脆爽。', 'Marlborough Sauvignon Blanc, Riesling, and Chablis rely on steel for crisp purity.')
  ),
  Q('b2-french-vs-american-oak', 'basics',
    T('法国橡木桶与美国橡木桶在给葡萄酒带来的典型风味上，常见区别是什么？', '法國橡木桶與美國橡木桶在給葡萄酒帶來的典型風味上，常見區別是什麼？', 'How do French oak and American oak typically differ in flavour impact?'),
    [
      T("法国桶偏香料，美国桶偏椰子香", "法國桶偏香料，美國桶偏椰子香", "French: spice; American: vanilla"),
      T("法国桶有香气，美国桶毫无香气", "法國桶有香氣，美國桶毫無香氣", "French: aromatic; American: odourless"),
      T("法国桶只能用于酿造白葡萄酒", "法國桶只能用於釀造白葡萄酒", "French: white wine use only"),
      T("两种橡木桶的风味和纹理都相同", "兩種橡木桶的風味和紋理都相同", "Both: exactly the same flavour")
    ], 0,
    T('传统西班牙里奥哈与澳洲奔富葛兰许经典爱用美国桶，波尔多和勃艮第名庄则主打法国桶。', '傳統西班牙里奧哈與澳洲奔富葛蘭許經典愛用美國桶，波爾多和勃艮第名莊則主打法國桶。', 'Traditional Rioja and Penfolds Grange famously showcase American oak; Bordeaux and Burgundy favour French oak.')
  ),
  Q('b2-old-vines', 'basics',
    T('酒标上常看到 “Vieilles Vignes / Old Vines（老藤）”，通常意味着什么？', '酒標上常看到「Vieilles Vignes / Old Vines（老藤）」，通常意味著什麼？', 'What does “Vieilles Vignes” (Old Vines) generally imply on a wine label?'),
    [
      T("葡萄来自树龄较高的葡萄藤", "葡萄來自樹齡較高的葡萄藤", "Grapes come from older vineyard vines"),
      T("这瓶酒已经在瓶子里存放了 50 年", "這瓶酒已經在瓶子裡存放了 50 年", "The wine itself is 50 years old"),
      T("法律全球统一规定必须满 100 岁才能标注", "法律全球統一規定必須滿 100 歲才能標註", "Strict universal law requiring 100-year vines"),
      T("葡萄树已经枯死不能再结果", "葡萄樹已經枯死不能再結果", "Dead vines harvested once")
    ], 0,
    T('老藤（Vieilles Vignes）虽无法定全球统一树龄门槛，但名庄用来标识其低产高浓缩的精华老地块。', '老藤（Vieilles Vignes）雖無法定全球統一樹齡門檻，但名莊用來標識其低產高濃縮的精華老地塊。', 'While not legally defined globally, respected estates use it to highlight low-yield, concentrated parcels.')
  ),
  Q('b2-sulfites', 'basics',
    T('几乎所有葡萄酒背标都写着“含有二氧化硫 / Contains Sulfites”，它起什么作用？', '幾乎所有葡萄酒背標都寫著「含有二氧化硫 / Contains Sulfites」，它起什麼作用？', 'Why do almost all wine labels carry “Contains Sulfites”?'),
    [
      T("帮助抗氧化和抑制微生物", "幫助抗氧化和抑制微生物", "To limit oxidation and spoilage"),
      T("用来强行提高酒精度", "用來強行提高酒精度", "To raise alcohol without fermentation"),
      T("用来把白葡萄酒染成红色", "用來把白葡萄酒染成紅色", "To colour white wine deep red"),
      T("只有廉价工业酒才含二氧化硫", "只有廉價工業酒才含二氧化硫", "A substance found only in cheap wine")
    ], 0,
    T('从顶级香槟到拉菲、勃艮第名庄都含有微量合规二氧化硫，用来防止酒在运输与陈年中变醋氧化。', '從頂級香檳到拉菲、勃艮第名莊都含有微量合規二氧化硫，用來防止酒在運輸與陳年中變醋氧化。', 'Even the world’s greatest wines use tiny amounts of SO₂ to stay fresh and age cleanly.')
  ),
  Q('b2-most-wines-young', 'basics',
    T('关于“葡萄酒是不是越陈越香”，以下哪项判断最符合专业常识？', '關於「葡萄酒是不是越陳越香」，以下哪項判斷最符合專業常識？', 'Is every bottle of wine better with decades of ageing?'),
    [
      T("不是，多数酒适合年轻时饮用", "不是，多數酒適合年輕時飲用", "No, most are best drunk young"),
      T("是的，任何餐酒久放都会变佳酿", "是的，任何餐酒久放都會變佳釀", "Yes, every wine improves for decades"),
      T("不是，所有白酒都不能存一年", "不是，所有白酒都不能存一年", "No white wine survives over one year"),
      T("只有红葡萄酒才可能受益陈年", "只有紅葡萄酒才可能受益陳年", "Only reds can ever benefit from ageing")
    ], 0,
    T('像德国顶级雷司令、勃艮第白、苏玳贵腐甜白和年份香槟都具备数十年惊人陈年能力，而普通清淡餐酒趁鲜喝最好。', '像德國頂級雷司令、勃艮第白、蘇玳貴腐甜白和年份香檳都具備數十年驚人陳年能力，而普通清淡餐酒趁鮮喝最好。', 'Top Riesling, White Burgundy, Sauternes, and Vintage Champagne age for decades, while everyday wines shine young.')
  ),
  Q('b2-coravin', 'basics',
    T('在 Caprice、天巢或奢华酒店酒吧常看到侍酒师用 Coravin（取酒器）按杯出售顶级名庄，它的原理是什么？', '在 Caprice、天巢或奢華酒店酒吧常看到侍酒師用 Coravin（取酒器）按杯出售頂級名莊，它的原理是什麼？', 'How does the Coravin system allow luxury restaurants to pour rare Grand Crus by the glass?'),
    [
      T("穿塞取酒，同时注入惰性气体", "穿塞取酒，同時注入惰性氣體", "Drawing wine through the cork using inert gas"),
      T("把酒瓶底部钻一个小洞再焊上", "把酒瓶底部鑽一個小洞再焊上", "Drills a hole in the bottom of the glass"),
      T("每次倒一杯就必须当天卖完整瓶", "每次倒一杯就必須當天賣完整瓶", "Forces the restaurant to finish the bottle the same night"),
      T("把名庄酒分装进塑料小袋保存", "把名莊酒分裝進塑料小袋保存", "Transfers wine into small plastic pouches")
    ], 0,
    T('Coravin 彻底改变了高端餐厅的杯卖（By the Glass）体验，让客人单杯就能尝到几万元一瓶的传奇名庄。', 'Coravin 徹底改變了高端餐廳的杯賣（By the Glass）體驗，讓客人單杯就能嚐到幾萬元一瓶的傳奇名莊。', 'Coravin enables Michelin dining rooms to offer legendary bottles by the glass without spoiling the bottle.')
  ),
  Q('b2-order-of-tasting', 'basics',
    T('一顿多道式西餐需要喝好几款不同葡萄酒时，侍酒师安排上酒顺序的基本逻辑通常是？', '一頓多道式西餐需要喝好幾款不同葡萄酒時，侍酒師安排上酒順序的基本邏輯通常是？', 'What is the standard progression order when serving multiple wines during a multi-course dinner?'),
    [
      T("轻到重、干到甜逐步安排", "輕到重、乾到甜逐步安排", "Light to heavy, dry to sweet"),
      T("先喝最甜的贵腐酒，最后喝清爽起泡酒", "先喝最甜的貴腐酒，最後喝清爽氣泡酒", "Sweet first, light sparkling last"),
      T("先喝最重单宁的红酒，再喝清淡白葡萄酒", "先喝最重單寧的紅酒，再喝清淡白葡萄酒", "Heavy red first, delicate white last"),
      T("按价格从贵到便宜依次上桌", "按價格從貴到便宜依次上桌", "Expensive bottles first, cheapest last")
    ], 0,
    T('由轻到重、由干到甜能避免前一款浓郁或甜润的酒压垮下一款细腻酒款的风味。', '由輕到重、由乾到甜能避免前一款濃郁或甜潤的酒壓垮下一款細膩酒款的風味。', 'Building from light/dry to full/sweet ensures earlier pours never overpower later ones.')
  ),
  Q('b2-balance', 'basics',
    T('评价一款葡萄酒好不好，国际品鉴体系（如 WSET）最看重的综合核心标准是什么？', '評價一款葡萄酒好不好，國際品鑑體系（如 WSET）最看重的綜合核心標準是什麼？', 'In professional tasting (such as WSET), what is the foundational pillar of wine quality?'),
    [
      T("酸甜、单宁、酒精与果味协调", "酸甜、單寧、酒精與果味協調", "Harmony of acidity, sweetness, tannin, alcohol and fruit"),
      T("酒精度越高品质一定越好", "酒精度越高品質一定越好", "Higher alcohol always means higher quality"),
      T("颜色越黑越浓品质一定越好", "顏色越黑越濃品質一定越好", "Darker colour always means better quality"),
      T("橡木桶味道越重品质一定越好", "橡木桶味道越重品質一定越好", "Stronger oak always means higher quality")
    ], 0,
    T('WSET 的 BLIC 评估法即 Balance（平衡）、Length（余味）、Intensity（浓郁度）、Complexity（复杂度）。', 'WSET 的 BLIC 評估法即 Balance（平衡）、Length（餘韻）、Intensity（濃郁度）、Complexity（複雜度）。', 'WSET’s BLIC framework stands for Balance, Length, Intensity, and Complexity.')
  ),
  Q('b2-wine-list-btg', 'basics',
    T('高端酒店酒单上常见的英文缩写 “BTG” 或 “By the Glass” 是什么意思？', '高端酒店酒單上常見的英文縮寫「BTG」或「By the Glass」是什麼意思？', 'What does “BTG” stand for on a hotel or restaurant wine list?'),
    [
      T("可以按杯点单购买", "可以按杯點單購買", "Wine available by the glass"),
      T("波尔多列级庄缩写", "波爾多列級莊縮寫", "Bordeaux Top Growth"),
      T("容量为1.5升大瓶", "容量為1.5升大瓶", "Big Tasting Glass 1.5 L"),
      T("必须整箱才能购买", "必須整箱才能購買", "Buy the Case only")
    ], 0,
    T('看酒单先扫一眼 BTG 页，既能低门槛试喝多款风格，也常藏着侍酒师精选的性价比亮点。', '看酒單先掃一眼 BTG 頁，既能低門檻試喝多款風格，也常藏著侍酒師精選的性價比亮點。', 'Checking the BTG list is the fastest way to sample multiple styles or pair course by course.')
  ),

  /* ── 扩充：香槟与起泡酒 (sparkling) ── */
  Q('s2-rm-nm', 'sparkling',
    T('香槟酒标角落常印着两个字母缩写 “NM” 和 “RM”，其中 “RM”（如 Jacques Selosse、Egly-Ouriet）代表什么？', '香檳酒標角落常印著兩個字母縮寫「NM」和「RM」，其中「RM」（如 Jacques Selosse、Egly-Ouriet）代表什麼？', 'On a Champagne label, what does “RM” (Récoltant-Manipulant) signify?'),
    [
      T("酒农自种、自酿并装瓶", "酒農自種、自釀並裝瓶", "Grower-made Champagne"),
      T("大型酒商外购葡萄调配", "大型酒商外購葡萄調配", "Large merchant-house Champagne"),
      T("专门指桃红香槟的缩写", "專門指桃紅香檳的縮寫", "A code reserved for rosé Champagne"),
      T("只供王室宴会的保留酒", "只供王室宴會的保留酒", "Wine reserved for royal banquets")
    ], 0,
    T('NM 是大酒商（如 Krug、Moët、Bollinger），RM 是独立小农（如 Selosse、Pierre Péters、Agrapart），如今米其林餐厅极爱收录 RM。', 'NM 是大酒商（如 Krug、Moët、Bollinger），RM 是獨立小農（如 Selosse、Pierre Péters、Agrapart），如今米芝蓮餐廳極愛收錄 RM。', 'NM marks grande marque houses; RM marks artisan grower Champagnes prized on Michelin lists.')
  ),
  Q('s2-english-sparkling', 'sparkling',
    T('近年来在伦敦顶级酒店与英国航空酒单异军突起的英国起泡酒（如 Nyetimber、Gusbourne）为什么品质能叫板香槟？', '近年來在倫敦頂級酒店與英國航空酒單異軍突起的英國起泡酒（如 Nyetimber、Gusbourne）為什麼品質能叫板香槟？', 'Why have English sparkling wines like Nyetimber and Gusbourne won acclaim alongside Champagne?'),
    [
      T("冷凉白垩风土与传统法酿造", "冷涼白堊風土與傳統法釀造", "Cool chalk sites and traditional-method production"),
      T("英国气候比意大利南部更炎热", "英國氣候比意大利南部更炎熱", "England is hotter than southern Italy"),
      T("它们全部在法国香槟区代工生产", "它們全部在法國香檳區代工生產", "They are secretly bottled in France"),
      T("它们采用罐中法并大量加糖", "它們採用缸中法並大量加糖", "They use sweet tank-method fermentation")
    ], 0,
    T('气候变暖让英格兰萨塞克斯与肯特的白垩土成为全球最炙手可热的高酸传统法起泡酒新星。', '氣候變暖讓英格蘭薩塞克斯與肯特的白堊土成為全球最炙手可熱的高酸傳統法氣泡酒新星。', 'Chalk soils and cool maritime summers give southern English sparkling razor-sharp elegance.')
  ),
  Q('s2-rose-champagne-method', 'sparkling',
    T('全球唯独哪一类起泡酒，欧盟法规明确允许直接用少量红葡萄酒与白基酒调配酿造桃红？', '全球唯獨哪一類氣泡酒，歐盟法規明確允許直接用少量紅葡萄酒與白基酒調配釀造桃紅？', 'Which famous wine category is legally permitted in the EU to make rosé by blending red and white base wines?'),
    [
      T("香槟的桃红起泡酒", "香檳的桃紅起泡酒", "Rosé Champagne"),
      T("法国普罗旺斯静止桃红", "法國普羅旺斯靜止桃紅", "Still Provence Rosé"),
      T("西班牙里奥哈静止桃红", "西班牙里奧哈靜止桃紅", "Still Rioja Rosado"),
      T("所有欧盟红葡萄酒", "所有歐盟紅葡萄酒", "All EU red wines")
    ], 0,
    T('多数名家桃红香槟采用精准调配黑皮诺红基酒（如 Billecart-Salmon），而 Laurent-Perrier Cuvée Rosé 则是经典的浸皮放血法。', '多數名家桃紅香檳採用精準調配黑皮諾紅基酒（如 Billecart-Salmon），而 Laurent-Perrier Cuvée Rosé 則是經典的浸皮放血法。', 'Blending red base wine is the Champagne norm, while houses like Laurent-Perrier use maceration.')
  ),
  Q('s2-prosecco-grape', 'sparkling',
    T('意大利普罗塞克（Prosecco）起泡酒的主要酿酒葡萄是什么？', '意大利普羅塞克（Prosecco）氣泡酒的主要釀酒葡萄是什麼？', 'What is the main grape variety used to make Italian Prosecco?'),
    [
      T("歌蕾拉", "歌蕾拉", "Glera"),
      T("佳美娜", "佳美娜", "Carmenère"),
      T("雷司令", "雷司令", "Riesling"),
      T("马尔贝克", "馬爾貝克", "Malbec")
    ], 0,
    T('歌蕾拉赋予 Prosecco 清新爽脆的青苹果、白梨与白花香气，最适合冰透趁鲜饮用。', '歌蕾拉賦予 Prosecco 清新爽脆的青蘋果、白梨與白花香氣，最適合冰透趁鮮飲用。', 'Glera gives Prosecco its signature green apple, pear, and floral freshness.')
  ),
  Q('s2-cremant', 'sparkling',
    T('在法国酒单上看到 “Crémant de Bourgogne” 或 “Crémant d’Alsace”，它是什么酒？', '在法國酒單上看到「Crémant de Bourgogne」或「Crémant d’Alsace」，它是什麼酒？', 'What does “Crémant” indicate on a French sparkling wine label?'),
    [
      T("法国香槟区外的传统法起泡酒", "法國香檳區外的傳統法起泡酒", "French non-Champagne sparkling"),
      T("法国添加奶油香精的甜型白酒", "法國添加奶油香精的甜型白酒", "Cream-flavoured sweet white wine"),
      T("法国香槟区酿造的特级园香槟", "法國香檳區釀造的特級園香檳", "Grand Cru from the Champagne region"),
      T("意大利用罐中法酿造的起泡酒", "意大利用罐中法釀造的起泡酒", "Italian tank-fermented sparkling wine")
    ], 0,
    T('Crémant 工艺与香槟一脉相承但价格亲民得多，是资深酒客在餐厅常点的高性价比之选。', 'Crémant 工藝與香檳一脈相承但價格親民得多，是資深酒客在餐廳常點的高性價比之選。', 'Crémant delivers traditional-method French fizz from Burgundy, Alsace, or Loire at friendly prices.')
  ),
  Q('s2-disgorgement', 'sparkling',
    T('香槟瓶中二次发酵与陈年完成后，把瓶口酵母沉淀冷冻并喷出清除的工序叫什么？', '香檳瓶中二次發酵與陳年完成後，把瓶口酵母沉澱冷凍並噴出清除的工序叫什麼？', 'What is the process of freezing and expelling dead yeast sediment from a Champagne bottle called?'),
    [
      T("除渣", "除渣", "Disgorgement"),
      T("浸皮", "浸皮", "Maceration"),
      T("风干", "風乾", "Appassimento"),
      T("加强", "加強", "Fortification")
    ], 0,
    T('除渣后酒庄会补入少量基酒与糖液（Dosage，补糖）决定最终甜度，再封上蘑菇塞上市。', '除渣後酒莊會補入少量基酒與糖液（Dosage，補糖）決定最終甜度，再封上蘑菇塞上市。', 'Disgorgement removes lees just before dosage and final corking.')
  ),

  /* ── 扩充：葡萄品种 (grapes) ── */
  Q('g2-pinot-grigio', 'grapes',
    T('意大利东北部的灰皮诺（Pinot Grigio，如 Santa Margherita、Elena Walch）通常是什么风格？', '意大利東北部的灰皮諾（Pinot Grigio，如 Santa Margherita、Elena Walch）通常是什麼風格？', 'What style is typical of Northern Italian Pinot Grigio?'),
    [
      T("轻盈高酸、清爽干型", "輕盈高酸、清爽乾型", "Light, fresh, high-acid and dry"),
      T("深紫厚重、高单宁干红", "深紫厚重、高單寧乾紅", "Deep, full-bodied tannic red"),
      T("浓稠甜润的贵腐甜酒", "濃稠甜潤的貴腐甜酒", "Luscious botrytis sweet wine"),
      T("重度新橡木桶烘烤奶油风格", "重度新橡木桶烘烤忌廉風格", "Heavily oaked buttery style")
    ], 0,
    T('有趣的是，Pinot Grigio 和法国阿尔萨斯饱满圆润的 Pinot Gris 其实是同一个品种，只是产区风格迥异。', '有趣的是，Pinot Grigio 和法國阿爾薩斯飽滿圓潤的 Pinot Gris 其實是同一個品種，只是產區風格迥異。', 'Pinot Grigio and Alsace Pinot Gris are the same grape shaped by very different regional styles.')
  ),
  Q('g2-chenin-blanc', 'grapes',
    T('法国卢瓦尔河谷（如 Vouvray 武弗雷）与南非最具百变魅力、以极高酸度和蜂蜜苹果香著称的白葡萄是？', '法國盧瓦爾河谷（如 Vouvray 武弗雷）與南非最具百變魅力、以極高酸度和蜂蜜蘋果香著稱的白葡萄是？', 'Which ultra-versatile high-acid white grape stars in France’s Vouvray and South Africa?'),
    [
      T("白诗南", "白詩南", "Chenin Blanc"),
      T("长相思", "長相思", "Sauvignon Blanc"),
      T("灰皮诺", "灰皮諾", "Pinot Gris"),
      T("霞多丽", "霞多麗", "Chardonnay")
    ], 0,
    T('白诗南被誉为“液体黄金变色龙”，极高的天然酸度让 Domaine Huet 等名庄甜白能陈年超过半个世纪。', '白詩南被譽為「液體黃金變色龍」，極高的天然酸度讓 Domaine Huet 等名莊甜白能陳年超過半個世紀。', 'Chenin Blanc’s electric acidity makes top Vouvray age for decades.')
  ),
  Q('g2-semillon', 'grapes',
    T('除了酿造法国苏玳贵腐甜白（Château d’Yquem），赛美蓉（Sémillon）在澳大利亚猎人谷（如 Tyrrell’s Vat 1）还以哪种惊艳风格闻名？', '除了釀造法國蘇玳貴腐甜白（Château d’Yquem），賽美蓉（Sémillon）在澳洲獵人谷（如 Tyrrell’s Vat 1）還以哪種驚豔風格聞名？', 'Beyond Sauternes sweet wine, what unique style is Sémillon famous for in Australia’s Hunter Valley?'),
    [
      T("低酒精、未过桶的干型白酒", "低酒精、未過桶的乾型白酒", "Low-alcohol, unoaked dry white"),
      T("高单宁、酒体厚重的干型红酒", "高單寧、酒體厚重的乾型紅酒", "Tannic, full-bodied dry red wine"),
      T("高酒精、加烈酿造的波特甜酒", "高酒精、加烈釀造的波特甜酒", "High-alcohol fortified Port-style wine"),
      T("粉红色、甜型且微起泡的酒", "粉紅色、甜型且微起泡的酒", "Sweet, pink, lightly sparkling wine")
    ], 0,
    T('猎人谷老派干型赛美蓉是世界葡萄酒界的一大奇观，不进桶却越陈越有烤面包质感。', '獵人谷老派乾型賽美蓉是世界葡萄酒界的一大奇觀，不進桶卻越陳越有烤麵包質感。', 'Hunter Valley Sémillon ages without oak into extraordinary toasted, honeyed complexity.')
  ),
  Q('g2-albarino', 'grapes',
    T('西班牙西北部加利西亚海岸（Rías Baixas）最著名的海鲜绝配干白葡萄是？', '西班牙西北部加利西亞海岸（Rías Baixas）最著名的海鮮絕配乾白葡萄是？', 'Which crisp coastal white grape from Galicia (Rías Baixas) is Spain’s premier seafood wine?'),
    [
      T("阿尔巴利诺", "阿爾巴利諾", "Albariño"),
      T("马尔贝克", "馬爾貝克", "Malbec"),
      T("莫斯卡托", "莫斯卡托", "Moscato"),
      T("维欧尼", "維歐尼", "Viognier")
    ], 0,
    T('Pazo de Señoráns 等名庄阿尔巴利诺酸度明快、带海盐矿感，配章鱼、蛤蜊和烤大虾极为出彩。', 'Pazo de Señoráns 等名莊阿爾巴利諾酸度明快、帶海鹽礦感，配八爪魚、蜆和烤大蝦極為出彩。', 'Albariño’s peach-and-saline profile shines with shellfish and grilled seafood.')
  ),
  Q('g2-cabernet-franc', 'grapes',
    T('波尔多右岸白马酒庄（Château Cheval Blanc）与法国卢瓦尔河谷红酒、阿根廷 El Enemigo 的核心标志性红葡萄是？', '波爾多右岸白馬酒莊（Château Cheval Blanc）與法國盧瓦爾河谷紅酒、阿根廷 El Enemigo 的核心標誌性紅葡萄是？', 'Which aromatic red grape is the signature of Château Cheval Blanc and Loire reds?'),
    [
      T("品丽珠", "品麗珠", "Cabernet Franc"),
      T("桑娇维塞", "桑嬌維塞", "Sangiovese"),
      T("黑皮诺", "黑皮諾", "Pinot Noir"),
      T("佳美娜", "佳美娜", "Carmenère")
    ], 0,
    T('品丽珠是赤霞珠的亲本之一，单宁比赤霞珠更细腻，花香和红果更灵动优雅。', '品麗珠是赤霞珠的親本之一，單寧比赤霞珠更細膩，花香和紅果更靈動優雅。', 'Parent to Cabernet Sauvignon, Cabernet Franc brings lifted aromatics and finer tannins.')
  ),
  Q('g2-grenache', 'grapes',
    T('法国南罗讷教皇新堡、西班牙普里奥拉托（Priorat）及普罗旺斯桃红都离不开的温暖型红葡萄是？', '法國南羅納教皇新堡、西班牙普里奧拉托（Priorat）及普羅旺斯桃紅都離不開的溫暖型紅葡萄是？', 'Which warm-climate red grape stars in Châteauneuf-du-Pape, Priorat, and Provence rosé?'),
    [
      T("歌海娜", "歌海娜", "Grenache"),
      T("内比奥罗", "內比奧羅", "Nebbiolo"),
      T("雷司令", "雷司令", "Riesling"),
      T("佳美娜", "佳美娜", "Carmenère")
    ], 0,
    T('歌海娜喜阳耐旱，带来丰沛覆盆子、草莓甜果香、较高酒精度与圆润柔滑的质感。', '歌海娜喜陽耐旱，帶來豐沛紅桑子、士多啤梨甜果香、較高酒精度與圓潤柔滑的質感。', 'Sun-loving Grenache delivers lush red berry fruit, warmth, and generous texture.')
  ),
  Q('g2-pinotage', 'grapes',
    T('南非最具本土特色的标志性杂交红葡萄（由黑皮诺与神索杂交培育，如 Kanonkop）是什么？', '南非最具本土特色的標誌性雜交紅葡萄（由黑皮諾與神索雜交培育，如 Kanonkop）是什麼？', 'Which signature South African red grape was crossed from Pinot Noir and Cinsault?'),
    [
      T("皮诺塔吉", "皮諾塔吉", "Pinotage"),
      T("马尔贝克", "馬爾貝克", "Malbec"),
      T("巴贝拉", "巴貝拉", "Barbera"),
      T("马瑟兰", "馬瑟蘭", "Marselan")
    ], 0,
    T('高品质皮诺塔吉色泽深邃、果香浓郁并带独特烟熏咖啡与红李风味，是南非的招牌名片。', '高品質皮諾塔吉色澤深邃、果香濃郁並帶獨特煙燻咖啡與紅李風味，是南非的招牌名片。', 'Top Pinotage from estates like Kanonkop offers dark plum, spice, and smoky richness.')
  ),
  Q('g2-marselan', 'grapes',
    T('近年来在中国宁夏贺兰山东麓大放异彩、由赤霞珠与歌海娜杂交培育的明星红葡萄是？', '近年來在中國寧夏賀蘭山東麓大放異彩、由赤霞珠與歌海娜雜交培育的明星紅葡萄是？', 'Which red grape — a cross of Cabernet Sauvignon and Grenache — has become China’s rising star in Ningxia?'),
    [
      T("马瑟兰", "馬瑟蘭", "Marselan"),
      T("内比奥罗", "內比奧羅", "Nebbiolo"),
      T("科维纳", "科維納", "Corvina"),
      T("灰皮诺", "灰皮諾", "Pinot Gris")
    ], 0,
    T('马瑟兰兼具赤霞珠的骨架与歌海娜的芬芳丝滑，抗病且果粒小、风味集中，被酒界视为中国最具潜力的代表品种。', '馬瑟蘭兼具赤霞珠的骨架與歌海娜的芬芳絲滑，抗病且果粒小、風味集中，被酒界視為中國最具潛力的代表品種。', 'Marselan combines Cabernet structure with Grenache perfume and thrives in Ningxia.')
  ),
  Q('g2-barbera', 'grapes',
    T('同样产自意大利皮埃蒙特，但相比高单宁的巴罗洛（内比奥罗），巴贝拉（Barbera）的口感特点是？', '同樣產自意大利皮埃蒙特，但相比高單寧的巴羅洛（內比奧羅），巴貝拉（Barbera）的口感特點是？', 'Compared with tannic Nebbiolo in Piedmont, how does Barbera taste?'),
    [
      T("高酸低单宁，多汁樱桃果香", "高酸低單寧，多汁櫻桃果香", "High acid, low tannin"),
      T("单宁极强，超过年轻巴罗洛", "單寧極強，超過年輕巴羅洛", "Far more tannic than Barolo"),
      T("酸度极低，甜腻质感似糖浆", "酸度極低，甜膩質感似糖漿", "Very low acid and syrupy sweet"),
      T("只可用于白葡萄酒的白品种", "只可用於白葡萄酒的白品種", "A variety used only for white wine")
    ], 0,
    T('皮埃蒙特当地人把 Barolo 留给盛大场合陈年，日常配意面和炖菜最常开一瓶爽口多汁的 Barbera d’Alba。', '皮埃蒙特當地人把 Barolo 留給盛大場合陳年，日常配意粉和燉菜最常開一瓶爽口多汁的 Barbera d’Alba。', 'Piedmontese locals drink juicy, low-tannin Barbera everyday while cellaring Barolo.')
  ),
  Q('g2-viognier-syrah', 'grapes',
    T('法国北罗讷河谷罗蒂丘（Côte-Rôtie）与澳洲名庄（如 Torbreck RunRig）常在红葡萄西拉中混入极少量哪种白葡萄来提升花香？', '法國北羅納河谷羅蒂丘（Côte-Rôtie）與澳洲名莊（如 Torbreck RunRig）常在紅葡萄西拉中混入極少量哪種白葡萄來提升花香？', 'Which aromatic white grape is traditionally co-fermented in tiny amounts with Syrah in Côte-Rôtie?'),
    [
      T("维欧尼", "維歐尼", "Viognier"),
      T("雷司令", "雷司令", "Riesling"),
      T("霞多丽", "霞多麗", "Chardonnay"),
      T("灰皮诺", "灰皮諾", "Pinot Gris")
    ], 0,
    T('西拉与维欧尼共同发酵（Co-fermentation）是北罗讷河谷最迷人的经典传统之一。', '西拉與維歐尼共同發酵（Co-fermentation）是北羅納河谷最迷人的經典傳統之一。', 'Co-fermenting Syrah with a splash of Viognier is a signature Côte-Rôtie tradition.')
  ),

  /* ── 扩充：核心产区 (regions) ── */
  Q('r2-meursault-puligny', 'regions',
    T('在勃艮第顶级干白双雄中，默尔索（Meursault）与普里尼蒙哈榭（Puligny-Montrachet）的典型风格差异通常是？', '在勃艮第頂級乾白雙雄中，默爾索（Meursault）與普里尼蒙哈榭（Puligny-Montrachet）的典型風格差異通常是？', 'How do Burgundy’s classic white villages Meursault and Puligny-Montrachet typically contrast?'),
    [
      T("默尔索偏圆润，普里尼偏紧致", "默爾索偏圓潤，普里尼偏緊致", "Meursault rounder, Puligny tauter"),
      T("默尔索是红酒村；普里尼是起泡酒村", "默爾索是紅酒村；普里尼是氣泡酒村", "Meursault red, Puligny sparkling"),
      T("默尔索用长相思；普里尼用雷司令", "默爾索用長相思；普里尼用雷司令", "Meursault Sauvignon, Puligny Riesling"),
      T("两者都不位于勃艮第", "兩者都不位於勃艮第", "Both located outside Burgundy")
    ], 0,
    T('记住这两个顶级白葡萄酒村名，就能在几乎所有米其林法餐厅酒单上精准点到合口味的顶级霞多丽。', '記住這兩個頂級白葡萄酒村名，就能在幾乎所有米芝蓮法餐廳酒單上精準點到合口味的頂級霞多麗。', 'Both are 100% Chardonnay benchmarks in Côte de Beaune, differing in richness vs taut minerality.')
  ),
  Q('r2-pomerol', 'regions',
    T('波尔多右岸以蓝黏土风土孕育出酒王 Pétrus 的超级精英袖珍产区是？', '波爾多右岸以藍黏土風土孕育出酒王 Pétrus 的超級精英袖珍產區是？', 'Which tiny Right Bank Bordeaux appellation with blue clay soils produces Pétrus?'),
    [
      T("波美侯", "波美侯", "Pomerol"),
      T("波雅克", "波雅克", "Pauillac"),
      T("玛歌", "瑪歌", "Margaux"),
      T("苏玳", "蘇玳", "Sauternes")
    ], 0,
    T('波美侯面积虽小却诞生了 Pétrus、Le Pin、Clinet、L’Évangile 等无数收藏级天价名庄。', '波美侯面積雖小卻誕生了 Pétrus、Le Pin、Clinet、L’Évangile 等無數收藏級天價名莊。', 'Tiny Pomerol has no official ranking yet yields Bordeaux’s most coveted Merlot icons.')
  ),
  Q('r2-pessac-leognan', 'regions',
    T('一级庄奥比昂（Château Haut-Brion）与美讯、克莱蒙教皇所在、红白双绝的波尔多产区是？', '一級莊奧比昂（Château Haut-Brion）與美訊、克萊蒙教皇所在、紅白雙絕的波爾多產區是？', 'Which Bordeaux appellation home to Château Haut-Brion excels at both structured reds and oak-aged dry whites?'),
    [
      T("佩萨克-雷奥良", "佩薩克-雷奧良", "Pessac-Léognan"),
      T("圣爱美浓", "聖愛美濃", "Saint-Émilion"),
      T("圣埃斯泰夫", "聖埃斯泰夫", "Saint-Estèphe"),
      T("圣朱利安", "聖朱利安", "Saint-Julien")
    ], 0,
    T('佩萨克-雷奥良不仅有顶级烟熏矿感干红，也出产波尔多最昂贵、最能陈年的长相思+赛美蓉干白（如 Domaine de Chevalier）。', '佩薩克-雷奧良不僅有頂級煙燻礦感乾紅，也出產波爾多最昂貴、最能陳年的長相思+賽美蓉乾白（如 Domaine de Chevalier）。', 'Pessac-Léognan produces both legendary smoky reds and age-worthy barrel-fermented dry whites.')
  ),
  Q('r2-mosel-rheingau', 'regions',
    T('德国最负盛名、出产 Egon Müller、Dr. Loosen、J.J. Prüm 等传奇雷司令的陡峭板岩河谷产区是？', '德國最負盛名、出產 Egon Müller、Dr. Loosen、J.J. Prüm 等傳奇雷司令的陡峭板岩河谷產區是？', 'Which steep, slate-soil German river valley produces Egon Müller, Dr. Loosen, and J.J. Prüm Rieslings?'),
    [
      T("摩泽尔", "摩澤爾", "Mosel"),
      T("里奥哈", "里奧哈", "Rioja"),
      T("托斯卡纳", "托斯卡納", "Tuscany"),
      T("波美侯", "波美侯", "Pomerol")
    ], 0,
    T('摩泽尔陡坡板岩反射河面阳光，赋予雷司令极低酒精度、轻盈酒体与水晶般酸甜矿感。', '摩澤爾陡坡板岩反射河面陽光，賦予雷司令極低酒精度、輕盈酒體與水晶般酸甜礦感。', 'Steep slate slopes above the Mosel River yield feather-light, electric Rieslings.')
  ),
  Q('r2-oregon-willamette', 'regions',
    T('美国除加州之外，以冷凉气候、神似勃艮第的优雅黑皮诺（如 Domaine Drouhin Oregon）享誉全球的产区是？', '美國除加州之外，以冷涼氣候、神似勃艮第的優雅黑皮諾（如 Domaine Drouhin Oregon）享譽全球的產區是？', 'Outside California, which cool-climate US region is famous for Burgundy-inspired Pinot Noir?'),
    [
      T("俄勒冈州威拉米特谷", "俄勒岡州威拉米特谷", "Oregon’s Willamette Valley"),
      T("得克萨斯州西部产区", "得克薩斯州西部產區", "Western Texas desert region"),
      T("佛罗里达州迈阿密", "佛羅里達州邁阿密", "Miami region in Florida"),
      T("阿拉斯加州南部地区", "阿拉斯加州南部地區", "Southern Alaska growing area")
    ], 0,
    T('威拉米特谷与勃艮第处于相似纬度，连勃艮第名家 Joseph Drouhin 都专程赴此建立酒庄。', '威拉米特谷與勃艮第處於相似緯度，連勃艮第名家 Joseph Drouhin 都專程赴此建立酒莊。', 'Willamette Valley shares Burgundy’s latitude and attracted Burgundian legends like Maison Drouhin.')
  ),
  Q('r2-central-otago', 'regions',
    T('新西兰南岛最著名的世界最南端产区之一、以浓郁纯净黑皮诺（如 Felton Road）闻名的是？', '紐西蘭南島最著名的世界最南端產區之一、以濃郁純淨黑皮諾（如 Felton Road）聞名的是？', 'Which dramatic, southernmost New Zealand region is world-famous for intense Pinot Noir like Felton Road?'),
    [
      T("中奥塔哥", "中奧塔哥", "Central Otago"),
      T("巴罗萨谷", "巴羅薩谷", "Barossa Valley"),
      T("玛格丽特河", "瑪格麗特河", "Margaret River"),
      T("纳帕谷", "納帕谷", "Napa Valley")
    ], 0,
    T('中奥塔哥拥有大陆性昼夜大温差与纯净高山日照，酿出的黑皮诺果香饱满又保持明快酸度。', '中奧塔哥擁有大陸性晝夜大溫差與純淨高山日照，釀出的黑皮諾果香飽滿又保持明快酸度。', 'High diurnal swings in Central Otago produce vibrant, concentrated Pinot Noir.')
  ),
  Q('r2-margaret-river', 'regions',
    T('西澳大利亚受印度洋海风调节、以优雅波尔多式赤霞珠与顶级霞多丽（如 Leeuwin Estate、Vasse Felix）著称的产区是？', '西澳洲受印度洋海風調節、以優雅波爾多式赤霞珠與頂級霞多麗（如 Leeuwin Estate、Vasse Felix）著稱的產區是？', 'Which maritime Western Australian region excels at refined Cabernet Sauvignon and world-class Chardonnay?'),
    [
      T("玛格丽特河", "瑪格麗特河", "Margaret River"),
      T("巴罗萨谷", "巴羅薩谷", "Barossa Valley"),
      T("猎人谷", "獵人谷", "Hunter Valley"),
      T("马尔堡", "馬爾堡", "Marlborough")
    ], 0,
    T('相比炎热浓郁的巴罗萨谷设拉子，玛格丽特河更像海洋性气候的“南半球波尔多与勃艮第”。', '相比炎熱濃郁的巴羅薩谷設拉子，瑪格麗特河更像海洋性氣候的「南半球波爾多與勃艮第」。', 'Maritime Margaret River yields refined, Bordeaux-like Cabernet and mineral-driven Chardonnay.')
  ),
  Q('r2-barossa', 'regions',
    T('澳大利亚南澳以百年老藤、浓郁饱满黑莓胡椒设拉子（如 Penfolds、Torbreck）闻名世界的标志性产区是？', '澳洲南澳以百年老藤、濃郁飽滿黑莓胡椒設拉子（如 Penfolds、Torbreck）聞名世界的標誌性產區是？', 'Which South Australian region is iconic for old-vine, rich, full-bodied Shiraz?'),
    [
      T("巴罗萨谷", "巴羅薩谷", "Barossa Valley"),
      T("猎人谷", "獵人谷", "Hunter Valley"),
      T("克莱尔谷", "克萊爾谷", "Clare Valley"),
      T("玛格丽特河", "瑪格麗特河", "Margaret River")
    ], 0,
    T('巴罗萨谷从未遭受根瘤蚜灾害，保留了世界上最珍贵的一批 19 世纪百年老藤设拉子。', '巴羅薩谷從未遭受根瘤蚜災害，保留了世界上最珍貴的一批 19 世紀百年老藤設拉子。', 'Phylloxera-free Barossa preserves some of the oldest Shiraz vines on Earth.')
  ),
  Q('r2-ribera-del-duero', 'regions',
    T('西班牙酒王 Vega Sicilia Único 与车库膜拜酒 Pingus 共同所在的顶级高原红酒产区是？', '西班牙酒王 Vega Sicilia Único 與車庫膜拜酒 Pingus 共同所在的頂級高原紅酒產區是？', 'Which high-altitude Spanish region is home to both Vega Sicilia Único and Pingus?'),
    [
      T("杜埃罗河岸", "杜埃羅河岸", "Ribera del Duero"),
      T("下海湾", "下海灣", "Rías Baixas"),
      T("博尔哈产区", "博爾哈產區", "Campo de Borja"),
      T("萨克拉河岸", "薩克拉河岸", "Ribeira Sacra")
    ], 0,
    T('杜埃罗河岸海拔高达 750–900 米，昼夜温差极大，出产比里奥哈更深沉雄浑的顶级丹魄红酒。', '杜埃羅河岸海拔高達 750–900 米，晝夜溫差極大，出產比里奧哈更深沉雄渾的頂級丹魄紅酒。', 'High-altitude Ribera del Duero produces Spain’s most concentrated, structured Tempranillo.')
  ),
  Q('r2-chile-maipo', 'regions',
    T('智利三大酒王 Almaviva、Don Melchor 与 Santa Rita Casa Real 共同坐落的传奇赤霞珠子产区是？', '智利三大酒王 Almaviva、Don Melchor 與 Santa Rita Casa Real 共同坐落的傳奇赤霞珠子產區是？', 'Which Chilean valley — especially Puente Alto — produces Almaviva, Don Melchor, and Casa Real?'),
    [
      T("迈坡谷", "邁坡谷", "Maipo Valley"),
      T("门多萨", "門多薩", "Mendoza"),
      T("斯泰伦博斯", "斯泰倫博斯", "Stellenbosch"),
      T("纳帕谷", "納帕谷", "Napa Valley")
    ], 0,
    T('安第斯山麓吹来的冷凉山风让迈坡谷上普恩特（Puente Alto）成为南美顶级的赤霞珠黄金风土。', '安第斯山麓吹來的冷涼山風讓邁坡谷上普恩特（Puente Alto）成為南美頂級的赤霞珠黃金風土。', 'Cool Andean breezes make Puente Alto in Maipo Valley South America’s premier Cabernet terroir.')
  ),
  Q('r2-lebanon-musar', 'regions',
    T('中东黎巴嫩贝卡谷地（Bekaa Valley）穿越战火却享誉全球米其林酒窖的传奇名庄是？', '中東黎巴嫩貝卡谷地（Bekaa Valley）穿越戰火卻享譽全球米芝蓮酒窖的傳奇名莊是？', 'Which iconic estate from Lebanon’s Bekaa Valley is a cult favourite on global Michelin wine lists?'),
    [
      T("穆萨酒庄", "穆薩酒莊", "Château Musar"),
      T("滴金酒庄", "滴金酒莊", "Château d’Yquem"),
      T("拉菲古堡", "拉菲古堡", "Château Lafite"),
      T("奔富葛兰许", "奔富葛蘭許", "Penfolds Grange")
    ], 0,
    T('Château Musar 用赤霞珠、佳丽酿与神索在海拔千米山谷酿造，七年后才发布，极具陈年魅力。', 'Château Musar 用赤霞珠、佳麗釀與神索在海拔千米山谷釀造，七年後才發布，極具陳年魅力。', 'Released seven years after harvest, Château Musar is celebrated worldwide for soulful longevity.')
  ),

  /* ── 扩充：酒标与甜酒/加强酒 (labels) ── */
  Q('l2-trocken', 'labels',
    T('在德国或奥地利雷司令酒标上看到 “Trocken” 这个德语词，说明这款酒的甜度是？', '在德國或奧地利雷司令酒標上看到「Trocken」這個德語詞，說明這款酒的甜度是？', 'What does “Trocken” mean on a German or Austrian Riesling label?'),
    [
      T("干型，残糖较低", "乾型，殘糖較低", "Dry, with low residual sugar"),
      T("极甜的贵腐甜酒", "極甜的貴腐甜酒", "Intensely sweet and botrytised"),
      T("天然冰酒", "天然冰酒", "Naturally frozen sweet icewine"),
      T("带气泡的起泡酒", "帶氣泡的氣泡酒", "Bubbly sparkling white wine")
    ], 0,
    T('记住 Trocken = 干型，以后在酒店看德国雷司令酒单（如 Robert Weil Trocken）再也不会踩甜度误区。', '記住 Trocken = 乾型，以後在酒店看德國雷司令酒單（如 Robert Weil Trocken）再也不會踩甜度誤區。', 'Trocken translates literally to “dry”, instantly clarifying German Riesling sweetness.')
  ),
  Q('l2-kabinett-spatlese', 'labels',
    T('德国优质酒（Prädikatswein）酒标常见的 Kabinett、Spätlese、Auslese 依次反映什么变化？', '德國優質酒（Prädikatswein）酒標常見的 Kabinett、Spätlese、Auslese 依次反映什麼變化？', 'What do German Prädikat levels (Kabinett → Spätlese → Auslese) directly measure?'),
    [
      T("采收时葡萄含糖量依次升高", "採收時葡萄含糖量依次升高", "Higher grape sugar at harvest"),
      T("酒瓶玻璃重量依次加重", "酒瓶玻璃重量依次加重", "Increasing glass weight per bottle"),
      T("橡木桶陈年时间依次延长", "橡木桶陳年時間依次延長", "Longer maturation time in oak"),
      T("葡萄园海拔依次升高", "葡萄園海拔依次升高", "Increasing elevation of the vineyard")
    ], 0,
    T('德国传统甜度/成熟度阶梯从轻盈到浓稠依次为：Kabinett → Spätlese → Auslese → BA → Eiswein / TBA。', '德國傳統甜度/成熟度階梯從輕盈到濃稠依次為：Kabinett → Spätlese → Auslese → BA → Eiswein / TBA。', 'The German Prädikat ladder climbs strictly by grape sugar ripeness at harvest.')
  ),
  Q('l2-sherry-fino', 'labels',
    T('西班牙赫雷斯雪莉酒中的菲诺雪莉（Fino Sherry，如 Tío Pepe）喝起来其实是什么口感？', '西班牙赫雷斯雪莉酒中的菲諾雪莉（Fino Sherry，如 Tío Pepe）喝起來其實是什麼口感？', 'How does Fino Sherry (such as Tío Pepe) actually taste?'),
    [
      T("干型，带杏仁与咸鲜风味", "乾型，帶杏仁與咸鮮風味", "Dry, almond and savoury"),
      T("极甜，浓稠如糖浆的红酒", "極甜，濃稠如糖漿的紅酒", "Sweet, syrupy and deeply red"),
      T("干型，高单宁常温红葡萄酒", "乾型，高單寧常溫紅葡萄酒", "Warm, tannic and heavily fruity"),
      T("无酒精，未经发酵的葡萄汁", "無酒精，未經發酵的葡萄汁", "Unfermented and completely alcohol-free")
    ], 0,
    T('很多人误以为雪莉酒都是甜的，其实 Fino、Manzanilla 与传统 Amontillado 都是极干型，配伊比利亚火腿与杏仁堪称一绝。', '很多人誤以為雪莉酒都是甜的，其實 Fino、Manzanilla 與傳統 Amontillado 都是極乾型，配伊比利亞火腿與杏仁堪稱一絕。', 'Fino and Manzanilla are bone-dry and magical alongside Jamón Ibérico and salted almonds.')
  ),
  Q('l2-madeira', 'labels',
    T('葡萄牙大西洋海岛名酒马德拉（Madeira，如 Blandy’s）为什么被誉为“世界上几乎永不变质的不朽之酒”？', '葡萄牙大西洋海島名酒馬德拉（Madeira，如 Blandy’s）為什麼被譽為「世界上幾乎永不變質的不朽之酒」？', 'Why is Madeira famous as the world’s virtually indestructible wine?'),
    [
      T("加热氧化陈年，酸度也很高", "加熱氧化陳年，酸度也很高", "Heat ageing and high acidity"),
      T("因为酒精度高达 60%", "因為酒精度高達 60%", "Alcohol levels reaching sixty percent"),
      T("因为添加了大量防腐化学剂", "因為添加了大量防腐化學劑", "Large doses of artificial preservatives"),
      T("因为用铁罐真空密封", "因為用鐵罐真空密封", "Vacuum sealing in airtight steel cans")
    ], 0,
    T('马德拉带着焦糖、橙皮、烤核桃与惊人高酸，百年老瓶至今依然鲜活。', '馬德拉帶著焦糖、橙皮、烤核桃與驚人高酸，百年老瓶至今依然鮮活。', 'Heat, oxidation, and piercing acidity allow century-old Madeira bottles to taste remarkably alive.')
  ),
  Q('l2-ruby-vs-tawny-port', 'labels',
    T('波特酒最常见的两大阵营“宝石红波特（Ruby / Vintage）”与“茶色波特（Tawny）”的核心风味区别是？', '波特酒最常見的兩大陣營「寶石紅波特（Ruby / Vintage）」與「茶色波特（Tawny）」的核心風味區別是？', 'How do Ruby/Vintage Port and aged Tawny Port differ in colour and flavour?'),
    [
      T("前者偏黑果，后者偏坚果焦糖", "前者偏黑果，後者偏堅果焦糖", "Ruby: dark fruit; Tawny: nuts and caramel"),
      T("宝石红是干型；茶色是甜型", "寶石紅是乾型；茶色是甜型", "Ruby is dry; Tawny is sweet"),
      T("茶色波特是用白葡萄酿的", "茶色波特是用白葡萄釀的", "Tawny is made from white grapes"),
      T("两者风味完全相同", "兩者風味完全相同", "Identical flavour profiles")
    ], 0,
    T('配黑巧克力熔岩蛋糕选宝石红/年份波特，配焦糖布丁或坚果塔选冰镇 20–30 年茶色波特。', '配黑朱古力心太軟選寶石紅/年份波特，配焦糖燉蛋或堅果撻選冰鎮 20–30 年茶色波特。', 'Pair dark chocolate with Ruby/Vintage Port, and caramel or nut desserts with chilled aged Tawny.')
  ),
  Q('l2-tokaji-puttonyos', 'labels',
    T('匈牙利托卡伊贵腐甜白（Tokaji Aszú）酒标上的 “5 Puttonyos / 6 Puttonyos” 表示什么？', '匈牙利托卡伊貴腐甜白（Tokaji Aszú）酒標上的「5 Puttonyos / 6 Puttonyos」表示什麼？', 'What do “5 Puttonyos” or “6 Puttonyos” indicate on a bottle of Hungarian Tokaji Aszú?'),
    [
      T("传统糖度与浓缩程度的标识", "傳統糖度與濃縮程度的標識", "Sweetness and concentration"),
      T("代表这瓶酒陈年了 5 年或 6 年", "代表這瓶酒陳年了 5 年或 6 年", "Five or six years of barrel ageing"),
      T("代表使用了 5 种葡萄混酿", "代表使用了 5 種葡萄混釀", "Five grape varieties in the blend"),
      T("代表酒精度为 5% 或 6%", "代表酒精度為 5% 或 6%", "Five or six percent alcohol content")
    ], 0,
    T('Royal Tokaji 与 Disznókő 的 5 篓、6 篓贵腐甜白常以 500 ml 装出现在顶级米其林甜酒单上。', 'Royal Tokaji 與 Disznókő 的 5 簍、6 簍貴腐甜白常以 500 ml 裝出現在頂級米芝蓮甜酒單上。', 'Puttonyos measure sweetness concentration; Tokaji Aszú is typically bottled in 500 ml.')
  ),
  Q('l2-passito', 'labels',
    T('意大利西西里名酒 Donnafugata Ben Ryé 酒标上的 “Passito” 说明它采用了哪种酿造方式？', '意大利西西里名酒 Donnafugata Ben Ryé 酒標上的「Passito」說明它採用了哪種釀造方式？', 'What does “Passito” signify on an Italian dessert wine like Donnafugata Ben Ryé?'),
    [
      T("将采收后的葡萄风干再酿酒", "將採收後的葡萄風乾再釀酒", "Drying grapes before fermentation"),
      T("直接把干白加冰浓缩", "直接把乾白加冰濃縮", "Freezing dry white to concentrate it"),
      T("加入蒸馏烈酒加强", "加入蒸餾烈酒加強", "Adding spirit to fortify the wine"),
      T("传统瓶中二次发酵起泡酒", "傳統瓶中二次發酵氣泡酒", "Second fermentation inside the bottle")
    ], 0,
    T('Passito di Pantelleria 用阳光风干的亚历山大麝香酿造，满溢蜜渍杏脯、橙皮与地中海花蜜香。', 'Passito di Pantelleria 用陽光風乾的亞歷山大麝香釀造，滿溢蜜漬杏脯、橙皮與地中海花蜜香。', 'Sun-dried Zibibbo grapes give Passito di Pantelleria unforgettable apricot and orange-blossom depth.')
  ),
  Q('l2-classico-riserva', 'labels',
    T('在意大利基安蒂、瓦尔波利切拉等酒标上看到 “Classico”，通常代表什么？', '在意大利基安蒂、瓦爾波利切拉等酒標上看到「Classico」，通常代表什麼？', 'What does “Classico” indicate on Italian labels such as Chianti Classico or Valpolicella Classico?'),
    [
      T("产自该产区历史核心地带", "產自該產區歷史核心地帶", "The historic central growing zone"),
      T("表示酒款经过了 10 年陈年", "表示酒款經過了 10 年陳年", "At least ten years of bottle ageing"),
      T("表示这是一款起泡酒", "表示這是一款氣泡酒", "The presence of sparkling bubbles"),
      T("表示采用不锈钢罐酿造", "表示採用不鏽鋼罐釀造", "Fermentation exclusively in steel tanks")
    ], 0,
    T('Classico 指向地理核心区，Riserva 则指向更长法定陈年时间，两者含义完全不同。', 'Classico 指向地理核心區，Riserva 則指向更長法定陳年時間，兩者含義完全不同。', 'Classico refers to historic core geography; Riserva refers to extended statutory ageing.')
  ),

  /* ── 扩充：餐酒搭配 (pairing) ── */
  Q('p2-fried-food', 'pairing',
    T('面对日式天妇罗、维也纳炸小牛排或脆皮炸鸡等油炸美食，最解腻提鲜的经典配酒是？', '面對日式天婦羅、維也納炸小牛排或脆皮炸雞等油炸美食，最解膩提鮮的經典配酒是？', 'What is the ultimate palate-cleansing wine pairing for crisp fried foods like tempura or schnitzel?'),
    [
      T("高酸干型起泡酒或干白", "高酸乾型起泡酒或乾白", "Dry sparkling or Grüner Veltliner"),
      T("低酸厚重的半甜红酒", "低酸厚重的半甜紅酒", "Low-acid, full-bodied off-dry red"),
      T("浓郁高甜的加强波特", "濃郁高甜的加強波特", "Rich, highly sweet fortified Port"),
      T("常温高单宁赤霞珠红酒", "常溫高單寧赤霞珠紅酒", "Young, warm, tannic dry Cabernet")
    ], 0,
    T('细密气泡与高酸度就像挤在炸物上的一瓣鲜柠檬，瞬间洗去油腻感，让酥脆感加倍。', '細密氣泡與高酸度就像擠在炸物上的一瓣鮮檸檬，瞬間洗去油膩感，讓酥脆感加倍。', 'Bubbles and bright acidity act like a squeeze of lemon, cutting fried richness cleanly.')
  ),
  Q('p2-goat-cheese', 'pairing',
    T('法式山羊奶酪（Chèvre）酸香浓郁，法国餐饮界公认的“原产地天作之合”配酒是？', '法式山羊芝士（Chèvre）酸香濃郁，法國餐飲界公認的「原產地天作之合」配酒是？', 'Which classic regional French pairing is celebrated alongside tangy goat cheese (Chèvre)?'),
    [
      T("卢瓦尔桑塞尔长相思", "盧瓦爾桑塞爾長相思", "Loire Sancerre Sauvignon Blanc"),
      T("波尔多波雅克年轻赤霞珠", "波爾多波雅克年輕赤霞珠", "Young Pauillac Cabernet Sauvignon"),
      T("意大利威尼托阿玛罗尼", "意大利威尼托阿瑪羅尼", "Rich Veneto Amarone dry red"),
      T("澳洲重桶设拉子", "澳洲重桶設拉子", "Heavily oaked Australian Shiraz")
    ], 0,
    T('所谓“长在一起的食材往往配在一起（What grows together, goes together）”，桑塞尔与当地克罗丹山羊奶酪堪称典范。', '所謂「長在一起的食材往往配在一起（What grows together, goes together）」，桑塞爾與當地克羅丹山羊芝士堪稱典範。', '“What grows together, goes together” — Sancerre and local Crottin goat cheese are a benchmark match.')
  ),
  Q('p2-sushi', 'pairing',
    T('吃江户前寿司和白身鱼刺身时，侍酒师最常推荐以下哪一类酒？', '吃江戶前壽司和白身魚刺身時，侍酒師最常推薦以下哪一類酒？', 'Which wine style do sommeliers most frequently recommend for Edomae sushi and white-fish sashimi?'),
    [
      T("甲州干白或干型白中白", "甲州乾白或乾型白中白", "Dry Koshu or Blanc de Blancs"),
      T("高酒精重橡木桶设拉子", "高酒精重橡木桶設拉子", "Strongly oaked Australian Shiraz"),
      T("高单宁年轻巴罗洛干红", "高單寧年輕巴羅洛乾紅", "Firm, youthful, highly tannic Barolo"),
      T("浓稠高残糖年份波特酒", "濃稠高殘糖年份波特酒", "Dense and sweet fortified Vintage Port")
    ], 0,
    T('生鱼片鲜味高且忌讳重单宁与重橡木味，低铁质干扰、清冽细腻的甲州、香槟与夏布利最为贴合。', '生魚片鮮味高且忌諱重單寧與重橡木味，低鐵質干擾、清冽細膩的甲州、香檳與夏布利最為貼合。', 'Delicate raw fish dislikes oak and tannin; Koshu, Champagne, and Chablis keep it pristine.')
  ),
  Q('p2-truffle', 'pairing',
    T('秋季品尝阿尔巴白松露或黑松露意面、烩饭时，侍酒师为何最偏爱陈年巴罗洛或成熟勃艮第黑皮诺？', '秋季品嚐阿爾巴白松露或黑松露意粉、燴飯時，侍酒師為何最偏愛陳年巴羅洛或成熟勃艮第黑皮諾？', 'Why are mature Barolo and aged Burgundy Pinot Noir considered the ultimate partners for white truffle dishes?'),
    [
      T("陈年菌菇香与松露风味相呼应", "陳年菌菇香與松露風味相呼應", "Mature earthy aromas echo the truffle flavours"),
      T("因为这两种酒甜度极高", "因為這兩種酒甜度極高", "Because both wines are very sweet"),
      T("因为松露只能配意大利酒", "因為松露只能配意大利酒", "Truffles only pair with Italian wine"),
      T("因为这两款酒完全没有酸度", "因為這兩款酒完全沒有酸度", "Because both have zero acidity")
    ], 0,
    T('风味呼应（Mirroring）是高端配餐的精髓，陈年黑皮诺与内比奥罗的泥土松露感能把松露香气推向顶峰。', '風味呼應（Mirroring）是高端配餐的精髓，陳年黑皮諾與內比奧羅的泥土松露感能把松露香氣推向頂峰。', 'Tertiary truffle and woodland aromatics in aged Pinot Noir and Nebbiolo mirror truffles effortlessly.')
  ),
  Q('p2-dark-chocolate', 'pairing',
    T('面对苦甜黑巧克力熔岩蛋糕，以下哪款酒最不容易显酸显苦、反而相得益彰？', '面對苦甜黑朱古力心太軟，以下哪款酒最不容易顯酸顯苦、反而相得益彰？', 'Which wine pairs harmoniously with dark chocolate fondant without turning sour or bitter?'),
    [
      T("宝石红波特或风干甜红", "寶石紅波特或風乾甜紅", "Ruby Port or sweet Recioto"),
      T("极干型马尔堡长相思", "極乾型馬爾堡長相思", "Bone-dry Marlborough Sauvignon Blanc"),
      T("自然极干无补糖香槟", "自然極乾無補糖香檳", "Zero-dosage Brut Nature Champagne"),
      T("清爽干型夏布利白酒", "清爽乾型夏布利白酒", "Young, fresh, bone-dry Chablis")
    ], 0,
    T('黑巧克力既有甜度又有可可苦韵，需要同样浓郁且带甜度的红甜酒（波特、Recioto、Banyuls）才能稳稳接住。', '黑朱古力既有甜度又有可可苦韻，需要同樣濃郁且帶甜度的紅甜酒（波特、Recioto、Banyuls）才能穩穩接住。', 'Dark chocolate’s sweetness and cocoa bitterness call for rich, sweet reds like Port or Recioto.')
  ),
  Q('p2-weight-match', 'pairing',
    T('在西餐点酒拿不准配什么时，有一条极好用的通用原则叫“重量对等（Match the Weight）”，意思是？', '在西餐點酒拿不準配什麼時，有一條極好用的通用原則叫「重量對等（Match the Weight）」，意思是？', 'What does the universal wine-pairing rule “Match the Weight” mean?'),
    [
      T("菜肴浓淡与酒体轻重相匹配", "菜餚濃淡與酒體輕重相匹配", "Matching food richness with the wine’s body"),
      T("一斤牛排必须配一斤红酒", "一斤牛扒必須配一斤紅酒", "Match the exact gram weight of meat and wine"),
      T("瓶子越重越适合配海鲜", "瓶子越重越適合配海鮮", "Heavier glass bottles go with seafood"),
      T("只看菜肴颜色深浅配酒", "只看菜餚顏色深淺配酒", "Match only food colour to wine colour")
    ], 0,
    T('按菜肴酱汁与烹调浓淡去匹配酒体轻重，比死记“红肉配红酒、白肉配白酒”实用得多。', '按菜餚醬汁與烹調濃淡去匹配酒體輕重，比死記「紅肉配紅酒、白肉配白酒」實用得多。', 'Matching palate weight and sauce richness beats rigid “red with meat, white with fish” rules.')
  ),

  /* ── 第二批深度扩充：基础与品鉴核心常识 (basics +35 → 共 80 题) ── */
  Q('b3-red-from-white', 'basics',
    T('用红葡萄品种（如黑皮诺）能不能酿出清澈透明的白葡萄酒？', '用紅葡萄品種（如黑皮諾）能不能釀出清澈透明的白葡萄酒？', 'Can clear white wine be made from red-skinned grapes such as Pinot Noir?'),
    [
      T("可以，轻压取汁并避免浸皮", "可以，輕壓取汁並避免浸皮", "Yes, by gentle pressing without skin contact"),
      T("不可能，红葡萄汁全是深红色", "不可能，紅葡萄汁全是深紅色", "Impossible — red grapes always produce dark red juice"),
      T("不可以，红葡萄最多酿成桃红", "不可以，紅葡萄最多釀成桃紅", "It can only ever produce pink rosé"),
      T("可以，但必须用化学漂白处理", "可以，但必須用化學漂白處理", "Only through chemical bleaching")
    ], 0,
    T('香槟里的黑中白（Blanc de Noirs）就是用 100% 红葡萄黑皮诺/莫尼耶酿出的白香槟。', '香檳裡的黑中白（Blanc de Noirs）就是用 100% 紅葡萄黑皮諾/莫尼耶釀出的白香檳。', 'Blanc de Noirs Champagne is a classic example of white wine made entirely from red grapes.')
  ),
  Q('b3-malolactic', 'basics',
    T('品酒时常听到“苹果酸-乳酸发酵（MLF）”，它最典型地会让白葡萄酒发生什么风格变化？', '品酒時常聽到「蘋果酸-乳酸發酵（MLF）」，它最典型地會讓白葡萄酒發生什麼風格變化？', 'What style change does malolactic conversion (MLF) typically bring to white wine?'),
    [
      T("降低尖锐酸感，增加圆润质感", "降低尖銳酸感，增加圓潤質感", "Softer acidity, rounder texture"),
      T("让酒精度瞬间翻倍到 20%", "讓酒精度瞬間翻倍到 20%", "Doubled alcohol reaching twenty percent"),
      T("给白葡萄酒加入强烈气泡", "給白葡萄酒加入強烈氣泡", "Strong bubbles in a still white wine"),
      T("让白葡萄酒变成深紫色", "讓白葡萄酒變成深紫色", "A change from white to deep purple")
    ], 0,
    T('默尔索、纳帕谷霞多丽那迷人的奶香与滑润口感，正是苹果酸-乳酸发酵与橡木桶共同塑造的。', '默爾索、納帕谷霞多麗那迷人的奶香與滑潤口感，正是蘋果酸-乳酸發酵與橡木桶共同塑造的。', 'MLF softens sharp acidity and adds the signature creamy, buttery texture of rich Chardonnay.')
  ),
  Q('b3-lees-contact', 'basics',
    T('酒单介绍某款干白或香槟经过“酒泥陈酿（Sur Lie / Lees Ageing）”，这会给酒带来什么质感与风味？', '酒單介紹某款乾白或香檳經過「酒泥陳釀（Sur Lie / Lees Ageing）」，這會給酒帶來什麼質感與風味？', 'What texture and flavours does lees ageing (Sur Lie) contribute to white or sparkling wine?'),
    [
      T("增加圆润质感与酵母面包香", "增加圓潤質感與酵母麵包香", "Rounder texture and bready notes"),
      T("更尖锐的生青辣椒味", "更尖銳的生青辣椒味", "Sharper bitterness and green pepper"),
      T("让甜度大幅升高变成甜酒", "讓甜度大幅升高變成甜酒", "Much higher sugar and sweet flavours"),
      T("大幅增加单宁干涩感", "大幅增加單寧乾澀感", "Increased tannin and drying grip")
    ], 0,
    T('酒泥是发酵后沉底的失活酵母细胞，长时间接触自溶后能极大丰富酒液质地与烘烤复杂度。', '酒泥是發酵後沉底的失活酵母細胞，長時間接觸自溶後能極大豐富酒液質地與烘烤複雜度。', 'Dead yeast cells break down during lees contact, enriching palate texture and toasty complexity.')
  ),
  Q('b3-abv-normal', 'basics',
    T('绝大多数常规静止干红与干白葡萄酒（非加强酒、非低度甜起泡）的酒精度通常落在什么范围？', '絕大多數常規靜止乾紅與乾白葡萄酒（非加強酒、非低度甜氣泡）的酒精度通常落在什麼範圍？', 'What is the typical alcohol (ABV) range for most dry still table wines?'),
    [
      T("11.5%–14.5% vol", "11.5%–14.5% vol", "11.5%–14.5% vol"),
      T("3% – 5% vol", "3% – 5% vol", "3% – 5% ABV"),
      T("22% – 30% vol", "22% – 30% vol", "22% – 30% ABV"),
      T("38% – 45% vol", "38% – 45% vol", "38% – 45% ABV")
    ], 0,
    T('普通静止酒多在 11.5%–14.5%；波特/雪莉等加强酒在 15%–22%；Moscato d’Asti 约 5%–5.5%。', '普通靜止酒多在 11.5%–14.5%；波特/雪莉等加強酒在 15%–22%；Moscato d’Asti 約 5%–5.5%。', 'Still wines usually sit at 11.5–14.5% ABV; fortified wines reach 15–22% and Moscato d’Asti is ~5.5%.')
  ),
  Q('b3-fortified-def', 'basics',
    T('波特（Port）、雪莉（Sherry）与马德拉（Madeira）统称为“加强酒（Fortified Wine）”，其共同工艺是？', '波特（Port）、雪莉（Sherry）與馬德拉（Madeira）統稱為「加強酒（Fortified Wine）」，其共同工藝是？', 'What defining winemaking step unites fortified wines like Port, Sherry, and Madeira?'),
    [
      T("加入葡萄烈酒提高酒精度", "加入葡萄烈酒提高酒精度", "Adding grape spirit to increase alcohol"),
      T("在瓶中二次发酵产生高压气泡", "在瓶中二次發酵產生高壓氣泡", "Secondary bottle fermentation for bubbles"),
      T("把酒液蒸馏提纯到 40% 以上", "把酒液蒸餾提純到 40% 以上", "Distilling wine above 40% ABV"),
      T("只用冰冻葡萄酿造且不加任何酒精", "只用冰凍葡萄釀造且不加任何酒精", "Pressing frozen grapes with no spirit added")
    ], 0,
    T('发酵中途加烈酒会杀死酵母保留大量天然糖（如波特）；发酵完全后再加烈酒则可成干型加强酒（如 Fino 雪莉）。', '發酵中途加烈酒會殺死酵母保留大量天然糖（如波特）；發酵完全後再加烈酒則可成乾型加強酒（如 Fino 雪莉）。', 'Fortifying mid-fermentation preserves natural sweetness (Port); fortifying after fermentation yields dry styles (Fino Sherry).')
  ),
  Q('b3-ice-bucket', 'basics',
    T('想在餐厅或家中用冰桶把一瓶常温白葡萄酒或香槟快速冰镇到位，冰桶里应该怎么放？', '想在餐廳或家中用冰桶把一瓶常溫白葡萄酒或香檳快速冰鎮到位，冰桶裡應該怎麼放？', 'What is the fastest, proper way to chill a bottle of white wine or Champagne in an ice bucket?'),
    [
      T("冰块和冷水混合，包裹瓶身", "冰塊和冷水混合，包裹瓶身", "An ice-and-cold-water mixture"),
      T("只装满干冰块，一滴水都不加", "只裝滿乾冰塊，一滴水都不加", "Only dry ice cubes with no water"),
      T("只倒自来水不加冰", "只倒自來水不加冰", "Only unchilled tap water with no ice"),
      T("把冰块直接丢进香槟杯里", "把冰塊直接丟進香檳杯裡", "Ice cubes placed directly in the glass")
    ], 0,
    T('纯冰块间全是空气缝隙导热很慢；冰水混合物能紧贴瓶壁，15–20 分钟即可冰透一瓶香槟。', '純冰塊間全是空氣縫隙導熱很慢；冰水混合物能緊貼瓶壁，15–20 分鐘即可冰透一瓶香檳。', 'Air pockets between dry ice cubes insulate the bottle; an ice-water bath chills it in 15–20 minutes.')
  ),
  Q('b3-red-too-warm', 'basics',
    T('人们常说红酒“室温饮用”，但在 26 °C 的暖气房或夏夜直接喝红酒会怎样？', '人們常說紅酒「室溫飲用」，但在 26 °C 的暖氣房或夏夜直接喝紅酒會怎樣？', 'What happens when red wine is served too warm (e.g. 25–26 °C) instead of cellar temperature?'),
    [
      T("酒精热感更明显，口感易失衡", "酒精熱感更明顯，口感易失衡", "Hotter alcohol, poorer balance"),
      T("酸度会变得无比爽脆", "酸度會變得無比爽脆", "Sharper, fresher and livelier acidity"),
      T("单宁会完全消失不见", "單寧會完全消失不見", "Complete disappearance of all tannin"),
      T("红酒越热香气越纯净优雅", "紅酒越熱香氣越純淨優雅", "Greater purity and elegance with heat")
    ], 0,
    T('“室温”源自古代欧洲无暖气的城堡室温（约 16–18 °C），夏天喝红酒放冰箱冰 15 分钟体验立刻提升。', '「室溫」源自古代歐洲無暖氣的城堡室溫（約 16–18 °C），夏天喝紅酒放雪櫃冰 15 分鐘體驗立刻提升。', 'Traditional “room temperature” meant 16–18 °C in an unheated stone château, not a modern heated room.')
  ),
  Q('b3-white-too-cold', 'basics',
    T('如果把一瓶顶级勃艮第默尔索或蒙哈榭干白冰到接近 0 °C 才倒出来喝，会发生什么？', '如果把一瓶頂級勃艮第默爾索或蒙哈榭乾白冰到接近 0 °C 才倒出來喝，會發生什麼？', 'What happens if a fine oaked white Burgundy is served ice-cold near 0–2 °C?'),
    [
      T("香气受抑制，层次难以展开", "香氣受抑制，層次難以展開", "Muted aromas and complexity"),
      T("橡木桶与坚果香会爆发十倍", "橡木桶與堅果香會爆發十倍", "Oak aromas become ten times stronger"),
      T("酒精度会立刻升高", "酒精度會立刻升高", "Alcohol content immediately rises"),
      T("顶级干白越接近结冰越好喝", "頂級乾白越接近結冰越好喝", "Quality always improves near freezing")
    ], 0,
    T('越轻盈清爽的白酒与起泡酒越适合低温（6–9 °C）；越复杂饱满的顶级干白（如默尔索）越适合稍高温度（10–13 °C）。', '越輕盈清爽的白酒與氣泡酒越適合低溫（6–9 °C）；越複雜飽滿的頂級乾白（如默爾索）越適合稍高溫度（10–13 °C）。', 'Crisp whites shine at 6–9 °C, while complex full-bodied whites open up best at 10–13 °C.')
  ),
  Q('b3-somm-taste-step', 'basics',
    T('在西餐厅点了一整瓶酒，侍酒师先倒一小口给你“试酒”，这一步真正的目的是什么？', '在西餐廳點了一整瓶酒，侍酒師先倒一小口給你「試酒」，這一步真正的目的是什麼？', 'When a sommelier pours a small taste at the table after opening your bottle, what are you checking?'),
    [
      T("确认是否有木塞味或氧化缺陷", "確認是否有木塞味或氧化缺陷", "Checking for cork taint or oxidation faults"),
      T("如果不喜欢自己点的品种可以免费换另一款", "如果不喜歡自己點的品種可以免費換另一款", "Deciding if you fancy switching to a different grape"),
      T("检查侍酒师倒酒技术好不好", "檢查侍酒師倒酒技術好不好", "Grading the sommelier’s pouring speed"),
      T("把第一口酒里的沉淀喝完", "把第一口酒裡的沉澱喝完", "Drinking away the sediment first")
    ], 0,
    T('试酒核心是“验货防坏酒”；确认无缺陷后只需点头或微笑示意即可，若闻到湿纸板霉味则可礼貌要求更换。', '試酒核心是「驗貨防壞酒」；確認無缺陷後只需點頭或微笑示意即可，若聞到濕紙板霉味則可禮貌要求更換。', 'The table taste verifies the wine is fault-free, not whether you change your mind on style.')
  ),
  Q('b3-sniff-cork', 'basics',
    T('侍酒师开瓶后把软木塞放在桌边小碟上，最合理的检查方式是？', '侍酒師開瓶後把軟木塞放在桌邊小碟上，最合理的檢查方式是？', 'When the sommelier places the extracted cork on the table, what is the sensible way to inspect it?'),
    [
      T("看塞况，再判断杯中酒", "看塞況，再判斷杯中酒", "Inspect cork, then taste wine"),
      T("用牙齿咬软木塞来尝味", "用牙齒咬軟木塞來嘗味", "Bite into the cork to assess flavour"),
      T("把塞子放回酒杯里泡香", "把塞子放回酒杯里泡香", "Place the cork in the glass to infuse"),
      T("只闻塞子即可确定酒况", "只聞塞子即可確定酒況", "Judge wine solely by smelling the cork")
    ], 0,
    T('木塞本身总带有木头与湿酒气味，看保存状态即可，真正准确的判断永远来自杯中酒液。', '木塞本身總帶有木頭與濕酒氣味，看保存狀態即可，真正準確的判斷永遠來自杯中酒液。', 'Cork condition offers a storage clue, but only nosing and tasting the wine confirms soundness.')
  ),
  Q('b3-half-bottle', 'basics',
    T('甜酒（如苏玳滴金、冰酒、贵腐）和高端餐厅酒单上常见 375 ml 的酒瓶，它通常被称作？', '甜酒（如蘇玳滴金、冰酒、貴腐）和高端餐廳酒單上常見 375 ml 的酒瓶，它通常被稱作？', 'What is a 375 ml wine bottle (commonly used for dessert wines and solo pours) called?'),
    [
      T("半瓶装", "半瓶裝", "Half bottle"),
      T("马格南", "馬格南", "Magnum bottle"),
      T("双倍标准瓶", "雙倍標準瓶", "Double Magnum"),
      T("帝王瓶", "帝王瓶", "Imperial bottle")
    ], 0,
    T('甜酒餐后每人喝 60–90 ml 即可，375 ml 半瓶装正好够三四人分饮，也不浪费。', '甜酒餐後每人喝 60–90 ml 即可，375 ml 半瓶裝正好夠三四人分飲，也不浪費。', 'A 375 ml half-bottle is ideal for rich dessert wines served in smaller pours.')
  ),
  Q('b3-punt', 'basics',
    T('很多人觉得葡萄酒瓶底的凹槽（Punt）越深酒就越贵、越好喝，这种说法对吗？', '很多人覺得葡萄酒瓶底的凹槽（Punt）越深酒就越貴、越好喝，這種說法對嗎？', 'Does a deeper indentation (punt) at the bottom of a wine bottle guarantee higher wine quality?'),
    [
      T("不对，凹槽深浅不能判断品质", "不對，凹槽深淺不能判斷品質", "No, depth does not prove quality"),
      T("完全正确，凹槽越深代表陈年越久", "完全正確，凹槽越深代表陳年越久", "Yes, deeper means older and better"),
      T("凹槽是用来装多出来的酒精的", "凹槽是用來裝多出來的酒精的", "The hollow stores extra alcohol"),
      T("所有顶级名庄酒瓶底都必须是平的", "所有頂級名莊酒瓶底都必須是平的", "Top wines must have flat-bottomed bottles")
    ], 0,
    T('顶级名酒如 Cristal 水晶香槟甚至是平底瓶，而很多廉价酒也可能刻意用重瓶深凹槽，绝不能靠瓶底判断好坏。', '頂級名酒如 Cristal 水晶香檳甚至是平底瓶，而很多廉價酒也可能刻意用重瓶深凹槽，絕不能靠瓶底判斷好壞。', 'Icons like Cristal use flat bottoms while inexpensive wines may use heavy bottles — punt depth is no quality gauge.')
  ),
  Q('b3-tartrate-crystals', 'basics',
    T('冰镇过的优质干白葡萄酒瓶底或软木塞底部偶尔出现晶莹剔透的“小玻璃渣”状晶体，它是什么？', '冰鎮過的優質乾白葡萄酒瓶底或軟木塞底部偶爾出現晶瑩剔透的「小玻璃渣」狀晶體，它是什麼？', 'What are the tiny, harmless clear crystals occasionally found on the cork or bottom of chilled white wines?'),
    [
      T("天然无害的酒石酸盐结晶", "天然無害的酒石酸鹽結晶", "Natural tartrate crystals"),
      T("酒瓶破碎掉进去的玻璃渣", "酒瓶破碎掉進去的玻璃渣", "Glass broken during bottling"),
      T("非法添加的工业白砂糖", "非法添加的工業白砂糖", "Illegally added refined sugar"),
      T("酒已经发霉变质的毒物", "酒已經發霉變質的毒物", "Toxic mould inside the bottle")
    ], 0,
    T('酒石酸是葡萄天然果酸，低温下自然析出结晶，欧洲藏家甚至亲切地称它为“酒钻”。', '酒石酸是葡萄天然果酸，低溫下自然析出結晶，歐洲藏家甚至親切地稱它為「酒鑽」。', 'Tartrates crystallise naturally when minimally processed wines are chilled.')
  ),
  Q('b3-light-strike', 'basics',
    T('透明玻璃瓶装的香槟或桃红（如 Cristal、普罗旺斯桃红）长期暴晒在强紫外线或射灯下容易产生哪种缺陷？', '透明玻璃瓶裝的香檳或桃紅（如 Cristal、普羅旺斯桃紅）長期暴曬在強紫外線或射燈下容易產生哪種缺陷？', 'What wine fault can develop when clear-bottle Champagnes or rosés are exposed to bright sunlight or UV lamps?'),
    [
      T("光击味，类似煮卷心菜", "光擊味，類似煮捲心菜", "Cabbage-like lightstrike"),
      T("果香变得更加甜美浓郁", "果香變得更加甜美濃郁", "A sweeter, more concentrated flavour"),
      T("气泡变得更加细密持久", "氣泡變得更加細密持久", "Finer bubbles that last much longer"),
      T("酒精度数自然降低一半", "酒精度數自然降低一半", "Loss of half the original alcohol")
    ], 0,
    T('这就是为什么 Cristal 透明瓶外常包着抗紫外线玻璃纸，且专业酒窖一律避光储存。', '這就是為什麼 Cristal 透明瓶外常包著抗紫外線玻璃紙，且專業酒窖一律避光儲存。', 'UV light triggers riboflavin reactions (lightstrike), which is why clear bottles need dark storage or UV wrap.')
  ),
  Q('b3-single-vs-blend', 'basics',
    T('单一品种葡萄酒（如 100% 黑皮诺）与多品种混酿（如波尔多混酿）相比，哪一种品质更高？', '單一品種葡萄酒（如 100% 黑皮諾）與多品種混釀（如波爾多混釀）相比，哪一種品質更高？', 'Between single-varietal wines (like Burgundy Pinot Noir) and blends (like Bordeaux), which is inherently higher quality?'),
    [
      T("没有必然高低，两者都可优质", "沒有必然高低，兩者都可優質", "Neither is inherently better"),
      T("单一品种一定比混酿高级", "單一品種一定比混釀高級", "Single varieties are always superior"),
      T("混酿都是为了掩盖劣质葡萄", "混釀都是為了掩蓋劣質葡萄", "Blends merely hide inferior grapes"),
      T("只有旧世界可以做混酿", "只有舊世界可以做混釀", "Only Old World producers may blend")
    ], 0,
    T('拉菲、库克香槟、教皇新堡都是伟大混酿，罗曼尼康帝、巴罗洛、拉图夏布利则是单一品种典范。', '拉菲、庫克香檳、教皇新堡都是偉大混釀，羅曼尼康帝、巴羅洛、夏布利則是單一品種典範。', 'Lafite and Krug are legendary blends; DRC and Barolo are iconic single-varietals.')
  ),
  Q('b3-terroir-slope', 'basics',
    T('在北半球冷凉产区（如勃艮第、摩泽尔、香槟），顶级葡萄园为什么往往选在朝南或朝东南的坡地上？', '在北半球冷涼產區（如勃艮第、摩澤爾、香檳），頂級葡萄園為什麼往往選在朝南或朝東南的坡地上？', 'In cool Northern Hemisphere regions like Burgundy or Mosel, why are top vineyards planted on south/southeast-facing slopes?'),
    [
      T("增加日照，并改善排水条件", "增加日照，並改善排水條件", "Better sunlight and drainage"),
      T("只是为了方便游客拍照好看", "只是為了方便遊客拍照好看", "Better scenery for tourists"),
      T("朝北背阴处太热了", "朝北背陰處太熱了", "Avoiding hot north-facing slopes"),
      T("坡地更容易积水淹没葡萄根", "坡地更容易積水淹沒葡萄根", "Collecting water around vine roots")
    ], 0,
    T('朝向（Aspect）与坡度是风土的核心细节，多那一点光照与排水就能造就特级园与大区酒的天壤之别。', '朝向（Aspect）與坡度是風土的核心細節，多那一點光照與排水就能造就特級園與大區酒的天壤之別。', 'Slope angle and aspect maximise sun capture and drainage in cool climates.')
  ),
  Q('b3-altitude-effect', 'basics',
    T('阿根廷门多萨与中国宁夏、香格里拉地处阳光炽烈地区，却能酿出高酸平衡的名酒，最关键的自然因素是？', '阿根廷門多薩與中國寧夏、香格里拉地處陽光熾烈地區，卻能釀出高酸平衡的名酒，最關鍵的自然因素是？', 'How do sunny regions like Mendoza (Argentina) or Shangri-La (China) preserve crisp acidity and elegance?'),
    [
      T("高海拔与昼夜温差保留酸度", "高海拔與晝夜溫差保留酸度", "Altitude and cooler nights"),
      T("当地全年终日下雨没有太阳", "當地全年終日下雨沒有太陽", "Continuous rain throughout the year"),
      T("葡萄树全部种在室内空调房里", "葡萄樹全部種在室內冷氣房裡", "Air-conditioned indoor growing rooms"),
      T("在酿酒时往桶里大量加冰块", "在釀酒時往桶裡大量加冰塊", "Ice cubes added during fermentation")
    ], 0,
    T('海拔每升高 100 米气温约下降 0.6 °C，高海拔与大昼夜温差是温暖地带酿出优雅好酒的秘密武器。', '海拔每升高 100 米氣溫約下降 0.6 °C，高海拔與大晝夜溫差是溫暖地帶釀出優雅好酒的秘密武器。', 'Temperature drops with elevation, giving warm sunny regions cool nights that lock in vibrant acidity.')
  ),
  Q('b3-ocean-breeze', 'basics',
    T('智利海岸、南非沃克湾、加州索诺玛海岸和玛格丽特河能酿出清冽高级的黑皮诺与霞多丽，主要受益于？', '智利海岸、南非沃克灣、加州索諾瑪海岸和瑪格麗特河能釀出清冽高級的黑皮諾與霞多麗，主要受益於？', 'What natural cooling influence allows coastal California, Chile, South Africa, and Margaret River to grow crisp Pinot Noir and Chardonnay?'),
    [
      T("海风和晨雾起到降温作用", "海風和晨霧起到降溫作用", "Cooling sea breezes and fog"),
      T("沙漠吹来的热干风", "沙漠吹來的熱乾風", "Very hot, dry winds from the desert"),
      T("海滩上的海水直接灌溉葡萄园", "海灘上的海水直接灌溉葡萄園", "Direct irrigation using salty seawater"),
      T("这些产区全都在北极圈内", "這些產區全都在北極圈內", "All sites lie within the Arctic Circle")
    ], 0,
    T('洪堡寒流、本格拉寒流、加利福尼亚寒流像天然空调，让低纬度海岸也能酿出精致高酸的葡萄酒。', '洪堡寒流、本格拉寒流、加利福尼亞寒流像天然冷氣，讓低緯度海岸也能釀出精緻高酸的葡萄酒。', 'Cold ocean currents act as natural air conditioning along sunny coastlines.')
  ),
  Q('b3-yield-quality', 'basics',
    T('顶级名庄为什么常在夏季故意剪掉一部分未成熟的葡萄串（疏果 / Green Harvest）来控制低产量？', '頂級名莊為什麼常在夏季故意剪掉一部分未成熟的葡萄串（疏果 / Green Harvest）來控制低產量？', 'Why do top estates often remove excess grape bunches in summer (green harvesting) to limit yields?'),
    [
      T("将资源集中于留下的果实", "將資源集中於留下的果實", "Resources for remaining fruit"),
      T("因为果农采摘人手不够", "因為果農採摘人手不夠", "Insufficient workers for the harvest"),
      T("为了让酒液颜色变得像水一样淡", "為了讓酒液顏色變得像水一樣淡", "Making wine thinner and paler"),
      T("法律规定每棵树只能留一串葡萄", "法律規定每棵樹只能留一串葡萄", "A legal one-bunch-per-vine limit")
    ], 0,
    T('合理控产有助于提高酚类成熟度与风味集中度，是精品名庄区别于大宗工业酒的关键投入之一。', '合理控產有助於提高酚類成熟度與風味集中度，是精品名莊區別於大宗工業酒的關鍵投入之一。', 'Controlling yields focuses flavour, ripeness, and concentration in the remaining fruit.')
  ),
  Q('b3-organic-wine', 'basics',
    T('酒单上标注“有机种植（Organic）”的葡萄酒，在葡萄园管理上的核心要求是？', '酒單上標註「有機種植（Organic）」的葡萄酒，在葡萄園管理上的核心要求是？', 'What is the core vineyard principle of certified organic winegrowing?'),
    [
      T("限制合成农药、除草剂与化肥", "限制合成農藥、除草劑與化肥", "Restricting synthetic chemicals"),
      T("酿造过程中绝对不允许酵母发酵", "釀造過程中絕對不允許酵母發酵", "Prohibiting all yeast fermentation"),
      T("所有酒必须装在木桶里卖，不能装玻璃瓶", "所有酒必須裝在木桶裡賣，不能裝玻璃瓶", "Selling in barrels, never in bottles"),
      T("一定是不含酒精的葡萄汁", "一定是不含酒精的葡萄汁", "Producing exclusively alcohol-free juice")
    ], 0,
    T('有机强调葡萄园零合成化学投入；生物动力法则在有机基础上进一步引入顺应自然节律与草本制剂。', '有機強調葡萄園零合成化學投入；生物動力法則在有機基礎上進一步引入順應自然節律與草本製劑。', 'Organic viticulture avoids synthetic chemicals; biodynamics builds on organic principles with holistic preparations.')
  ),
  Q('b3-spit-tasting', 'basics',
    T('参加大型葡萄酒品鉴会（Tasting）需要连续品尝二三十款名酒，专业人士为何都会把酒吐进吐酒桶？', '參加大型葡萄酒品鑑會（Tasting）需要連續品嚐二三十款名酒，專業人士為何都會把酒吐進吐酒桶？', 'Why do professionals routinely spit wine into a spittoon during large formal tastings?'),
    [
      T("减少酒精摄入，保持感官清醒", "減少酒精攝入，保持感官清醒", "Less alcohol, clearer senses"),
      T("因为品鉴会上的酒全都是坏酒", "因為品鑑會上的酒全都是壞酒", "All the wines offered are faulty"),
      T("为了向庄主表达不满", "為了向莊主表達不滿", "A gesture of dislike to the producer"),
      T("吐酒是只有法国人才有的奇怪规矩", "吐酒是只有法國人才有的奇怪規矩", "A custom practised only in France")
    ], 0,
    T('在专业酒展与庄园品鉴中，吐酒不仅完全不失礼，反而是严谨专注品酒的标志。', '在專業酒展與莊園品鑑中，吐酒不僅完全不失禮，反而是嚴謹專注品酒的標誌。', 'Spitting at trade tastings is standard etiquette and protects palate accuracy.')
  ),
  Q('b3-breathe-glass-vs-bottle', 'basics',
    T('有人把刚开瓶的年轻红酒拔掉塞子放在桌上“瓶醒”半小时，其实效果非常有限，原因是？', '有人把剛開瓶的年輕紅酒拔掉塞子放在桌上「瓶醒」半小時，其實效果非常有限，原因是？', 'Why does simply uncorking a bottle and leaving it upright on the table aerate young red wine very slowly?'),
    [
      T("瓶颈小，酒液接触空气面积少", "瓶頸小，酒液接觸空氣面積少", "The narrow neck limits contact with air"),
      T("因为拔掉塞子氧气会完全排斥酒精", "因為拔掉塞子氧氣會完全排斥酒精", "Oxygen cannot enter an open bottleneck"),
      T("红酒永远不需要接触空气", "紅酒永遠不需要接觸空氣", "Red wine never benefits from air"),
      T("瓶颈会让酒立刻变成醋", "瓶頸會讓酒立刻變成醋", "It instantly turns to vinegar")
    ], 0,
    T('想快速柔化年轻单宁、打开封闭香气，倒入宽肚醒酒器或先倒进大酒杯摇杯醒酒效率高得多。', '想快速柔化年輕單寧、打開封閉香氣，倒入寬肚醒酒器或先倒進大酒杯搖杯醒酒效率高得多。', 'Pouring into a wide decanter or swirling in a large glass provides real oxygen contact.')
  ),
  Q('b3-old-wine-decant', 'basics',
    T('面对一瓶珍藏了 30 年的老波尔多或老勃艮第，使用醒酒器时要格外注意什么？', '面對一瓶珍藏了 30 年的老波爾多或老勃艮第，使用醒酒器時要格外注意什麼？', 'What should you be careful about when decanting a delicate 30-year-old Bordeaux or Burgundy?'),
    [
      T("轻柔去沉淀，避免长时间透气", "輕柔去沈澱，避免長時間透氣", "Gently remove sediment and limit air exposure"),
      T("必须用力摇晃瓶子把沉淀摇匀", "必須用力搖晃瓶子把沉澱搖勻", "Shake vigorously to mix the sediment"),
      T("一定要提前醒足 12 小时再喝", "一定要提前醒足 12 小時再喝", "Always aerate for at least 12 hours"),
      T("老酒不能用玻璃杯喝", "老酒不能用玻璃杯喝", "Old wines cannot be poured into glass")
    ], 0,
    T('年轻强劲红酒醒酒重在“透气柔化”，数十年老酒醒酒则重在“滤渣保鲜”，通常临喝前轻柔过醒即可。', '年輕強勁紅酒醒酒重在「透氣柔化」，數十年老酒醒酒則重在「濾渣保鮮」，通常臨喝前輕柔過醒即可。', 'Young tannic reds want air; fragile aged reds mainly need gentle sediment separation right before serving.')
  ),
  Q('b3-color-depth', 'basics',
    T('单看酒杯里红葡萄酒的颜色深浅（例如浅宝石红的黑皮诺 vs 深紫黑的西拉/马尔贝克），主要受什么影响？', '單看酒杯裡紅葡萄酒的顏色深淺（例如淺寶石紅的黑皮諾 vs 深紫黑的西拉/馬爾貝克），主要受什麼影響？', 'What primarily determines whether a young red wine looks pale ruby (like Pinot Noir) or deep purple (like Malbec/Syrah)?'),
    [
      T("品种与浸皮萃取程度不同", "品種與浸皮萃取程度不同", "Grape variety and the extent of skin extraction"),
      T("颜色越浅说明掺的水越多", "顏色越淺說明摻的水越多", "Paler reds are diluted with water"),
      T("颜色越深酒精度一定越低", "顏色越深酒精度一定越低", "Darker colour always means lower alcohol"),
      T("颜色深浅只取决于酒杯厚度", "顏色深淺只取決於酒杯厚度", "Depends only on glass thickness")
    ], 0,
    T('黑皮诺、内比奥罗天生皮薄色浅，却是世界上最昂贵、最复杂的两大红葡萄品种。', '黑皮諾、內比奧羅天生皮薄色淺，卻是世界上最昂貴、最複雜的兩大紅葡萄品種。', 'Thin-skinned Pinot Noir and Nebbiolo pour pale yet produce some of the world’s finest reds.')
  ),
  Q('b3-off-dry-meaning', 'basics',
    T('品鉴笔记或酒单上写着 “Off-Dry / Medium-Dry（半干）”，喝起来大约是什么甜度？', '品鑑筆記或酒單上寫著「Off-Dry / Medium-Dry（半乾）」，喝起來大約是什麼甜度？', 'What does “Off-Dry” mean when describing a wine’s sweetness?'),
    [
      T("有轻微但可感知的甜味", "有輕微但可感知的甜味", "A slight but perceptible sweetness"),
      T("完全零糖、酸到发苦", "完全零糖、酸到發苦", "Bone-dry with zero sugar"),
      T("像蜂蜜糖浆一样浓稠甜腻", "像蜂蜜糖漿一樣濃稠甜膩", "Thick and syrupy like pure honey"),
      T("说明酒已经变酸坏掉了", "說明酒已經變酸壞掉了", "Indicates the wine has turned sour")
    ], 0,
    T('很多德国 Kabinett 雷司令、卢瓦尔河谷白诗南都是迷人的半干型，微甜配高酸，极受亚洲餐饮欢迎。', '很多德國 Kabinett 雷司令、盧瓦爾河谷白詩南都是迷人的半乾型，微甜配高酸，極受亞洲餐飲歡迎。', 'Off-dry German Kabinett Riesling and Vouvray pair effortlessly with spice and Asian cuisine.')
  ),
  Q('b3-minerality', 'basics',
    T('酒评家形容夏布利、桑塞尔或圣托里尼干白带有“矿物感（Minerality）”，实际品尝时最像哪种体验？', '酒評家形容夏布利、桑塞爾或聖托里尼乾白帶有「礦物感（Minerality）」，實際品嚐時最像哪種體驗？', 'When critics describe Chablis, Sancerre, or Assyrtiko as having “minerality”, what sensation are they describing?'),
    [
      T("湿石、燧石或清淡咸鲜感", "濕石、燧石或清淡咸鮮感", "Wet stone, flint or salinity"),
      T("喝起来像直接吞了一口泥巴", "喝起來像直接吞了一口泥巴", "An obvious mouthful of muddy soil"),
      T("浓郁的焦糖巧克力甜味", "濃郁的焦糖朱古力甜味", "Rich milk chocolate and caramel"),
      T("强烈的草莓果酱甜香", "強烈的士多啤梨果醬甜香", "Intense sweet strawberry-jam flavours")
    ], 0,
    T('矿物感不是葡萄根直接吸上来的石头味，而是高酸、低果甜与特定风土发酵共同营造的冷冽咸鲜感。', '礦物感不是葡萄根直接吸上來的石頭味，而是高酸、低果甜與特定風土發酵共同營造的冷冽鹹鮮感。', 'Minerality reflects crisp acidity, flinty aromatics, and savoury salinity rather than literal dissolved rock.')
  ),
  Q('b3-reduction-fault', 'basics',
    T('刚开瓶的某些优质螺旋盖白葡萄酒或勃艮第干白带有一丝火柴头或轻微硫磺味，摇杯透气几分钟后往往会？', '剛開瓶的某些優質螺旋蓋白葡萄酒或勃艮第乾白帶有一絲火柴頭或輕微硫磺味，搖杯透氣幾分鐘後往往會？', 'When a tightly sealed white wine opens with a faint struck-match (reductive) note, what usually happens after swirling with air?'),
    [
      T("轻微还原气味可能随透气减弱", "輕微還原氣味可能隨透氣減弱", "Mild smells may fade with air"),
      T("立刻变成剧毒不能喝", "立刻變成劇毒不能喝", "Wine immediately turns poisonous"),
      T("永远不会散去，必须整瓶倒掉", "永遠不會散去，必須整瓶倒掉", "Every sulphur smell lasts forever"),
      T("会立刻产生气泡变成香槟", "會立刻產生氣泡變成香檳", "Still wine becomes sparkling Champagne")
    ], 0,
    T('极轻微的“还原（Reduction）”甚至被顶级勃艮第与澳洲霞多丽视为标志性打火石魅力；只有臭鸡蛋般刺鼻不散才属缺陷。', '極輕微的「還原（Reduction）」甚至被頂級勃艮第與澳洲霞多麗視為標誌性打火石魅力；只有臭雞蛋般刺鼻不散才屬缺陷。', 'Subtle struck-match reduction is prized in top Chardonnay; only persistent rotten-egg odour is a fault.')
  ),
  Q('b3-sommelier-role', 'basics',
    T('在高端酒店餐厅点酒拿不定主意时，与侍酒师（Sommelier）沟通最有效的做法是？', '在高端酒店餐廳點酒拿不定主意時，與侍酒師（Sommelier）溝通最有效的做法是？', 'What is the most effective way to ask a sommelier for a wine recommendation at a fine restaurant?'),
    [
      T("说明预算、菜肴和风格偏好", "說明預算、菜餚和風格偏好", "Describe your budget, food and style preferences"),
      T("绝不提预算，假装自己是专家硬点最贵的", "絕不提預算，假裝自己是專家硬點最貴的", "Never mention budget and guess randomly"),
      T("只说“随便来一瓶好喝的”不给任何线索", "只說「隨便來一瓶好喝的」不給任何線索", "Say “just bring something nice” with zero context"),
      T("把酒单从第一页念到最后一页", "把酒單從第一頁唸到最後一頁", "Read the entire cellar book aloud")
    ], 0,
    T('指着酒单上符合心理价位的一两款酒说“大概这个价位、偏清爽/偏浓郁”，是既优雅又高效的业内沟通方式。', '指著酒單上符合心理價位的一兩款酒說「大概這個價位、偏清爽/偏濃郁」，是既優雅又高效的業內溝通方式。', 'Pointing to a price range on the list and sharing style preferences lets a sommelier pick a gem.')
  ),
  Q('b3-wine-glass-clean', 'basics',
    T('在家清洗高端水晶葡萄酒杯时，为什么特别要避免残留浓郁香精洗洁精？', '在家清洗高端水晶葡萄酒杯時，為什麼特別要避免殘留濃郁香精洗潔精？', 'Why should you rinse crystal wine glasses thoroughly and avoid perfumed detergent residue?'),
    [
      T("残留香精会干扰葡萄酒香气", "殘留香精會干擾葡萄酒香氣", "Perfume distorts wine aromas"),
      T("洗洁精会让水晶杯融化", "洗潔精會讓水晶杯融化", "Detergent makes crystal glass melt"),
      T("香精洗洁精能让红酒更香", "香精洗潔精能讓紅酒更香", "Soap fragrances improve wine aromas"),
      T("水晶杯只能用酒精擦不能沾水", "水晶杯只能用酒精擦不能沾水", "Crystal must never come into contact with water")
    ], 0,
    T('热水冲洗、无香洗剂彻底过清并用无绒布擦干，是让好酒与香槟气泡展现最佳状态的基本功。', '熱水沖洗、無香洗劑徹底過清並用無絨布擦乾，是讓好酒與香檳氣泡展現最佳狀態的基本功。', 'Hot water rinsing and lint-free polishing keep aromas clean and Champagne bead lively.')
  ),
  Q('b3-corkage', 'basics',
    T('在酒店或西餐厅酒单上看到 “Corkage Fee（开瓶费）”，通常指的是什么？', '在酒店或西餐廳酒單上看到「Corkage Fee（開瓶費）」，通常指的是什麼？', 'What is a “Corkage Fee” at a hotel or restaurant?'),
    [
      T("客人自带酒的侍酒服务费", "客人自帶酒的侍酒服務費", "Service for customer-supplied wine"),
      T("购买餐厅酒仍加收的拔塞费", "購買餐廳酒仍加收的拔塞費", "Extra opening fee for restaurant wine"),
      T("软木塞破损后需要付的罚款", "軟木塞破損後需要付的罰款", "A penalty for breaking a cork"),
      T("只对螺旋盖葡萄酒收取的费", "只對螺旋蓋葡萄酒收取的費", "A charge applying only to screwcap wine")
    ], 0,
    T('自带珍藏老酒赴宴前，礼貌提前致电确认开瓶费政策，且尽量不带餐厅酒单上已有的同款酒。', '自帶珍藏老酒赴宴前，禮貌提前致電確認開瓶費政策，且盡量不帶餐廳酒單上已有的同款酒。', 'Always check corkage policy in advance and avoid bringing a bottle already on the restaurant’s list.')
  ),
  Q('b3-vintage-variation', 'basics',
    T('为什么像勃艮第、波尔多、香槟这类冷凉或海洋性旧世界产区，“年份（Vintage）”差异比澳洲、加州南部更受藏家关注？', '為什麼像勃艮第、波爾多、香檳這類冷涼或海洋性舊世界產區，「年份（Vintage）」差異比澳洲、加州南部更受藏家關注？', 'Why does vintage variation matter more in cool or maritime regions like Bordeaux, Burgundy, and Champagne than in reliably sunny warm climates?'),
    [
      T("年际天气变化影响成熟与酸度", "年際天氣變化影響成熟與酸度", "Weather affects ripeness and acid"),
      T("因为新世界国家法律禁止标注年份", "因為新世界國家法律禁止標註年份", "New World laws forbid vintage dates"),
      T("温暖产区每年气温都在零下", "溫暖產區每年氣溫都在零下", "Warm sites stay permanently below zero"),
      T("冷凉产区每十年才采收一次", "冷涼產區每十年才採收一次", "Cool sites only harvest once per decade")
    ], 0,
    T('天气越贴近葡萄成熟临界点，好年份与凉湿年份的风格反差就越大，这也是品鉴旧世界名庄的乐趣所在。', '天氣越貼近葡萄成熟臨界點，好年份與涼濕年份的風格反差就越大，這也是品鑑舊世界名莊的樂趣所在。', 'Marginal climates amplify weather swings, making each vintage a distinct snapshot of that year.')
  ),
  Q('b3-sugar-alcohol', 'basics',
    T('在葡萄成熟过程中，越阳光充足、采收越晚的葡萄含糖量越高；如果全部发酵成干型酒，通常会怎样？', '在葡萄成熟過程中，越陽光充足、採收越晚的葡萄含糖量越高；如果全部發酵成乾型酒，通常會怎樣？', 'When sun-ripened grapes with higher sugar are fermented completely dry, what is the direct result?'),
    [
      T("酒精度通常更高，酒体较饱满", "酒精度通常更高，酒體較飽滿", "Higher alcohol, fuller body"),
      T("酒精度更低、口感更清瘦", "酒精度更低、口感更清瘦", "Lower alcohol, leaner texture"),
      T("酒液一定变成气泡酒", "酒液一定變成氣泡酒", "Automatic production of sparkling bubbles"),
      T("酸度一定会飙升到极高", "酸度一定會飆升到極高", "A very sharp increase in acidity")
    ], 0,
    T('因为酵母把糖转化成酒精——糖分越多，彻底发酵后的酒精度就越高，同时葡萄越熟天然酸度往往越低。', '因為酵母把糖轉化成酒精——糖分越多，徹底發酵後的酒精度就越高，同時葡萄越熟天然酸度往往越低。', 'More grape sugar fermented dry equals more alcohol, while ripening gradually lowers acidity.')
  ),
  Q('b3-acidity-aging', 'basics',
    T('为什么白葡萄酒（如雷司令、夏布利、苏玳甜白）虽然几乎没有单宁，顶级酒款却依然能陈年数十年？', '為什麼白葡萄酒（如雷司令、夏布利、蘇玳甜白）雖然幾乎沒有單寧，頂級酒款卻依然能陳年數十年？', 'How can great white wines like Riesling, Chablis, or Sauternes age for decades despite having almost no tannin?'),
    [
      T("高酸度与酒液结构支持陈年", "高酸度與酒液結構支持陳年", "Acidity helps support ageing"),
      T("瓶内用食用油封住酒液表面", "瓶內用食用油封住酒液表面", "Bottles are topped up with edible oil"),
      T("白葡萄酒本身永远不会氧化", "白葡萄酒本身永遠不會氧化", "White wines cannot undergo oxidation"),
      T("这些白酒酒精度均达三十度", "這些白酒酒精度均達三十度", "All such wines have thirty percent alcohol")
    ], 0,
    T('支撑葡萄酒长寿的四大防腐柱石是：高酸度、高单宁、高残糖与高酒精度；顶级白与甜酒正靠高酸高糖跨越数十年。', '支撐葡萄酒長壽的四大防腐柱石是：高酸度、高單寧、高殘糖與高酒精度；頂級白與甜酒正靠高酸高糖跨越數十年。', 'Acidity, tannin, sugar, and alcohol are wine’s four preservatives; great whites rely on vibrant acidity.')
  ),
  Q('b3-natural-wine', 'basics',
    T('在现代先锋餐厅酒单上常见 “Natural Wine（自然酒）” 或 “Skin-Contact / Orange Wine（橙酒）”，其中橙酒是如何酿造的？', '在現代先鋒餐廳酒單上常見「Natural Wine（自然酒）」或「Skin-Contact / Orange Wine（橙酒）」，其中橙酒是如何釀造的？', 'How is an “Orange Wine” (skin-contact white wine) made?'),
    [
      T("白葡萄带皮浸渍发酵", "白葡萄帶皮浸漬發酵", "White grapes fermented with skin contact"),
      T("用新鲜橘子和橙子发酵酿成", "用新鮮橘子和橙子發酵釀成", "Fermented from fresh oranges and tangerines"),
      T("把干白和橙汁按比例混合", "把乾白和橙汁按比例混合", "Blending dry white wine with orange juice"),
      T("只用橘色包装纸包裹酒瓶", "只用橘色包裝紙包裹酒瓶", "White wine wrapped in orange paper")
    ], 0,
    T('橙酒与橙子毫无关系！它是古老的格鲁吉亚陶罐与白葡萄带皮浸渍工艺，兼具白酒芳香与红酒般的微涩结构。', '橙酒與橙子毫無關係！它是古老的格魯吉亞陶罐與白葡萄帶皮浸漬工藝，兼具白酒芳香與紅酒般的微澀結構。', 'Orange wine uses no citrus — it is white grapes fermented on their skins for colour and gentle grip.')
  ),
  Q('b3-pairing-salt-acid', 'basics',
    T('基础餐酒互动原理中，食物里的哪两种常见味道最“友好”，通常能让搭配的葡萄酒喝起来更柔顺、果香更饱满？', '基礎餐酒互動原理中，食物裡的哪兩種常見味道最「友好」，通常能讓搭配的葡萄酒喝起來更柔順、果香更飽滿？', 'Which two food taste elements are the most wine-friendly, making wines taste smoother and fruitier?'),
    [
      T("咸味与酸味", "咸味與酸味", "Saltiness and acidity"),
      T("极高甜度与强烈苦味", "極高甜度與強烈苦味", "Sweetness and bitterness"),
      T("重辣与极浓鲜味", "重辣與極濃鮮味", "Chilli heat and unsalted umami"),
      T("滚烫温度与焦糊苦味", "滾燙溫度與焦糊苦味", "Scalding heat and burnt flavours")
    ], 0,
    T('食物中的盐与酸会降低酒的涩感与尖酸感，让果味更突出；相反，食物过甜或无盐高鲜容易让干型酒显得又酸又涩。', '食物中的鹽與酸會降低酒的澀感與尖酸感，讓果味更突出；相反，食物過甜或無鹽高鮮容易讓乾型酒顯得又酸又澀。', 'Salt and acid in food soften tannins and lift fruit; excess sweetness or unsalted umami makes dry wine taste harsher.')
  ),

  /* ── 第二批扩充：香槟与起泡酒 (sparkling +12 → 共 32 题) ── */
  Q('s3-dosage', 'sparkling',
    T('香槟除渣后、封最终软木塞前，往瓶中补充少量基酒与蔗糖液以微调最终甜度与平衡的工序叫什么？', '香檳除渣後、封最終軟木塞前，往瓶中補充少量基酒與蔗糖液以微調最終甜度與平衡的工序叫什麼？', 'What is the final splash of wine (and optional sugar) added to Champagne after disgorgement to balance style?'),
    [
      T("补液补糖", "補液補糖", "Dosage"),
      T("换桶倒罐", "換桶倒罐", "Racking"),
      T("葡萄压榨", "葡萄壓榨", "Pressing"),
      T("澄清下胶", "澄清下膠", "Fining")
    ], 0,
    T('补糖量直接决定了一瓶香槟属于 Brut Nature（0–3 g/L）、Extra Brut、Brut 还是 Demi-Sec。', '補糖量直接決定了一瓶香檳屬於 Brut Nature（0–3 g/L）、Extra Brut、Brut 還是 Demi-Sec。', 'The dosage level sets whether Champagne finishes Brut Nature, Extra Brut, Brut, or Demi-Sec.')
  ),
  Q('s3-pressure', 'sparkling',
    T('一瓶标准香槟瓶内的气压大约达到多少个大气压（约相当于汽车轮胎的两三倍）？', '一瓶標準香檳瓶內的氣壓大約達到多少個大氣壓（約相當於汽車輪胎的兩三倍）？', 'Roughly how much pressure sits inside a standard bottle of Champagne?'),
    [
      T("约 5–6 个大气压", "約 5–6 個大氣壓", "Around 5–6 atmospheres"),
      T("不到 0.5 个大气压", "不到 0.5 個大氣壓", "Less than 0.5 atmospheres"),
      T("刚好 1 个大气压与空气相同", "剛好 1 個大氣壓與空氣相同", "Exactly 1 atmosphere"),
      T("约 50 个大气压", "約 50 個大氣壓", "Around 50 atmospheres")
    ], 0,
    T('正因高达 5–6 bar 气压，香槟必须使用加厚玻璃瓶与铁丝网套（Muselet），开瓶时绝不可将瓶口对准人。', '正因高達 5–6 bar 氣壓，香檳必須使用加厚玻璃瓶與鐵絲網套（Muselet），開瓶時絕不可將瓶口對準人。', '5–6 bar pressure demands heavy glass and a wire cage; always point the cork away from guests.')
  ),
  Q('s3-nv-aging', 'sparkling',
    T('按照法国香槟 AOC 法规，无年份香槟（NV）与年份香槟（Vintage）至少需要在瓶中带酒泥陈年多久才能上市？', '按照法國香檳 AOC 法規，無年份香檳（NV）與年份香檳（Vintage）至少需要在瓶中帶酒泥陳年多久才能上市？', 'What are the legal minimum ageing periods for Non-Vintage (NV) and Vintage Champagne?'),
    [
      T("无年份总计15个月，年份36个月", "無年份總計15個月，年份36個月", "NV: 15 months; vintage: 36 months"),
      T("无年份 1 周，年份香槟 1 个月", "無年份 1 週，年份香檳 1 個月", "NV: 1 week; vintage: 1 month"),
      T("法规对陈年时间没有任何要求", "法規對陳年時間沒有任何要求", "Neither category has an ageing minimum"),
      T("所有香槟必须陈年满 20 年", "所有香檳必須陳年滿 20 年", "Every Champagne needs twenty years")
    ], 0,
    T('顶级名庄如 Krug、Dom Pérignon、Salon 往往带酒泥陈年 7 至 10 年以上，造就无与伦比的丝绒气泡与复杂烘烤香。', '頂級名莊如 Krug、Dom Pérignon、Salon 往往帶酒泥陳年 7 至 10 年以上，造就無與倫比的絲絨氣泡與複雜烘烤香。', 'Houses like Krug and Dom Pérignon routinely age 7–10+ years on lees, far beyond the legal floor.')
  ),
  Q('s3-trentodoc', 'sparkling',
    T('在意大利阿尔卑斯山脚的特伦托产区，由 Ferrari 酒庄带火、采用传统瓶中二次发酵的知名起泡酒体系叫？', '在意大利阿爾卑斯山腳的特倫托產區，由 Ferrari 酒莊帶火、採用傳統瓶中二次發酵的知名氣泡酒體系叫？', 'Which Alpine Italian traditional-method sparkling appellation is championed by Ferrari?'),
    [
      T("Trentodoc", "Trentodoc", "Trentodoc"),
      T("Asti Spumante", "Asti Spumante", "Asti Spumante"),
      T("Lambrusco", "Lambrusco", "Lambrusco"),
      T("Barolo Chinato", "Barolo Chinato", "Barolo Chinato")
    ], 0,
    T('意大利传统法起泡酒两大名片便是伦巴第的 Franciacorta 与高山冷凉的 Trentodoc。', '意大利傳統法氣泡酒兩大名片便是倫巴第的 Franciacorta 與高山冷涼的 Trentodoc。', 'Franciacorta and mountain-grown Trentodoc are Italy’s twin benchmarks for traditional-method sparkling.')
  ),
  Q('s3-corpinnat', 'sparkling',
    T('在西班牙精品酒单上看到 Gramona、Recaredo 等顶级起泡酒不再标 Cava，而改标 “Corpinnat”，说明它们主打什么？', '在西班牙精品酒單上看到 Gramona、Recaredo 等頂級氣泡酒不再標 Cava，而改標「Corpinnat」，說明它們主打什麼？', 'What does “Corpinnat” on top Spanish sparkling wines like Gramona signify?'),
    [
      T("佩内德斯有机葡萄的传统法起泡酒", "佩內德斯有機葡萄的傳統法起泡酒", "Organic Penedès, traditional method"),
      T("加入碳酸氢钠人工打气的起泡酒", "加入碳酸氫鈉人工打氣的氣泡酒", "Artificial carbonation with added gas"),
      T("高甜度低度水果起泡酒", "高甜度低度水果氣泡酒", "Low-alcohol, sweet fruit-flavoured fizz"),
      T("只用罐中法发酵一周的快消酒", "只用罐中法發酵一週的快消酒", "Fast tank fermentation lasting one week")
    ], 0,
    T('Corpinnat 由西班牙最严苛的精品起泡酒庄联合创立，最低瓶陈 18 个月起，品质直追顶级香槟。', 'Corpinnat 由西班牙最嚴苛的精品氣泡酒莊聯合創立，最低瓶陳 18 個月起，品質直追頂級香檳。', 'Corpinnat sets strict organic, hand-harvest, and extended lees-ageing standards in Penedès.')
  ),
  Q('s3-cote-des-blancs', 'sparkling',
    T('香槟产区内以纯白垩土闻名、孕育出 Salon、Taittinger Comtes、Pierre Péters 等传奇白中白的黄金子产区是？', '香檳產區內以純白堊土聞名、孕育出 Salon、Taittinger Comtes、Pierre Péters 等傳奇白中白的黃金子產區是？', 'Which chalk-rich Champagne sub-region is the spiritual home of grand Blanc de Blancs like Salon and Pierre Péters?'),
    [
      T("白丘产区", "白丘產區", "Côte des Blancs"),
      T("马恩河谷", "馬恩河谷", "Vallée de la Marne"),
      T("兰斯山产区", "蘭斯山產區", "Montagne de Reims"),
      T("巴尔丘产区", "巴爾丘產區", "Côte des Bar")
    ], 0,
    T('白丘的 Le Mesnil-sur-Oger、Avize、Cramant 等特级村几乎全种霞多丽，出产世上最清冽细致的白中白。', '白丘的 Le Mesnil-sur-Oger、Avize、Cramant 等特級村幾乎全種霞多麗，出產世上最清冽細緻的白中白。', 'Grand Cru villages like Le Mesnil-sur-Oger and Avize on the Côte des Blancs define Blanc de Blancs.')
  ),
  Q('s3-multi-vintage', 'sparkling',
    T('像 Krug Grande Cuvée 或 Laurent-Perrier Grand Siècle 这样混合多个年份、上百种基酒的顶级混酿被称为？', '像 Krug Grande Cuvée 或 Laurent-Perrier Grand Siècle 這樣混合多個年份、上百種基酒的頂級混釀被稱為？', 'What do houses like Krug Grande Cuvée and Laurent-Perrier Grand Siècle exemplify by blending many vintages?'),
    [
      T("多年份精选基酒的混酿", "多年份精選基酒的混釀", "Selected multi-vintage blend"),
      T("廉价库存剩酒随意混合", "廉價庫存剩酒隨意混合", "Discounted, leftover stock blended together"),
      T("尚未完成发酵的半成品", "尚未完成發酵的半成品", "A collection of unfinished base wines"),
      T("单年份单葡萄园的作品", "單年份單葡萄園的作品", "One vineyard and one harvest year")
    ], 0,
    T('库克陈酿每一版（Edition）常调配超过 120 款、横跨十余年份的基酒，展现香槟调配艺术的巅峰。', '庫克陳釀每一版（Edition）常調配超過 120 款、橫跨十餘年份的基酒，展現香檳調配藝術的巔峰。', 'Each Krug Grande Cuvée Edition blends over 120 wines from 10+ vintages.')
  ),
  Q('s3-sparkling-keep', 'sparkling',
    T('喝剩半瓶香槟想放到第二天依然有充足气泡，最管用的保存工具是？', '喝剩半瓶香檳想放到第二天依然有充足氣泡，最管用的保存工具是？', 'What actually keeps an opened bottle of Champagne fizzy until the next day?'),
    [
      T("香槟密封塞加冰箱冷藏", "香檳密封塞加冰箱冷藏", "A sparkling-wine stopper plus refrigeration"),
      T("瓶口倒插银勺并保持开口", "瓶口倒插銀勺並保持開口", "Hanging a silver spoon in the bottleneck"),
      T("用餐巾纸塞口后常温保存", "用餐巾紙塞口後常溫保存", "Stuffing a napkin in the neck at room temperature"),
      T("倒进敞口水壶后室温保存", "倒進敞口水壺後室溫保存", "Pouring it into an open pitcher")
    ], 0,
    T('“瓶口插银勺能保气泡”已被科学实验证伪；唯有密闭承压香槟塞加低温才能真正留住二氧化碳。', '「瓶口插銀勺能保氣泡」已被科學實驗證偽；唯有密閉承壓香檳塞加低溫才能真正留住二氧化碳。', 'The silver-spoon myth has been debunked — only a tight pressure stopper and cold temperature keep bubbles.')
  ),
  Q('s3-prosecco-superiore', 'sparkling',
    T('意大利普罗塞克起泡酒中，标注 “Conegliano Valdobbiadene Prosecco Superiore DOCG” 与普通 Prosecco DOC 相比意味着？', '意大利普羅塞克氣泡酒中，標註「Conegliano Valdobbiadene Prosecco Superiore DOCG」與普通 Prosecco DOC 相比意味著？', 'How does Conegliano Valdobbiadene Prosecco Superiore DOCG differ from standard Prosecco DOC?'),
    [
      T("来自核心丘陵 DOCG 产区", "來自核心丘陵 DOCG 產區", "The core hillside DOCG zone"),
      T("必须全部采用赤霞珠酿造", "必須全部採用赤霞珠釀造", "Exclusive use of Cabernet Sauvignon"),
      T("完全没有气泡的静止干红", "完全沒有氣泡的靜止乾紅", "A still red wine without any bubbles"),
      T("加烈达到百分之二十酒精", "加烈達到百分之二十酒精", "A fortified wine with twenty percent alcohol")
    ], 0,
    T('如果去意大利酒店或酒廊点 Prosecco，看到 Valdobbiadene DOCG 或 Cartizze 往往就是最精致的丘陵代表。', '如果去意大利酒店或酒廊點 Prosecco，看到 Valdobbiadene DOCG 或 Cartizze 往往就是最精緻的丘陵代表。', 'Valdobbiadene DOCG represents the classic hillside heartland of Prosecco.')
  ),
  Q('s3-lambrusco', 'sparkling',
    T('意大利艾米利亚-罗马涅产区（配帕尔马火腿与肉酱面一绝）的知名红色微起泡酒是？', '意大利艾米利亞-羅馬涅產區（配巴馬火腿與肉醬麵一絕）的知名紅色微氣泡酒是？', 'Which famous sparkling red wine from Emilia-Romagna is a classic partner for Parma ham and rich pasta?'),
    [
      T("蓝布鲁斯科", "藍布魯斯科", "Lambrusco"),
      T("夏布利", "夏布利", "Chablis"),
      T("阿玛罗尼", "阿瑪羅尼", "Amarone"),
      T("托卡伊", "托卡伊", "Tokaji")
    ], 0,
    T('优质干型（Secco）Lambrusco 冰镇后喝起来爽脆多汁、气泡解腻，和意式腌肉堪称绝配。', '優質乾型（Secco）Lambrusco 冰鎮後喝起來爽脆多汁、氣泡解膩，和意式醃肉堪稱絕配。', 'Chilled dry Lambrusco cuts right through cured meats and rich Emilia-Romagna dishes.')
  ),
  Q('s3-sect', 'sparkling',
    T('在德国或奥地利酒店早餐与酒廊常看到的传统起泡酒称谓是？', '在德國或奧地利酒店早餐與酒廊常看到的傳統氣泡酒稱謂是？', 'What is the traditional name for sparkling wine in Germany and Austria?'),
    [
      T("塞克特", "塞克特", "Sekt"),
      T("卡瓦", "卡瓦", "Cava"),
      T("阿斯蒂", "阿斯蒂", "Asti"),
      T("克雷芒", "克雷芒", "Crémant")
    ], 0,
    T('德国酒庄自酿传统法雷司令 Winzersekt 酸度明亮、柑橘与酵母交织，性价比极高。', '德國酒莊自釀傳統法雷司令 Winzersekt 酸度明亮、柑橘與酵母交織，性價比極高。', 'Traditional-method Riesling Winzersekt is one of Europe’s crispest sparkling styles.')
  ),
  Q('s3-bollinger-style', 'sparkling',
    T('在重庆康莱德、半岛等奢华酒店高频登场的堡林爵（Bollinger）香槟，其公认的标志性家族风格是？', '在重慶康萊德、半島等奢華酒店高頻登場的堡林爵（Bollinger）香檳，其公認的標誌性家族風格是？', 'What is the signature house style of Champagne Bollinger?'),
    [
      T("黑皮诺主导，饱满且有烘烤感", "黑皮諾主導，飽滿且有烘烤感", "Full-bodied, Pinot-led and toasty"),
      T("清瘦低酸、像糖水一样甜腻", "清瘦低酸、像糖水一樣甜膩", "Light-bodied, low-acid and sugary"),
      T("100% 罐中二次发酵无酵母香", "100% 罐中二次發酵無酵母香", "Tank-fermented without any lees notes"),
      T("只出产桃红不产白香槟", "只出產桃紅不產白香檳", "Exclusively rosé, with no white Champagne")
    ], 0,
    T('堡林爵与库克同属饱满有力派香槟，非常适合搭餐（烤鸡、松露、海鲜奶油菜）而不仅限于餐前开胃。', '堡林爵與庫克同屬飽滿有力派香檳，非常適合搭餐（烤雞、松露、海鮮忌廉菜）而不僅限於餐前開胃。', 'Bollinger’s Pinot-rich, oak-fermented depth makes it a classic gastronomic Champagne.')
  ),

  /* ── 第二批扩充：葡萄品种 (grapes +14 → 共 40 题) ── */
  Q('g3-viognier', 'grapes',
    T('法国北罗讷河谷孔德里约（Condrieu）以杏桃、白桃、金银花芳香和丰腴油润酒体闻名的白葡萄是？', '法國北羅訥河谷孔德里約（Condrieu）以杏桃、白桃、金銀花芳香和豐腴油潤酒體聞名的白葡萄是？', 'Which aromatic, full-bodied white grape defines Condrieu in the Northern Rhône with apricot and blossom notes?'),
    [
      T("维欧尼", "維歐尼", "Viognier"),
      T("雷司令", "雷司令", "Riesling"),
      T("灰皮诺", "灰皮諾", "Pinot Gris"),
      T("霞多丽", "霞多麗", "Chardonnay")
    ], 0,
    T('维欧尼花果香华丽奔放、酸度中低、酒体饱满，喝起来常带有丝滑油润感。', '維歐尼花果香華麗奔放、酸度中低、酒體飽滿，喝起來常帶有絲滑油潤感。', 'Viognier is prized for perfumed stone-fruit aromas and lush, oily mouthfeel.')
  ),
  Q('g3-gamay', 'grapes',
    T('法国博若莱（Beaujolais，尤其是莫尔贡 Morgon 等十个特级村）用以酿造多汁果香、低单宁易饮红酒的葡萄是？', '法國博若萊（Beaujolais，尤其是莫爾貢 Morgon 等十個特級村）用以釀造多汁果香、低單寧易飲紅酒的葡萄是？', 'Which juicy, low-tannin red grape is the sole star of Beaujolais and Crus like Morgon?'),
    [
      T("佳美", "佳美", "Gamay"),
      T("西拉", "西拉", "Syrah"),
      T("梅洛", "梅洛", "Merlot"),
      T("歌海娜", "歌海娜", "Grenache")
    ], 0,
    T('佳美酸度清新、单宁柔和、充满红莓果香，夏天稍微冰镇到 13–14 °C 饮用极为愉悦。', '佳美酸度清新、單寧柔和、充滿紅莓果香，夏天稍微冰鎮到 13–14 °C 飲用極為愉悅。', 'Gamay delivers bright red-berry fruit and soft tannin, shining lightly chilled.')
  ),
  Q('g3-zinfandel', 'grapes',
    T('美国加州以浓郁黑莓果酱、黑胡椒与甜美辛香著称的招牌红葡萄（在意大利普利亚叫 Primitivo）是？', '美國加州以濃郁黑莓果醬、黑胡椒與甜美辛香著稱的招牌紅葡萄（在意大利普利亞叫 Primitivo）是？', 'Which bold Californian red grape (known as Primitivo in southern Italy) is famed for bramble jam and spice?'),
    [
      T("仙粉黛", "仙粉黛", "Zinfandel"),
      T("黑皮诺", "黑皮諾", "Pinot Noir"),
      T("佳美娜", "佳美娜", "Carmenère"),
      T("皮诺塔吉", "皮諾塔吉", "Pinotage")
    ], 0,
    T('老藤仙粉黛浓郁热情、酒精度偏高，和美式烧烤猪肋排是经典搭配。', '老藤仙粉黛濃郁熱情、酒精度偏高，和美式燒烤豬肋排是經典搭配。', 'Old-vine Zinfandel packs ripe dark berries and spice, matching smoky barbecue effortlessly.')
  ),
  Q('g3-corvina', 'grapes',
    T('意大利威尼托瓦尔波利切拉（Valpolicella）与阿玛罗尼（Amarone）干红最核心的本土主力红葡萄是？', '意大利威尼托瓦爾波利切拉（Valpolicella）與阿瑪羅尼（Amarone）乾紅最核心的本土主力紅葡萄是？', 'What is the primary native grape behind Valpolicella and Amarone della Valpolicella?'),
    [
      T("科维纳", "科維納", "Corvina"),
      T("内比奥罗", "內比奧羅", "Nebbiolo"),
      T("皮诺塔吉", "皮諾塔吉", "Pinotage"),
      T("歌海娜", "歌海娜", "Grenache")
    ], 0,
    T('科维纳酸樱桃香气迷人、皮厚适合风干（Appassimento），是造就阿玛罗尼浓郁口感的灵魂品种。', '科維納酸車厘子香氣迷人、皮厚適合風乾（Appassimento），是造就阿瑪羅尼濃郁口感的靈魂品種。', 'Thick-skinned Corvina dries cleanly for Amarone’s signature cherry, fig, and spice depth.')
  ),
  Q('g3-nerello-mascalese', 'grapes',
    T('意大利西西里埃特纳火山（Etna Rosso）高海拔火山岩坡地上，风格神似勃艮第黑皮诺与巴罗洛的明星本土红葡萄是？', '意大利西西里埃特納火山（Etna Rosso）高海拔火山岩坡地上，風格神似勃艮第黑皮諾與巴羅洛的明星本土紅葡萄是？', 'Which elegant volcanic-slope red grape stars in Sicily’s Etna Rosso, often compared to Pinot Noir and Nebbiolo?'),
    [
      T("马斯卡斯奈莱洛", "馬斯卡斯奈萊洛", "Nerello Mascalese"),
      T("黑达沃拉", "黑達沃拉", "Nero d’Avola"),
      T("国产多瑞加", "國產多瑞加", "Touriga Nacional"),
      T("桑娇维塞", "桑嬌維塞", "Sangiovese")
    ], 0,
    T('埃特纳红酒色泽通透、自带烟熏火山灰矿感与红果花香，近年极受全球侍酒师追捧。', '埃特納紅酒色澤通透、自帶煙燻火山灰礦感與紅果花香，近年極受全球侍酒師追捧。', 'Etna Rosso’s translucent colour, red berries, and smoky volcanic tension have made it a sommelier darling.')
  ),
  Q('g3-nero-davola', 'grapes',
    T('意大利西西里岛种植最广、果味浓郁多汁、带黑李子与地中海草本风味的经典本土红葡萄是？', '意大利西西里島種植最廣、果味濃郁多汁、帶黑李子與地中海草本風味的經典本土紅葡萄是？', 'Which widely planted Sicilian native red grape is known for ripe dark plum and Mediterranean spice?'),
    [
      T("黑达沃拉", "黑達沃拉", "Nero d’Avola"),
      T("黑皮诺", "黑皮諾", "Pinot Noir"),
      T("歌海娜", "歌海娜", "Grenache"),
      T("雷司令", "雷司令", "Riesling")
    ], 0,
    T('黑达沃拉在西西里既可酿出亲切多汁的日常餐酒，也能由 Planeta 等名庄酿出结构深邃的陈年佳酿。', '黑達沃拉在西西里既可釀出親切多汁的日常餐酒，也能由 Planeta 等名莊釀出結構深邃的陳年佳釀。', 'Nero d’Avola spans approachable juicy reds to age-worthy Sicilian flagships.')
  ),
  Q('g3-moscato', 'grapes',
    T('全世界极少数喝起来真的充满“新鲜葡萄果肉、橙花、荔枝与蜜桃”香气（所谓葡萄味最像葡萄）的古老品种家族是？', '全世界極少數喝起來真的充滿「新鮮葡萄果肉、橙花、荔枝與蜜桃」香氣（所謂葡萄味最像葡萄）的古老品種家族是？', 'Which ancient aromatic grape family smells unmistakably of fresh table grapes, orange blossom, and peach?'),
    [
      T("麝香葡萄", "麝香葡萄", "Muscat"),
      T("雷司令", "雷司令", "Riesling"),
      T("霞多丽", "霞多麗", "Chardonnay"),
      T("马尔贝克", "馬爾貝克", "Malbec")
    ], 0,
    T('从意大利微起泡甜酒 Moscato d’Asti 到南非传奇甜酒 Vin de Constance，背后都是麝香葡萄的迷人花果香。', '從意大利微氣泡甜酒 Moscato d’Asti 到南非傳奇甜酒 Vin de Constance，背後都是麝香葡萄的迷人花果香。', 'From Moscato d’Asti to Vin de Constance, Muscat delivers signature grapey-floral perfume.')
  ),
  Q('g3-furmint', 'grapes',
    T('匈牙利托卡伊（Tokaji）贵腐甜白与近年爆火的矿感干白，最核心的高酸本土白葡萄品种是？', '匈牙利托卡伊（Tokaji）貴腐甜白與近年爆火的礦感乾白，最核心的高酸本土白葡萄品種是？', 'What is the high-acid native Hungarian white grape at the heart of Tokaji Aszú?'),
    [
      T("富尔民特", "富爾民特", "Furmint"),
      T("雷司令", "雷司令", "Riesling"),
      T("维欧尼", "維歐尼", "Viognier"),
      T("赛美蓉", "賽美蓉", "Sémillon")
    ], 0,
    T('富尔民特皮薄易染贵腐菌且酸度极高，让托卡伊甜酒在极高糖分下依然保持惊人清爽度。', '富爾民特皮薄易染貴腐菌且酸度極高，讓托卡伊甜酒在極高糖分下依然保持驚人清爽度。', 'Furmint’s thin skins welcome botrytis while its piercing acidity balances intense sweetness.')
  ),
  Q('g3-petit-verdot', 'grapes',
    T('在波尔多左岸经典混酿中，通常只占极小比例（1%–5%），却像“调味香料”一样贡献深邃紫黑色泽、单宁骨架与紫罗兰香的品种是？', '在波爾多左岸經典混釀中，通常只佔極小比例（1%–5%），卻像「調味香料」一樣貢獻深邃紫黑色澤、單寧骨架與紫羅蘭香的品種是？', 'Which late-ripening Bordeaux grape is used in small proportions to add deep colour, tannin, and violet spice?'),
    [
      T("小维多", "小維多", "Petit Verdot"),
      T("白诗南", "白詩南", "Chenin Blanc"),
      T("黑皮诺", "黑皮諾", "Pinot Noir"),
      T("霞多丽", "霞多麗", "Chardonnay")
    ], 0,
    T('小维多成熟极晚，在温暖年份常为玛歌、波雅克名庄锦上添花。', '小維多成熟極晚，在溫暖年份常為瑪歌、波雅克名莊錦上添花。', 'Late-ripening Petit Verdot acts like seasoning in top Left Bank Bordeaux blends.')
  ),
  Q('g3-mourvedre', 'grapes',
    T('法国普罗旺斯邦多勒（Bandol，如 Domaine Tempier）以及南罗讷 “GSM” 混酿中的 “M” 指的是哪种皮厚耐热的红葡萄？', '法國普羅旺斯邦多勒（Bandol，如 Domaine Tempier）以及南羅訥「GSM」混釀中的「M」指的是哪種皮厚耐熱的紅葡萄？', 'What does the “M” stand for in the classic Rhône and Australian GSM blend (and Bandol)?'),
    [
      T("慕合怀特", "慕合懷特", "Mourvèdre"),
      T("皮诺塔吉", "皮諾塔吉", "Pinotage"),
      T("马尔贝克", "馬爾貝克", "Malbec"),
      T("莫尼耶", "莫尼耶", "Meunier")
    ], 0,
    T('GSM 即歌海娜（Grenache）、西拉（Syrah）与慕合怀特（Mourvèdre），慕合怀特提供黑果结构与野味香料。', 'GSM 即歌海娜（Grenache）、西拉（Syrah）與慕合懷特（Mourvèdre），慕合懷特提供黑果結構與野味香料。', 'GSM blends Grenache, Syrah, and Mourvèdre — Mourvèdre adds dark grip and savoury depth.')
  ),
  Q('g3-touriga-nacional', 'grapes',
    T('葡萄牙杜罗河谷酿造顶级年份波特酒与干红最受推崇的旗舰本土红葡萄是？', '葡萄牙杜羅河谷釀造頂級年份波特酒與乾紅最受推崇的旗艦本土紅葡萄是？', 'Which prized native Portuguese red grape is the backbone of great Vintage Port and Douro reds?'),
    [
      T("国产多瑞加", "國產多瑞加", "Touriga Nacional"),
      T("赤霞珠", "赤霞珠", "Cabernet Sauvignon"),
      T("桑娇维塞", "桑嬌維塞", "Sangiovese"),
      T("品丽珠", "品麗珠", "Cabernet Franc")
    ], 0,
    T('国产多瑞加颗粒小、色泽深浓、自带黑莓与佛手柑紫罗兰花香，单宁结构极强。', '國產多瑞加顆粒小、色澤深濃、自帶黑莓與佛手柑紫羅蘭花香，單寧結構極強。', 'Touriga Nacional brings deep colour, bergamot floral perfume, and firm tannins to Port.')
  ),
  Q('g3-pinot-gris-alsace', 'grapes',
    T('基因上同源的意大利灰皮诺（Pinot Grigio）与法国阿尔萨斯灰皮诺（Pinot Gris），风格上常见什么区别？', '基因上同源的意大利灰皮諾（Pinot Grigio）與法國阿爾薩斯灰皮諾（Pinot Gris），風格上常見什麼區別？', 'How does Alsatian Pinot Gris typically differ in style from crisp northern Italian Pinot Grigio?'),
    [
      T("意大利偏轻爽，阿尔萨斯偏饱满", "意大利偏輕爽，阿爾薩斯偏飽滿", "Italian often lighter; Alsace often fuller"),
      T("一个是红酒，一个是白酒", "一個是紅酒，一個是白酒", "One is red and one is white"),
      T("意大利版全都是甜酒", "意大利版全都是甜酒", "Italian versions are always sweet"),
      T("两者喝起来完全一模一样", "兩者喝起來完全一模一樣", "Both taste completely identical")
    ], 0,
    T('同一品种在不同采收成熟度与酿法下风格迥异，这是认识品种与产区互动的绝佳案例。', '同一品種在不同採收成熟度與釀法下風格迥異，這是認識品種與產區互動的絕佳案例。', 'The same grape expresses two distinct styles depending on harvest ripeness and winemaking.')
  ),
  Q('g3-cab-vs-pinot', 'grapes',
    T('初学者逛酒单最容易记住的一对“反义词红葡萄”：赤霞珠（Cabernet Sauvignon）与黑皮诺（Pinot Noir）的核心对比是？', '初學者逛酒單最容易記住的一對「反義詞紅葡萄」：赤霞珠（Cabernet Sauvignon）與黑皮諾（Pinot Noir）的核心對比是？', 'What is the cleanest contrast between Cabernet Sauvignon and Pinot Noir for wine-list reading?'),
    [
      T("赤霞珠色深高单宁，黑皮诺偏轻柔", "赤霞珠色深高單寧，黑皮諾偏輕柔", "Cabernet: darker and more tannic; Pinot: lighter"),
      T("赤霞珠是白葡萄，黑皮诺是红葡萄", "赤霞珠是白葡萄，黑皮諾是紅葡萄", "Cabernet is white and Pinot Noir is red"),
      T("黑皮诺单宁比赤霞珠涩三倍", "黑皮諾單寧比赤霞珠澀三倍", "Pinot Noir is three times more tannic"),
      T("赤霞珠只产在冷凉气候", "赤霞珠只產在冷涼氣候", "Cabernet only grows in icy climates")
    ], 0,
    T('先锚定赤霞珠（饱满有力）和黑皮诺（轻盈优雅）这两端，再把其他红葡萄按轻重排在中间，酒单立刻一目了然。', '先錨定赤霞珠（飽滿有力）和黑皮諾（輕盈優雅）這兩端，再把其他紅葡萄按輕重排在中間，酒單立刻一目了然。', 'Anchoring Cabernet at the bold end and Pinot Noir at the delicate end makes any red list easy to navigate.')
  ),
  Q('g3-riesling-petrol', 'grapes',
    T('陈年多年的干型或半干雷司令（如德国、澳洲克莱尔谷）常会演化出一种辨识度极高的三类香气，酒评家常形容为？', '陳年多年的乾型或半乾雷司令（如德國、澳洲克萊爾谷）常會演化出一種辨識度極高的三類香氣，酒評家常形容為？', 'What unmistakable tertiary aroma often develops in mature Riesling from Germany or Australia’s Clare Valley?'),
    [
      T("汽油、煤油与蜂蜡气息", "汽油、煤油與蜂蠟氣息", "Petrol, kerosene and beeswax"),
      T("浓重生青椒味", "濃重生青椒味", "Raw, intensely green bell pepper"),
      T("浓郁黑胡椒与培根烟熏", "濃郁黑胡椒與煙肉煙燻", "Black pepper, smoke and cured bacon"),
      T("厚重牛奶巧克力味", "厚重牛奶朱古力味", "Heavy milk-chocolate and cream flavours")
    ], 0,
    T('这种微带矿感煤油与蜂蜜交织的气息源于天然芳香物质 TDN，是盲品中识别陈年雷司令的头号线索。', '這種微帶礦感煤油與蜂蜜交織的氣息源於天然芳香物質 TDN，是盲品中識別陳年雷司令的頭號線索。', 'Driven by TDN, subtle petrol with honeyed lime is aged Riesling’s classic blind-tasting signature.')
  ),

  /* ── 第二批扩充：核心产区 (regions +14 → 共 42 题) ── */
  Q('r3-saint-emilion', 'regions',
    T('波尔多右岸历史悠久、拥有独立分级制度，诞生了白马（Cheval Blanc）、欧颂（Ausone）、金钟（Angélus）等传奇名庄的产区是？', '波爾多右岸歷史悠久、擁有獨立分級制度，誕生了白馬（Cheval Blanc）、歐頌（Ausone）、金鐘（Angélus）等傳奇名莊的產區是？', 'Which historic Right Bank Bordeaux appellation is home to Cheval Blanc, Ausone, and Angélus?'),
    [
      T("圣爱美浓", "聖愛美濃", "Saint-Émilion"),
      T("圣朱利安", "聖朱利安", "Saint-Julien"),
      T("圣埃斯泰夫", "聖埃斯泰夫", "Saint-Estèphe"),
      T("佩萨克-雷奥良", "佩薩克-雷奧良", "Pessac-Léognan")
    ], 0,
    T('圣埃美隆以梅洛和品丽珠为主导，口感通常比左岸更丰润圆滑、花果香华丽。', '聖埃美隆以梅洛和品麗珠為主導，口感通常比左岸更豐潤圓滑、花果香華麗。', 'Merlot and Cabernet Franc lead in Saint-Émilion, giving plush, aromatic Right Bank reds.')
  ),
  Q('r3-left-bank-communes', 'regions',
    T('波尔多左岸梅多克（Médoc）四大顶级名村酒单出镜率极高，分别是波雅克、玛歌、圣朱利安以及哪一个？', '波爾多左岸梅多克（Médoc）四大頂級名村酒單出鏡率極高，分別是波雅克、瑪歌、聖朱利安以及哪一個？', 'Alongside Pauillac, Margaux, and Saint-Julien, which village completes Bordeaux’s Left Bank “Big Four” communes?'),
    [
      T("圣埃斯泰夫", "聖埃斯泰夫", "Saint-Estèphe"),
      T("圣欧班", "聖歐班", "Saint-Aubin"),
      T("默尔索", "默爾索", "Meursault"),
      T("夏山蒙哈榭", "夏山蒙哈榭", "Chassagne-Montrachet")
    ], 0,
    T('记住左岸四村：Pauillac（阳刚结构）、Margaux（优雅花香）、Saint-Julien（经典平衡）、Saint-Estèphe（黏土雄浑）。', '記住左岸四村：Pauillac（陽剛結構）、Margaux（優雅花香）、Saint-Julien（經典平衡）、Saint-Estèphe（黏土雄渾）。', 'Pauillac, Margaux, Saint-Julien, and Saint-Estèphe are the four benchmark Left Bank villages.')
  ),
  Q('r3-cote-de-nuits-beaune', 'regions',
    T('法国勃艮第核心金丘（Côte d’Or）分为南北两段，其中以顶级黑皮诺红酒称王的是北段还是南段？', '法國勃艮第核心金丘（Côte d’Or）分為南北兩段，其中以頂級黑皮諾紅酒稱王的是北段還是南段？', 'In Burgundy’s Côte d’Or, which half is famed above all for legendary Grand Cru Pinot Noir reds?'),
    [
      T("北段夜丘，以黑皮诺红酒著称", "北段夜丘，以黑皮諾紅酒著稱", "The northern Côte de Nuits, known for Pinot Noir"),
      T("南段伯恩丘只产红酒，不产白酒", "南段伯恩丘只產紅酒，不產白酒", "Côte de Beaune produces reds exclusively"),
      T("北段夜丘全是起泡酒", "北段夜丘全是氣泡酒", "Côte de Nuits makes sparkling only"),
      T("两段都只种长相思", "兩段都只種長相思", "Both grow only Sauvignon Blanc")
    ], 0,
    T('夜丘云集哲维瑞香贝丹、沃恩罗曼尼等传奇红酒村；伯恩丘则拥有默尔索、普里尼、夏山蒙哈榭等干白圣地。', '夜丘雲集哲維瑞香貝丹、沃恩羅曼尼等傳奇紅酒村；伯恩丘則擁有默爾索、普里尼、夏山蒙哈榭等乾白聖地。', 'Côte de Nuits houses Gevrey and Vosne-Romanée; Côte de Beaune houses Meursault and Montrachet.')
  ),
  Q('r3-alsace-style', 'regions',
    T('位于法德边境、常在酒标上直接标注雷司令/琼瑶浆/灰皮诺等单一品种名，且绝大多数酒款属于干型芳香白酒的法国产区是？', '位於法德邊境、常在酒標上直接標註雷司令/瓊瑤漿/灰皮諾等單一品種名，且絕大多數酒款屬於乾型芳香白酒的法國產區是？', 'Which French region bordering Germany labels wines directly by grape variety (Riesling, Gewürztraminer, Pinot Gris)?'),
    [
      T("阿尔萨斯", "阿爾薩斯", "Alsace"),
      T("波尔多", "波爾多", "Bordeaux"),
      T("香槟产区", "香檳產區", "Champagne"),
      T("普罗旺斯", "普羅旺斯", "Provence")
    ], 0,
    T('阿尔萨斯是法国传统产区中少有的“品种标”代表，且受孚日山脉阻挡雨云，日照充足、果香纯净。', '阿爾薩斯是法國傳統產區中少有的「品種標」代表，且受孚日山脈阻擋雨雲，日照充足、果香純淨。', 'Sheltered by the Vosges mountains, Alsace is uniquely varietal-labelled among classic French regions.')
  ),
  Q('r3-chateauneuf-du-pape', 'regions',
    T('法国南罗讷河谷以大块鹅卵石土壤、瓶身浮雕教皇徽章闻名，常由歌海娜主导混酿的饱满红酒名区是？', '法國南羅訥河谷以大塊鵝卵石土壤、瓶身浮雕教皇徽章聞名，常由歌海娜主導混釀的飽滿紅酒名區是？', 'Which Southern Rhône appellation is famed for sun-warmed river stones (galets), embossed bottles, and Grenache blends?'),
    [
      T("教皇新堡", "教皇新堡", "Châteauneuf-du-Pape"),
      T("克罗兹-埃米塔日", "克羅茲-埃米塔日", "Crozes-Hermitage"),
      T("圣约瑟夫", "聖約瑟夫", "Saint-Joseph"),
      T("鲁西永丘", "魯西永丘", "Côtes du Roussillon")
    ], 0,
    T('教皇新堡允许使用多达 13 个法定品种（包括白品种），鹅卵石白天吸热夜间释放，赋予酒液温暖香料与充沛酒体。', '教皇新堡允許使用多達 13 個法定品種（包括白品種），鵝卵石白天吸熱夜間釋放，賦予酒液溫暖香料與充沛酒體。', 'Heat-retaining galets and Grenache-led blends give Châteauneuf-du-Pape warmth and spice.')
  ),
  Q('r3-bolgheri', 'regions',
    T('意大利托斯卡纳海滨以波尔多品种（赤霞珠、梅洛、品丽珠）缔造出 Sassicaia、Ornellaia、Masseto 等顶级名酒的产区是？', '意大利托斯卡納海濱以波爾多品種（赤霞珠、梅洛、品麗珠）締造出 Sassicaia、Ornellaia、Masseto 等頂級名酒的產區是？', 'Which coastal Tuscan appellation is home to Bordeaux-varietal icons Sassicaia, Ornellaia, and Masseto?'),
    [
      T("保格利", "保格利", "Bolgheri"),
      T("巴罗洛", "巴羅洛", "Barolo"),
      T("索阿韦", "索阿韋", "Chianti"),
      T("巴巴莱斯科", "巴巴萊斯科", "Barbaresco")
    ], 0,
    T('保格利靠海的砾石坡地与地中海海风极为契合赤霞珠和梅洛，被誉为“托斯卡纳的波尔多传奇”。', '保格利靠海的礫石坡地與地中海海風極為契合赤霞珠和梅洛，被譽為「托斯卡納的波爾多傳奇」。', 'Coastal breezes and gravelly soils made Bolgheri Italy’s showcase for Cabernet and Merlot.')
  ),
  Q('r3-montalcino', 'regions',
    T('意大利托斯卡纳以 100% 桑娇维塞酿造、法定陈年要求极长、风格雄浑深邃的 DOCG 名区是？', '意大利托斯卡納以 100% 桑嬌維塞釀造、法定陳年要求極長、風格雄渾深邃的 DOCG 名區是？', 'Which Tuscan DOCG produces powerful, long-aged 100% Sangiovese reds like Biondi-Santi and Casanova di Neri?'),
    [
      T("布鲁奈罗蒙塔尔奇诺", "布魯奈羅蒙塔爾奇諾", "Brunello di Montalcino"),
      T("贵族蒙特普齐亚诺", "貴族蒙特普齊亞諾", "Vino Nobile di Montepulciano"),
      T("经典基安蒂", "經典基安蒂", "Chianti Classico"),
      T("斯坎萨诺莫雷利诺", "斯坎薩諾莫雷利諾", "Morellino di Scansano")
    ], 0,
    T('布鲁奈罗需在采收后第五年方可上市，风味饱满厚重、陈年潜力可达数十年，与巴罗洛并称意大利红酒双壁。', '布魯奈羅需在採收後第五年方可上市，風味飽滿厚重、陳年潛力可達數十年，與巴羅洛並稱意大利紅酒雙璧。', 'Brunello di Montalcino ages nearly five years before release and rivals Barolo as Italy’s grandest red.')
  ),
  Q('r3-sonoma', 'regions',
    T('紧邻美国加州纳帕谷西侧、更靠近太平洋冷凉海风与晨雾，以顶级黑皮诺与优雅霞多丽（如 Kistler、Williams Selyem）闻名的产区是？', '緊鄰美國加州納帕谷西側、更靠近太平洋冷涼海風與晨霧，以頂級黑皮諾與優雅霞多麗（如 Kistler、Williams Selyem）聞名的產區是？', 'Which California region just west of Napa gets cooler Pacific fog and excels at Pinot Noir and Chardonnay?'),
    [
      T("索诺玛", "索諾瑪", "Sonoma"),
      T("门多萨", "門多薩", "Mendoza"),
      T("巴罗萨", "巴羅薩", "Barossa"),
      T("杜罗河谷", "杜羅河谷", "Douro")
    ], 0,
    T('简单记法：山脊内侧温暖的纳帕谷称霸赤霞珠，靠海多雾凉爽的索诺玛则擅长黑皮诺与霞多丽。', '簡單記法：山脊內側溫暖的納帕谷稱霸赤霞珠，靠海多霧涼爽的索諾瑪則擅長黑皮諾與霞多麗。', 'Warmer inland Napa leads for Cabernet; foggy coastal Sonoma shines for Pinot Noir and Chardonnay.')
  ),
  Q('r3-priorat', 'regions',
    T('西班牙加泰罗尼亚地区以陡峭黑色板岩（Llicorella）老藤歌海娜闻名的两大最高级 DOCa 产区之一（与里奥哈齐名）是？', '西班牙加泰羅尼亞地區以陡峭黑色板岩（Llicorella）老藤歌海娜聞名的兩大最高級 DOCa 產區之一（與里奧哈齊名）是？', 'Alongside Rioja, which steep slate-soil Catalan region holds Spain’s top DOCa status?'),
    [
      T("普里奥拉托", "普里奧拉托", "Priorat"),
      T("比埃尔索", "比埃爾索", "Bierzo"),
      T("里贝罗", "里貝羅", "Ribeiro"),
      T("卢埃达", "盧埃達", "Rueda")
    ], 0,
    T('西班牙全国仅有 Rioja 与 Priorat 两大 DOCa 最高产区，Priorat 凭借百年老藤与板岩风土造就浓烈深邃的矿感红酒。', '西班牙全國僅有 Rioja 與 Priorat 兩大 DOCa 最高產區，Priorat 憑藉百年老藤與板岩風土造就濃烈深邃的礦感紅酒。', 'Rioja and Priorat are Spain’s only two DOCa appellations.')
  ),
  Q('r3-wachau', 'regions',
    T('奥地利多瑙河沿岸以陡峭石砌梯田闻名，出产顶级绿维特利纳与干型雷司令（如 F.X. Pichler、Domäne Wachau）的黄金产区是？', '奧地利多瑙河沿岸以陡峭石砌梯田聞名，出產頂級綠維特利納與乾型雷司令（如 F.X. Pichler、Domäne Wachau）的黃金產區是？', 'Which dramatic terraced Danube Valley region in Austria is famed for Grüner Veltliner and dry Riesling?'),
    [
      T("瓦豪河谷", "瓦豪河谷", "Wachau"),
      T("摩泽尔", "摩澤爾", "Mosel"),
      T("里奥哈", "里奧哈", "Rioja"),
      T("托卡伊", "托卡伊", "Tokaj")
    ], 0,
    T('瓦豪河谷采用独特的 Steinfeder → Federspiel → Smaragd 三级体系，Smaragd 代表最饱满浓郁的干型珍酿。', '瓦豪河谷採用獨特的 Steinfeder → Federspiel → Smaragd 三級體系，Smaragd 代表最飽滿濃郁的乾型珍釀。', 'Wachau classifies dry whites by ripeness as Steinfeder, Federspiel, and rich Smaragd.')
  ),
  Q('r3-stellenbosch', 'regions',
    T('南非最核心、历史最悠久的精品红酒产区，孕育了 Kanonkop、Meerlust 等国宝级名庄的是？', '南非最核心、歷史最悠久的精品紅酒產區，孕育了 Kanonkop、Meerlust 等國寶級名莊的是？', 'Which historic South African region near Cape Town is home to benchmark estates like Kanonkop and Meerlust?'),
    [
      T("斯泰伦博斯", "斯泰倫博斯", "Stellenbosch"),
      T("霍克斯湾", "霍克斯灣", "Hawke’s Bay"),
      T("迈坡谷", "邁坡谷", "Maipo Valley"),
      T("猎人谷", "獵人谷", "Hunter Valley")
    ], 0,
    T('斯泰伦博斯融合了旧世界的骨架与新世界的纯净果味，波尔多混酿与皮诺塔吉极具国际声誉。', '斯泰倫博斯融合了舊世界的骨架與新世界的純淨果味，波爾多混釀與皮諾塔吉極具國際聲譽。', 'Stellenbosch combines Old World structure with New World fruit in Cabernet blends and Pinotage.')
  ),
  Q('r3-hawkes-bay', 'regions',
    T('新西兰北岛以砾石土“吉布利特砾石区（Gimblett Gravels）”闻名，盛产顶级西拉与波尔多混酿（如 Craggy Range）的温暖产区是？', '紐西蘭北島以礫石土「吉布利特礫石區（Gimblett Gravels）」聞名，盛產頂級西拉與波爾多混釀（如 Craggy Range）的溫暖產區是？', 'Which warm North Island New Zealand region is famous for Gimblett Gravels Syrah and Bordeaux blends?'),
    [
      T("霍克斯湾", "霍克斯灣", "Hawke’s Bay"),
      T("马尔堡", "馬爾堡", "Marlborough"),
      T("中奥塔哥", "中奧塔哥", "Central Otago"),
      T("雅拉谷", "雅拉谷", "Yarra Valley")
    ], 0,
    T('记住新西兰三大代表：马尔堡长相思、中奥塔哥黑皮诺、霍克斯湾波尔多混酿与西拉。', '記住紐西蘭三大代表：馬爾堡長相思、中奧塔哥黑皮諾、霍克斯灣波爾多混釀與西拉。', 'New Zealand’s trio: Marlborough Sauvignon Blanc, Central Otago Pinot Noir, and Hawke’s Bay Syrah/red blends.')
  ),
  Q('r3-hunter-clare', 'regions',
    T('澳大利亚除了南澳巴罗萨的饱满设拉子，哪两个产区分别以“极长寿干型赛美蓉”与“青柠矿感干型雷司令”闻名世界？', '澳洲除了南澳巴羅薩的飽滿設拉子，哪兩個產區分別以「極長壽乾型賽美蓉」與「青檸礦感乾型雷司令」聞名世界？', 'Which two Australian regions are world-famous for long-lived dry Sémillon and crisp lime-driven dry Riesling?'),
    [
      T("猎人谷与克莱尔谷或伊顿谷", "獵人谷與克萊爾谷或伊頓谷", "Hunter and Clare or Eden valleys"),
      T("悉尼海港边与歌剧院附近", "悉尼海港邊與歌劇院附近", "Only vineyards around Sydney Harbour"),
      T("仅塔斯马尼亚和其周围岛屿", "僅塔斯馬尼亞和其周圍島嶼", "Exclusively the island of Tasmania"),
      T("澳大利亚没有产区出产干白", "澳大利亞沒有產區出產乾白", "No Australian region makes dry white")
    ], 0,
    T('Tyrrell’s Vat 1 猎人谷赛美蓉与 Pewsey Vale / Grosset 干型雷司令是澳洲白葡萄酒的世界级名片。', 'Tyrrell’s Vat 1 獵人谷賽美蓉與 Pewsey Vale / Grosset 乾型雷司令是澳洲白葡萄酒的世界級名片。', 'Hunter Valley Sémillon and Clare/Eden Valley Riesling are two of Australia’s greatest white-wine treasures.')
  ),
  Q('r3-douro', 'regions',
    T('葡萄牙北部群山环绕、以片岩梯田著称，不仅是波特酒唯一法定故乡，也酿出高品质干红的世界遗产产区是？', '葡萄牙北部群山環繞、以片岩梯田著稱，不僅是波特酒唯一法定故鄉，也釀出高品質乾紅的世界遺產產區是？', 'Which UNESCO-listed terraced valley in northern Portugal is the sole home of authentic Port?'),
    [
      T("杜罗河谷", "杜羅河谷", "Douro Valley"),
      T("杜埃罗河岸", "杜埃羅河岸", "Ribera del Duero"),
      T("卢瓦尔河谷", "盧瓦爾河谷", "Loire Valley"),
      T("罗讷河谷", "羅訥河谷", "Rhône Valley")
    ], 0,
    T('注意区分：河的上游在西班牙叫 Ribera del Duero（出产 Vega Sicilia），流入葡萄牙下游叫 Douro（出产波特酒）。', '注意區分：河的上游在西班牙叫 Ribera del Duero（出產 Vega Sicilia），流入葡萄牙下游叫 Douro（出產波特酒）。', 'Upstream in Spain it is Ribera del Duero; downstream in Portugal it becomes the Douro Valley of Port.')
  ),

  /* ── 第二批扩充：酒标与甜酒 (labels +12 → 共 33 题) ── */
  Q('l3-grand-cru-burgundy', 'labels',
    T('在法国勃艮第酒标上看到 “Grand Cru（特级园）” 与 “Premier Cru / 1er Cru（一级园）”，它们的高低关系是？', '在法國勃艮第酒標上看到「Grand Cru（特級園）」與「Premier Cru / 1er Cru（一級園）」，它們的高低關係是？', 'In Burgundy’s four-tier hierarchy, how do Grand Cru and Premier Cru (1er Cru) rank?'),
    [
      T("特级园的级别高于一级园", "特級園的級別高於一級園", "Grand Cru ranks above Premier Cru"),
      T("一级园的级别高于特级园", "一級園的級別高於特級園", "Premier Cru ranks above Grand Cru"),
      T("特级园与一级园完全同级", "特級園與一級園完全同級", "They are identical tiers"),
      T("这两种级别都低于大区级", "這兩種級別都低於大區級", "Both rank below Bourgogne regional wine")
    ], 0,
    T('勃艮第金字塔由下到上：大区级（Bourgogne）→ 村庄级（Village）→ 一级园（1er Cru）→ 特级园（Grand Cru）。', '勃艮第金字塔由下到上：大區級（Bourgogne）→ 村莊級（Village）→ 一級園（1er Cru）→ 特級園（Grand Cru）。', 'Burgundy ascends from Regional → Village → Premier Cru → Grand Cru.')
  ),
  Q('l3-mis-en-bouteille', 'labels',
    T('法国名庄酒标底行常见法语 “Mis en bouteille au Château / au Domaine”，这句传统标识说明什么？', '法國名莊酒標底行常見法語「Mis en bouteille au Château / au Domaine」，這句傳統標識說明什麼？', 'What does “Mis en bouteille au Château / au Domaine” mean on a French wine label?'),
    [
      T("表示葡萄酒在酒庄装瓶", "表示葡萄酒在酒莊裝瓶", "Bottled at the estate"),
      T("表示葡萄酒必须现场喝完", "表示葡萄酒必須現場喝完", "Consumed only at the premises"),
      T("表示酒液未经过橡木桶", "表示酒液未經過橡木桶", "Made without any oak ageing"),
      T("表示酒瓶采用手工吹制", "表示酒瓶採用手工吹制", "Packaged in hand-blown bottles")
    ], 0,
    T('原酒庄装瓶是现代精品名庄的重要品质背书，杜绝散装运输过程中的掺假或品质下滑。', '原酒莊裝瓶是現代精品名莊的重要品質背書，杜絕散裝運輸過程中的摻假或品質下滑。', 'Estate bottling protects authenticity and provenance from vineyard to glass.')
  ),
  Q('l3-gg-vdp', 'labels',
    T('在德国顶级雷司令（如 Keller、Robert Weil、Dr. Loosen）酒标上看到 “GG（Grosses Gewächs）”，代表什么意思？', '在德國頂級雷司令（如 Keller、Robert Weil、Dr. Loosen）酒標上看到「GG（Grosses Gewächs）」，代表什麼意思？', 'What does “GG” (Grosses Gewächs) signify on top German wines?'),
    [
      T("VDP 顶级地块的干型酒", "VDP 頂級地塊的乾型酒", "Top-site dry wine in the VDP"),
      T("高残糖的贵腐甜葡萄酒", "高殘糖的貴腐甜葡萄酒", "Highly sweet botrytised dessert wine"),
      T("德国基础级日常餐桌酒", "德國基礎級日常餐桌酒", "Basic German everyday table wine"),
      T("德国起泡葡萄酒的缩写", "德國起泡葡萄酒的縮寫", "A German term for sparkling wine")
    ], 0,
    T('记住：看到德国酒标有 GG 浮雕或字样，一定是该名庄最顶级的特级园干型佳酿。', '記住：看到德國酒標有 GG 浮雕或字樣，一定是該名莊最頂級的特級園乾型佳釀。', 'GG bottles are always bone-dry Grand Cru flagships of Germany’s VDP estates.')
  ),
  Q('l3-spain-aging', 'labels',
    T('西班牙里奥哈（Rioja）红酒按法定陈年时长由短到长分为四个经典级别，正确顺序是？', '西班牙里奧哈（Rioja）紅酒按法定陳年時長由短到長分為四個經典級別，正確順序是？', 'What is the ascending order of Spanish Rioja red ageing tiers from youngest to longest-aged?'),
    [
      T("Joven → Crianza → Reserva → Gran Reserva", "Joven → Crianza → Reserva → Gran Reserva", "Joven → Crianza → Reserva → Gran Reserva"),
      T("Gran Reserva → Reserva → Crianza → Joven", "Gran Reserva → Reserva → Crianza → Joven", "Gran Reserva → Reserva → Crianza → Joven"),
      T("Reserva → Joven → Gran Reserva → Crianza", "Reserva → Joven → Gran Reserva → Crianza", "Reserva → Joven → Gran Reserva → Crianza"),
      T("Crianza → Joven → Reserva → Gran Reserva", "Crianza → Joven → Reserva → Gran Reserva", "Crianza → Joven → Reserva → Gran Reserva")
    ], 0,
    T('Gran Reserva 只在极佳年份酿造，红酒至少陈年 5 年（含橡木桶至少 2 年）才上市，入口常如丝绸般顺滑。', 'Gran Reserva 只在極佳年份釀造，紅酒至少陳年 5 年（含橡木桶至少 2 年）才上市，入口常如絲綢般順滑。', 'Gran Reserva reds age at least five years before release, offering silky maturity right out of the gate.')
  ),
  Q('l3-italy-igt', 'labels',
    T('意大利名酒 Sassicaia（早期）、Tignanello、Masseto 酒标上标着 “Toscana IGT” 而非 DOCG，这说明它们品质比 DOCG 差吗？', '意大利名酒 Sassicaia（早期）、Tignanello、Masseto 酒標上標著「Toscana IGT」而非 DOCG，這說明它們品質比 DOCG 差嗎？', 'Famous Super Tuscans like Tignanello and Masseto carry Toscana IGT rather than DOCG — does that mean lower quality?'),
    [
      T("不是，IGT 可容纳非传统品种", "不是，IGT 可容納非傳統品種", "No, IGT permits different grapes"),
      T("是的，IGT 永远不如 DOCG 值钱", "是的，IGT 永遠不如 DOCG 值錢", "Yes, all IGT wines are inferior"),
      T("IGT 代表进口散装酒", "IGT 代表進口散裝酒", "IGT means wine imported in bulk"),
      T("IGT 只用于甜起泡酒", "IGT 只用於甜氣泡酒", "IGT is restricted to sweet sparkling")
    ], 0,
    T('看意大利酒标绝不能唯 DOCG 论，顶级 IGT 超级托斯卡纳常比许多 DOCG 价格高出十倍。', '看意大利酒標絕不能唯 DOCG 論，頂級 IGT 超級托斯卡納常比許多 DOCG 價格高出十倍。', 'In Italy, prestigious IGT Super Tuscans often command far higher prices than standard DOCGs.')
  ),
  Q('l3-px-sherry', 'labels',
    T('酒单甜酒栏看到西班牙 “PX（Pedro Ximénez）” 雪莉酒（如 Lustau San Emilio），它喝起来是什么风格？', '酒單甜酒欄看到西班牙「PX（Pedro Ximénez）」雪莉酒（如 Lustau San Emilio），它喝起來是什麼風格？', 'What style is a Spanish Pedro Ximénez (PX) Sherry on a dessert wine list?'),
    [
      T("深棕浓甜，带葡萄干咖啡香", "深棕濃甜，帶葡萄乾咖啡香", "Dark, sweet, raisin and coffee"),
      T("浅黄极干，带杏仁海盐味", "淺黃極乾，帶杏仁海鹽味", "Pale, bone-dry, almond and salt"),
      T("粉红干型，带持续强烈气泡", "粉紅乾型，帶持續強烈氣泡", "Pink, dry and strongly sparkling"),
      T("浅色低度，带清新青苹果香", "淺色低度，帶清新青蘋果香", "Light, dry and green-apple scented")
    ], 0,
    T('雪莉酒从极干的 Fino/Manzanilla 到极甜的 PX 跨度极大，点雪莉前一定要先看清类型名。', '雪莉酒從極乾的 Fino/Manzanilla 到極甜的 PX 跨度極大，點雪莉前一定要先看清類型名。', 'Sherry spans bone-dry Fino to lusciously sweet PX, so always check the style name.')
  ),
  Q('l3-vdp-ba-tba', 'labels',
    T('德国与奥地利甜白最高等级 “BA（逐粒精选）” 与 “TBA（逐粒枯葡萄精选）” 之所以极其稀少昂贵，主要是因为？', '德國與奧地利甜白最高等級「BA（逐粒精選）」與「TBA（逐粒枯葡萄精選）」之所以極其稀少昂貴，主要是因為？', 'Why are German and Austrian Beerenauslese (BA) and Trockenbeerenauslese (TBA) sweet wines so rare and prized?'),
    [
      T("逐粒挑选费工，产量非常低", "逐粒挑選費工，產量非常低", "Labour-intensive berry selection"),
      T("每瓶酒里都加入真正的金箔", "每瓶酒里都加入真正的金箔", "The addition of genuine gold leaf"),
      T("必须地下埋藏五十年才上市", "必須地下埋藏五十年才上市", "Fifty years buried underground"),
      T("普通干白加入大量蜂蜜调配", "普通乾白加入大量蜂蜜調配", "Mixing ordinary dry wine with honey")
    ], 0,
    T('TBA 往往数棵葡萄树才酿得出一小杯酒液，陈年潜力轻松跨越半个世纪。', 'TBA 往往數棵葡萄樹才釀得出一小杯酒液，陳年潛力輕鬆跨越半個世紀。', 'TBA yields drops per vine and can age effortlessly for fifty years or more.')
  ),
  Q('l3-colheita-lbv', 'labels',
    T('在头等舱或高端餐厅点波特酒时，酒标写着 “LBV（Late Bottled Vintage）” 通常意味着什么？', '在頭等艙或高端餐廳點波特酒時，酒標寫著「LBV（Late Bottled Vintage）」通常意味著什麼？', 'What does “LBV” (Late Bottled Vintage) tell you on a bottle of Port?'),
    [
      T("单年份波特，桶陈4–6年", "單年份波特，桶陳4–6年", "Port, 4–6 years in wood"),
      T("年份波特，须陈年30年", "年份波特，須陳年30年", "Port requiring thirty years of ageing"),
      T("静止干白，没有加入烈酒", "靜止乾白，沒有加入烈酒", "Dry white without fortification"),
      T("低度起泡酒，含少量酒精", "低度起泡酒，含少量酒精", "Sparkling wine with very low alcohol")
    ], 0,
    T('相比需要陈年数十年且有厚沉淀的 Vintage Port，LBV 风格饱满浓醇又开瓶即喝，非常适合日常享饮。', '相比需要陳年數十年且有厚沉澱的 Vintage Port，LBV 風格飽滿濃醇又開瓶即喝，非常適合日常享飲。', 'LBV gives rich single-vintage Port character ready to pour without decades of cellaring.')
  ),
  Q('l3-cru-bourgeois', 'labels',
    T('波尔多梅多克地区除 1855 列级庄外，在酒店和航空商务舱经常出现的高性价比优质分级标识是？', '波爾多梅多克地區除 1855 列級莊外，在酒店和航空商務艙經常出現的高性價比優質分級標識是？', 'Outside the 1855 Classification, which quality designation is frequently seen on great-value Médoc Bordeaux bottles?'),
    [
      T("中级庄", "中級莊", "Cru Bourgeois"),
      T("特级园", "特級園", "Grand Cru"),
      T("列级庄", "列級莊", "Classified growth"),
      T("村庄级", "村莊級", "Village-level wine")
    ], 0,
    T('中级庄定期重新评定，许多优秀酒庄风土紧邻列级名庄，是探索波尔多左岸的高性价比宝库。', '中級莊定期重新評定，許多優秀酒莊風土緊鄰列級名莊，是探索波爾多左岸的高性價比寶庫。', 'Cru Bourgeois estates are regularly assessed and offer classic Left Bank quality at accessible prices.')
  ),
  Q('l3-vendanges-tardives', 'labels',
    T('在法国阿尔萨斯白葡萄酒（如 Trimbach、Hugel）酒标上看到 “Vendanges Tardives（VT）”，代表它是？', '在法國阿爾薩斯白葡萄酒（如 Trimbach、Hugel）酒標上看到「Vendanges Tardives（VT）」，代表它是？', 'What does “Vendanges Tardives” mean on an Alsace white wine label?'),
    [
      T("高成熟度葡萄酿成的晚收酒", "高成熟度葡萄釀成的晚收酒", "Late-picked ripe grape wine"),
      T("口感极度清爽的干型起泡酒", "口感極度清爽的乾型起泡酒", "Extremely dry sparkling white wine"),
      T("最早采收青葡萄酿成的干白", "最早採收青葡萄釀成的乾白", "Very early-picked tart white wine"),
      T("采用红葡萄酿造的干型红酒", "採用紅葡萄釀造的乾型紅酒", "Dry red made from black grapes")
    ], 0,
    T('比 Vendanges Tardives 更稀有浓缩的阿尔萨斯顶级贵腐甜白则标注 Sélection de Grains Nobles（SGN）。', '比 Vendanges Tardives 更稀有濃縮的阿爾薩斯頂級貴腐甜白則標註 Sélection de Grains Nobles（SGN）。', 'Vendanges Tardives is late-harvest; SGN is Alsace’s even richer botrytis tier.')
  ),
  Q('l3-single-vineyard-napa', 'labels',
    T('美国或新世界酒标上标明 “Estate Bottled（酒庄自产装瓶）” 或具体单一葡萄园名（如 Hillside Select），通常意味着？', '美國或新世界酒標上標明「Estate Bottled（酒莊自產裝瓶）」或具體單一葡萄園名（如 Hillside Select），通常意味著？', 'What does “Estate Bottled” or a named single vineyard signify on New World wine labels?'),
    [
      T("强调葡萄来源及酒庄管理溯源", "強調葡萄來源及酒莊管理溯源", "Grape origin and traceability"),
      T("说明酒是用多个国家葡萄混合的", "說明酒是用多個國家葡萄混合的", "Grapes mixed from different countries"),
      T("说明这瓶酒只能卖给酒店不能零售", "說明這瓶酒只能賣給酒店不能零售", "Bottles reserved for sale to hotels"),
      T("说明这瓶酒未经过任何发酵", "說明這瓶酒未經過任何發酵", "Grape juice without fermentation")
    ], 0,
    T('在新世界缺乏百年列级庄体系时，名庄的“单一园 / Estate”标识就是辨认旗舰风土酒的绝佳指针。', '在新世界缺乏百年列級莊體系時，名莊的「單一園 / Estate」標識就是辨認旗艦風土酒的絕佳指針。', 'Single-vineyard and Estate bottlings highlight a New World producer’s finest terroir.')
  ),
  Q('l3-natural-sweet-ice', 'labels',
    T('贵腐甜酒、冰酒与风干甜酒（Passito）在酿造逻辑上的共同点是什么？', '貴腐甜酒、冰酒與風乾甜酒（Passito）在釀造邏輯上的共同點是什麼？', 'What fundamental mechanism do botrytis wines, Icewine, and Passito dessert wines all share?'),
    [
      T("先去除水分，浓缩天然糖分", "先去除水分，濃縮天然糖分", "Water removal concentrates sugar"),
      T("在普通干白里直接倒进大量白砂糖", "在普通乾白裡直接倒進大量白砂糖", "Refined sugar is added to dry wine"),
      T("靠加入烈酒把酒精度拉到 40%", "靠加入烈酒把酒精度拉到 40%", "Spirits raise the alcohol to forty percent"),
      T("用碳酸气体增加甜味错觉", "用碳酸氣體增加甜味錯覺", "Carbonation creates an illusion of sweetness")
    ], 0,
    T('贵腐菌刺破果皮蒸发水分、冰酒把水冻成冰渣压掉、Passito 靠风干脱水——殊途同归都是浓缩自然精华。', '貴腐菌刺破果皮蒸發水分、冰酒把水凍成冰渣壓掉、Passito 靠風乾脫水——殊途同歸都是濃縮自然精華。', 'Botrytis evaporates water, ice freezes it out, and Passito dries it off — all concentrate pure grape essence.')
  ),

  /* ── 第二批扩充：餐酒搭配 (pairing +13 → 共 30 题) ── */
  Q('p3-lamb-bordeaux', 'pairing',
    T('法式香草烤羊排或烤羊鞍，几百年来公认最具教科书意义的经典红酒搭档是？', '法式香草烤羊排或烤羊鞍，幾百年來公認最具教科書意義的經典紅酒搭檔是？', 'Which classic red wine has been the textbook partner for roast herb-crusted lamb for centuries?'),
    [
      T("波尔多左岸或陈年里奥哈", "波爾多左岸或陳年里奧哈", "Left-bank Bordeaux or mature Rioja"),
      T("高糖浓甜的加拿大冰酒", "高糖濃甜的加拿大冰酒", "Very sweet Canadian Vidal icewine"),
      T("低酸轻盈的甜型起泡酒", "低酸輕盈的甜型起泡酒", "Light, low-acid, sweet sparkling wine"),
      T("低度高残糖的莫斯卡托", "低度高殘糖的莫斯卡托", "Low-alcohol, sweet Moscato d’Asti")
    ], 0,
    T('羊肉的鲜嫩油脂完美软化赤霞珠单宁，波雅克的雪松草本气息则与迷迭香烤羊排相得益彰。', '羊肉的鮮嫩油脂完美軟化赤霞珠單寧，波雅克的雪松草本氣息則與迷迭香烤羊排相得益彰。', 'Lamb’s rich protein tames Bordeaux tannins while cedar and herb notes echo rosemary roast lamb.')
  ),
  Q('p3-salmon-pinot', 'pairing',
    T('吃香煎三文鱼排或烤金枪鱼时，如果不爱喝白葡萄酒，哪种红酒可以极少踩雷、不产生鱼腥金属味？', '吃香煎三文魚扒或烤吞拿魚時，如果不愛喝白葡萄酒，哪種紅酒可以極少踩雷、不產生魚腥金屬味？', 'If you prefer red wine with seared salmon or tuna, which style avoids clash and metallic fishiness?'),
    [
      T("低单宁黑皮诺或佳美干红", "低單寧黑皮諾或佳美乾紅", "Low-tannin Pinot Noir or Gamay"),
      T("年轻高单宁赤霞珠或巴罗洛", "年輕高單寧赤霞珠或巴羅洛", "Firm young Cabernet or Barolo"),
      T("重橡木桶高酒精设拉子干红", "重橡木桶高酒精設拉子乾紅", "Heavy, high-alcohol, oak-aged Shiraz"),
      T("浓稠高残糖的加强年份波特", "濃稠高殘糖的加強年份波特", "Dense and sweet fortified Vintage Port")
    ], 0,
    T('海鲜鱼油遇到高单宁红酒容易激发出铁锈腥味，而单宁轻柔、酸度活泼的黑皮诺与微烤三文鱼恰恰非常合拍。', '海鮮魚油遇到高單寧紅酒容易激發出鐵鏽腥味，而單寧輕柔、酸度活潑的黑皮諾與微烤三文魚恰恰非常合拍。', 'High tannin clashes with fish oils; light, low-tannin Pinot Noir pairs gracefully with meaty seared fish.')
  ),
  Q('p3-peking-duck', 'pairing',
    T('吃北京烤鸭（酥脆鸭皮、甜面酱、葱丝卷饼），以下哪类葡萄酒既能解腻又能呼应甜面酱的微甜酱香？', '吃北京烤鴨（酥脆鴨皮、甜麵醬、蔥絲卷餅），以下哪類葡萄酒既能解膩又能呼應甜麵醬的微甜醬香？', 'Which wine style brilliantly balances crispy Peking duck, rich skin, and sweet hoisin sauce?'),
    [
      T("果香黑皮诺或半干雷司令", "果香黑皮諾或半乾雷司令", "Fruity Pinot or off-dry Riesling"),
      T("高单宁极干年轻巴罗洛", "高單寧極乾年輕巴羅洛", "Very dry, firm, young Barolo"),
      T("香气淡薄的高酸干型白酒", "香氣淡薄的高酸乾型白酒", "Thin, neutral, highly acidic white"),
      T("苦味强烈的深色烘烤黑啤", "苦味強烈的深色烘烤黑啤", "Very bitter, heavily roasted dark stout")
    ], 0,
    T('黑皮诺的红果酸度能切开鸭皮油脂，微甜果感或桃红香槟的气泡则把甜面酱衬托得无比和谐。', '黑皮諾的紅果酸度能切開鴨皮油脂，微甜果感或桃紅香檳的氣泡則把甜麵醬襯托得無比和諧。', 'Pinot Noir’s acidity cuts duck fat while juicy fruit or Rosé Champagne harmonises with sweet hoisin sauce.')
  ),
  Q('p3-dim-sum', 'pairing',
    T('在香港半岛、四季等奢华酒店吃粤式早茶点心（虾饺、烧卖、叉烧酥、春卷），最百搭的全能配酒是？', '在香港半島、四季等奢華酒店吃粵式早茶點心（蝦餃、燒賣、叉燒酥、春卷），最百搭的全能配酒是？', 'What is the most versatile wine for a multi-dish Cantonese dim sum spread (har gow, siu mai, crispy rolls)?'),
    [
      T("干型香槟或清爽高酸干白", "乾型香檳或清爽高酸乾白", "Dry Champagne or crisp white"),
      T("重桶纳帕谷赤霞珠", "重桶納帕谷赤霞珠", "Heavily oaked Napa Cabernet"),
      T("陈年阿玛罗尼干红", "陳年阿瑪羅尼乾紅", "Full-bodied, mature Amarone red"),
      T("甜腻的 PX 雪莉", "甜膩的 PX 雪莉", "Dense, syrupy, very sweet PX Sherry")
    ], 0,
    T('早茶既有清蒸海鲜又有油炸点心与微甜叉烧，高酸细泡的香槟能一站式贯穿整桌菜肴。', '早茶既有清蒸海鮮又有油炸點心與微甜叉燒，高酸細泡的香檳能一站式貫穿整桌菜餚。', 'Champagne’s crisp acidity and fine bubbles handle steamed seafood, fried bites, and savoury pork alike.')
  ),
  Q('p3-hotpot-sichuan', 'pairing',
    T('吃麻辣重庆火锅或红油水煮鱼时，为什么一定要避开高酒精度、高单宁的干红葡萄酒？', '吃麻辣重慶火鍋或紅油水煮魚時，為什麼一定要避開高酒精度、高單寧的乾紅葡萄酒？', 'Why should you avoid high-alcohol, high-tannin red wines with fiery Sichuan hotpot?'),
    [
      T("酒精与单宁会加重灼热和苦涩", "酒精與單寧會加重灼熱和苦澀", "Alcohol and tannin amplify heat"),
      T("因为高酒精红酒会完全消除辣味", "因為高酒精紅酒會完全消除辣味", "Alcohol completely removes chilli heat"),
      T("因为单宁会让火锅汤底变凉", "因為單寧會讓火鍋湯底變涼", "Tannins lower the broth’s temperature"),
      T("因为红酒不能配肉类", "因為紅酒不能配肉類", "Red wine can never pair with meat")
    ], 0,
    T('记住防踩雷铁律：越辣的菜，酒越要“低温、低酒精、低单宁、带一点点微甜或清脆果香”。', '記住防踩雷鐵律：越辣的菜，酒越要「低溫、低酒精、低單寧、帶一點點微甜或清脆果香」。', 'For spicy dishes, choose chilled, lower-alcohol, low-tannin wines with a touch of fruit or sweetness.')
  ),
  Q('p3-oyster-oak', 'pairing',
    T('为什么配冰镇生蚝时，侍酒师更推荐夏布利（Chablis）或白中白香槟，而较少推荐重度新橡木桶过桶的加州霞多丽？', '為什麼配冰鎮生蠔時，侍酒師更推薦夏布利（Chablis）或白中白香檳，而較少推薦重度新橡木桶過桶的加州霞多麗？', 'Why do sommeliers prefer unoaked Chablis or Blanc de Blancs over heavily oaked buttery Chardonnay for raw oysters?'),
    [
      T("重桶风味容易掩盖生蚝鲜味", "重桶風味容易掩蓋生蠔鮮味", "Heavy oak can overwhelm oysters"),
      T("因为橡木桶酒不能冰镇", "因為橡木桶酒不能冰鎮", "Oak-aged wine cannot be served cold"),
      T("因为夏布利是用红葡萄酿的", "因為夏布利是用紅葡萄釀的", "Chablis is produced from red grapes"),
      T("因为加州霞多丽没有酒精度", "因為加州霞多麗沒有酒精度", "California Chardonnay contains no alcohol")
    ], 0,
    T('同样是 100% 霞多丽，配生蚝选不锈钢罐清冽夏布利，配奶油焗龙虾则选过桶默尔索或纳帕霞多丽。', '同樣是 100% 霞多麗，配生蠔選不鏽鋼罐清冽夏布利，配忌廉焗龍蝦則選過桶默爾索或納帕霞多麗。', 'Unoaked Chablis matches raw oysters; rich oaked Meursault or Napa Chardonnay matches butter-poached lobster.')
  ),
  Q('p3-braised-beef', 'pairing',
    T('法式红酒炖牛肉（Boeuf Bourguignon）或慢炖牛膝骨酱汁浓醇、胶质丰富，最契合哪类红酒？', '法式紅酒燉牛肉（Boeuf Bourguignon）或慢燉牛膝骨醬汁濃醇、膠質豐富，最契合哪類紅酒？', 'Which red wine style best complements rich slow-braised beef dishes like Boeuf Bourguignon or osso buco?'),
    [
      T("中等至饱满酒体高酸干红", "中等至飽滿酒體高酸乾紅", "Fresh medium-to-full-bodied red"),
      T("清淡酒体冰镇长相思干白", "清淡酒體冰鎮長相思乾白", "Very light chilled Sauvignon Blanc"),
      T("甜度很高的莫斯卡托起泡", "甜度很高的莫斯卡托起泡", "Highly sweet Moscato d’Asti sparkling"),
      T("轻盈酒体干型灰皮诺白酒", "輕盈酒體乾型灰皮諾白酒", "Lean and crisp dry Italian Pinot Grigio")
    ], 0,
    T('慢炖菜肴的丰富胶质与菌菇肉香，需要兼具酸度解腻与风味深度的红酒才能势均力敌。', '慢燉菜餚的豐富膠質與菌菇肉香，需要兼具酸度解膩與風味深度的紅酒才能勢均力敵。', 'Rich braised meats and savoury sauces call for earthy reds with enough acidity to keep the palate lively.')
  ),
  Q('p3-caviar', 'pairing',
    T('奢华航空头等舱（如新航、国泰、汉莎）提供鱼子酱配荞麦薄饼时，除了冰镇伏特加外，最顶级的葡萄酒搭档是？', '奢華航空頭等艙（如新航、國泰、漢莎）提供魚子醬配蕎麥薄餅時，除了冰鎮伏特加外，最頂級的葡萄酒搭檔是？', 'Besides chilled vodka, what is the quintessential First Class wine pairing for caviar and blinis?'),
    [
      T("干型年份香槟或白中白", "乾型年份香檳或白中白", "Dry vintage Champagne"),
      T("高单宁赤霞珠干红葡萄酒", "高單寧赤霞珠乾紅葡萄酒", "Young, tannic Cabernet"),
      T("高残糖年份波特加强酒", "高殘糖年份波特加強酒", "Rich, sweet Vintage Port"),
      T("常温饱满马尔贝克干红", "常溫飽滿馬爾貝克乾紅", "Full-bodied warm Malbec")
    ], 0,
    T('鱼子酱鲜咸爆浆且油脂丰润，顶级香槟的白垩矿感、高酸与烘烤面包香与鱼子酱堪称奢华餐饮黄金组合。', '魚子醬鮮鹹爆漿且油脂豐潤，頂級香檳的白堊礦感、高酸與烘烤麵包香與魚子醬堪稱奢華餐飲黃金組合。', 'Chalky minerality, high acidity, and brioche depth make prestige Champagne caviar’s finest wine partner.')
  ),
  Q('p3-parmigiano', 'pairing',
    T('意式硬质熟成奶酪（如 36 个月帕玛森干酪 Parmigiano-Reggiano）咸香鲜浓，搭配哪类酒极易惊艳？', '意式硬質熟成芝士（如 36 個月巴馬臣芝士 Parmigiano-Reggiano）鹹香鮮濃，搭配哪類酒極易驚豔？', 'Which wines shine alongside salty, crystalline aged Parmigiano-Reggiano cheese?'),
    [
      T("年份起泡酒或成熟意大利红酒", "年份起泡酒或成熟意大利紅酒", "Vintage sparkling or mature red"),
      T("清淡寡味的新酒干白", "清淡寡味的新酒乾白", "Very light neutral young table white"),
      T("低酸甜型果味桃红", "低酸甜型果味桃紅", "Low-acid sweet fruit-flavoured rosé"),
      T("完全不适合配任何葡萄酒", "完全不適合配任何葡萄酒", "No grape wine can accompany cheese")
    ], 0,
    T('熟成硬质奶酪的浓郁鲜咸与干果味，与年份香槟的酵母烘烤香或阿玛罗尼的醇厚果干感产生绝妙共鸣。', '熟成硬質芝士的濃郁鮮鹹與乾果味，與年份香檳的酵母烘烤香或阿瑪羅尼的醇厚果乾感產生絕妙共鳴。', 'Parmigiano’s nutty umami crystallises alongside vintage sparkling yeast notes or rich Amarone.')
  ),
  Q('p3-asparagus', 'pairing',
    T('芦笋、朝鲜蓟等富含草本硫醇物质的绿色蔬菜一向被称为“葡萄酒杀手”，但以下哪款白葡萄酒最擅长驯服它们？', '蘆筍、朝鮮薊等富含草本硫醇物質的綠色蔬菜一向被稱為「葡萄酒殺手」，但以下哪款白葡萄酒最擅長馴服它們？', 'Asparagus and green vegetables are notoriously tricky with wine — which crisp white tames them best?'),
    [
      T("长相思或绿维特利纳干白", "長相思或綠維特利納乾白", "Sauvignon Blanc or Grüner Veltliner"),
      T("年轻高单宁波尔多赤霞珠", "年輕高單寧波爾多赤霞珠", "Young, tannic Bordeaux Cabernet"),
      T("浓郁高甜度苏玳贵腐白酒", "濃郁高甜度蘇玳貴腐白酒", "Rich, botrytised, sweet Sauternes"),
      T("重橡木桶加州梅洛干红酒", "重橡木桶加州梅洛乾紅酒", "Full-bodied, heavily oaked California Merlot")
    ], 0,
    T('长相思与绿维特利纳天生自带青草、白胡椒与鲜亮酸度，正好与芦笋的植物清香同频共振。', '長相思與綠維特利納天生自帶青草、白胡椒與鮮亮酸度，正好與蘆筍的植物清香同頻共振。', 'Herbaceous notes and bright acidity in Sauvignon Blanc and Grüner Veltliner harmonise with asparagus.')
  ),
  Q('p3-bbq-steak-malbec', 'pairing',
    T('面对炭火直烤、焦香四溢的阿根廷战斧牛排或黑椒牛柳，为什么阿根廷门多萨马尔贝克或澳洲巴罗萨设拉子是绝佳拍档？', '面對炭火直烤、焦香四溢的阿根廷戰斧牛扒或黑椒牛柳，為什麼阿根廷門多薩馬爾貝克或澳洲巴羅薩設拉子是絕佳拍檔？', 'Why do Mendoza Malbec and Barossa Shiraz excel alongside smoky char-grilled steaks and peppercorn sauces?'),
    [
      T("果味香料与单宁匹配烤肉", "果味香料與單寧匹配烤肉", "Fruit, spice and tannin match beef"),
      T("这两种红酒完全没有单宁", "這兩種紅酒完全沒有單寧", "They have no tannin whatsoever"),
      T("这两种酒都是冰镇甜白", "這兩種酒都是冰鎮甜白", "They are sweet whites served chilled"),
      T("这两种酒都是最轻盈酒体", "這兩種酒都是最輕盈酒體", "Their body is the lightest of all wines")
    ], 0,
    T('重口炭烤红肉配浓郁黑果胡椒系饱满干红，肉香与果香交融，是全球牛排馆长盛不衰的经典法则。', '重口炭烤紅肉配濃郁黑果胡椒系飽滿乾紅，肉香與果香交融，是全球牛扒館長盛不衰的經典法則。', 'Smoky grilled beef and bold, peppery Malbec or Shiraz are a timeless steakhouse alliance.')
  ),
  Q('p3-aperitif', 'pairing',
    T('正餐开始前的“开胃酒（Apéritif）”环节，侍酒师最常推荐的葡萄酒风格特征是？', '正餐開始前的「開胃酒（Apéritif）」環節，侍酒師最常推薦的葡萄酒風格特徵是？', 'What wine traits make the finest pre-dinner apéritif to awaken the appetite?'),
    [
      T("干型高酸，轻至中等酒体", "乾型高酸，輕至中等酒體", "Dry, fresh, light-to-medium-bodied"),
      T("高残糖浓稠的餐后甜酒", "高殘糖濃稠的餐後甜酒", "Very sweet, syrupy dessert wine"),
      T("高酒精重橡木桶浓烈红酒", "高酒精重橡木桶濃烈紅酒", "Heavy, oaky, high-alcohol red wine"),
      T("高单宁干涩的年轻巴罗洛", "高單寧乾澀的年輕巴羅洛", "Firm and highly tannic young Barolo")
    ], 0,
    T('清爽高酸能刺激唾液分泌、唤醒味蕾；太甜或太厚重的酒则会在第一道菜上桌前就把胃口压饱。', '清爽高酸能刺激唾液分泌、喚醒味蕾；太甜或太厚重的酒則會在第一道菜上桌前就把胃口壓飽。', 'Crisp acidity stimulates appetite, whereas heavy or syrupy wines dull the palate before dinner.')
  ),
  Q('p3-digestif-cheese', 'pairing',
    T('法式或英式正式晚宴末尾的奶酪盘与坚果甜点环节，哪一组酒款最符合传统“餐后收尾”礼仪？', '法式或英式正式晚宴末尾的芝士盤與堅果甜點環節，哪一組酒款最符合傳統「餐後收尾」禮儀？', 'Which wines are classic traditional choices for the cheese course and nutty desserts at the end of a formal dinner?'),
    [
      T("茶色波特、苏玳或马德拉", "茶色波特、蘇玳或馬德拉", "Tawny Port, Sauternes or Madeira"),
      T("干型意大利灰皮诺白酒", "乾型意大利灰皮諾白酒", "Young, crisp, dry Italian Pinot Grigio"),
      T("干型普罗旺斯桃红葡萄酒", "乾型普羅旺斯桃紅葡萄酒", "Light and dry Provençal rosé wine"),
      T("年轻的博若莱新酒干红", "年輕的博若萊新酒乾紅", "Fresh, youthful Beaujolais Nouveau")
    ], 0,
    T('坚果焦糖香的茶色波特与马德拉、蜂蜜杏桃香的苏玳与托卡伊，能为一顿美餐画上绵长余韵的句号。', '堅果焦糖香的茶色波特與馬德拉、蜂蜜杏桃香的蘇玳與托卡伊，能為一頓美餐畫上綿長餘韻的句號。', 'Nutty Tawny Port, Madeira, Sauternes, and Tokaji close a formal dinner with lingering elegance.')
  ),

  /* ── 第三批趣味扩充：香槟与全球起泡酒专题趣味题 (sparkling +36 → 共 68 题) ── */
  Q('s4-dom-perignon-myth', 'sparkling',
    T('人们常说修道士唐培里侬（Dom Pérignon）“发明”了带气泡的香槟，历史真相其实是？', '人們常說修道士唐培里儂（Dom Pérignon）「發明」了帶氣泡的香檳，歷史真相其實是？', 'Popular legend credits monk Dom Pérignon with inventing sparkling Champagne — what is the real historical truth?'),
    [
      T('当年气泡曾被视为缺陷，唐培里侬一生反而致力于消除气泡，他真正的贡献是开创黑葡萄酿白基酒与精准调配工艺', '當年氣泡曾被視為缺陷，唐培里儂一生反而致力於消除氣泡，他真正的貢獻是開創黑葡萄釀白基酒與精準調配工藝', 'He actually tried to prevent bubbles; his true legacy was gentle pressing of black grapes and master blending'),
      T('他在 1950 年代发明了二氧化碳打气机', '他在 1950 年代發明了二氧化碳打氣機', 'He invented a CO₂ carbonation pump in the 1950s'),
      T('他其实是意大利普罗塞克酒庄的庄主', '他其實是意大利普羅塞克酒莊的莊主', 'He was an Italian Prosecco winemaker'),
      T('他从未酿过葡萄酒，只是设计了香槟酒杯', '他從未釀過葡萄酒，只是設計了香檳酒杯', 'He never made wine and only designed glassware')
    ], 0,
    T('17 世纪冷冬后春季回暖引发瓶内意外二次发酵，常把酒瓶炸裂（当时戏称“魔鬼之酒”）；反而是英国人用厚煤炉玻璃瓶率先迷上了起泡香槟。', '17 世紀冷冬引發瓶內意外二次發酵，反而是英國人用厚玻璃瓶率先迷上了氣泡香檳。', 'Accidental spring refermentation used to shatter bottles; English coal-fired glass helped make sparkling Champagne safe.')
  ),
  Q('s4-sabrage', 'sparkling',
    T('拿破仑骑兵时代流传下来的炫酷开香槟仪式“马刀开香槟（Sabrage）”，真正的物理原理是？', '拿破崙騎兵時代流傳下來的炫酷開香檳儀式「馬刀開香檳（Sabrage）」，真正的物理原理是？', 'What actually happens physically during the ceremonial “Sabrage” (sabering a Champagne bottle)?'),
    [
      T('刀背顺着瓶身合模线轻推撞击瓶口玻璃凸缘，配合 6 个大气压将整段玻璃瓶口连同软木塞干脆齐切弹飞', '刀背順著瓶身合模線輕推撞擊瓶口玻璃凸緣，配合 6 個大氣壓將整段玻璃瓶口連同軟木塞乾脆齊切彈飛', 'Sliding the dull spine along the seam strikes the lip, letting internal pressure snap the glass collar and cork cleanly off'),
      T('用锋利刀刃把软木塞像切萝卜一样横向切开', '用鋒利刀刃把軟木塞像切蘿蔔一樣橫向切開', 'Slicing through the cork with a razor-sharp edge'),
      T('把刀插进瓶塞里撬出来', '把刀插進瓶塞裡撬出來', 'Prying the cork out with the blade tip'),
      T('必须先摇晃酒瓶 50 下再猛砍瓶身中间', '必須先搖晃酒瓶 50 下再猛砍瓶身中間', 'Shaking 50 times and chopping the middle of the bottle')
    ], 0,
    T('马刀开香槟一定要把瓶颈冰到极冷且使用刀背，高气压会把任何细碎玻璃向外喷走；第一小口习惯先倒掉一点再侍酒。', '馬刀開香檳一定要把瓶頸冰到極冷且使用刀背，高氣壓會把碎屑向外帶走。', 'Chilling the neck and using the blunt back of the sabre creates a clean break blown outward by 6 bar pressure.')
  ),
  Q('s4-nucleation-bubbles', 'sparkling',
    T('仔细看香槟杯里一串串优雅升腾的气泡，为什么它们总是从杯底固定几个点源源不断冒出来？', '仔細看香檳杯裡一串串優雅升騰的氣泡，為什麼它們總是從杯底固定幾個點源源不斷冒出來？', 'Why do fine streams of Champagne bubbles rise continuously from specific fixed points in the glass?'),
    [
      T('靠杯底激光蚀刻的微小起泡点或极微纤维（成核点）触发二氧化碳析出成泡', '靠杯底雷射蝕刻的微小起泡點或極微纖維（成核點）觸發二氧化碳析出成泡', 'Microscopic laser-etched nucleation points or tiny fibres trigger dissolved CO₂ to form bubble streams'),
      T('因为杯底藏着微型电动打气泵', '因為杯底藏著微型電動打氣泵', 'A hidden micro-pump inside the glass stem'),
      T('因为香槟里加入了跳跳糖粉末', '因為香檳裡加入了跳跳糖粉末', 'Popping candy is dissolved in the wine'),
      T('因为空气从玻璃外面渗进了杯子', '因為空氣從玻璃外面滲進了杯子', 'Air leaks through the glass from outside')
    ], 0,
    T('如果水晶杯绝对光滑无瑕，香槟几乎冒不出漂亮气泡串；因此 Riedel、Zalto 等高端香槟杯底常有肉眼难见的激光微雕起泡点。', '如果水晶杯絕對光滑無瑕，香檳幾乎冒不出漂亮氣泡串，因此高端香檳杯底常有雷射微雕起泡點。', 'Top Champagne stems feature microscopic laser-etched points at the base to sustain a fine, lively bead.')
  ),
  Q('s4-bubbles-count', 'sparkling',
    T('据香槟物理学家 Gérard Liger-Belair 测算，一瓶 750 ml 标准香槟大约蕴含多少个气泡的二氧化碳量？', '據香檳物理學家 Gérard Liger-Belair 測算，一瓶 750 ml 標準香檳大約蘊含多少個氣泡的二氧化碳量？', 'Roughly how many bubbles’ worth of CO₂ can a single 750 ml bottle of Champagne produce?'),
    [
      T('约 2,000 万至 4,900 万个细密气泡', '約 2,000 萬至 4,900 萬個細密氣泡', 'Roughly 20 to 49 million tiny bubbles'),
      T('大约只有 500 个气泡', '大約只有 500 個氣泡', 'Only around 500 bubbles'),
      T('大约 10,000 个气泡', '大約 10,000 個氣泡', 'Around 10,000 bubbles'),
      T('不到 100 个气泡', '不到 100 個氣泡', 'Fewer than 100 bubbles')
    ], 0,
    T('每毫升香槟都蕴含数万微泡，气泡破裂瞬间把芳香分子喷溅到杯口空气中，这就是香槟格外迷人的感官魔力。', '氣泡破裂瞬間把芳香分子噴濺到杯口空氣中，這正是香檳格外迷人的感官魔力。', 'Bursting bubbles aerosolise aromatic compounds right into the headspace above the glass.')
  ),
  Q('s4-coupe-legend', 'sparkling',
    T('关于宽口浅碟香槟杯（Coupe）与现代侍酒师对其的态度，以下哪项最准确？', '關於寬口淺碟香檳杯（Coupe）與現代侍酒師對其的態度，以下哪項最準確？', 'How do modern sommeliers view the vintage wide, shallow Champagne coupe glass?'),
    [
      T('造型复古浪漫适合搭香槟塔，但开口太宽导致气泡与香气散失极快，专业品鉴顶级香槟并不推荐', '造型復古浪漫適合搭香檳塔，但開口太寬導致氣泡與香氣散失極快，專業品鑑頂級香檳並不推薦', 'Glamorous for Champagne towers, yet too wide — bubbles and aromas dissipate rapidly, so tulip glasses are preferred'),
      T('它是保留气泡最久的专业比赛标准杯', '它是保留氣泡最久的專業比賽標準杯', 'It preserves bubbles longer than any other glass'),
      T('只有用碟形杯喝香槟才算懂酒', '只有用碟形杯喝香檳才算懂酒', 'The only glass accepted by fine sommeliers'),
      T('碟形杯只用来装波尔多红酒', '碟形杯只用來裝波爾多紅酒', 'Used exclusively for Bordeaux reds')
    ], 0,
    T('派对搭香槟塔用 Coupe 氛围拉满，但认真品鉴 Krug、Dom Pérignon、Selosse 时请果断换郁金香杯或标准白葡萄酒杯。', '派對搭香檳塔用 Coupe 氛圍拉滿，但認真品鑑頂級香檳時請果斷換鬱金香杯或白葡萄酒杯。', 'Save coupes for retro parties and towers; use a tulip or white-wine stem for serious Champagne tasting.')
  ),
  Q('s4-bottle-sizes', 'sparkling',
    T('香槟拥有葡萄酒界最富戏剧性的大瓶装命名体系（多取自圣经国王），其中相当于 20 瓶标准装（15 升）的巨无霸叫？', '香檳擁有葡萄酒界最富戲劇性的大瓶裝命名體系，其中相當於 20 瓶標準裝（15 升）的巨無霸叫？', 'Champagne’s oversized bottles are named after biblical kings — what is the massive 15-litre (20-bottle) format called?'),
    [
      T('尼布甲尼撒（Nebuchadnezzar，15 L）', '尼布甲尼撒（Nebuchadnezzar，15 L）', 'Nebuchadnezzar (15 L)'),
      T('半瓶装（Demi，0.375 L）', '半瓶裝（Demi，0.375 L）', 'Demi (0.375 L)'),
      T('马格南（Magnum，1.5 L）', '馬格南（Magnum，1.5 L）', 'Magnum (1.5 L)'),
      T('耶罗波安（Jeroboam，3 L）', '耶羅波安（Jeroboam，3 L）', 'Jeroboam (3 L)')
    ], 0,
    T('常见规格速记：Magnum 1.5L（2瓶）→ Jeroboam 3L（4瓶）→ Methuselah 6L（8瓶）→ Salmanazar 9L（12瓶）→ Balthazar 12L（16瓶）→ Nebuchadnezzar 15L（20瓶）。', 'Magnum 1.5L → Jeroboam 3L → Methuselah 6L → Nebuchadnezzar 15L，是香檳慶典的經典序列。', 'Magnum (1.5L), Jeroboam (3L), Methuselah (6L), and Nebuchadnezzar (15L) crown Champagne celebrations.')
  ),
  Q('s4-grand-cru-count', 'sparkling',
    T('香槟区共有三百多个酿酒村庄，其中站在金字塔最顶端、享有 100% 评级的特级村（Grand Cru）一共有多少个？', '香檳區共有三百多個釀酒村莊，其中站在金字塔最頂端、享有 100% 評級的特級村（Grand Cru）一共有多少個？', 'Out of more than 300 Champagne villages, how many hold top Grand Cru status?'),
    [
      T('17 个特级村（以及 42 个一级村 Premier Cru）', '17 個特級村（以及 42 個一級村 Premier Cru）', '17 Grand Cru villages (plus 42 Premier Cru villages)'),
      T('3 个特级村', '3 個特級村', 'Only 3 villages'),
      T('185 个特级村', '185 個特級村', '185 villages'),
      T('香槟区所有村庄全是特级村', '香檳區所有村莊全是特級村', 'Every village is Grand Cru')
    ], 0,
    T('不同于勃艮第把单一小块地评为特级园，香槟的 Grand Cru 是按“整座村庄”授予的，如 Le Mesnil-sur-Oger、Avize、Aÿ、Ambonnay。', '不同於勃艮第按地塊評級，香檳的 Grand Cru 是按「整座村莊」授予的。', 'Unlike Burgundy’s vineyard-level Grand Crus, Champagne grants Grand Cru status to 17 entire villages.')
  ),
  Q('s4-chalk-crayeres', 'sparkling',
    T('香槟区之所以能诞生世界最顶级的起泡酒，地下数百米深的古老白垩土（Chalk）与罗马时期白垩酒窖（Crayères）起到了什么神奇作用？', '香檳區之所以能誕生世界最頂級的氣泡酒，地下深處古老白堊土與白堊酒窖（Crayères）起到了什麼神奇作用？', 'How does Champagne’s ancient marine chalk soil and underground Crayères chalk cellars elevate its wines?'),
    [
      T('多孔白垩土像天然海绵雨季排水、旱季供水并反射阳光，地下酒窖则全年恒温约 10–12°C 适合漫长酒泥陈年', '多孔白堊土像天然海綿雨季排水、旱季供水，地下酒窖全年恆溫約 10–12°C 適合漫長陳年', 'Porous chalk regulates water like a sponge and reflects warmth, while chalk cellars stay a constant 10–12°C for long ageing'),
      T('白垩土会让葡萄尝起来像粉笔灰一样甜', '白堊土會讓葡萄嚐起來像粉筆灰一樣甜', 'Chalk makes grapes taste sugary sweet'),
      T('白垩土会让地下酒窖温度高达 40°C', '白堊土會讓地下酒窖溫度高達 40°C', 'Chalk keeps cellars heated to 40°C'),
      T('白垩土只用来刷白酒庄外墙，与种葡萄无关', '白堊土只用來刷白酒莊外牆，與種葡萄無關', 'Chalk is only used to paint walls')
    ], 0,
    T('7,000 万年前古海洋贝类沉积形成的白垩岩，既是香槟的矿感风土源泉，又是 Ruinart、Taittinger、Krug 珍贵的世界遗产地下酒窖。', '7,000 萬年前古海洋沉積的白堊岩，既是香檳風土源泉，也是世界遺產地下酒窖。', 'Ancient marine chalk acts as both a natural moisture sponge in the vineyard and a cool cellar beneath Reims.')
  ),
  Q('s4-cuvee-vs-taille', 'sparkling',
    T('香槟压榨法规规定每 4,000 公斤葡萄只能榨取 2,550 升果汁，其中最纯净的前 2,050 升头道汁叫什么？', '香檳壓榨法規規定每 4,000 公斤葡萄只能榨取 2,550 升果汁，其中最純淨的前 2,050 升頭道汁叫什麼？', 'Champagne law limits pressing 4,000 kg of grapes to 2,550 litres — what is the prized purest first 2,050 litres called?'),
    [
      T('头汁（Cuvée，酸度最精致、最适合长年陈年；后 500 升称 Taille 尾汁）', '頭汁（Cuvée，酸度最精緻、最適合長年陳年；後 500 升稱 Taille 尾汁）', 'Cuvée (the finest, highest-acid heart of the press; the final 500 L is the Taille)'),
      T('酒泥（Lees）', '酒泥（Lees）', 'Lees'),
      T('补液（Dosage）', '補液（Dosage）', 'Dosage'),
      T('酒花（Flor）', '酒花（Flor）', 'Flor')
    ], 0,
    T('像 Laurent-Perrier La Cuvée、Krug、Salon 等顶级佳酿常常坚持 100% 只采用最纯净的 Cuvée 头汁。', '顶级香檳常堅持 100% 只採用最純淨的 Cuvée 頭汁。', 'Many prestige cuvées are crafted exclusively from the pure first-press Cuvée.')
  ),
  Q('s4-saignee-rose', 'sparkling',
    T('香槟区酿造桃红香槟有两种合法工艺：主流是“白基酒调配少量静红酒”，另一种更稀有、色泽更深、果味更奔放的是？', '香檳區釀造桃紅香檳有兩種合法工藝：主流是「白基酒調配少量靜紅酒」，另一種更稀有、色澤更深、果味更奔放的是？', 'Alongside blending still red wine into white base wine, what is the rarer, more intense method for making Rosé Champagne?'),
    [
      T('浸皮放血法（Rosé de Saignée），让黑皮诺带皮短浸上色，如 Laurent-Perrier Cuvée Rosé', '浸皮放血法（Rosé de Saignée），讓黑皮諾帶皮短浸上色，如 Laurent-Perrier Cuvée Rosé', 'Rosé de Saignée — brief skin maceration of Pinot Noir, as in Laurent-Perrier Cuvée Rosé'),
      T('往香槟里滴入覆盆子糖浆', '往香檳裡滴入紅桑子糖漿', 'Adding raspberry syrup at dosage'),
      T('在阳光下暴晒三天变粉红', '在陽光下暴曬三天變粉紅', 'Sun-bleaching red wine for three days'),
      T('只用白葡萄霞多丽在红木桶陈年', '只用白葡萄霞多麗在紅木桶陳年', 'Ageing Chardonnay in red-painted barrels')
    ], 0,
    T('浸皮法桃红香槟难度极高，时间差几小时颜色和单宁就会失控，因此格外受藏家追捧。', '浸皮法桃紅香檳極考驗釀酒師精準度，果香濃郁深邃，備受藏家追捧。', 'Saignée Rosé Champagne demands split-second skin contact timing and yields rich, vinous fruit.')
  ),
  Q('s4-meunier-star', 'sparkling',
    T('过去曾被低估的香槟第三大品种莫尼耶（Meunier），如今因 Jérôme Prévost 等传奇酒农身价暴涨，它在香槟葡萄园里最大的天然优势是？', '過去曾被低估的香檳第三大品種莫尼耶（Meunier），如今因 Jérôme Prévost 等傳奇酒農身價暴漲，它最大的天然優勢是？', 'Once overlooked, Meunier now powers cult Champagnes like Jérôme Prévost — what is its key natural vineyard advantage?'),
    [
      T('发芽晚、成熟早、抗春季霜冻能力强，在马恩河谷黏土坡地表现极佳且果香迷人', '發芽晚、成熟早、抗春季霜凍能力強，在馬恩河谷黏土坡地表現極佳且果香迷人', 'Buds late and ripens early, resisting spring frosts while delivering plush fruit on clay slopes'),
      T('它是白葡萄品种，皮薄无色', '它是白葡萄品種，皮薄無色', 'It is a white-skinned grape'),
      T('它完全不需要阳光就能成熟', '它完全不需要陽光就能成熟', 'It ripens in total darkness'),
      T('它酿出的酒酒精度天然高达 18%', '它釀出的酒酒精度天然高達 18%', 'It naturally ferments to 18% ABV')
    ], 0,
    T('法语 Meunier 意为“磨坊主”，因为它的叶片背面覆有一层酷似面粉的白色绒毛！', '法語 Meunier 意為「磨坊主」，因為葉片背面覆有一層酷似麵粉的白色絨毛！', 'Meunier means “miller” in French — named for the white flour-like down on the underside of its leaves.')
  ),
  Q('s4-muselet-turns', 'sparkling',
    T('一个有趣的侍酒冷知识：开香槟时拧松软木塞外面的金属铁丝网套（Muselet），标准出厂状态下通常需要拧几半圈？', '一個有趣的侍酒冷知識：開香檳時擰鬆軟木塞外面的金屬鐵絲網套（Muselet），標準出廠狀態下通常需要擰幾半圈？', 'A fun sommelier trivia fact: how many half-turns does it universally take to untwist a Champagne wire cage (muselet)?'),
    [
      T('固定 6 个半圈（全行业通用标准）', '固定 6 個半圈（全行業通用標準）', 'Exactly six half-turns (industry standard worldwide)'),
      T('随机 1 到 20 圈不等', '隨機 1 到 20 圈不等', 'Randomly between 1 and 20 turns'),
      T('只需拧半圈就会弹开', '只需擰半圈就會彈開', 'Just a single half-turn'),
      T('需要用剪刀剪断铁丝', '需要用剪刀剪斷鐵絲', 'Must be cut with wire cutters')
    ], 0,
    T('无论 300 元的基础香槟还是 20,000 元的 Krug 单一园，工业装瓶标准一律是精准的 6 个半圈；记住拧松时大拇指务必一直按在塞顶！', '無論入門還是頂級香檳，標準一律是精準 6 個半圈；擰鬆時大拇指務必按穩塞頂！', 'Every Champagne cage is twisted six half-turns — keep your thumb over the cork the moment you start untwisting.')
  ),
  Q('s4-saten-franciacorta', 'sparkling',
    T('在意大利伦巴第弗朗齐亚科塔（Franciacorta）酒单上看到 “Satèn” 这个专属术语，代表这款传统法起泡酒有何特别之处？', '在意大利倫巴第弗朗齊亞科塔（Franciacorta）酒單上看到「Satèn」這個專屬術語，代表這款傳統法氣泡酒有何特別之處？', 'What makes a Franciacorta labelled “Satèn” unique on an Italian wine list?'),
    [
      T('100% 白葡萄酿造且瓶内气压控制在 5 bar 以下，口感如丝绸（Silk）般柔滑绵密', '100% 白葡萄釀造且瓶內氣壓控制在 5 bar 以下，口感如絲綢般柔滑綿密', 'Always Blanc de Blancs bottled at lower pressure (<5 bar) for a famously silky, creamy mousse'),
      T('一定是深红色的高单宁起泡酒', '一定是深紅色的高單寧氣泡酒', 'Always a deep red tannic sparkling'),
      T('一定是残糖超过 80 g/L 的极甜酒', '一定是殘糖超過 80 g/L 的極甜酒', 'Always ultra-sweet with >80 g/L sugar'),
      T('必须采用人工打气法酿造', '必須採用人工打氣法釀造', 'Made by artificial CO₂ injection')
    ], 0,
    T('Satèn 源自“丝绸（Satin）”，气压更轻柔、气泡像奶油慕斯一样细腻，非常讨喜易饮。', 'Satèn 源自「絲綢」，氣壓更輕柔、氣泡像忌廉慕斯般細膩。', 'Satèn means silky — lower bottle pressure softens the bubbles into a velvety creaminess.')
  ),
  Q('s4-pet-nat', 'sparkling',
    T('在时髦自然酒吧与先锋餐厅爆火的 “Pét-Nat（自然起泡酒）” 常带有一点云雾般的微浑和啤酒皇冠盖，它的酿造法叫？', '在時髦自然酒吧與先鋒餐廳爆火的「Pét-Nat（自然氣泡酒）」常帶有一點微渾和皇冠蓋，它的釀造法叫？', 'Trendy Pét-Nat sparkling wines often look lightly hazy and wear a crown cap — what method makes them?'),
    [
      T('祖先法（Méthode Ancestrale）：一次发酵尚未完成就封瓶，不加糖不除渣自然产气', '祖先法（Méthode Ancestrale）：一次發酵尚未完成就封瓶，不加糖不除渣自然產氣', 'Ancestral Method — bottled before primary fermentation finishes, trapping natural fizz without disgorging'),
      T('直接把啤酒和白葡萄酒混合', '直接把啤酒和白葡萄酒混合', 'Blending beer with white wine'),
      T('必须陈年 15 年才装瓶', '必須陳年 15 年才裝瓶', 'Aged 15 years in oak before bottling'),
      T('在高压罐里二次加糖发酵', '在高壓罐裡二次加糖發酵', 'Second tank fermentation with added sugar')
    ], 0,
    T('祖先法比香槟传统法还要古老数百年，保留野生果味与微浑酵母质感，冰透后像成年人的高级手工果汽。', '祖先法比香檳傳統法更古老，冰透後果味鮮活野趣。', 'Predating Champagne itself, the Ancestral Method delivers fresh, cloudy, artisanal fizz.')
  ),
  Q('s4-krug-id', 'sparkling',
    T('库克香槟（Krug）每瓶背标上都印有一串 6 位数的 “Krug ID”，扫码或查询它能看到什么实用信息？', '庫克香檳（Krug）每瓶背標上都印有一串 6 位數的「Krug ID」，查詢它能看到什麼實用信息？', 'Every bottle of Krug carries a 6-digit “Krug ID” on the back label — what does it reveal?'),
    [
      T('这瓶酒确切的除渣季度、基酒年份构成、调配比例与酒窖故事', '這瓶酒確切的除渣季度、基酒年份構成、調配比例與酒窖故事', 'The exact disgorgement quarter, base vintage breakdown, blend composition, and cellar notes'),
      T('只是一串随机抽奖验证码', '只是一串隨機抽獎驗證碼', 'A random lottery code'),
      T('葡萄采摘工人的手机号', '葡萄採摘工人的手機號', 'The vineyard picker’s phone number'),
      T('规定必须开瓶的截止日期', '規定必須開瓶的截止日期', 'A strict expiration date')
    ], 0,
    T('Krug ID 的第一位代表季度、后两位代表除渣年份（如 423... 代表 2023 年第 4 季度除渣），帮藏家精准追踪瓶陈演进。', 'Krug ID 標示除渣季度與年份，方便藏家精準追蹤這瓶庫克的瓶陳演進。', 'Krug ID reveals disgorgement timing and blend history, helping collectors track bottle age.')
  ),
  Q('s4-salon-vintages', 'sparkling',
    T('白丘勒梅尼尔传奇名庄沙龙（Salon Le Mesnil）被称为香槟界最挑剔的“孤傲王者”，因为它在过去一百年间大约只出产了多少个年份？', '白丘勒梅尼爾傳奇名莊沙龍（Salon Le Mesnil）被稱為香檳界最挑剔的「孤傲王者」，過去百年間大約只出產了多少個年份？', 'Why is Salon Le Mesnil considered Champagne’s most selective house over the past century?'),
    [
      T('仅在极少数完美年份发布，百年来只酿了四十多个年份（且只做单一村单一品种白中白）', '僅在極少數完美年份發布，百年來只釀了四十多個年份（且只做單一村單一品種白中白）', 'Released only in extraordinary years — barely ~45 vintages in over a century, always 100% Le Mesnil Chardonnay'),
      T('每年固定出产 10 款不同甜度香槟', '每年固定出產 10 款不同甜度香檳', 'Releases 10 styles every single year'),
      T('它只生产无年份入门香槟', '它只生產無年份入門香檳', 'Produces only Non-Vintage entry cuvées'),
      T('它只用黑皮诺酿造桃红香槟', '它只用黑皮諾釀造桃紅香檳', 'Makes only Pinot Noir rosé')
    ], 0,
    T('不达沙龙标准的年份，葡萄全数交给同门姐妹酒庄德拉莫特（Delamotte）酿造——所以买 Delamotte Blanc de Blancs 堪称喝到“小沙龙”风土的秘诀！', '不達沙龍標準的年份葡萄交給姐妹莊 Delamotte 釀造，因此 Delamotte 白中白堪稱高性價比「小沙龍」！', 'In non-Salon years, the fruit goes to sister house Delamotte — making Delamotte Blanc de Blancs a famous insider secret.')
  ),
  Q('s4-non-mlf-style', 'sparkling',
    T('像 Gosset、Lanson、Krug、Salon 等顶级名庄刻意“阻止苹果酸-乳酸发酵（Non-MLF）”，这会让香槟呈现什么风格？', '像 Gosset、Lanson、Krug、Salon 等頂級名莊刻意「阻止蘋果酸-乳酸發酵（Non-MLF）」，這會讓香檳呈現什麼風格？', 'Why do prestige houses like Salon, Krug, Gosset, and Lanson block malolactic conversion (Non-MLF)?'),
    [
      T('保留刀锋般明亮的青苹果锐利酸度，极大延长数十年陈年潜力与清新张力', '保留刀鋒般明亮的青蘋果銳利酸度，極大延長數十年陳年潛力與清新張力', 'Preserves razor-sharp malic acidity, giving electric freshness and multi-decade ageing stamina'),
      T('让香槟喝起来充满厚重黄油奶味', '讓香檳喝起來充滿厚重牛油奶味', 'Creates heavy buttery creaminess'),
      T('彻底消除所有气泡', '徹底消除所有氣泡', 'Removes all bubbles'),
      T('让酒变成深宝石红色', '讓酒變成深寶石紅色', 'Turns the wine deep ruby red')
    ], 0,
    T('保留尖锐青苹果酸需要更长酒泥陈年去打磨圆融，但也赋予这些名庄跨越二三十年依然青春鲜活的魔力。', '保留青蘋果酸需要更長陳年打磨，卻賦予名莊跨越數十年依然青春鮮活的魔力。', 'Blocking MLF keeps vibrant acidity intact so the Champagne stays electric even after 20–30 years.')
  ),
  Q('s4-english-chalk', 'sparkling',
    T('英格兰南部萨塞克斯、肯特郡的 Nyetimber、Gusbourne 屡次在盲品中击败法国香槟，其地质上的天然秘密是什么？', '英格蘭南部薩塞克斯、肯特郡的 Nyetimber、Gusbourne 屢次在盲品中擊敗法國香檳，其地質上的天然秘密是什麼？', 'What geological advantage explains why English sparkling wines from Sussex and Kent rival Champagne in blind tastings?'),
    [
      T('与法国香槟区同属一条横跨英吉利海峡的巴黎盆地白垩地质带，且气候更冷凉、生长期更长', '與法國香檳區同屬一條橫跨英吉利海峽的巴黎盆地白堊地質帶，且氣候更冷涼', 'They sit on the exact same Paris Basin chalk seam running under the English Channel, with an even cooler climate'),
      T('英国葡萄全部种在火山熔岩上', '英國葡萄全部種在火山熔岩上', 'Grown on active volcanic lava'),
      T('英国法规允许往酒里加香精', '英國法規允許往酒裡加香精', 'Flavourings are added during bottling'),
      T('英国气候比西班牙南部更炎热', '英國氣候比西班牙南部更炎熱', 'England is hotter than southern Spain')
    ], 0,
    T('随着全球变暖，英格兰南部如今的温度恰恰接近几十年前香槟区的黄金区间，连 Taittinger、Pommery 等香槟巨头也纷纷赴英买地建庄。', '全球變暖讓英格蘭南部氣溫逼近昔日香檳黃金區間，連香檳巨頭也紛紛赴英買地建莊。', 'Major Champagne houses like Taittinger and Pommery have even invested in English chalk vineyards.')
  ),
  Q('s4-cartizze-prosecco', 'sparkling',
    T('在意大利威尼托普罗塞克产区，被誉为普罗塞克“特级园”的传奇陡峭山坡叫什么？', '在意大利威尼托普羅塞克產區，被譽為普羅塞克「特級園」的傳奇陡峭山坡叫什麼？', 'Which prized steep hillside in Valdobbiadene is celebrated as the “Grand Cru” of Prosecco?'),
    [
      T('卡尔蒂泽（Cartizze，面积仅约 107 公顷）', '卡爾蒂澤（Cartizze，面積僅約 107 公頃）', 'Cartizze (a tiny 107-hectare amphitheatre)'),
      T('波雅克（Pauillac）', '波雅克（Pauillac）', 'Pauillac'),
      T('白丘（Côte des Blancs）', '白丘（Côte des Blancs）', 'Côte des Blancs'),
      T('巴罗萨（Barossa）', '巴羅薩（Barossa）', 'Barossa')
    ], 0,
    T('Cartizze 山坡全手工采摘，地价位居意大利之巅，酿出的 Prosecco Superiore di Cartizze DOCG 花果香极为细腻优雅。', 'Cartizze 山坡全手工採摘，釀出的 Prosecco Superiore di Cartizze 花果香極為細膩優雅。', 'Hand-harvested Cartizze is Italy’s most expensive Prosecco terroir, yielding silky, fragrant DOCG fizz.')
  ),
  Q('s4-champagne-fried-chicken', 'sparkling',
    T('米其林侍酒师圈里有一个广为流传的“高雅配接地气”神级搭配：干型香槟配上哪种日常美食竟然惊为天人？', '米芝蓮侍酒師圈裡有一個廣為流傳的「高雅配接地氣」神級搭配：乾型香檳配上哪種日常美食竟然驚為天人？', 'Which everyday comfort food is a famous Michelin-sommelier cult pairing with dry Champagne?'),
    [
      T('酥脆炸鸡、薯片或日式天妇罗（高酸与气泡瞬间切油解腻、脆香加倍）', '酥脆炸雞、薯片或日式天婦羅（高酸與氣泡瞬間切油解膩、脆香加倍）', 'Crispy fried chicken, salted potato chips, or tempura — acidity and bubbles cut grease effortlessly'),
      T('冰镇苦瓜汁', '冰鎮苦瓜汁', 'Chilled bitter melon juice'),
      T('极甜奶油翻糖蛋糕', '極甜忌廉翻糖蛋糕', 'Ultra-sweet fondant cake'),
      T('纯黑咖啡不加糖', '純黑咖啡不加糖', 'Unsweetened black espresso')
    ], 0,
    T('咸酥油炸外皮 + 香槟高酸细泡 + 酵母烤面包香，从纽约到东京的侍酒师下班后最爱这一口！', '鹹酥油炸外皮 + 香檳高酸細泡 + 酵母烤香，是全球侍酒師最愛的反差絕配！', 'Salty crisp crunch plus Champagne’s brisk acidity and brioche notes is an unbeatable pairing.')
  ),
  Q('s4-cork-mushroom', 'sparkling',
    T('为什么香槟拔出来的软木塞是下粗上圆的“蘑菇形”，而且越年轻的香槟塞子裙摆张得越开？', '為什麼香檳拔出來的軟木塞是下粗上圓的「蘑菇形」，而且越年輕的香檳塞子裙擺張得越開？', 'Why do Champagne corks look like mushrooms, and why does a freshly corked bottle flare wider than an old one?'),
    [
      T('香槟塞原本是比瓶口粗得多的圆柱体，强力压缩塞入瓶颈；年轻木塞弹性足立刻回弹成宽裙，陈年久了则弹性减弱变窄', '香檳塞原本是比瓶口粗得多的圓柱體，強力壓縮塞入瓶頸；年輕木塞彈性足立刻回彈成寬裙，陳年久了則彈性減弱變窄', 'Compressed from a much wider cylinder — young corks spring back wide, while old corks lose elasticity and stay narrow'),
      T('酒庄专门按年份雕刻成不同胖瘦', '酒莊專門按年份雕刻成不同胖瘦', 'Carved differently by vintage'),
      T('因为老香槟用的是塑料塞', '因為老香檳用的是塑膠塞', 'Old Champagnes use plastic corks'),
      T('裙摆宽窄只取决于开瓶力气大小', '裙擺寬窄只取決於開瓶力氣大小', 'Depends solely on pulling strength')
    ], 0,
    T('这是一个极帅的酒桌实战技巧：看拔出来的香槟塞底部是宽裙（年轻除渣）还是笔直窄柱（除渣已久的老香槟），一眼就能判断它的瓶陈岁月！', '看香檳塞底部是寬裙（年輕除渣）還是筆直窄柱（除渣已久），一眼就能判斷它的瓶陳歲月！', 'A wide flare signals recent disgorgement; a straight narrow “peg” cork signals years of post-disgorgement age.')
  ),
  Q('s4-champagne-cotes-des-bar', 'sparkling',
    T('香槟最南端的巴尔丘（Côte des Bar / Aube）距离兰斯百余公里、反而紧邻勃艮第夏布利，它的土壤和核心品种是？', '香檳最南端的巴爾丘（Côte des Bar / Aube）反而緊鄰勃艮第夏布利，它的土壤和核心品種是？', 'Champagne’s southernmost sub-region, the Côte des Bar (Aube), borders Chablis — what are its signature soil and grape?'),
    [
      T('与夏布利同源的启莫里阶海洋化石石灰岩，种植 80% 以上黑皮诺', '與夏布利同源的啟莫里階海洋化石石灰岩，種植 80% 以上黑皮諾', 'Kimmeridgian fossil limestone (like Chablis), planted over 80% to Pinot Noir'),
      T('火山玄武岩，全种赤霞珠', '火山玄武岩，全種赤霞珠', 'Volcanic basalt planted to Cabernet'),
      T('纯沙漠细沙，全种长相思', '純沙漠細沙，全種長相思', 'Desert sand planted to Sauvignon Blanc'),
      T('花岗岩，只产甜白葡萄酒', '花崗岩，只產甜白葡萄酒', 'Granite producing sweet whites only')
    ], 0,
    T('巴尔丘诞生了 Cédric Bouchard、Drappier 等明星名庄，风格比北部更纯净果香、极具勃艮第酒体质感。', '巴爾丘誕生了 Cédric Bouchard、Drappier 等明星名莊，極具勃艮第酒體質感。', 'Kimmeridgian limestone and Pinot Noir make the Côte des Bar a hotbed of artisanal grower Champagnes.')
  ),
  Q('s4-tasmania-sparkling', 'sparkling',
    T('澳大利亚哪座冷凉海岛因酷似香槟的凉爽气候，诞生了 House of Arras、Jansz 等屡获国际大奖的顶级传统法起泡酒？', '澳洲哪座冷涼海島因酷似香檳的涼爽氣候，誕生了 House of Arras、Jansz 等屢獲國際大獎的頂級傳統法氣泡酒？', 'Which cool Australian island is famed for world-class traditional-method sparkling wines like House of Arras and Jansz?'),
    [
      T('塔斯马尼亚（Tasmania）', '塔斯曼尼亞（Tasmania）', 'Tasmania'),
      T('巴罗萨谷（Barossa Valley）', '巴羅薩谷（Barossa Valley）', 'Barossa Valley'),
      T('猎人谷（Hunter Valley）', '獵人谷（Hunter Valley）', 'Hunter Valley'),
      T('玛格丽特河（Margaret River）', '瑪格麗特河（Margaret River）', 'Margaret River')
    ], 0,
    T('塔斯马尼亚是澳大利亚最南端的冷凉海岛，霞多丽与黑皮诺天然高酸纯净，澳航头等舱与悉尼顶级餐厅常年力推。', '塔斯曼尼亞冷涼海島賦予霞多麗與黑皮諾天然高酸，澳航頭等艙常年力推。', 'Tasmania’s southern maritime chill yields vibrant acidity ideal for long-aged traditional-method sparkling.')
  ),
  Q('s4-cremant-value', 'sparkling',
    T('如果在巴黎餐馆想喝到传统法瓶中二次发酵、带细密气泡与酵母烤香，但预算只有香槟三分之一左右，点酒单上哪类法国酒最聪明？', '如果在巴黎餐館想喝到傳統法氣泡酒但預算只有香檳三分之一，點酒單上哪類法國酒最聰明？', 'What is the smartest French wine-list choice for traditional-method sparkling quality at a fraction of Champagne’s price?'),
    [
      T('克雷芒（Crémant，如 Crémant de Bourgogne、Crémant d’Alsace、Crémant de Loire）', '克雷芒（Crémant，如 Crémant de Bourgogne、Crémant d’Alsace、Crémant de Loire）', 'Crémant (Crémant de Bourgogne, d’Alsace, de Loire, or du Jura)'),
      T('波尔多超级干红', '波爾多超級乾紅', 'Bordeaux Supérieur'),
      T('苏玳贵腐甜白', '蘇玳貴腐甜白', 'Sauternes'),
      T('教皇新堡干红', '教皇新堡乾紅', 'Châteauneuf-du-Pape')
    ], 0,
    T('法国八大 Crémant 法定产区全部强制手工采收与传统法瓶中二次发酵，且至少带酒泥陈年 9–12 个月，是侍酒师私藏的性价比之王。', '法國八大 Crémant 全部強制傳統法瓶中二次發酵，是侍酒師私藏的性價比之王。', 'France’s eight Crémant AOCs mandate hand harvesting and traditional-method bottle fermentation at great value.')
  ),
  Q('s4-champagne-decant', 'sparkling',
    T('顶级老年份香槟或极紧闭的年轻白中白（如 Krug、Selosse、Salon）能不能用大肚酒杯摇杯甚至短时间轻柔醒酒？', '頂級老年份香檳或極緊閉的年輕白中白（如 Krug、Selosse、Salon）能不能用大肚酒杯搖杯甚至短時間輕柔醒酒？', 'Can complex prestige or grower Champagnes like Krug, Selosse, or Salon benefit from swirling in a wine glass or gentle aeration?'),
    [
      T('可以！它们本质上是带气泡的伟大干白葡萄酒，适度透气与略高温度（11–13°C）才能彻底释放深层矿感与坚果香', '可以！它們本質上是帶氣泡的偉大乾白葡萄酒，適度透氣與 11–13°C 才能徹底釋放深層礦感與堅果香', 'Yes — great Champagne is fine wine first; gentle air and 11–13°C unlock its deepest nutty and mineral layers'),
      T('绝对禁止，只要晃一下就会立刻变毒', '絕對禁止，只要晃一下就會立刻變毒', 'Strictly forbidden — swirling spoils Champagne instantly'),
      T('必须倒进搅拌机里高速打发', '必須倒進攪拌機裡高速打發', 'Must be aerated in a kitchen blender'),
      T('只能用吸管直接从瓶口吸', '只能用吸管直接從瓶口吸', 'Must be sipped straight from the bottle with a straw')
    ], 0,
    T('记住大师名言：“先把伟大香槟当成顶级的勃艮第白葡萄酒来对待，只是它恰好带着精致气泡。”', '「先把偉大香檳當成頂級勃艮第白酒來對待，只是它恰好帶著精緻氣泡。」', 'Treat grand Champagne like fine white Burgundy that happens to carry a delicate mousse.')
  ),
  Q('s4-blason-rose-vs-white', 'sparkling',
    T('一顿饭如果只想点一瓶酒从海鲜前菜一路喝到烤鸭、菌菇和微辣主菜，哪一类香槟的跨界搭餐兼容度最惊人？', '一頓飯如果只想點一瓶酒從海鮮前菜一路喝到烤鴨、菌菇和微辣主菜，哪一類香檳的跨界搭餐兼容度最驚人？', 'If you want a single bottle to carry an entire dinner from seafood starters through roast duck and mushrooms, which Champagne shines widest?'),
    [
      T('干型桃红香槟（Brut Rosé Champagne，兼具白酒清爽高酸与红果微单宁骨感）', '乾型桃紅香檳（Brut Rosé Champagne，兼具白酒清爽高酸與紅果微單寧骨感）', 'Dry Rosé Champagne — combining white-wine freshness with subtle red-fruit grip'),
      T('超甜 Doux 甜型香槟', '超甜 Doux 甜型香檳', 'Ultra-sweet Doux Champagne'),
      T('低度甜型 Moscato d’Asti', '低度甜型 Moscato d’Asti', 'Sweet Moscato d’Asti'),
      T('廉价人工注气果味起泡酒', '廉價人工注氣果味氣泡酒', 'Sweet carbonated fruit fizz')
    ], 0,
    T('干型桃红香槟（如 Billecart-Salmon Rosé、Krug Rosé、Egly-Ouriet Rosé）上配生蚝刺身、下配烤鸭牛排毫不违和，是米其林餐厅公认的全场通吃王牌。', '乾型桃紅香檳上配生蠔刺身、下配烤鴨乳鴿毫不違和，是米芝蓮餐廳公認的全場通吃王牌。', 'Brut Rosé Champagne bridges raw seafood, roast duck, and savoury dishes seamlessly.')
  ),
  Q('s4-champagne-climate', 'sparkling',
    T('香槟区位于北纬约 49° 的葡萄种植冷凉北界，正是这种“ barely ripe（勉强成熟）”的凉爽气候赋予了香槟什么无可替代的特质？', '香檳區位於北緯約 49° 的葡萄種植冷涼北界，正是這種涼爽氣候賦予了香檳什麼無可替代的特質？', 'Champagne sits near the cool 49th parallel limit of viticulture — what irreplaceable hallmark does this give its wines?'),
    [
      T('极高天然酸度与低糖高张力的清爽基酒，经二次发酵与多年陈年后依然骨感鲜活不腻口', '極高天然酸度與低糖高張力的清爽基酒，經二次發酵與多年陳年後依然骨感鮮活不膩口', 'Electrifying natural acidity and delicate base-wine tension that keep aged Champagne razor-fresh'),
      T('极高糖分与 16% 超高酒精度', '極高糖分與 16% 超高酒精度', 'Extreme sugar and 16% alcohol'),
      T('浓重的果酱甜腻感', '濃重的果醬甜膩感', 'Heavy jammy sweetness'),
      T('全年零酸度的柔和口感', '全年零酸度的柔和口感', 'Zero acidity year-round')
    ], 0,
    T('温暖产区酿起泡酒往往酸度不足显笨重；香槟的冷凉酸度骨架正是它历经十年酒泥陈年仍神采奕奕的根基。', '冷涼酸度骨架正是香檳歷經十年酒泥陳年仍神采奕奕的根基。', 'Cool-climate acidity is the structural spine that lets Champagne age for decades without feeling heavy.')
  ),
  Q('s4-perp-reserve', 'sparkling',
    T('Louis Roederer 把经典无年份酒款改名为 “Collection 244 / 245”，背后引入的核心高端酿造理念是？', 'Louis Roederer 把經典無年份酒款改名為「Collection 244 / 245」，背後引入的核心高端釀造理念是？', 'What winemaking innovation sits behind Louis Roederer’s shift to numbered “Collection” Champagnes (244, 245)?'),
    [
      T('标注当年份基酒批次号，并融入跨多年份循环的“永续珍藏基酒（Perpetual Reserve）”提升复杂度与透明度', '標註當年份基酒批次號，並融入跨多年份循環的「永續珍藏基酒（Perpetual Reserve）」提升複雜度與透明度', 'Numbering each harvest release while blending in a multi-vintage Perpetual Reserve for deeper complexity and transparency'),
      T('代表每瓶酒含有 244 颗葡萄', '代表每瓶酒含有 244 顆葡萄', 'Each bottle uses exactly 244 grapes'),
      T('代表这款酒售价固定 244 欧元', '代表這款酒售價固定 244 歐元', 'Fixed retail price of €244'),
      T('代表改成了罐中法起泡酒', '代表改成了罐中法氣泡酒', 'Switched to tank-method fermentation')
    ], 0,
    T('如今越来越多顶级香槟（如 Krug Edition、Jacquesson 746、Roederer Collection）用编号透明呈现每一次调配的基酒年份与风土印记。', '越來越多頂級香檳用編號透明呈現每一次調配的基酒年份與風土印記。', 'Numbered releases like Krug Editions, Jacquesson 700s, and Roederer Collection celebrate vintage individuality.')
  ),
  Q('s4-riddling-widow', 'sparkling',
    T('香槟史上把浑浊发酵液变成晶莹剔透的划时代发明“斜孔转瓶架（Pupitre）”，是由哪位传奇女性酒庄掌门人推动完善的？', '香檳史上把渾濁發酵液變成晶瑩剔透的劃時代發明「斜孔轉瓶架（Pupitre）」，是由哪位傳奇女性酒莊掌門人推動完善的？', 'Which legendary Champagne matriarch pioneered the riddling table (pupitre) that made Champagne crystal clear?'),
    [
      T('凯歌夫人（Madame Barbe-Nicole Clicquot / Veuve Clicquot）', '凱歌夫人（Madame Barbe-Nicole Clicquot / Veuve Clicquot）', 'Madame Clicquot (Veuve Clicquot)'),
      T('拿破仑的妹妹', '拿破崙的妹妹', 'Napoleon’s sister'),
      T('玛丽皇后', '瑪麗皇后', 'Marie Antoinette'),
      T('维多利亚女王', '維多利亞女王', 'Queen Victoria')
    ], 0,
    T('27 岁守寡接手酒庄的凯歌夫人不仅发明了转瓶架，还首创了年份香槟与调配法桃红香槟，堪称香槟界一代宗师（旗舰 La Grande Dame 正是致敬她）。', '凱歌夫人不僅完善轉瓶架，還首創年份香檳與調配法桃紅香檳，旗艦 La Grande Dame 正是致敬她。', 'Madame Clicquot revolutionised Champagne with the riddling table, first vintage bottling, and blended rosé.')
  ),
  Q('s4-sparkling-price-why', 'sparkling',
    T('为什么一瓶真正的法国香槟通常比同级别意大利 Prosecco 贵出三到五倍？', '為什麼一瓶真正的法國香檳通常比同級別意大利 Prosecco 貴出三到五倍？', 'Why does authentic Champagne typically cost 3–5× more than everyday Prosecco?'),
    [
      T('核心地价昂贵、强制全手工采摘、耗时的逐瓶传统法二次发酵与至少 15–36 个月以上酒窖占库陈年成本', '核心地價昂貴、強制全手工採摘、耗時的逐瓶傳統法二次發酵與漫長酒窖佔庫陳年成本', 'Prized chalk land, mandatory hand-harvesting, labour-intensive individual bottle fermentation, and years of cellar ageing'),
      T('只是因为香槟酒瓶多了一张金纸', '只是因為香檳酒瓶多了一張金紙', 'Only because of the gold foil wrapper'),
      T('因为 Prosecco 不需要葡萄酿造', '因為 Prosecco 不需要葡萄釀造', 'Prosecco is not made from grapes'),
      T('因为香槟每一瓶都装 3 升酒', '因為香檳每一瓶都裝 3 升酒', 'Every Champagne bottle holds 3 litres')
    ], 0,
    T('Prosecco 在高压大罐里数周即可装瓶上市；香槟则把数百万瓶酒在地下白垩酒窖里静置数年甚至十余年，时间与工艺成本截然不同。', 'Prosecco 數週即可上市；香檳則在地下白堊窖靜置數年甚至十餘年，時間與工藝成本截然不同。', 'Prosecco can be bottled in weeks via tank method, while Champagne ties up cellar inventory for years.')
  ),
  Q('s4-blanc-de-noirs-color', 'sparkling',
    T('看到酒单上写着 “Blanc de Noirs（黑中白）” 香槟（如 Bollinger PN、Egly-Ouriet Les Crayères），倒进杯里酒液是什么颜色？', '看到酒單上寫著「Blanc de Noirs（黑中白）」香檳，倒進杯裡酒液是什麼顏色？', 'When you pour a “Blanc de Noirs” Champagne (made from 100% black grapes), what colour is the wine in the glass?'),
    [
      T('金黄色或浅稻草白色（偶带极微一丝铜金光泽），绝非红酒色', '金黃色或淺稻草白色（偶帶極微一絲銅金光澤），絕非紅酒色', 'Pale gold or white-straw (occasionally a faint coppery glint) — never red'),
      T('深紫红色', '深紫紅色', 'Deep purple-red'),
      T('纯黑色不透明', '純黑色不透明', 'Opaque pitch black'),
      T('明亮荧光粉红色', '明亮螢光粉紅色', 'Bright neon pink')
    ], 0,
    T('Blanc de Noirs 字面意思就是“黑葡萄酿的白酒”——全靠轻柔整串压榨迅速分离果皮，只取无色清汁。', 'Blanc de Noirs 字面就是「黑葡萄釀的白酒」，全靠輕柔壓榨迅速分離果皮。', 'Blanc de Noirs literally means “white from blacks” — gentle pressing avoids extracting red skin pigment.')
  ),
  Q('s4-grower-vs-house', 'sparkling',
    T('酒单上大酒庄香槟（NM，如 Krug、Pol Roger）与独立酒农香槟（RM，如 Pierre Péters、Agrapart）的核心魅力差异是什么？', '酒單上大酒莊香檳（NM）與獨立酒農香檳（RM）的核心魅力差異是什麼？', 'What is the fundamental stylistic appeal contrasting Grande Marque houses (NM) with Grower Champagnes (RM)?'),
    [
      T('NM 擅长跨产区大视野调配与历年基酒艺术、风格宏大稳定；RM 聚焦自家单一村/地块微风土、个性鲜明如勃艮第', 'NM 擅長跨產區調配與歷年基酒藝術、風格宏大穩定；RM 聚焦自家單一地塊微風土、個性鮮明', 'NM houses master multi-village blending and consistency; RM growers spotlight singular estate terroir and vintage personality'),
      T('RM 一定比 NM 贵十倍', 'RM 一定比 NM 貴十倍', 'RM is always ten times pricier than NM'),
      T('NM 不能使用自家葡萄园', 'NM 不能使用自家葡萄園', 'NM houses are banned from owning vineyards'),
      T('RM 不能在酒标上写 Champagne', 'RM 不能在酒標上寫 Champagne', 'RM cannot print Champagne on the label')
    ], 0,
    T('两者并无绝对高下：许多顶级 NM（如 Roederer、Bollinger）也拥有大片自有特级园，而优秀 RM 则让你像品鉴勃艮第单一园一样读懂香槟每一座小村。', '兩者並無絕對高下，大名莊看調配格局，獨立酒農看單一村微風土。', 'Neither is inherently better — Grandes Marques celebrate blending mastery while growers spotlight micro-terroir.')
  ),
  Q('s4-champagne-glass-fill', 'sparkling',
    T('用标准郁金香香槟杯或白葡萄酒杯倒香槟时，倒酒高度应该控制在什么位置最专业？', '用標準鬱金香香檳杯或白葡萄酒杯倒香檳時，倒酒高度應該控制在什麼位置最專業？', 'How full should a sommelier pour Champagne into a tulip or white-wine glass?'),
    [
      T('约三分之一至不到一半（杯肚最宽处附近），既留足聚香空间又保证每口都冰爽有气泡', '約三分之一至不到一半（杯肚最寬處附近），既留足聚香空間又保證每口都冰爽有氣泡', 'About one-third to just under half (widest bowl point), leaving aroma headroom and keeping every sip chilled'),
      T('必须倒满到齐平杯口快溢出来', '必須倒滿到齊平杯口快溢出來', 'Filled right to the very rim'),
      T('只需倒杯底 1 毫米', '只需倒杯底 1 毫米', 'Just 1 mm at the bottom'),
      T('一定要把冰块一起倒满杯', '一定要把冰塊一起倒滿杯', 'Topped to the brim with ice cubes')
    ], 0,
    T('少量勤倒（且随时把瓶身放回冰桶）是让整顿饭每一杯香槟都维持完美温度与细致气泡的秘诀。', '少量勤倒並隨時放回冰桶，才能讓整頓飯每一杯香檳都維持完美溫度與氣泡。', 'Smaller, more frequent pours straight from the ice bucket keep Champagne crisp and vibrant all evening.')
  ),
  Q('s4-cava-grapes', 'sparkling',
    T('西班牙传统卡瓦（Cava）与顶级科尔皮纳特（Corpinnat）起泡酒最经典的三剑客本土白葡萄是？', '西班牙傳統卡瓦（Cava）與頂級科爾皮納特（Corpinnat）氣泡酒最經典的三劍客本土白葡萄是？', 'Which classic trio of native Catalan white grapes forms the traditional backbone of Cava and Corpinnat?'),
    [
      T('马卡贝奥（Macabeo）、沙雷洛（Xarel·lo）与帕雷亚达（Parellada）', '馬卡貝奧（Macabeo）、沙雷洛（Xarel·lo）與帕雷亞達（Parellada）', 'Macabeo, Xarel·lo, and Parellada'),
      T('赤霞珠、梅洛与西拉', '赤霞珠、梅洛與西拉', 'Cabernet Sauvignon, Merlot, and Syrah'),
      T('格雷拉、灰皮诺与雷司令', '格雷拉、灰皮諾與雷司令', 'Glera, Pinot Grigio, and Riesling'),
      T('内比奥罗、桑娇维塞与科维纳', '內比奧羅、桑嬌維塞與科維納', 'Nebbiolo, Sangiovese, and Corvina')
    ], 0,
    T('其中沙雷洛（Xarel·lo）天然高酸、结构紧致且带地中海茴香草本感，是 Recaredo、Gramona 顶级十年陈 Corpinnat 的灵魂所在。', '其中沙雷洛天然高酸結構緊緻，是西班牙頂級十年陳起泡酒的靈魂。', 'High-acid, herbal Xarel·lo gives top Catalan sparklers like Recaredo and Gramona decades of ageing power.')
  ),
  Q('s4-champagne-aging-color', 'sparkling',
    T('一瓶历经 15 年陈年的顶级年份香槟（如 Dom Pérignon P2 或 2008 年份名庄）倒进杯中，通常呈现怎样的迷人色泽与香气演变？', '一瓶歷經 15 年陳年的頂級年份香檳倒進杯中，通常呈現怎樣的迷人色澤與香氣演變？', 'How do colour and aroma evolve in a 15-year-old prestige vintage Champagne like Dom Pérignon P2?'),
    [
      T('色泽转为明亮深金黄，气泡更细柔，香气从青柠演化为烤榛子、焦糖布丁、白松露与干杏脯', '色澤轉為明亮深金黃，氣泡更細柔，香氣演化為烤榛子、焦糖布甸、白松露與乾杏脯', 'Deepens to luminous gold with creamier mousse and notes of toasted hazelnut, crème brûlée, truffle, and dried apricot'),
      T('变成无色透明矿泉水且毫无香气', '變成無色透明礦泉水且毫無香氣', 'Turns colourless and odourless like water'),
      T('变成鲜艳翠绿色', '變成鮮豔翠綠色', 'Turns bright emerald green'),
      T('气泡变得比可乐还猛烈扎嘴', '氣泡變得比可樂還猛烈扎嘴', 'Bubbles become harsher than soda')
    ], 0,
    T('成熟年份香槟是葡萄酒世界最令人着迷的体验之一：既保留穿透力十足的酸度骨架，又披上奢华的坚果蜂蜜与松露华服。', '成熟年份香檳既有穿透力酸度骨架，又披上堅果蜂蜜與松露華服，極具魅力。', 'Aged prestige Champagne pairs electric acidity with decadent truffle, praline, and honeyed complexity.')
  ),
  Q('s4-vouvray-petillant', 'sparkling',
    T('法国卢瓦尔河谷武弗雷名庄（如 Domaine Huet）出产的 “Pétillant（微起泡）”，与标准香槟在气压上的区别是？', '法國盧瓦爾河谷武弗雷名莊（如 Domaine Huet）出產的「Pétillant（微起泡）」，與標準香檳在氣壓上的區別是？', 'How does a Loire “Pétillant” (like Domaine Huet Vouvray Pétillant) differ in pressure from full sparkling Champagne?'),
    [
      T('气压更轻柔（约 2.5–3 bar，约为香槟的一半），呈现细腻柔和的珍珠微泡，极其衬托白诗南矿感与花香', '氣壓更輕柔（約 2.5–3 bar，約為香檳的一半），呈現細膩柔和的珍珠微泡', 'Half the pressure (~2.5–3 bar vs Champagne’s 5–6 bar), giving a gentle pearly fizz that highlights Chenin Blanc'),
      T('气压是香槟的五倍', '氣壓是香檳的五倍', 'Five times Champagne’s pressure'),
      T('完全零气泡的静止酒', '完全零氣泡的靜止酒', 'Completely still with zero bubbles'),
      T('属于烈性蒸馏白兰地', '屬於烈性蒸餾白蘭地', 'Distilled grape brandy')
    ], 0,
    T('轻轻的珍珠微泡不会冲击味蕾，让卢瓦尔白诗南的榅桲、洋甘菊与白垩矿石感显得格外优雅。', '輕柔珍珠微泡讓白詩南的榲桲、洋甘菊與白堊礦石感顯得格外優雅。', 'Gentle half-pressure lets Vouvray’s quince, chamomile, and chalky Chenin Blanc shine softly.')
  ),
  /* ── 扩充：寰宇一家四大航司贵宾室精选 (QF / MH / JL / CX · 12 题) ── */
  Q('ow-qf-hunter-semillon', 'venues',
    T('在澳洲航空（Qantas）悉尼头等与商务贵宾室酒单中，Brokenwood ILR 与 Tyrrell’s Vat 1 所代表的猎人谷干型赛美蓉（Semillon）最具辨识度的风格特征是？', '在澳洲航空雪梨貴賓室酒單中，Brokenwood ILR 與 Tyrrell’s Vat 1 代表的獵人谷乾型賽美蓉最具辨識度的風格特徵是？', 'In Qantas Sydney First & Business Lounges, what makes Hunter Valley Dry Semillon (Brokenwood ILR, Tyrrell’s Vat 1) globally unique?'),
    [
      T('低酒精度、极高酸度且不经橡木桶，瓶陈后演化出烤吐司与蜂蜜风味', '低酒精度、極高酸度且不經橡木桶，瓶陳後演化出烤多士與蜂蜜風味', 'Low alcohol, razor acidity, unoaked, ageing into buttered toast and honey'),
      T('高酒精度、高单宁且全程重度新美国橡木桶陈酿的浓郁风格', '高酒精度、高單寧且全程重度新美國橡木桶陳釀的濃郁風格', 'High alcohol, heavy tannin, aged exclusively in charred new American oak'),
      T('必须感染贵腐菌才能酿造的极甜型餐后酒，残糖通常超过两百克', '必須感染貴腐菌才能釀造的極甜型餐後酒，殘糖通常超過兩百克', 'Botrytis-affected ultra-sweet dessert wine exceeding 200 g/L residual sugar'),
      T('采用二次瓶中发酵工艺酿造的高气压粉红色桃红起泡酒', '採用二次瓶中發酵工藝釀造的高氣壓粉紅色桃紅氣泡酒', 'High-pressure pink rosé sparkling made via bottle fermentation')
    ], 0,
    T('猎人谷赛美蓉常在 10.5%–11.5% 酒精度早采且零新桶，年轻时清冽如青柠，瓶陈五到十年后凭空长出烤吐司、蜂蜡与柠檬凝乳复杂度，是澳航贵宾室必喝的国宝白葡萄酒。', '獵人谷賽美蓉低酒精零新桶，瓶陳多年後長出烤多士與蜂蠟香氣，是澳航酒廊必試國寶白酒。', 'Hunter Valley Semillon is harvested early with zero oak yet ages decades into waxy, toasty complexity.')
  ),
  Q('ow-qf-tasmania-tolpuddle', 'venues',
    T('澳洲航空悉尼与墨尔本贵宾室重点推荐的 Tolpuddle Vineyard（煤炭河谷），凭借哪两个冷凉气候葡萄品种成为澳大利亚顶级单一园标杆？', '澳洲航空貴賓室重點推薦的塔斯曼尼亞 Tolpuddle Vineyard，憑藉哪兩個冷涼品種成為澳洲頂級單一園標杆？', 'Featured in Qantas First & Business Lounges, Tasmania’s Tolpuddle Vineyard is celebrated as an Australian icon for which two cool-climate grapes?'),
    [
      T('霞多丽与黑皮诺（Chardonnay & Pinot Noir）', '霞多麗與黑皮諾（Chardonnay & Pinot Noir）', 'Chardonnay and Pinot Noir'),
      T('歌海娜与慕合怀特（Grenache & Mourvèdre）', '歌海娜與慕合懷特（Grenache & Mourvèdre）', 'Grenache and Mourvèdre'),
      T('内比奥罗与桑娇维塞（Nebbiolo & Sangiovese）', '內比奧羅與桑嬌維塞（Nebbiolo & Sangiovese）', 'Nebbiolo and Sangiovese'),
      T('马尔贝克与佳美娜（Malbec & Carmenère）', '馬爾貝克與佳美娜（Malbec & Carmenère）', 'Malbec and Carmenère')
    ], 0,
    T('塔斯马尼亚纬度接近南纬 43°，极度冷凉的海洋气候让 Tolpuddle 的霞多丽与黑皮诺兼具勃艮第般精致矿感与纯净果味。', '塔斯曼尼亞冷涼海洋氣候讓 Tolpuddle 的霞多麗與黑皮諾兼具勃艮第般礦感與純淨度。', 'Tasmania’s cool southerly latitude gives Tolpuddle Chardonnay and Pinot Noir taut Burgundian finesse.')
  ),
  Q('ow-mh-cellars-gold', 'venues',
    T('马来西亚航空（Malaysia Airlines）吉隆坡 KLIA 卫星楼黄金与白金贵宾室凭借优异选酒在 Cellars in the Sky 大赛屡获殊荣，其白金贵宾室曾以哪家白丘家族香槟斩获奖项？', '馬來西亞航空吉隆坡 KLIA 貴賓室屢獲 Cellars in the Sky 大獎，其白金貴賓室以哪家白丘獨立香檳斬獲殊榮？', 'Malaysia Airlines’ award-winning KLIA Platinum Lounge earned Cellars in the Sky honours pouring which Côte des Blancs family Champagne house?'),
    [
      T('Philippe Gonet（菲利普·戈内干型香槟）', 'Philippe Gonet（菲利普·戈內乾型香檳）', 'Champagne Philippe Gonet Brut Réserve'),
      T('Prosecco Conegliano（意大利普罗塞克起泡酒）', 'Prosecco Conegliano（意大利普羅塞克氣泡酒）', 'Prosecco Conegliano Valdobbiadene'),
      T('Moscato d’Asti（意大利皮埃蒙特莫斯卡托）', 'Moscato d’Asti（意大利皮埃蒙特莫斯卡托）', 'Moscato d’Asti DOCG'),
      T('Lambrusco Secco（艾米利亚微起泡红酒）', 'Lambrusco Secco（艾米利亞微氣泡紅酒）', 'Lambrusco Secco Frizzante')
    ], 0,
    T('来自白丘特级村 Le Mesnil-sur-Oger 的 Philippe Gonet Brut Réserve 矿感清冽，搭配马航招牌炭烤沙嗲非常解腻。', '來自白丘特級村的 Philippe Gonet 礦感清冽，搭配馬航沙嗲十分解膩。', 'Philippe Gonet from Le Mesnil-sur-Oger brings crisp chalky freshness to KLIA’s Platinum Lounge.')
  ),
  Q('ow-mh-satay-pairing', 'venues',
    T('在马来西亚航空吉隆坡 KLIA 黄金贵宾室享用微辣带花生酱香的招牌炭烤鸡肉/牛肉沙嗲时，以下哪类酒单选酒搭配最和谐？', '在馬航 KLIA 黃金貴賓室享用微辣帶花生醬香的招牌炭烤沙嗲時，酒單上哪類選酒搭配最和諧？', 'When pairing Malaysia Airlines KLIA Golden Lounge’s spiced chargrilled satay with peanut sauce, which lounge wine style harmonises best?'),
    [
      T('果香圆润、单宁柔和的波尔多超级红或柔和澳洲西拉/干型香槟', '果香圓潤、單寧柔和的超級波爾多紅或柔和澳洲西拉／乾型香檳', 'Supple-tannin Bordeaux Supérieur, juicy Shiraz, or crisp Brut Champagne'),
      T('单宁极其生涩且高酒精的年轻未熟巴罗洛干红', '單寧極其生澀且高酒精的年輕未熟巴羅洛乾紅', 'Astringent, high-tannin youthful Barolo'),
      T('高度氧化且极其咸鲜的雪莉酒菲诺配甜花生酱', '高度氧化且極其鹹鮮的雪莉酒配甜花生醬', 'Bone-dry bitter vermouth served warm'),
      T('未经冰镇、常温三十度直接倒出的廉价甜白', '未經冰鎮、常溫三十度直接倒出的甜白', 'Unchilled warm sweet white served at 30 °C')
    ], 0,
    T('沙嗲带炭火焦香与微辣甜咸花生酱，柔和果味红酒（如 Château Larteau、Oxford Landing Shiraz）或清爽高酸白/香槟最能平衡风味而不会产生苦涩冲突。', '柔和果味紅酒或高酸起泡酒最能平衡沙嗲的炭火香與微辣花生醬。', 'Supple reds and crisp Champagne complement satay’s smokiness and gentle spice without tannin clash.')
  ),
  Q('ow-jl-koshu-grape', 'venues',
    T('在日本航空（Japan Airlines）羽田与成田樱花商务贵宾室里，Château Mercian、Grace Wine 与登美之丘频繁主打的日本标志本土品种是？', '在日本航空羽田與成田櫻花貴賓室中，Château Mercian、Grace Wine 與登美之丘主打的日本本土葡萄品種是？', 'Inside Japan Airlines’ Haneda & Narita Sakura Lounges, Château Mercian, Grace Wine, and Tomi no Oka spotlight which signature Japanese grape?'),
    [
      T('甲州（Koshu），粉红果皮酿造出带柚子与鲜美旨味的清透干白', '甲州（Koshu），粉紅果皮釀造出帶柚子與鮮美旨味的清透乾白', 'Koshu — a pink-skinned grape yielding delicate yuzu-scented dry whites'),
      T('赤霞珠（Cabernet Sauvignon），以深黑浓重单宁著称', '赤霞珠（Cabernet Sauvignon），以深黑濃重單寧著稱', 'Cabernet Sauvignon — known for deep opaque colour and heavy tannins'),
      T('桑娇维塞（Sangiovese），托斯卡纳经典高酸红葡萄', '桑嬌維塞（Sangiovese），托斯卡納經典高酸紅葡萄', 'Sangiovese — Tuscany’s classic high-acid red grape'),
      T('仙粉黛（Zinfandel），加州高酒精度果酱风格红葡萄', '仙粉黛（Zinfandel），加州高酒精度果醬風格紅葡萄', 'Zinfandel — California’s high-alcohol jammy red grape')
    ], 0,
    T('山梨县甲州（Koshu）清透低酒精、带日本柚子与酢橘清香，且无重橡木压迫，是日航头等贵宾室现握寿司“鹤亭”的绝配。', '甲州清透帶柚子清香，是日航貴賓室現握壽司鶴亭的絕配。', 'Yamanashi’s Koshu offers crystalline citrus delicacy and subtle umami built for sushi and dashi.')
  ),
  Q('ow-jl-red-suite', 'venues',
    T('日本航空羽田机场头等贵宾室标志性的隐秘空间 “RED SUITE” 以哪家香槟名庄作为代表性佳酿与陈列亮点？', '日本航空羽田機場頭等貴賓室標誌性的「RED SUITE」以哪家香檳名莊作為代表性佳釀與陳列亮點？', 'Japan Airlines’ iconic “RED SUITE” inside the Haneda First Class Lounge is famously associated with which Champagne house?'),
    [
      T('Joseph Perrier（约瑟夫·佩里埃，包括 Cuvée Royale 与 Cuvée Joséphine）', 'Joseph Perrier（約瑟夫·佩里埃，包括 Cuvée Royale 與 Cuvée Joséphine）', 'Champagne Joseph Perrier (Cuvée Royale & Cuvée Joséphine)'),
      T('Martini Asti（意大利阿斯蒂甜起泡酒）', 'Martini Asti（意大利阿斯蒂甜氣泡酒）', 'Martini Asti Spumante'),
      T('Freixenet Cordon Negro（西班牙黑牌卡瓦）', 'Freixenet Cordon Negro（西班牙黑牌卡瓦）', 'Freixenet Cordon Negro Cava'),
      T('Jacob’s Creek Moscato（澳洲甜型莫斯卡托）', 'Jacob’s Creek Moscato（澳洲甜型莫斯卡托）', 'Jacob’s Creek Sparkling Moscato')
    ], 0,
    T('日航羽田头等贵宾室 RED SUITE 长期与香槟名庄 Joseph Perrier 合作，并搭配 Laurent-Perrier 等名家轮换，氛围堪比私人绅士俱乐部。', '日航 RED SUITE 長期呈獻 Joseph Perrier 香檳，氛圍猶如私人俱樂部。', 'JAL’s RED SUITE is renowned for its curated Joseph Perrier Champagne showcase.')
  ),
  Q('ow-jl-mariko-nagano', 'venues',
    T('日本航空贵宾室收录的 Château Mercian Mariko Vineyard（椀子葡萄园）位于日本哪个高海拔冷凉葡萄产区？', '日本航空貴賓室收錄的 Château Mercian 椀子葡萄園（Mariko Vineyard）位於日本哪個高海拔冷涼產區？', 'Château Mercian’s acclaimed Mariko Vineyard, poured by Japan Airlines, sits in which cool high-elevation Japanese prefecture?'),
    [
      T('长野县（Nagano），昼夜温差大且降水较少，盛产优雅西拉与霞多丽', '長野縣（Nagano），晝夜溫差大且降水較少，盛產優雅西拉與霞多麗', 'Nagano — a high-altitude, low-rainfall region prized for Syrah and Chardonnay'),
      T('冲绳县（Okinawa），热带海岛气候以甘蔗种植为主', '沖繩縣（Okinawa），熱帶海島氣候以甘蔗種植為主', 'Okinawa — a subtropical island climate focused on sugarcane'),
      T('鹿儿岛县（Kagoshima），以火山地热与红薯烧酒闻名', '鹿兒島縣（Kagoshima），以火山地熱與紅薯燒酒聞名', 'Kagoshima — famed for volcanic springs and sweet potato shochu'),
      T('青森县（Aomori），以日本苹果种植和苹果酒著称', '青森縣（Aomori），以日本蘋果種植和蘋果酒著稱', 'Aomori — famed primarily for orchard apples and cider')
    ], 0,
    T('长野县椀子葡萄园曾多次入选“世界最佳葡萄园”榜单，其冷凉胡椒风格西拉与北信霞多丽代表了当代日本精细葡萄酒的最高水准。', '長野縣椀子葡萄園多次入選世界最佳葡萄園，代表當代日本精品葡萄酒高水準。', 'Nagano’s Mariko Vineyard ranks among the World’s Best Vineyards for cool-climate Syrah and Chardonnay.')
  ),
  Q('ow-cx-pier-silver-heights', 'venues',
    T('国泰航空（Cathay Pacific）在香港玉衡堂（The Pier）与寰宇堂（The Wing）持续向全球旅客推广中国精品名庄，其中标志性的银色高地（Silver Heights）产自哪里？', '國泰航空在香港玉衡堂與寰宇堂向全球旅客推廣的中國精品名莊銀色高地（Silver Heights）產自哪裡？', 'Championed by Cathay Pacific in Hong Kong’s The Pier and The Wing lounges, Silver Heights hails from which Chinese wine region?'),
    [
      T('宁夏贺兰山东麓，高海拔干旱大陆性气候造就细腻波尔多混酿', '寧夏賀蘭山東麓，高海拔乾旱大陸性氣候造就細膩波爾多混釀', 'Helan Mountain East, Ningxia — high-altitude continental terroir for fine Bordeaux blends'),
      T('海南三亚热带海岸，全年高温高湿的热带雨林产区', '海南三亞熱帶海岸，全年高溫高濕的熱帶雨林產區', 'Tropical coastal Sanya in Hainan'),
      T('西藏青藏高原五千米冰川雪线之上', '西藏青藏高原五千米冰川雪線之上', 'Above 5,000 m glacier lines on the Tibetan Plateau'),
      T('上海崇明岛长江入海口湿地', '上海崇明島長江入海口濕地', 'Chongming Island wetlands at the Yangtze estuary')
    ], 0,
    T('国泰航空的“国泰精选”酒单长期收录银色高地 Emma’s Reserve 与 The Summit，贺兰山东麓干燥充足的日照与显著昼夜温差让赤霞珠成熟而优雅。', '賀蘭山東麓乾燥日照充足且溫差大，讓銀色高地成為國泰酒單的中國名片。', 'Ningxia’s Helan Mountain East delivers sunlit maturity and cool nights for Silver Heights’ benchmark reds.')
  ),
  Q('ow-cx-dandan-riesling', 'venues',
    T('在国泰航空香港玉衡堂“风味坊（The Noodle Bar）”点一碗微麻香辣的招牌担担面时，贵宾室酒单上的哪款酒最能化解辣感并提鲜？', '在國泰航空玉衡堂「風味坊」點一碗微麻香辣的招牌擔擔麵時，酒單上哪款酒最能化解辣感並提鮮？', 'At Cathay Pacific’s Noodle Bar in The Pier, which lounge wine best cools and elevates the spice of signature Sichuan dan dan noodles?'),
    [
      T('Framingham Classic Riesling（新西兰微甜高酸雷司令）', 'Framingham Classic Riesling（紐西蘭微甜高酸雷司令）', 'Framingham Classic Riesling (off-dry, crisp acidity)'),
      T('Château Batailley（高单宁年轻波雅克赤霞珠）', 'Château Batailley（高單寧年輕波雅克赤霞珠）', 'Youthful high-tannin Pauillac Cabernet Sauvignon'),
      T('重度橡木桶高酒精度纳帕赤霞珠', '重度橡木桶高酒精度納帕赤霞珠', 'Heavily oaked 15.5% ABV Napa Cabernet'),
      T('极干型苦味草本阿玛罗利口酒', '極乾型苦味草本阿瑪羅利口酒', 'Bone-dry bitter herbal amaro')
    ], 0,
    T('川式辣味遇到高单宁高酒精红酒会放大灼热苦感，而半干高酸且低酒精的雷司令（如 Framingham Classic Riesling）则能用微甜与青柠酸度瞬间清爽解辣。', '半乾高酸雷司令能以微甜與青檸酸度化解川辣，避免高單寧紅酒放大灼熱感。', 'Off-dry, crisp Riesling tempers chilli heat where high-tannin, high-alcohol reds would amplify burn.')
  ),
  Q('ow-cx-bordeaux-blanc', 'venues',
    T('国泰航空香港玉衡堂头等贵宾室甄选的 Domaine de Chevalier Blanc 与 Château Carbonnieux Blanc，均出自波尔多哪个以顶级干白闻名的子产区？', '國泰航空玉衡堂貴賓室甄選的 Domaine de Chevalier Blanc 與 Château Carbonnieux Blanc，均出自波爾多哪個頂級乾白子產區？', 'Poured in Cathay Pacific’s Hong Kong lounges, Domaine de Chevalier Blanc and Château Carbonnieux Blanc come from which famed Bordeaux white appellation?'),
    [
      T('佩萨克-雷奥良（Pessac-Léognan，格拉夫北部的列级名庄核心）', '佩薩克-雷奧良（Pessac-Léognan，格拉夫北部的列級名莊核心）', 'Pessac-Léognan (the Grand Cru Classé heart of northern Graves)'),
      T('波美侯（Pomerol，仅生产红葡萄酒的右岸小产区）', '波美侯（Pomerol，僅生產紅葡萄酒的右岸小產區）', 'Pomerol (an exclusively red Right Bank appellation)'),
      T('波雅克（Pauillac，以赤霞珠三大一级庄著称的左岸红酒区）', '波雅克（Pauillac，以赤霞珠三大一級莊著稱的左岸紅酒區）', 'Pauillac (a Left Bank red-only Cabernet stronghold)'),
      T('圣埃美隆（Saint-Émilion，右岸梅洛与品丽珠名区）', '聖埃美隆（Saint-Émilion，右岸梅洛與品麗珠名區）', 'Saint-Émilion (Right Bank Merlot & Cabernet Franc)')
    ], 0,
    T('佩萨克-雷奥良是波尔多最顶尖橡木桶干白（长相思 + 赛美蓉）的殿堂，兼有清脆柑橘矿感与数十年陈年潜力。', '佩薩克-雷奧良是波爾多頂級長相思與賽美蓉桶陳乾白的殿堂。', 'Pessac-Léognan is Bordeaux’s premier home for age-worthy oak-fermented Sauvignon-Semillon whites.')
  ),
  Q('ow-cx-port-tawny-vs-lbv', 'venues',
    T('国泰航空香港贵宾室芝士吧常同时提供 Warre’s Otima 10 年茶色波特（Tawny）与 Dow’s 晚装瓶年份波特（LBV），两者在风格上最核心的区别是？', '國泰香港貴賓室芝士吧常同時提供 10 年茶色波特（Tawny）與晚裝瓶年份波特（LBV），兩者最核心的風格區別是？', 'Cathay Pacific’s Hong Kong lounges often offer both 10-Year Tawny Port (Warre’s Otima) and LBV Port (Dow’s). What is their key stylistic difference?'),
    [
      T('茶色波特经长期小桶氧化陈年、呈焦糖坚果香；LBV 偏宝石红果味浓郁、带单宁骨架', '茶色波特經長期小桶氧化陳年、呈焦糖堅果香；LBV 偏寶石紅果味濃郁、帶單寧骨架', 'Tawny ages oxidatively in wood for nutty caramel notes; LBV stays ruby-deep, fruity, and structured'),
      T('茶色波特是完全不甜的干型白葡萄酒，LBV 是起泡酒', '茶色波特是完全不甜的乾型白葡萄酒，LBV 是氣泡酒', 'Tawny is a bone-dry white wine while LBV is a sparkling wine'),
      T('LBV 必须用白葡萄酿造且酒精度低于 8%', 'LBV 必須用白葡萄釀造且酒精度低於 8%', 'LBV must be made from white grapes below 8% ABV'),
      T('茶色波特只能加热煮沸后饮用，不能冰镇', '茶色波特只能加熱煮沸後飲用，不能冰鎮', 'Tawny Port can only be served boiled hot and never chilled')
    ], 0,
    T('10 年茶色波特适合微微冰镇配港式蛋挞或坚果甜点，而果味浓郁的 LBV 则是蓝纹奶酪与黑巧克力的天作之合。', '10 年茶色波特微冰配蛋撻極佳，LBV 則是藍紋芝士與黑朱古力的絕配。', 'Slightly chilled 10-Year Tawny shines with egg tarts and nuts; rich LBV matches Stilton and dark chocolate.')
  ),
  Q('ow-qf-margaret-river-vs-barossa', 'venues',
    T('在澳洲航空贵宾室对比西澳玛格丽特河（Voyager Estate、Howard Park）与南澳巴罗萨谷（Grant Burge Meshach、Hentley Farm）红酒时，最典型的产区风格差异是？', '在澳航貴賓室對比西澳瑪格麗特河與南澳巴羅薩谷紅酒時，最典型的產區風格差異是？', 'Comparing Qantas Lounge reds from Margaret River (Voyager Estate, Howard Park) versus Barossa Valley (Grant Burge, Hentley Farm), what is the classic contrast?'),
    [
      T('玛格丽特河以海洋冷凉的波尔多式优雅赤霞珠见长；巴罗萨谷以温暖浓郁、老藤饱满西拉闻名', '瑪格麗特河以海洋冷涼的波爾多式優雅赤霞珠見長；巴羅薩谷以溫暖濃郁的老藤西拉聞名', 'Margaret River excels at maritime Bordeaux-style Cabernet; Barossa excels at plush, powerful old-vine Shiraz'),
      T('玛格丽特河只生产甜酒，巴罗萨谷只生产起泡酒', '瑪格麗特河只生產甜酒，巴羅薩谷只生產氣泡酒', 'Margaret River makes only sweet wine while Barossa makes only sparkling'),
      T('玛格丽特河气候比巴罗萨谷更炎热干旱、酒精度普遍超过 17%', '瑪格麗特河氣候比巴羅薩谷更炎熱乾旱、酒精度超過 17%', 'Margaret River is hotter and drier than Barossa, exceeding 17% ABV'),
      T('两个产区都禁止种植赤霞珠与西拉', '兩個產區都禁止種植赤霞珠與西拉', 'Both regions legally ban Cabernet Sauvignon and Shiraz')
    ], 0,
    T('西澳玛格丽特河三面环海、气候酷似波尔多，孕育出极其精细的赤霞珠与霞多丽；内陆温暖的巴罗萨谷则拥有全球最珍贵的百年老藤西拉。', '瑪格麗特河三面環海擅長波爾多式赤霞珠，溫暖的巴羅薩谷則以百年老藤西拉稱雄。', 'Maritime Margaret River mirrors Bordeaux for refined Cabernet, while warm Barossa reigns for centenary Shiraz.')
  ),

  /* ── 扩充：WSET 深度酿造、侍酒缺陷与产区分级 (10 题) ── */
  Q('wset-mlf-butter', 'basics',
    T('浓郁型勃艮第默尔索（Meursault）或纳帕谷霞多丽里标志性的柔和黄油、奶油顺滑口感，主要源于哪道酿造工艺？', '濃郁型默爾索或納帕霞多麗裡標誌性的黃油奶油順滑口感，主要源於哪道釀造工藝？', 'The hallmark buttery, creamy smoothness of Meursault or Napa Chardonnay comes primarily from which winemaking step?'),
    [
      T('苹果酸乳酸发酵（MLF），将尖锐苹果酸转化为柔和乳酸并释放双乙酰', '蘋果酸乳酸發酵（MLF），將尖銳蘋果酸轉為柔和乳酸並釋放雙乙酰', 'Malolactic conversion (MLF), turning sharp malic acid into soft lactic acid and diacetyl'),
      T('在发酵结束后往酒里直接加入淡奶油搅拌', '在發酵結束後往酒裡直接加入淡忌廉攪拌', 'Stirring fresh dairy cream directly into the finished wine'),
      T('零下八度夜间冰冻采收浓缩果糖', '零下八度夜間冰凍採收濃縮果糖', 'Harvesting grapes frozen solid at -8 °C to concentrate sugar'),
      T('采用二氧化碳密闭罐进行整串胞内发酵', '採用二氧化碳密閉罐進行整串胞內發酵', 'Intracellular fermentation inside sealed CO₂ tanks')
    ], 0,
    T('MLF 是由乳酸菌主导的二次转化，能显著柔化尖锐酸度并带来黄油（Diacetyl）气息；而长相思与雷司令则常刻意阻断 MLF 以保留脆爽青柠感。', 'MLF 令尖銳蘋果酸變柔和並帶來奶油感；長相思與雷司令常刻意阻斷以保持脆爽。', 'MLF softens sharp malic acid into lactic creaminess; crisp aromatic whites usually block it.')
  ),
  Q('wset-french-vs-american-oak', 'basics',
    T('对比法国橡木桶（如波尔多 225L 桶）与美国橡木桶在葡萄酒风味贡献上的经典差异是？', '對比法國橡木桶與美國橡木桶在葡萄酒風味貢獻上的經典差異是？', 'What is the classic sensory contrast between French oak and American oak maturation?'),
    [
      T('法国桶细腻克制、呈丁香雪松与烤榛子；美国桶内酯更高、呈奔放香草与甜椰子', '法國桶細膩克制、呈丁香雪松與烤榛子；美國桶內酯高、呈奔放香草與甜椰子', 'French oak brings subtle clove, cedar, and hazelnut; American oak brings bold vanilla and sweet coconut'),
      T('美国桶完全不赋予任何香气，法国桶只带来椰子味', '美國桶完全不賦予香氣，法國桶只帶來椰子味', 'American oak is flavour-neutral while French oak gives pure coconut'),
      T('法国桶只能用来陈酿白葡萄酒，美国桶只能陈酿起泡酒', '法國桶只能陳釀白酒，美國桶只能陳釀起泡酒', 'French oak is restricted to whites and American oak to sparkling'),
      T('两者风味完全一致，差异仅在于桶身油漆颜色', '兩者風味完全一致，差異僅在於桶身顏色', 'Both taste identical and differ only in exterior paint')
    ], 0,
    T('法国橡木因生长缓慢、纹理致密必须沿纹劈裂，风味优雅精细；美国橡木纹理较宽、内酯丰富，经典里奥哈与澳洲西拉常借其塑造浓郁香草与椰子气息。', '法國桶細膩優雅，美國桶內酯豐富帶來濃郁香草與椰子香。', 'Tight-grained French oak offers subtle spice and cedar; lactone-rich American oak gives sweet vanilla and coconut.')
  ),
  Q('wset-tca-fault', 'basics',
    T('在餐厅试酒时，如果闻到明显湿纸板、发霉地下室或潮湿旧报纸气味，且原本果香彻底钝化干涩，这是哪种经典酒品缺陷？', '在餐廳試酒時若聞到明顯濕紙板、發霉地下室氣味且果香徹底鈍化，這是哪種經典酒品缺陷？', 'When tasting a newly opened bottle that smells of wet cardboard and damp basement with muted fruit, which wine fault is present?'),
    [
      T('木塞污染（TCA，三氯苯甲醚化学污染）', '木塞污染（TCA，三氯苯甲醚化學污染）', 'Cork taint caused by TCA (2,4,6-trichloroanisole)'),
      T('轻微还原硫味（打火石火柴气息）', '輕微還原硫味（打火石氣息）', 'Mild reductive flint / struck-match aroma'),
      T('三类陈年香气（松露与森林落叶）', '三類陳年香氣（松露與森林落葉）', 'Tertiary ageing notes of truffle and forest floor'),
      T('天然酒石酸结晶沉淀（葡萄酒钻石）', '天然酒石酸結晶沉澱（葡萄酒鑽石）', 'Harmless tartrate crystal precipitation')
    ], 0,
    T('TCA 污染是不可逆缺陷，不会随醒酒消散，在餐厅或贵宾室遇上可直接礼貌请侍酒师品鉴并更换新瓶。', 'TCA 屬不可逆木塞污染，遇上可直接請侍酒師更換新瓶。', 'TCA cork taint is irreversible and warrants politely requesting a fresh bottle.')
  ),
  Q('wset-decanting-old-vs-young', 'basics',
    T('侍酒师面对“3 年年轻波尔多列级庄”与“25 年老年份波尔多一级庄”时，醒酒策略的关键区别是什么？', '面對「3 年年輕波爾多列級莊」與「25 年老年份一級莊」時，醒酒策略的關鍵區別是？', 'How does a sommelier’s decanting approach differ between a 3-year-old Bordeaux and a 25-year-old First Growth?'),
    [
      T('年轻酒提前 1–3 小时透气柔化单宁；老酒仅在临饮前轻柔换瓶去沉淀，忌过度氧化', '年輕酒提前 1–3 小時透氣柔化單寧；老酒臨飲前輕柔換瓶去沉澱，忌過度氧化', 'Aerate the young wine 1–3 hours to soften tannins; decant the old wine gently right before service solely to remove sediment'),
      T('老年份酒必须倒进宽口醒酒器暴晒吹风六小时', '老年份酒必須提前六小時劇烈醒酒', 'Old wines must be aggressively aerated for six hours beforehand'),
      T('年轻高单宁红酒绝对不能接触任何空气', '年輕高單寧紅酒絕對不能接觸空氣', 'Young tannic reds must never touch air'),
      T('两者都应该直接放进零下十度冷冻柜急冻', '兩者都應該直接急凍至零下十度', 'Both should be flash-frozen to -10 °C')
    ], 0,
    T('老年份名庄的细腻三类香气非常脆弱，过度提前醒酒反而会让巅峰香气在二十分钟内散尽。', '老年份名莊香氣脆弱，臨飲前輕柔換瓶濾去沉澱即可。', 'Mature wines hold fragile tertiary aromatics that can fade quickly if over-aerated.')
  ),
  Q('wset-aroma-tiers', 'basics',
    T('按照 WSET 品鉴体系，成熟名庄酒里迷人的“黑松露、森林落叶、潮湿蘑菇、皮革与蜂蜜杏脯”属于哪一类香气？', '按 WSET 品鑑體系，成熟名莊酒裡的「黑松露、森林落葉、皮革與蜂蜜杏脯」屬於哪一類香氣？', 'Under WSET tasting systematics, truffle, forest floor, leather, and dried apricot belong to which aroma category?'),
    [
      T('三类香气（Tertiary Aromas，源自岁月瓶陈与缓慢氧化演化）', '三類香氣（Tertiary Aromas，源於歲月瓶陳與緩慢氧化演化）', 'Tertiary aromas developed through bottle ageing and maturation'),
      T('一类香气（Primary Aromas，源自新鲜葡萄果皮）', '一類香氣（Primary Aromas，源於新鮮葡萄果皮）', 'Primary aromas derived from fresh grape skins'),
      T('二类香气（Secondary Aromas，源自发酵与橡木桶）', '二類香氣（Secondary Aromas，源於發酵與橡木桶）', 'Secondary aromas from fermentation and oak'),
      T('酒品变质污染气味（TCA 与挥发酸缺陷）', '酒品變質污染氣味（TCA 與揮發酸缺陷）', 'Spoilage faults from TCA and volatile acidity')
    ], 0,
    T('一类看品种花果，二类看酿造工艺（橡木、MLF、酒泥），三类看时间赋予的瓶陈深度——三类共存正是顶级名庄“复杂度”的来源。', '一類看品種、二類看釀造、三類看歲月演化，三者交織即頂級名莊的複雜度。', 'Primary = grape, Secondary = winemaking, Tertiary = time; harmony across all three defines great complexity.')
  ),
  Q('wset-burgundy-grand-cru-share', 'regions',
    T('勃艮第以精细的风土四级金字塔闻名于世，全产区 33 座特级园（Grand Cru）的年产量大约占整个勃艮第总产量的多少？', '勃艮第全產區 33 座特級園（Grand Cru）的年產量大約佔整個勃艮第總產量的多少？', 'Across all of Burgundy, roughly what percentage of total production comes from its 33 Grand Cru vineyards?'),
    [
      T('仅约 1.4%（极度稀缺，酒标直接标注特级园名而无需写村名）', '僅約 1.4%（極度稀缺，酒標直標特級園名而無需寫村名）', 'Roughly 1.4% — ultra-scarce plots labelled by vineyard name alone'),
      T('约 55%（超过一半勃艮第酒都属于特级园）', '約 55%（超過一半勃艮第酒都屬於特級園）', 'About 55% — more than half of Burgundy is Grand Cru'),
      T('约 35%（与大区级产量基本持平）', '約 35%（與大區級產量基本持平）', 'About 35% — equal to regional Bourgogne output'),
      T('约 80%（只要是黑皮诺就自动获评特级园）', '約 80%（只要是黑皮諾就自動獲評特級園）', 'About 80% — all Pinot Noir automatically qualifies')
    ], 0,
    T('勃艮第产量主体是大区级（约 52%）与村庄级（约 36%），一级园约占 10%，特级园仅占约 1.4%，这也是罗曼尼·康帝、蒙哈榭一瓶难求的底层原因。', '勃艮第特級園僅佔總產約 1.4%，極致稀缺造就了其殿堂地位。', 'Grand Cru represents barely 1.4% of Burgundy’s output, beneath ~10% Premier Cru and ~88% Village/Regional.')
  ),
  Q('wset-german-pradikat', 'labels',
    T('德国法定优质酒分级（Prädikatswein：Kabinett → Spätlese → Auslese → BA → TBA）最核心的划分依据是什么？', '德國法定優質酒分級（Kabinett 至 TBA）最核心的劃分依據是什麼？', 'Germany’s Prädikatswein hierarchy (Kabinett through TBA) is classified strictly according to what factor?'),
    [
      T('采收时葡萄果实的天然含糖成熟度（Oechsle 糖度）', '採收時葡萄果實的天然含糖成熟度（糖度）', 'Natural grape sugar ripeness (must weight) at harvest'),
      T('橡木桶陈酿年数从一年到十年依次递增', '橡木桶陳釀年數從一年到十年遞增', 'Length of oak barrel ageing from one to ten years'),
      T('葡萄园距离莱茵河的直线公里数', '葡萄園距離萊茵河的直線公里數', 'Distance in kilometres from the Rhine River'),
      T('瓶身玻璃厚度与酒精度从 14% 起步', '瓶身玻璃厚度與酒精度由 14% 起步', 'Glass bottle weight and alcohol above 14% ABV')
    ], 0,
    T('Prädikatswein 衡量的是采收时的天然糖度（并不必然等于最终成品一定甜，如 Spätlese Trocken 可全发酵成干型），而干型特级园最高荣誉则看 VDP 的 GG（Grosses Gewächs）。', 'Prädikatswein 按採收含糖成熟度分級，頂級乾型特級園則看 VDP GG 標誌。', 'Prädikat measures harvest must weight; top dry single-vineyard icons carry the VDP Grosses Gewächs (GG) seal.')
  ),
  Q('wset-rioja-gran-reserva', 'labels',
    T('在西班牙里奥哈（Rioja）酒单上看到 “Gran Reserva（特级珍藏）” 红葡萄酒时，法定最低陈年总时长要求至少达到多久？', '在西班牙里奧哈酒單上看到「Gran Reserva（特級珍藏）」紅酒時，法定最低陳年總時長至少為多久？', 'For a Rioja red wine labelled “Gran Reserva”, what is the statutory minimum total ageing period before release?'),
    [
      T('至少 60 个月（含至少 24 个月橡木桶陈年与 24 个月瓶陈）', '至少 60 個月（含至少 24 個月橡木桶陳年與 24 個月瓶陳）', 'At least 60 months (minimum 24 months in oak plus 24 months in bottle)'),
      T('只需 6 个月不锈钢罐发酵后即可装瓶上市', '只需 6 個月不鏽鋼罐發酵即可上市', 'Just 6 months in stainless steel before release'),
      T('至少 12 个月且严禁接触任何橡木桶', '至少 12 個月且嚴禁接觸橡木桶', '12 months with oak strictly prohibited'),
      T('必须陈年满 30 年才能贴标发售', '必須陳年滿 30 年才能發售', 'Must be aged a full 30 years before release')
    ], 0,
    T('西班牙陈年标尺极易记忆：Crianza 24 个月、Reserva 36 个月、Gran Reserva 60 个月，让消费者一眼就能预判酒款的桶陈厚度与三类陈年香气。', 'Crianza 24 個月、Reserva 36 個月、Gran Reserva 60 個月，一目了然。', 'Rioja reds step clearly from Crianza (24m) to Reserva (36m) and Gran Reserva (60m).')
  ),
  Q('wset-reduction-vs-tca', 'basics',
    T('开一瓶年轻顶级勃艮第白葡萄酒时，初闻带有一丝划燃火柴与打火石硫味（轻度还原 Reduction），最专业的处理方式是？', '開一瓶年輕頂級勃艮第白酒時，初聞帶一絲火柴與打火石氣息（輕度還原），最專業的處理方式是？', 'When a young top White Burgundy opens with a faint struck-match reductive note, what is the smartest response?'),
    [
      T('轻轻旋杯或短暂醒酒接触氧气，轻度还原常会自然散开并绽放柑橘与榛子香', '輕輕旋杯或短暫醒酒接觸氧氣，輕度還原常會自然散開並綻放果香', 'Swirl or briefly decant to introduce oxygen — mild reduction lifts cleanly to reveal citrus and hazelnut'),
      T('立刻认定是木塞污染并直接倒掉整瓶酒', '立刻認定是木塞污染並直接倒掉', 'Immediately condemn it as cork taint and discard the bottle'),
      T('往杯中加入冰块与苏打水冲淡气味', '往杯中加入冰塊與梳打水沖淡', 'Dilute it with ice cubes and soda water'),
      T('把酒瓶放进微波炉加热三十秒挥发', '把酒瓶加熱三十秒揮發', 'Warm the glass in a microwave for 30 seconds')
    ], 0,
    T('许多大师级勃艮第白（如 Coche-Dury、Roulot）都以精致的“打火石火柴头”轻度还原矿感著称，遇空气后层层舒展，与发霉干涩的 TCA 截然不同。', '精緻火石感是頂級勃艮第白常見魅力，旋杯透氣後便會華麗綻放。', 'Subtle struck-match reduction is a prized hallmark of elite White Burgundy and blooms with air.')
  ),
  Q('wset-ageing-pillars', 'basics',
    T('为什么德国摩泽尔甜型雷司令与波尔多苏玳贵腐甜白尽管几乎不含单宁，却能像左岸一级庄红酒一样陈年三五十年？', '為什麼德國甜型雷司令與蘇玳貴腐甜白幾乎不含單寧，卻能像波爾多一級莊一樣陳年數十年？', 'Why can Mosel Riesling and Sauternes age gracefully for 30–50 years despite having virtually zero tannin?'),
    [
      T('极高天然酸度与高残糖（以及浓缩风味）共同构成了强大的天然防腐结构', '極高天然酸度與高殘糖（及濃縮風味）共同構成強大的天然防腐結構', 'Electric natural acidity, high residual sugar, and intense fruit concentration act as natural preservatives'),
      T('因为酿酒师在装瓶前添加了大量工业防腐剂', '因為釀酒師在裝瓶前添加了大量防腐劑', 'Because winemakers add heavy artificial preservatives before bottling'),
      T('因为白葡萄酒瓶玻璃比红葡萄酒更厚十倍', '因為白酒瓶玻璃比紅酒厚十倍', 'Because white wine bottles are ten times thicker'),
      T('因为它们完全不含水分且酒精度超过 45%', '因為它們完全不含水分且酒精度超過 45%', 'Because they contain no water and exceed 45% ABV')
    ], 0,
    T('决定陈年潜力的五大结构柱是高酸、高单宁、高残糖、高风味浓缩度与高酒精度；红酒常靠单宁 + 酸度，而顶级甜白靠极高酸度 + 高糖 + 浓缩度撑起半个世纪的生命力。', '頂級甜白憑極高酸度、高殘糖與濃縮度，同樣擁有跨越數十年的陳年生命力。', 'High acidity, sugar, and concentration give great Riesling and Sauternes multi-decade longevity without tannin.')
  )
];
