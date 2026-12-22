const T = (s, h, e) => [s, h, e];
const Q = (id, topic, prompt, options, answer, explain) => ({
  id, topic, prompt, options, answer, explain
});

export const EXTRA_CORE_QUESTIONS = [
  /* ── 大幅扩充：基础与品鉴 (basics) ── */
  Q('b2-fermentation', 'basics',
    T('葡萄酒发酵的本质，是酵母把葡萄汁里的什么转化成了酒精和二氧化碳？', '葡萄酒發酵的本質，是酵母把葡萄汁裡的什麼轉化成了酒精和二氧化碳？', 'During alcoholic fermentation, what does yeast convert into alcohol and CO₂?'),
    [
      T('葡萄中的天然糖分', '葡萄中的天然糖分', 'Natural sugars in grape juice'),
      T('葡萄皮中的单宁', '葡萄皮中的單寧', 'Tannins in grape skins'),
      T('葡萄里的果酸', '葡萄裡的果酸', 'Natural grape acids'),
      T('橡木桶里的木质素', '橡木桶裡的木質素', 'Oak barrel lignin')
    ], 0,
    T('酵母吃掉葡萄天然糖分产生酒精和二氧化碳；糖分几乎耗尽即干型，提前中止发酵则留住甜度。', '酵母吃掉葡萄天然糖分產生酒精和二氧化碳；糖分幾乎耗盡即乾型，提前中止發酵則留住甜度。', 'Yeast consumes grape sugar to produce alcohol and CO₂; halting fermentation leaves residual sugar.')
  ),
  Q('b2-std-bottle', 'basics',
    T('餐厅与酒廊最常见的一瓶标准装（Standard Bottle）葡萄酒容量是多少？', '餐廳與酒廊最常見的一瓶標準裝（Standard Bottle）葡萄酒容量是多少？', 'What is the volume of a standard wine bottle?'),
    [
      T('750 毫升（约可倒 5 杯标准侍酒量）', '750 毫升（約可倒 5 杯標準侍酒量）', '750 ml (roughly five 150 ml glasses)'),
      T('500 毫升', '500 毫升', '500 ml'),
      T('1000 毫升', '1000 毫升', '1,000 ml'),
      T('375 毫升', '375 毫升', '375 ml')
    ], 0,
    T('750 ml 为全球通用标准装；375 ml 是半瓶装（常见于甜酒），1.5 L 为 Magnum 大瓶装。', '750 ml 為全球通用標準裝；375 ml 是半瓶裝（常見於甜酒），1.5 L 為 Magnum 大瓶裝。', '750 ml is standard; 375 ml is a half-bottle and 1.5 L is a Magnum.')
  ),
  Q('b2-store-horizontal', 'basics',
    T('为什么用天然软木塞封瓶的葡萄酒长期储存时需要“横放（平躺）”？', '為什麼用天然軟木塞封瓶的葡萄酒長期儲存時需要「橫放（平躺）」？', 'Why are cork-sealed bottles stored horizontally for long-term cellaring?'),
    [
      T('让酒液保持接触软木塞，防止软木塞干缩漏气导致氧化', '讓酒液保持接觸軟木塞，防止軟木塞乾縮漏氣導致氧化', 'Keeps the cork moist so it does not shrink and let oxygen spoil the wine'),
      T('让沉淀物均匀浮在酒液中', '讓沉澱物均勻浮在酒液中', 'To keep sediment suspended'),
      T('只是酒窖架子装不下竖放的瓶子', '只是酒窖架子裝不下豎放的瓶子', 'Only to save rack height'),
      T('横放能提高酒精度数', '橫放能提高酒精讀數', 'Horizontal storage raises alcohol')
    ], 0,
    T('天然软木塞变干后会失去弹性漏进空气；螺旋盖封瓶的酒则竖放横放都可以。', '天然軟木塞變乾後會失去彈性漏進空氣；螺旋蓋封瓶的酒則豎放橫放都可以。', 'Dry corks shrink and admit oxygen; screwcap bottles can be stored upright or flat.')
  ),
  Q('b2-cellar-temp', 'basics',
    T('长期保存葡萄酒的理想酒窖恒温大约在什么区间？', '長期保存葡萄酒的理想酒窖恆溫大約在什麼區間？', 'What is the ideal constant temperature range for long-term wine storage?'),
    [
      T('10–15 °C（恒定避光、无震动）', '10–15 °C（恆定避光、無震動）', '10–15 °C (constant, dark, vibration-free)'),
      T('25–30 °C', '25–30 °C', '25–30 °C'),
      T('0–2 °C', '0–2 °C', '0–2 °C'),
      T('室温随季节剧烈波动最好', '室溫隨季節劇烈波動最好', 'Wide seasonal temperature swings')
    ], 0,
    T('高温与剧烈温差会加速氧化甚至顶出瓶塞，恒温避光是藏酒第一原则。', '高溫與劇烈溫差會加速氧化甚至頂出瓶塞，恆溫避光是藏酒第一原則。', 'Heat and temperature swings accelerate spoilage; cool, dark stability is essential.')
  ),
  Q('b2-swirl-why', 'basics',
    T('品酒前轻轻摇晃酒杯（摇杯）的真正科学作用是什么？', '品酒前輕輕搖晃酒杯（搖杯）的真正科學作用是什麼？', 'What is the practical purpose of gently swirling wine in the glass?'),
    [
      T('增大酒液与空气接触面积，帮助挥发性香气分子充分释放到杯口', '增大酒液與空氣接觸面積，幫助揮發性香氣分子充分釋放到杯口', 'Increases surface contact with air to volatilise and release aromas'),
      T('把酒里的酒精全部摇挥发掉', '把酒裡的酒精全部搖揮發掉', 'Evaporates all the alcohol'),
      T('给红酒摇出更多气泡', '給紅酒搖出更多氣泡', 'Creates bubbles in still wine'),
      T('只是社交场合的装饰动作', '只是社交場合的裝飾動作', 'Purely social decoration')
    ], 0,
    T('因此倒酒一般只倒杯肚最宽处以下（约三分之一杯），就是为了给摇杯和聚香留出空间。', '因此倒酒一般只倒杯肚最寬處以下（約三分之一杯），就是為了給搖杯和聚香留出空間。', 'Pouring below the widest point leaves room to swirl and concentrate aromas.')
  ),
  Q('b2-pour-level', 'basics',
    T('侍酒师给静止红白葡萄酒倒酒时，为什么通常只倒到酒杯的约三分之一甚至更少？', '侍酒師給靜止紅白葡萄酒倒酒時，為什麼通常只倒到酒杯的約三分之一甚至更少？', 'Why do sommeliers pour still wine only about a third full?'),
    [
      T('方便摇杯并在杯肚上方聚拢香气，同时避免酒液升温过快', '方便搖杯並在杯肚上方聚攏香氣，同時避免酒液升溫過快', 'Allows swirling, traps aromas in the bowl, and keeps the pour at ideal temperature'),
      T('为了节省餐厅的酒水成本', '為了節省餐廳的酒水成本', 'Only to save wine cost'),
      T('倒满会让酒杯立刻破裂', '倒滿會讓酒杯立刻破裂', 'A fuller glass would shatter'),
      T('因为酒杯上半部不能碰酒液', '因為酒杯上半部不能碰酒液', 'Wine cannot touch the upper glass')
    ], 0,
    T('留白空间是“香气集气室”，满杯不仅没法摇杯，也很难闻出层次。', '留白空間是「香氣集氣室」，滿杯不僅沒法搖杯，也很難聞出層次。', 'Headspace acts as an aroma chamber for swirling and nosing.')
  ),
  Q('b2-open-sparkling', 'basics',
    T('在正式场合打开香槟或起泡酒，正确的专业做法是怎样的？', '在正式場合打開香檳或氣泡酒，正確的專業做法是怎樣的？', 'What is the proper sommelier technique for opening Champagne?'),
    [
      T('冰透后倾斜 45°，按住软木塞并缓慢转动瓶身，发出轻柔“叹息声”', '冰透後傾斜 45°，按住軟木塞並緩慢轉動瓶身，發出輕柔「嘆息聲」', 'Chill thoroughly, tilt 45°, hold the cork firm and twist the bottle for a quiet sigh'),
      T('用力摇晃瓶身，让塞子“砰”地弹飞出去', '用力搖晃瓶身，讓塞子「砰」地彈飛出去', 'Shake the bottle and pop the cork across the room'),
      T('常温不冰镇直接开瓶最安全', '常溫不冰鎮直接開瓶最安全', 'Open warm without chilling'),
      T('只拧软木塞，瓶身绝对不动', '只擰軟木塞，瓶身絕對不動', 'Twist only the cork while holding the bottle still')
    ], 0,
    T('冰镇可降低瓶内气压，转动瓶身比转塞子更好控力，优雅轻响也能保住细密气泡。', '冰鎮可降低瓶內氣壓，轉動瓶身比轉塞子更好控力，優雅輕響也能保住細密氣泡。', 'Chilling lowers pressure and twisting the bottle keeps full control and preserves bubbles.')
  ),
  Q('b2-alcohol-feel', 'basics',
    T('葡萄酒中的高酒精度（如 14.5%–15.5%）在品尝时最直接的感受是什么？', '葡萄酒中的高酒精度（如 14.5%–15.5%）在品嚐時最直接的感受是什麼？', 'How does high alcohol (14.5–15.5% ABV) feel on the palate?'),
    [
      T('喉咙与口腔后部的温热感，并增加酒体的丰腴重量', '喉嚨與口腔後部的溫熱感，並增加酒體的豐腴重量', 'Warmth in the throat and added weight/fullness to the body'),
      T('让口腔像含着冰块一样清凉', '讓口腔像含著冰塊一樣清涼', 'Cooling icy sensation'),
      T('带来类似柠檬的强烈酸感', '帶來類似檸檬的強烈酸感', 'Sharp lemony acidity'),
      T('带来明显的干涩收敛感', '帶來明顯的乾澀收斂感', 'Drying tannic astringency')
    ], 0,
    T('平衡的高酒精带来饱满圆润，失衡的过高酒精则会显出灼烧感。', '平衡的高酒精帶來飽滿圓潤，失衡的過高酒精則會顯出灼燒感。', 'Balanced alcohol adds weight; excessive alcohol feels hot or burning.')
  ),
  Q('b2-white-age-color', 'basics',
    T('白葡萄酒在瓶中陈年多年后，颜色通常会如何演变？', '白葡萄酒在瓶中陳年多年後，顏色通常會如何演變？', 'How does a white wine’s colour change as it ages over many years?'),
    [
      T('从浅柠檬绿逐渐加深为金黄色、深金乃至琥珀色', '從淺檸檬綠逐漸加深為金黃色、深金乃至琥珀色', 'Deepens from pale lemon-green toward gold and amber'),
      T('从金黄色逐渐褪成纯透明水色', '從金黃色逐漸褪成純透明水色', 'Fades from gold to clear water'),
      T('逐渐变成深宝石红色', '逐漸變成深寶石紅色', 'Turns deep ruby red'),
      T('颜色十年完全不会有任何变化', '顏色十年完全不會有任何變化', 'Never changes colour')
    ], 0,
    T('红酒越陈越浅（紫红→砖红），白酒越陈越深（浅柠檬→金黄琥珀），这是极实用的观色口诀。', '紅酒越陳越淺（紫紅→磚紅），白酒越陳越深（淺檸檬→金黃琥珀），這是極實用的觀色口訣。', 'Reds lighten with age (purple to brick); whites darken with age (lemon to gold/amber).')
  ),
  Q('b2-oxidation-fault', 'basics',
    T('一瓶本应清爽新鲜的年轻白葡萄酒，倒出来却呈深棕色且闻起来像切开很久的烂苹果和雪莉醋味，最可能出了什么问题？', '一瓶本應清爽新鮮的年輕白葡萄酒，倒出來卻呈深棕色且聞起來像切開很久的爛蘋果和雪莉醋味，最可能出了什麼問題？', 'If a young crisp white pours brownish and smells of bruised apple and stale nuts, what happened?'),
    [
      T('过度氧化（Oxidised），密封不良或储存高温导致过量氧气进入', '過度氧化（Oxidised），密封不良或儲存高溫導致過量氧氣進入', 'Premature oxidation from excess oxygen exposure or heat damage'),
      T('正常的年轻花果香气', '正常的年輕花果香氣', 'Normal youthful aroma'),
      T('冰镇温度过低导致的正常现象', '冰鎮溫度過低導致的正常現象', 'Simply served too cold'),
      T('酒庄加入了过多二氧化碳', '酒莊加入了過多二氧化碳', 'Excess carbon dioxide')
    ], 0,
    T('除了茶色波特、氧化型雪莉等刻意氧化风格外，常规新鲜干白出现褐变与烂苹果味即属氧化缺陷。', '除了茶色波特、氧化型雪莉等刻意氧化風格外，常規新鮮乾白出現褐變與爛蘋果味即屬氧化缺陷。', 'Unintended browning and bruised-apple notes signal oxidation.')
  ),
  Q('b2-open-preserve', 'basics',
    T('一瓶干红或干白开瓶没喝完，在家最实用、最有效的短期保鲜做法是？', '一瓶乾紅或乾白開瓶沒喝完，在家最實用、最有效的短期保鮮做法是？', 'What is the most practical way to preserve an opened bottle of wine at home for 2–3 days?'),
    [
      T('塞紧瓶塞（或用抽真空塞）并竖直放进冰箱冷藏减缓氧化', '塞緊瓶塞（或用抽真空塞）並豎直放進雪櫃冷藏減緩氧化', 'Re-cork tightly and refrigerate upright to slow oxidation'),
      T('敞开瓶口放在阳台上晒太阳', '敞開瓶口放在陽台上曬太陽', 'Leave uncorked on a sunny counter'),
      T('直接放进零下 18 °C 冷冻室冻成冰块', '直接放進零下 18 °C 冷凍室凍成冰塊', 'Freeze solid at -18 °C'),
      T('往酒里加一勺白糖防腐', '往酒裡加一勺白糖防腐', 'Add sugar to preserve it')
    ], 0,
    T('低温大幅减慢氧化速度，即使红酒开瓶后没喝完也应放冰箱，下次喝前提前半小时拿出来回温即可。', '低溫大幅減慢氧化速度，即使紅酒開瓶後沒喝完也應放雪櫃，下次喝前提前半小時拿出來回溫即可。', 'Cold slows oxidation even for reds; simply let the glass warm slightly before drinking.')
  ),
  Q('b2-glass-shapes', 'basics',
    T('为什么波尔多杯通常高挑郁金香型，而勃艮第杯（黑皮诺杯）杯肚特别宽大圆润？', '為什麼波爾多杯通常高挑鬱金香型，而勃艮第杯（黑皮諾杯）杯肚特別寬大圓潤？', 'Why do Burgundy (Pinot Noir) glasses have much wider, rounder bowls than Bordeaux glasses?'),
    [
      T('勃艮第黑皮诺香气细腻易挥发，大肚杯能放大复杂花果香；高挑波尔多杯则能柔化高单宁并引导酒液入口', '勃艮第黑皮諾香氣細膩易揮發，大肚杯能放大複雜花果香；高挑波爾多杯則能柔化高單寧並引導酒液入口', 'Wide Burgundy bowls amplify delicate Pinot aromas; taller Bordeaux bowls tame tannin and intense dark fruit'),
      T('因为勃艮第人每次倒酒量是波尔多的三倍', '因為勃艮第人每次倒酒量是波爾多的三倍', 'Burgundy servings are three times larger'),
      T('因为波尔多红酒不能接触氧气', '因為波爾多紅酒不能接觸氧氣', 'Bordeaux wine cannot touch air'),
      T('完全只是酒杯设计师随意画的形状', '完全只是酒杯設計師隨意畫的形狀', 'Purely random glass design')
    ], 0,
    T('杯型影响酒液接触空气的面积与香气汇聚方式，宽肚勃艮第杯也很适合陈年桶陈霞多丽和巴罗洛。', '杯型影響酒液接觸空氣的面績與香氣匯聚方式，寬肚勃艮第杯也很適合陳年桶陳霞多麗和巴羅洛。', 'Bowl geometry shapes aroma release; wide Burgundy stems also flatter oaked Chardonnay and Barolo.')
  ),
  Q('b2-legs-tears', 'basics',
    T('摇杯后酒杯内壁缓缓滑落的“挂杯 / 酒泪（Legs / Tears）”真正反映了什么？', '搖杯後酒杯內壁緩緩滑落的「掛杯 / 酒淚（Legs / Tears）」真正反映了什麼？', 'What do “legs” or “tears” running down the inside of a wine glass actually indicate?'),
    [
      T('主要反映较高的酒精度或较高的残糖度（黏稠度），并不直接代表品质高低', '主要反映較高的酒精度或較高的殘糖度（黏稠度），並不直接代表品質高低', 'Higher alcohol or residual sugar viscosity — not quality by itself'),
      T('挂杯越慢说明这瓶酒价格越贵、品质越顶级', '掛杯越慢說明這瓶酒價格越貴、品質越頂級', 'Slower legs guarantee top quality and price'),
      T('说明酒杯没有洗干净', '說明酒杯沒有洗乾淨', 'Always means the glass is dirty'),
      T('说明这瓶酒一定经过了法国新橡木桶陈年', '說明這瓶酒一定經過了法國新橡木桶陳年', 'Guarantees new French oak ageing')
    ], 0,
    T('这是酒精与水表面张力差异引起的马兰戈尼效应，高酒精干红和甜酒挂杯都会很明显。', '這是酒精與水表面張力差異引起的馬蘭戈尼效應，高酒精乾紅和甜酒掛杯都會很明顯。', 'Caused by the Marangoni effect from alcohol/sugar differences, independent of quality.')
  ),
  Q('b2-stainless-vs-oak', 'basics',
    T('不锈钢罐发酵陈年与橡木桶发酵陈年相比，不锈钢罐最大的特点是什么？', '不鏽鋼罐發酵陳年與橡木桶發酵陳年相比，不鏽鋼罐最大的特點是什麼？', 'What is the main stylistic advantage of stainless-steel fermentation over oak barrels?'),
    [
      T('完全惰性隔氧、不添加木桶风味，最大程度保留葡萄原本的新鲜花果香与清爽酸度', '完全惰性隔氧、不添加木桶風味，最大程度保留葡萄原本的新鮮花果香與清爽酸度', 'Inert and oxygen-tight, preserving pure, fresh primary fruit and crisp acidity'),
      T('会给酒液带来浓重的香草和烤面包味', '會給酒液帶來濃重的雲呢拿和烤麵包味', 'Adds strong vanilla and toast'),
      T('会显著软化并增加单宁厚度', '會顯著軟化並增加單寧厚度', 'Adds heavy oak tannins'),
      T('只能用于酿造甜酒', '只能用於釀造甜酒', 'Only used for sweet wines')
    ], 0,
    T('马尔堡长相思、德国干型雷司令和大多数夏布利都偏爱不锈钢罐以突出纯净脆爽。', '馬爾堡長相思、德國乾型雷司令和大多數夏布利都偏愛不鏽鋼罐以突出純淨脆爽。', 'Marlborough Sauvignon Blanc, Riesling, and Chablis rely on steel for crisp purity.')
  ),
  Q('b2-french-vs-american-oak', 'basics',
    T('法国橡木桶与美国橡木桶在给葡萄酒带来的典型风味上，常见区别是什么？', '法國橡木桶與美國橡木桶在給葡萄酒帶來的典型風味上，常見區別是什麼？', 'How do French oak and American oak typically differ in flavour impact?'),
    [
      T('法国桶偏细腻雪松、烘烤与丁香香料；美国桶常带更奔放的甜香草、椰子与奶油感', '法國桶偏細膩雪松、烘烤與丁香香料；美國桶常帶更奔放的甜雲呢拿、椰子與忌廉感', 'French oak gives subtle cedar and clove; American oak gives bolder sweet vanilla and coconut'),
      T('美国桶完全不带任何香气', '美國桶完全不帶任何香氣', 'American oak adds zero flavour'),
      T('法国桶只用来酿白葡萄酒', '法國桶只用來釀白葡萄酒', 'French oak is only for white wine'),
      T('两者风味和纹理完全一致', '兩者風味和紋理完全一致', 'Both impart identical flavours')
    ], 0,
    T('传统西班牙里奥哈与澳洲奔富葛兰许经典爱用美国桶，波尔多和勃艮第名庄则主打法国桶。', '傳統西班牙里奧哈與澳洲奔富葛蘭許經典愛用美國桶，波爾多和勃艮第名莊則主打法國桶。', 'Traditional Rioja and Penfolds Grange famously showcase American oak; Bordeaux and Burgundy favour French oak.')
  ),
  Q('b2-old-vines', 'basics',
    T('酒标上常看到 “Vieilles Vignes / Old Vines（老藤）”，通常意味着什么？', '酒標上常看到「Vieilles Vignes / Old Vines（老藤）」，通常意味著什麼？', 'What does “Vieilles Vignes” (Old Vines) generally imply on a wine label?'),
    [
      T('老葡萄树自然产量更低、根系更深，果实往往风味更浓缩复杂', '老葡萄樹自然產量更低、根系更深，果實往往風味更濃縮複雜', 'Older vines yield fewer grapes with deeper roots, often producing more concentrated flavour'),
      T('这瓶酒已经在瓶子里存放了 50 年', '這瓶酒已經在瓶子裡存放了 50 年', 'The wine itself is 50 years old'),
      T('法律全球统一规定必须满 100 岁才能标注', '法律全球統一規定必須滿 100 歲才能標註', 'Strict universal law requiring 100-year vines'),
      T('葡萄树已经枯死不能再结果', '葡萄樹已經枯死不能再結果', 'Dead vines harvested once')
    ], 0,
    T('老藤（Vieilles Vignes）虽无法定全球统一树龄门槛，但名庄用来标识其低产高浓缩的精华老地块。', '老藤（Vieilles Vignes）雖無法定全球統一樹齡門檻，但名莊用來標識其低產高濃縮的精華老地塊。', 'While not legally defined globally, respected estates use it to highlight low-yield, concentrated parcels.')
  ),
  Q('b2-sulfites', 'basics',
    T('几乎所有葡萄酒背标都写着“含有二氧化硫 / Contains Sulfites”，它起什么作用？', '幾乎所有葡萄酒背標都寫著「含有二氧化硫 / Contains Sulfites」，它起什麼作用？', 'Why do almost all wine labels carry “Contains Sulfites”?'),
    [
      T('天然发酵也会产生微量亚硫酸盐，适量使用可抗氧化抑菌，保护酒液新鲜稳定', '天然發酵也會產生微量亞硫酸鹽，適量使用可抗氧化抑菌，保護酒液新鮮穩定', 'Antioxidant and antimicrobial protection (and also a natural byproduct of fermentation)'),
      T('用来强行提高酒精度', '用來強行提高酒精度', 'Used to boost alcohol levels'),
      T('用来把白葡萄酒染成红色', '用來把白葡萄酒染成紅色', 'Used to dye white wine red'),
      T('只有廉价工业酒才含二氧化硫', '只有廉價工業酒才含二氧化硫', 'Only cheap mass-market wines contain sulfites')
    ], 0,
    T('从顶级香槟到拉菲、勃艮第名庄都含有微量合规二氧化硫，用来防止酒在运输与陈年中变醋氧化。', '從頂級香檳到拉菲、勃艮第名莊都含有微量合規二氧化硫，用來防止酒在運輸與陳年中變醋氧化。', 'Even the world’s greatest wines use tiny amounts of SO₂ to stay fresh and age cleanly.')
  ),
  Q('b2-most-wines-young', 'basics',
    T('关于“葡萄酒是不是越陈越香”，以下哪项判断最符合专业常识？', '關於「葡萄酒是不是越陳越香」，以下哪項判斷最符合專業常識？', 'Is every bottle of wine better with decades of ageing?'),
    [
      T('不是，全球 90% 以上的葡萄酒适合年轻时饮用；只有高酸、高单宁或高糖的顶级结构酒才具长期陈年潜力', '不是，全球 90% 以上的葡萄酒適合年輕時飲用；只有高酸、高單寧或高糖的頂級結構酒才具長期陳年潛力', 'No — over 90% of wines are meant to be drunk young; only structured high-acid, tannic, or sweet wines age long'),
      T('是的，任何超市餐酒放 30 年都会变成顶级佳酿', '是的，任何超市餐酒放 30 年都會變成頂級佳釀', 'Yes, any wine improves for 30 years'),
      T('所有白葡萄酒都不能陈年超过 1 年', '所有白葡萄酒都不能陳年超過 1 年', 'No white wine can age past 1 year'),
      T('只有红葡萄酒能够陈年', '只有紅葡萄酒能夠陳年', 'Only red wines can age')
    ], 0,
    T('像德国顶级雷司令、勃艮第白、苏玳贵腐甜白和年份香槟都具备数十年惊人陈年能力，而普通清淡餐酒趁鲜喝最好。', '像德國頂級雷司令、勃艮第白、蘇玳貴腐甜白和年份香檳都具備數十年驚人陳年能力，而普通清淡餐酒趁鮮喝最好。', 'Top Riesling, White Burgundy, Sauternes, and Vintage Champagne age for decades, while everyday wines shine young.')
  ),
  Q('b2-coravin', 'basics',
    T('在 Caprice、天巢或奢华酒店酒吧常看到侍酒师用 Coravin（取酒器）按杯出售顶级名庄，它的原理是什么？', '在 Caprice、天巢或奢華酒店酒吧常看到侍酒師用 Coravin（取酒器）按杯出售頂級名莊，它的原理是什麼？', 'How does the Coravin system allow luxury restaurants to pour rare Grand Crus by the glass?'),
    [
      T('用细针穿透软木塞取酒并注入惰性氩气隔绝氧气，拔针后软木塞自动闭合，瓶中余酒可保存数月', '用細針穿透軟木塞取酒並注入惰性氬氣隔絕氧氣，拔針後軟木塞自動閉合，瓶中餘酒可保存數月', 'A thin needle pierces the cork and replaces poured wine with inert argon gas so the remaining wine stays unoxidised'),
      T('把酒瓶底部钻一个小洞再焊上', '把酒瓶底部鑽一個小洞再焊上', 'Drills a hole in the bottom of the glass'),
      T('每次倒一杯就必须当天卖完整瓶', '每次倒一杯就必須當天賣完整瓶', 'Forces the restaurant to finish the bottle the same night'),
      T('把名庄酒分装进塑料小袋保存', '把名莊酒分裝進塑料小袋保存', 'Transfers wine into small plastic pouches')
    ], 0,
    T('Coravin 彻底改变了高端餐厅的杯卖（By the Glass）体验，让客人单杯就能尝到几万元一瓶的传奇名庄。', 'Coravin 徹底改變了高端餐廳的杯賣（By the Glass）體驗，讓客人單杯就能嚐到幾萬元一瓶的傳奇名莊。', 'Coravin enables Michelin dining rooms to offer legendary bottles by the glass without spoiling the bottle.')
  ),
  Q('b2-order-of-tasting', 'basics',
    T('一顿多道式西餐需要喝好几款不同葡萄酒时，侍酒师安排上酒顺序的基本逻辑通常是？', '一頓多道式西餐需要喝好幾款不同葡萄酒時，侍酒師安排上酒順序的基本邏輯通常是？', 'What is the standard progression order when serving multiple wines during a multi-course dinner?'),
    [
      T('从起泡到静止、从轻酒体到重酒体、从白到红、从干到甜', '從氣泡到靜止、從輕酒體到重酒體、從白到紅、從乾到甜', 'Sparkling before still, lighter before fuller, white before red, dry before sweet'),
      T('先喝最甜的贵腐酒，最后喝清爽起泡酒', '先喝最甜的貴腐酒，最後喝清爽氣泡酒', 'Sweetest dessert wine first, light sparkling last'),
      T('先喝最重单宁的红酒，再喝清淡白葡萄酒', '先喝最重單寧的紅酒，再喝清淡白葡萄酒', 'Heaviest tannic red before delicate white'),
      T('按价格从贵到便宜依次上桌', '按價格從貴到便宜依次上桌', 'Most expensive down to cheapest')
    ], 0,
    T('由轻到重、由干到甜能避免前一款浓郁或甜润的酒压垮下一款细腻酒款的风味。', '由輕到重、由乾到甜能避免前一款濃郁或甜潤的酒壓垮下一款細膩酒款的風味。', 'Building from light/dry to full/sweet ensures earlier pours never overpower later ones.')
  ),
  Q('b2-balance', 'basics',
    T('评价一款葡萄酒好不好，国际品鉴体系（如 WSET）最看重的综合核心标准是什么？', '評價一款葡萄酒好不好，國際品鑑體系（如 WSET）最看重的綜合核心標準是什麼？', 'In professional tasting (such as WSET), what is the foundational pillar of wine quality?'),
    [
      T('平衡度（Balance）：酸度、甜度、单宁、酒精与果味和谐互补，没有某一项刺耳突出', '平衡度（Balance）：酸度、甜度、單寧、酒精與果味和諧互補，沒有某一項刺耳突出', 'Balance — acidity, sweetness, tannin, alcohol, and fruit working in harmony'),
      T('酒精度越高品质一定越好', '酒精度越高品質一定越好', 'Higher alcohol always means higher quality'),
      T('颜色越黑越浓品质一定越好', '顏色越黑越濃品質一定越好', 'Darker colour always means better quality'),
      T('橡木桶味道越重品质一定越好', '橡木桶味道越重品質一定越好', 'Stronger oak always means higher quality')
    ], 0,
    T('WSET 的 BLIC 评估法即 Balance（平衡）、Length（余味）、Intensity（浓郁度）、Complexity（复杂度）。', 'WSET 的 BLIC 評估法即 Balance（平衡）、Length（餘韻）、Intensity（濃郁度）、Complexity（複雜度）。', 'WSET’s BLIC framework stands for Balance, Length, Intensity, and Complexity.')
  ),
  Q('b2-wine-list-btg', 'basics',
    T('高端酒店酒单上常见的英文缩写 “BTG” 或 “By the Glass” 是什么意思？', '高端酒店酒單上常見的英文縮寫「BTG」或「By the Glass」是什麼意思？', 'What does “BTG” stand for on a hotel or restaurant wine list?'),
    [
      T('按杯点单（不必买整瓶，适合一人品饮或每道菜换酒）', '按杯點單（不必買整瓶，適合一人品飲或每道菜換酒）', 'By the Glass — available as single pours rather than a full bottle'),
      T('波尔多顶级酒庄缩写', '波爾多頂級酒莊縮寫', 'Bordeaux Top Growth'),
      T('大瓶装 1.5L 标识', '大瓶裝 1.5L 標識', 'Big Tasting Glass 1.5 L'),
      T('必须整箱购买', '必須整箱購買', 'Buy the Case only')
    ], 0,
    T('看酒单先扫一眼 BTG 页，既能低门槛试喝多款风格，也常藏着侍酒师精选的性价比亮点。', '看酒單先掃一眼 BTG 頁，既能低門檻試喝多款風格，也常藏著侍酒師精選的性價比亮點。', 'Checking the BTG list is the fastest way to sample multiple styles or pair course by course.')
  ),

  /* ── 扩充：香槟与起泡酒 (sparkling) ── */
  Q('s2-rm-nm', 'sparkling',
    T('香槟酒标角落常印着两个字母缩写 “NM” 和 “RM”，其中 “RM”（如 Jacques Selosse、Egly-Ouriet）代表什么？', '香檳酒標角落常印著兩個字母縮寫「NM」和「RM」，其中「RM」（如 Jacques Selosse、Egly-Ouriet）代表什麼？', 'On a Champagne label, what does “RM” (Récoltant-Manipulant) signify?'),
    [
      T('独立酒农香槟（小农香槟）：只用自家种植的葡萄自行酿造装瓶', '獨立酒農香檳（小農香檳）：只用自家種植的葡萄自行釀造裝瓶', 'Grower Champagne — made and bottled solely from the estate’s own vineyards'),
      T('跨国大型酒商采购全区葡萄调配', '跨國大型酒商採購全區葡萄調配', 'Large merchant house buying grapes across the region'),
      T('桃红香槟专属缩写', '桃紅香檳專屬縮寫', 'Rosé Champagne code'),
      T('仅供应皇家宴会的酒款', '僅供應皇家宴會的酒款', 'Royal Reserve only')
    ], 0,
    T('NM 是大酒商（如 Krug、Moët、Bollinger），RM 是独立小农（如 Selosse、Pierre Péters、Agrapart），如今米其林餐厅极爱收录 RM。', 'NM 是大酒商（如 Krug、Moët、Bollinger），RM 是獨立小農（如 Selosse、Pierre Péters、Agrapart），如今米芝蓮餐廳極愛收錄 RM。', 'NM marks grande marque houses; RM marks artisan grower Champagnes prized on Michelin lists.')
  ),
  Q('s2-english-sparkling', 'sparkling',
    T('近年来在伦敦顶级酒店与英国航空酒单异军突起的英国起泡酒（如 Nyetimber、Gusbourne）为什么品质能叫板香槟？', '近年來在倫敦頂級酒店與英國航空酒單異軍突起的英國起泡酒（如 Nyetimber、Gusbourne）為什麼品質能叫板香槟？', 'Why have English sparkling wines like Nyetimber and Gusbourne won acclaim alongside Champagne?'),
    [
      T('英格兰南部拥有与香槟区一脉相承的白垩石灰岩地质，同样采用霞多丽、黑皮诺与传统瓶中二次发酵法', '英格蘭南部擁有與香檳區一脈相承的白堊石灰岩地質，同樣採用霞多麗、黑皮諾與傳統瓶中二次發酵法', 'Southern England shares Champagne’s chalk seam and uses the exact same grapes and bottle-fermentation method'),
      T('英国气候比意大利南部更炎热', '英國氣候比意大利南部更炎熱', 'England is hotter than southern Italy'),
      T('它们全部在法国香槟区代工生产', '它們全部在法國香檳區代工生產', 'They are secretly bottled in France'),
      T('它们采用罐中法并大量加糖', '它們採用缸中法並大量加糖', 'They use sweet tank-method fermentation')
    ], 0,
    T('气候变暖让英格兰萨塞克斯与肯特的白垩土成为全球最炙手可热的高酸传统法起泡酒新星。', '氣候變暖讓英格蘭薩塞克斯與肯特的白堊土成為全球最炙手可熱的高酸傳統法氣泡酒新星。', 'Chalk soils and cool maritime summers give southern English sparkling razor-sharp elegance.')
  ),
  Q('s2-rose-champagne-method', 'sparkling',
    T('全球唯独哪一类起泡酒，欧盟法规明确允许直接用少量红葡萄酒与白基酒调配酿造桃红？', '全球唯獨哪一類氣泡酒，歐盟法規明確允許直接用少量紅葡萄酒與白基酒調配釀造桃紅？', 'Which famous wine category is legally permitted in the EU to make rosé by blending red and white base wines?'),
    [
      T('香槟（桃红香槟既可调配也可浸皮放血法）', '香檳（桃紅香檳既可調配也可浸皮放血法）', 'Champagne (Rosé Champagne may be blended or macerated)'),
      T('法国普罗旺斯静止桃红', '法國普羅旺斯靜止桃紅', 'Still Provence Rosé'),
      T('西班牙里奥哈静止桃红', '西班牙里奧哈靜止桃紅', 'Still Rioja Rosado'),
      T('所有欧盟红葡萄酒', '所有歐盟紅葡萄酒', 'All EU red wines')
    ], 0,
    T('多数名家桃红香槟采用精准调配黑皮诺红基酒（如 Billecart-Salmon），而 Laurent-Perrier Cuvée Rosé 则是经典的浸皮放血法。', '多數名家桃紅香檳採用精準調配黑皮諾紅基酒（如 Billecart-Salmon），而 Laurent-Perrier Cuvée Rosé 則是經典的浸皮放血法。', 'Blending red base wine is the Champagne norm, while houses like Laurent-Perrier use maceration.')
  ),
  Q('s2-prosecco-grape', 'sparkling',
    T('意大利普罗塞克（Prosecco）起泡酒的主要酿酒葡萄是什么？', '意大利普羅塞克（Prosecco）氣泡酒的主要釀酒葡萄是什麼？', 'What is the main grape variety used to make Italian Prosecco?'),
    [
      T('歌蕾拉（Glera）', '歌蕾拉（Glera）', 'Glera'),
      T('霞多丽（Chardonnay）', '霞多麗（Chardonnay）', 'Chardonnay'),
      T('桑娇维塞（Sangiovese）', '桑嬌維塞（Sangiovese）', 'Sangiovese'),
      T('内比奥罗（Nebbiolo）', '內比奧羅（Nebbiolo）', 'Nebbiolo')
    ], 0,
    T('歌蕾拉赋予 Prosecco 清新爽脆的青苹果、白梨与白花香气，最适合冰透趁鲜饮用。', '歌蕾拉賦予 Prosecco 清新爽脆的青蘋果、白梨與白花香氣，最適合冰透趁鮮飲用。', 'Glera gives Prosecco its signature green apple, pear, and floral freshness.')
  ),
  Q('s2-cremant', 'sparkling',
    T('在法国酒单上看到 “Crémant de Bourgogne” 或 “Crémant d’Alsace”，它是什么酒？', '在法國酒單上看到「Crémant de Bourgogne」或「Crémant d’Alsace」，它是什麼酒？', 'What does “Crémant” indicate on a French sparkling wine label?'),
    [
      T('法国香槟区以外、但同样采用传统瓶中二次发酵法酿造的高品质法定产区起泡酒', '法國香檳區以外、但同樣採用傳統瓶中二次發酵法釀造的高品質法定產區起泡酒', 'Traditional bottle-fermented French AOC sparkling wine made outside Champagne'),
      T('带有奶油香精的甜型白葡萄酒', '帶有忌廉香精的甜型白葡萄酒', 'Cream-flavoured sweet white wine'),
      T('法国香槟区的特级园香槟', '法國香檳區的特級園香檳', 'Grand Cru Champagne'),
      T('意大利罐中法微起泡酒', '意大利缸中法微氣泡酒', 'Italian tank-method frizzante')
    ], 0,
    T('Crémant 工艺与香槟一脉相承但价格亲民得多，是资深酒客在餐厅常点的高性价比之选。', 'Crémant 工藝與香檳一脈相承但價格親民得多，是資深酒客在餐廳常點的高性價比之選。', 'Crémant delivers traditional-method French fizz from Burgundy, Alsace, or Loire at friendly prices.')
  ),
  Q('s2-disgorgement', 'sparkling',
    T('香槟瓶中二次发酵与陈年完成后，把瓶口酵母沉淀冷冻并喷出清除的工序叫什么？', '香檳瓶中二次發酵與陳年完成後，把瓶口酵母沉澱冷凍並噴出清除的工序叫什麼？', 'What is the process of freezing and expelling dead yeast sediment from a Champagne bottle called?'),
    [
      T('除渣（Disgorgement / Dégorgement）', '除渣（Disgorgement / Dégorgement）', 'Disgorgement'),
      T('浸皮（Maceration）', '浸皮（Maceration）', 'Maceration'),
      T('风干（Appassimento）', '風乾（Appassimento）', 'Appassimento'),
      T('加强（Fortification）', '加強（Fortification）', 'Fortification')
    ], 0,
    T('除渣后酒庄会补入少量基酒与糖液（Dosage，补糖）决定最终甜度，再封上蘑菇塞上市。', '除渣後酒莊會補入少量基酒與糖液（Dosage，補糖）決定最終甜度，再封上蘑菇塞上市。', 'Disgorgement removes lees just before dosage and final corking.')
  ),

  /* ── 扩充：葡萄品种 (grapes) ── */
  Q('g2-pinot-grigio', 'grapes',
    T('意大利东北部的灰皮诺（Pinot Grigio，如 Santa Margherita、Elena Walch）通常是什么风格？', '意大利東北部的灰皮諾（Pinot Grigio，如 Santa Margherita、Elena Walch）通常是什麼風格？', 'What style is typical of Northern Italian Pinot Grigio?'),
    [
      T('轻盈清爽、干型、高酸，带青梨、青苹果与柑橘，极易入口', '輕盈清爽、乾型、高酸，帶青梨、青蘋果與柑橘，極易入口', 'Light-bodied, crisp, dry, with pear, apple, and citrus notes'),
      T('深紫厚重、高单宁干红', '深紫厚重、高單寧乾紅', 'Deep, full-bodied tannic red'),
      T('浓稠甜润的贵腐甜酒', '濃稠甜潤的貴腐甜酒', 'Luscious botrytis sweet wine'),
      T('重度新橡木桶烘烤奶油风格', '重度新橡木桶烘烤忌廉風格', 'Heavily oaked buttery style')
    ], 0,
    T('有趣的是，Pinot Grigio 和法国阿尔萨斯饱满圆润的 Pinot Gris 其实是同一个品种，只是产区风格迥异。', '有趣的是，Pinot Grigio 和法國阿爾薩斯飽滿圓潤的 Pinot Gris 其實是同一個品種，只是產區風格迥異。', 'Pinot Grigio and Alsace Pinot Gris are the same grape shaped by very different regional styles.')
  ),
  Q('g2-chenin-blanc', 'grapes',
    T('法国卢瓦尔河谷（如 Vouvray 武弗雷）与南非最具百变魅力、以极高酸度和蜂蜜苹果香著称的白葡萄是？', '法國盧瓦爾河谷（如 Vouvray 武弗雷）與南非最具百變魅力、以極高酸度和蜂蜜蘋果香著稱的白葡萄是？', 'Which ultra-versatile high-acid white grape stars in France’s Vouvray and South Africa?'),
    [
      T('白诗南（Chenin Blanc，可酿干白、起泡到半甜与贵腐甜酒）', '白詩南（Chenin Blanc，可釀乾白、氣泡到半甜與貴腐甜酒）', 'Chenin Blanc (dry, sparkling, off-dry, and luscious sweet)'),
      T('长相思（Sauvignon Blanc）', '長相思（Sauvignon Blanc）', 'Sauvignon Blanc'),
      T('灰皮诺（Pinot Gris）', '灰皮諾（Pinot Gris）', 'Pinot Gris'),
      T('歌蕾拉（Glera）', '歌蕾拉（Glera）', 'Glera')
    ], 0,
    T('白诗南被誉为“液体黄金变色龙”，极高的天然酸度让 Domaine Huet 等名庄甜白能陈年超过半个世纪。', '白詩南被譽為「液體黃金變色龍」，極高的天然酸度讓 Domaine Huet 等名莊甜白能陳年超過半個世紀。', 'Chenin Blanc’s electric acidity makes top Vouvray age for decades.')
  ),
  Q('g2-semillon', 'grapes',
    T('除了酿造法国苏玳贵腐甜白（Château d’Yquem），赛美蓉（Sémillon）在澳大利亚猎人谷（如 Tyrrell’s Vat 1）还以哪种惊艳风格闻名？', '除了釀造法國蘇玳貴腐甜白（Château d’Yquem），賽美蓉（Sémillon）在澳洲獵人谷（如 Tyrrell’s Vat 1）還以哪種驚豔風格聞名？', 'Beyond Sauternes sweet wine, what unique style is Sémillon famous for in Australia’s Hunter Valley?'),
    [
      T('低酒精度（约 10.5%）、无橡木桶极干型，陈年十年后能演化出神奇烤吐司与蜂蜜风味', '低酒精度（約 10.5%）、無橡木桶極乾型，陳年十年後能演化出神奇烤多士與蜂蜜風味', 'Low-ABV (~10.5%), unoaked bone-dry white that develops toast and honey with bottle age'),
      T('高单宁浓郁红葡萄酒', '高單寧濃郁紅葡萄酒', 'Full-bodied tannic red'),
      T('高酒精度加强型波特酒', '高酒精度加強型波特酒', 'Fortified Port style'),
      T('粉红甜型起泡酒', '粉紅甜型氣泡酒', 'Sweet pink sparkling')
    ], 0,
    T('猎人谷老派干型赛美蓉是世界葡萄酒界的一大奇观，不进桶却越陈越有烤面包质感。', '獵人谷老派乾型賽美蓉是世界葡萄酒界的一大奇觀，不進桶卻越陳越有烤麵包質感。', 'Hunter Valley Sémillon ages without oak into extraordinary toasted, honeyed complexity.')
  ),
  Q('g2-albarino', 'grapes',
    T('西班牙西北部加利西亚海岸（Rías Baixas）最著名的海鲜绝配干白葡萄是？', '西班牙西北部加利西亞海岸（Rías Baixas）最著名的海鮮絕配乾白葡萄是？', 'Which crisp coastal white grape from Galicia (Rías Baixas) is Spain’s premier seafood wine?'),
    [
      T('阿尔巴利诺（Albariño），带白桃、柑橘与大西洋海风咸鲜', '阿爾巴利諾（Albariño），帶白桃、柑橘與大西洋海風鹹鮮', 'Albariño — peach, citrus, and Atlantic salinity'),
      T('丹魄（Tempranillo）', '丹魄（Tempranillo）', 'Tempranillo'),
      T('莫斯卡托（Moscato）', '莫斯卡托（Moscato）', 'Moscato'),
      T('维欧尼（Viognier）', '維歐尼（Viognier）', 'Viognier')
    ], 0,
    T('Pazo de Señoráns 等名庄阿尔巴利诺酸度明快、带海盐矿感，配章鱼、蛤蜊和烤大虾极为出彩。', 'Pazo de Señoráns 等名莊阿爾巴利諾酸度明快、帶海鹽礦感，配八爪魚、蜆和烤大蝦極為出彩。', 'Albariño’s peach-and-saline profile shines with shellfish and grilled seafood.')
  ),
  Q('g2-cabernet-franc', 'grapes',
    T('波尔多右岸白马酒庄（Château Cheval Blanc）与法国卢瓦尔河谷红酒、阿根廷 El Enemigo 的核心标志性红葡萄是？', '波爾多右岸白馬酒莊（Château Cheval Blanc）與法國盧瓦爾河谷紅酒、阿根廷 El Enemigo 的核心標誌性紅葡萄是？', 'Which aromatic red grape is the signature of Château Cheval Blanc and Loire reds?'),
    [
      T('品丽珠（Cabernet Franc），带覆盆子、紫罗兰与细腻草本铅笔芯香', '品麗珠（Cabernet Franc），帶紅桑子、紫羅蘭與細膩草本鉛筆芯香', 'Cabernet Franc — raspberry, violet, subtle leafy spice'),
      T('设拉子（Shiraz）', '設拉子（Shiraz）', 'Shiraz'),
      T('黑皮诺（Pinot Noir）', '黑皮諾（Pinot Noir）', 'Pinot Noir'),
      T('巴贝拉（Barbera）', '巴貝拉（Barbera）', 'Barbera')
    ], 0,
    T('品丽珠是赤霞珠的亲本之一，单宁比赤霞珠更细腻，花香和红果更灵动优雅。', '品麗珠是赤霞珠的親本之一，單寧比赤霞珠更細膩，花香和紅果更靈動優雅。', 'Parent to Cabernet Sauvignon, Cabernet Franc brings lifted aromatics and finer tannins.')
  ),
  Q('g2-grenache', 'grapes',
    T('法国南罗讷教皇新堡、西班牙普里奥拉托（Priorat）及普罗旺斯桃红都离不开的温暖型红葡萄是？', '法國南羅納教皇新堡、西班牙普里奧拉托（Priorat）及普羅旺斯桃紅都離不開的溫暖型紅葡萄是？', 'Which warm-climate red grape stars in Châteauneuf-du-Pape, Priorat, and Provence rosé?'),
    [
      T('歌海娜（Grenache / Garnacha）', '歌海娜（Grenache / Garnacha）', 'Grenache / Garnacha'),
      T('内比奥罗（Nebbiolo）', '內比奧羅（Nebbiolo）', 'Nebbiolo'),
      T('雷司令（Riesling）', '雷司令（Riesling）', 'Riesling'),
      T('佳美娜（Carmenère）', '佳美娜（Carmenère）', 'Carmenère')
    ], 0,
    T('歌海娜喜阳耐旱，带来丰沛覆盆子、草莓甜果香、较高酒精度与圆润柔滑的质感。', '歌海娜喜陽耐旱，帶來豐沛紅桑子、士多啤梨甜果香、較高酒精度與圓潤柔滑的質感。', 'Sun-loving Grenache delivers lush red berry fruit, warmth, and generous texture.')
  ),
  Q('g2-pinotage', 'grapes',
    T('南非最具本土特色的标志性杂交红葡萄（由黑皮诺与神索杂交培育，如 Kanonkop）是什么？', '南非最具本土特色的標誌性雜交紅葡萄（由黑皮諾與神索雜交培育，如 Kanonkop）是什麼？', 'Which signature South African red grape was crossed from Pinot Noir and Cinsault?'),
    [
      T('皮诺塔吉（Pinotage）', '皮諾塔吉（Pinotage）', 'Pinotage'),
      T('马尔贝克（Malbec）', '馬爾貝克（Malbec）', 'Malbec'),
      T('丹魄（Tempranillo）', '丹魄（Tempranillo）', 'Tempranillo'),
      T('马瑟兰（Marselan）', '馬瑟蘭（Marselan）', 'Marselan')
    ], 0,
    T('高品质皮诺塔吉色泽深邃、果香浓郁并带独特烟熏咖啡与红李风味，是南非的招牌名片。', '高品質皮諾塔吉色澤深邃、果香濃郁並帶獨特煙燻咖啡與紅李風味，是南非的招牌名片。', 'Top Pinotage from estates like Kanonkop offers dark plum, spice, and smoky richness.')
  ),
  Q('g2-marselan', 'grapes',
    T('近年来在中国宁夏贺兰山东麓大放异彩、由赤霞珠与歌海娜杂交培育的明星红葡萄是？', '近年來在中國寧夏賀蘭山東麓大放異彩、由赤霞珠與歌海娜雜交培育的明星紅葡萄是？', 'Which red grape — a cross of Cabernet Sauvignon and Grenache — has become China’s rising star in Ningxia?'),
    [
      T('马瑟兰（Marselan）', '馬瑟蘭（Marselan）', 'Marselan'),
      T('内比奥罗（Nebbiolo）', '內比奧羅（Nebbiolo）', 'Nebbiolo'),
      T('科维纳（Corvina）', '科維納（Corvina）', 'Corvina'),
      T('甲州（Koshu）', '甲州（Koshu）', 'Koshu')
    ], 0,
    T('马瑟兰兼具赤霞珠的骨架与歌海娜的芬芳丝滑，抗病且果粒小、风味集中，被酒界视为中国最具潜力的代表品种。', '馬瑟蘭兼具赤霞珠的骨架與歌海娜的芬芳絲滑，抗病且果粒小、風味集中，被酒界視為中國最具潛力的代表品種。', 'Marselan combines Cabernet structure with Grenache perfume and thrives in Ningxia.')
  ),
  Q('g2-barbera', 'grapes',
    T('同样产自意大利皮埃蒙特，但相比高单宁的巴罗洛（内比奥罗），巴贝拉（Barbera）的口感特点是？', '同樣產自意大利皮埃蒙特，但相比高單寧的巴羅洛（內比奧羅），巴貝拉（Barbera）的口感特點是？', 'Compared with tannic Nebbiolo in Piedmont, how does Barbera taste?'),
    [
      T('高酸度、低单宁、多汁黑樱桃果香，年轻时就非常顺滑易饮', '高酸度、低單寧、多汁黑車厘子果香，年輕時就非常順滑易飲', 'High acidity, low tannin, juicy cherry fruit — supple and delicious young'),
      T('单宁比巴罗洛还要涩三倍', '單寧比巴羅洛還要澀三倍', 'Three times more tannic than Barolo'),
      T('极低酸度且甜腻如糖浆', '極低酸度且甜膩如糖漿', 'Low-acid and syrupy sweet'),
      T('是白葡萄品种', '是白葡萄品種', 'It is a white grape')
    ], 0,
    T('皮埃蒙特当地人把 Barolo 留给盛大场合陈年，日常配意面和炖菜最常开一瓶爽口多汁的 Barbera d’Alba。', '皮埃蒙特當地人把 Barolo 留給盛大場合陳年，日常配意粉和燉菜最常開一瓶爽口多汁的 Barbera d’Alba。', 'Piedmontese locals drink juicy, low-tannin Barbera everyday while cellaring Barolo.')
  ),
  Q('g2-viognier-syrah', 'grapes',
    T('法国北罗讷河谷罗蒂丘（Côte-Rôtie）与澳洲名庄（如 Torbreck RunRig）常在红葡萄西拉中混入极少量哪种白葡萄来提升花香？', '法國北羅納河谷羅蒂丘（Côte-Rôtie）與澳洲名莊（如 Torbreck RunRig）常在紅葡萄西拉中混入極少量哪種白葡萄來提升花香？', 'Which aromatic white grape is traditionally co-fermented in tiny amounts with Syrah in Côte-Rôtie?'),
    [
      T('维欧尼（Viognier），能增添杏桃花香并稳定红酒色泽', '維歐尼（Viognier），能增添杏桃花香並穩定紅酒色澤', 'Viognier — lifts floral apricot aromatics and stabilises colour'),
      T('雷司令（Riesling）', '雷司令（Riesling）', 'Riesling'),
      T('长相思（Sauvignon Blanc）', '長相思（Sauvignon Blanc）', 'Sauvignon Blanc'),
      T('灰皮诺（Pinot Gris）', '灰皮諾（Pinot Gris）', 'Pinot Gris')
    ], 0,
    T('西拉与维欧尼共同发酵（Co-fermentation）是北罗讷河谷最迷人的经典传统之一。', '西拉與維歐尼共同發酵（Co-fermentation）是北羅納河谷最迷人的經典傳統之一。', 'Co-fermenting Syrah with a splash of Viognier is a signature Côte-Rôtie tradition.')
  ),

  /* ── 扩充：核心产区 (regions) ── */
  Q('r2-meursault-puligny', 'regions',
    T('在勃艮第顶级干白双雄中，默尔索（Meursault）与普里尼蒙哈榭（Puligny-Montrachet）的典型风格差异通常是？', '在勃艮第頂級乾白雙雄中，默爾索（Meursault）與普里尼蒙哈榭（Puligny-Montrachet）的典型風格差異通常是？', 'How do Burgundy’s classic white villages Meursault and Puligny-Montrachet typically contrast?'),
    [
      T('默尔索常偏圆润丰腴、烤榛子黄油感突出；普里尼常偏紧致线性、白花与矿石张力更强', '默爾索常偏圓潤豐腴、烤榛子牛油感突出；普里尼常偏緊緻線性、白花與礦石張力更強', 'Meursault leans richer and nuttier; Puligny-Montrachet leans tighter, linear, and mineral'),
      T('默尔索是红酒村；普里尼是起泡酒村', '默爾索是紅酒村；普里尼是氣泡酒村', 'Meursault is red; Puligny is sparkling'),
      T('默尔索用长相思；普里尼用雷司令', '默爾索用長相思；普里尼用雷司令', 'Different grapes altogether'),
      T('两者都不位于勃艮第', '兩者都不位於勃艮第', 'Neither is in Burgundy')
    ], 0,
    T('记住这两个顶级白葡萄酒村名，就能在几乎所有米其林法餐厅酒单上精准点到合口味的顶级霞多丽。', '記住這兩個頂級白葡萄酒村名，就能在幾乎所有米芝蓮法餐廳酒單上精準點到合口味的頂級霞多麗。', 'Both are 100% Chardonnay benchmarks in Côte de Beaune, differing in richness vs taut minerality.')
  ),
  Q('r2-pomerol', 'regions',
    T('波尔多右岸以蓝黏土风土孕育出酒王 Pétrus 的超级精英袖珍产区是？', '波爾多右岸以藍黏土風土孕育出酒王 Pétrus 的超級精英袖珍產區是？', 'Which tiny Right Bank Bordeaux appellation with blue clay soils produces Pétrus?'),
    [
      T('波美侯（Pomerol，主产顶级梅洛，且从未设立官方分级）', '波美侯（Pomerol，主產頂級梅洛，且從未設立官方分級）', 'Pomerol (Merlot-led, famously without an official classification)'),
      T('波雅克（Pauillac）', '波雅克（Pauillac）', 'Pauillac'),
      T('玛歌（Margaux）', '瑪歌（Margaux）', 'Margaux'),
      T('苏玳（Sauternes）', '蘇玳（Sauternes）', 'Sauternes')
    ], 0,
    T('波美侯面积虽小却诞生了 Pétrus、Le Pin、Clinet、L’Évangile 等无数收藏级天价名庄。', '波美侯面積雖小卻誕生了 Pétrus、Le Pin、Clinet、L’Évangile 等無數收藏級天價名莊。', 'Tiny Pomerol has no official ranking yet yields Bordeaux’s most coveted Merlot icons.')
  ),
  Q('r2-pessac-leognan', 'regions',
    T('一级庄奥比昂（Château Haut-Brion）与美讯、克莱蒙教皇所在、红白双绝的波尔多产区是？', '一級莊奧比昂（Château Haut-Brion）與美訊、克萊蒙教皇所在、紅白雙絕的波爾多產區是？', 'Which Bordeaux appellation home to Château Haut-Brion excels at both structured reds and oak-aged dry whites?'),
    [
      T('佩萨克-雷奥良（Pessac-Léognan，属格拉夫 Graves）', '佩薩克-雷奧良（Pessac-Léognan，屬格拉夫 Graves）', 'Pessac-Léognan (Graves)'),
      T('圣爱美浓（Saint-Émilion）', '聖愛美濃（Saint-Émilion）', 'Saint-Émilion'),
      T('夏布利（Chablis）', '夏布利（Chablis）', 'Chablis'),
      T('普罗旺斯（Provence）', '普羅旺斯（Provence）', 'Provence')
    ], 0,
    T('佩萨克-雷奥良不仅有顶级烟熏矿感干红，也出产波尔多最昂贵、最能陈年的长相思+赛美蓉干白（如 Domaine de Chevalier）。', '佩薩克-雷奧良不僅有頂級煙燻礦感乾紅，也出產波爾多最昂貴、最能陳年的長相思+賽美蓉乾白（如 Domaine de Chevalier）。', 'Pessac-Léognan produces both legendary smoky reds and age-worthy barrel-fermented dry whites.')
  ),
  Q('r2-mosel-rheingau', 'regions',
    T('德国最负盛名、出产 Egon Müller、Dr. Loosen、J.J. Prüm 等传奇雷司令的陡峭板岩河谷产区是？', '德國最負盛名、出產 Egon Müller、Dr. Loosen、J.J. Prüm 等傳奇雷司令的陡峭板岩河谷產區是？', 'Which steep, slate-soil German river valley produces Egon Müller, Dr. Loosen, and J.J. Prüm Rieslings?'),
    [
      T('摩泽尔（Mosel）', '摩澤爾（Mosel）', 'Mosel'),
      T('里奥哈（Rioja）', '里奧哈（Rioja）', 'Rioja'),
      T('托斯卡纳（Tuscany）', '托斯卡納（Tuscany）', 'Tuscany'),
      T('波美侯（Pomerol）', '波美侯（Pomerol）', 'Pomerol')
    ], 0,
    T('摩泽尔陡坡板岩反射河面阳光，赋予雷司令极低酒精度、轻盈酒体与水晶般酸甜矿感。', '摩澤爾陡坡板岩反射河面陽光，賦予雷司令極低酒精度、輕盈酒體與水晶般酸甜礦感。', 'Steep slate slopes above the Mosel River yield feather-light, electric Rieslings.')
  ),
  Q('r2-oregon-willamette', 'regions',
    T('美国除加州之外，以冷凉气候、神似勃艮第的优雅黑皮诺（如 Domaine Drouhin Oregon）享誉全球的产区是？', '美國除加州之外，以冷涼氣候、神似勃艮第的優雅黑皮諾（如 Domaine Drouhin Oregon）享譽全球的產區是？', 'Outside California, which cool-climate US region is famous for Burgundy-inspired Pinot Noir?'),
    [
      T('俄勒冈州威拉米特谷（Willamette Valley, Oregon）', '俄勒岡州威拉米特谷（Willamette Valley, Oregon）', 'Willamette Valley, Oregon'),
      T('得克萨斯沙漠产区', '德克薩斯沙漠產區', 'West Texas'),
      T('佛罗里达迈阿密', '佛羅里達邁阿密', 'Miami, Florida'),
      T('阿拉斯加州', '阿拉斯加州', 'Alaska')
    ], 0,
    T('威拉米特谷与勃艮第处于相似纬度，连勃艮第名家 Joseph Drouhin 都专程赴此建立酒庄。', '威拉米特谷與勃艮第處於相似緯度，連勃艮第名家 Joseph Drouhin 都專程赴此建立酒莊。', 'Willamette Valley shares Burgundy’s latitude and attracted Burgundian legends like Maison Drouhin.')
  ),
  Q('r2-central-otago', 'regions',
    T('新西兰南岛最著名的世界最南端产区之一、以浓郁纯净黑皮诺（如 Felton Road）闻名的是？', '紐西蘭南島最著名的世界最南端產區之一、以濃郁純淨黑皮諾（如 Felton Road）聞名的是？', 'Which dramatic, southernmost New Zealand region is world-famous for intense Pinot Noir like Felton Road?'),
    [
      T('中奥塔哥（Central Otago）', '中奧塔哥（Central Otago）', 'Central Otago'),
      T('巴罗萨谷（Barossa Valley）', '巴羅薩谷（Barossa Valley）', 'Barossa Valley'),
      T('门多萨（Mendoza）', '門多薩（Mendoza）', 'Mendoza'),
      T('纳帕谷（Napa Valley）', '納帕谷（Napa Valley）', 'Napa Valley')
    ], 0,
    T('中奥塔哥拥有大陆性昼夜大温差与纯净高山日照，酿出的黑皮诺果香饱满又保持明快酸度。', '中奧塔哥擁有大陸性晝夜大溫差與純淨高山日照，釀出的黑皮諾果香飽滿又保持明快酸度。', 'High diurnal swings in Central Otago produce vibrant, concentrated Pinot Noir.')
  ),
  Q('r2-margaret-river', 'regions',
    T('西澳大利亚受印度洋海风调节、以优雅波尔多式赤霞珠与顶级霞多丽（如 Leeuwin Estate、Vasse Felix）著称的产区是？', '西澳洲受印度洋海風調節、以優雅波爾多式赤霞珠與頂級霞多麗（如 Leeuwin Estate、Vasse Felix）著稱的產區是？', 'Which maritime Western Australian region excels at refined Cabernet Sauvignon and world-class Chardonnay?'),
    [
      T('玛格丽特河（Margaret River）', '瑪格麗特河（Margaret River）', 'Margaret River'),
      T('巴罗萨谷（Barossa Valley）', '巴羅薩谷（Barossa Valley）', 'Barossa Valley'),
      T('猎人谷（Hunter Valley）', '獵人谷（Hunter Valley）', 'Hunter Valley'),
      T('马尔堡（Marlborough）', '馬爾堡（Marlborough）', 'Marlborough')
    ], 0,
    T('相比炎热浓郁的巴罗萨谷设拉子，玛格丽特河更像海洋性气候的“南半球波尔多与勃艮第”。', '相比炎熱濃郁的巴羅薩谷設拉子，瑪格麗特河更像海洋性氣候的「南半球波爾多與勃艮第」。', 'Maritime Margaret River yields refined, Bordeaux-like Cabernet and mineral-driven Chardonnay.')
  ),
  Q('r2-barossa', 'regions',
    T('澳大利亚南澳以百年老藤、浓郁饱满黑莓胡椒设拉子（如 Penfolds、Torbreck）闻名世界的标志性产区是？', '澳洲南澳以百年老藤、濃郁飽滿黑莓胡椒設拉子（如 Penfolds、Torbreck）聞名世界的標誌性產區是？', 'Which South Australian region is iconic for old-vine, rich, full-bodied Shiraz?'),
    [
      T('巴罗萨谷（Barossa Valley）', '巴羅薩谷（Barossa Valley）', 'Barossa Valley'),
      T('香槟区（Champagne）', '香檳區（Champagne）', 'Champagne'),
      T('摩泽尔（Mosel）', '摩澤爾（Mosel）', 'Mosel'),
      T('夏布利（Chablis）', '夏布利（Chablis）', 'Chablis')
    ], 0,
    T('巴罗萨谷从未遭受根瘤蚜灾害，保留了世界上最珍贵的一批 19 世纪百年老藤设拉子。', '巴羅薩谷從未遭受根瘤蚜災害，保留了世界上最珍貴的一批 19 世紀百年老藤設拉子。', 'Phylloxera-free Barossa preserves some of the oldest Shiraz vines on Earth.')
  ),
  Q('r2-ribera-del-duero', 'regions',
    T('西班牙酒王 Vega Sicilia Único 与车库膜拜酒 Pingus 共同所在的顶级高原红酒产区是？', '西班牙酒王 Vega Sicilia Único 與車庫膜拜酒 Pingus 共同所在的頂級高原紅酒產區是？', 'Which high-altitude Spanish region is home to both Vega Sicilia Único and Pingus?'),
    [
      T('杜埃罗河岸（Ribera del Duero）', '杜埃羅河岸（Ribera del Duero）', 'Ribera del Duero'),
      T('下海湾（Rías Baixas）', '下海灣（Rías Baixas）', 'Rías Baixas'),
      T('赫雷斯（Jerez）', '赫雷斯（Jerez）', 'Jerez'),
      T('佩内德斯（Penedès）', '佩內德斯（Penedès）', 'Penedès')
    ], 0,
    T('杜埃罗河岸海拔高达 750–900 米，昼夜温差极大，出产比里奥哈更深沉雄浑的顶级丹魄红酒。', '杜埃羅河岸海拔高達 750–900 米，晝夜溫差極大，出產比里奧哈更深沉雄渾的頂級丹魄紅酒。', 'High-altitude Ribera del Duero produces Spain’s most concentrated, structured Tempranillo.')
  ),
  Q('r2-chile-maipo', 'regions',
    T('智利三大酒王 Almaviva、Don Melchor 与 Santa Rita Casa Real 共同坐落的传奇赤霞珠子产区是？', '智利三大酒王 Almaviva、Don Melchor 與 Santa Rita Casa Real 共同坐落的傳奇赤霞珠子產區是？', 'Which Chilean valley — especially Puente Alto — produces Almaviva, Don Melchor, and Casa Real?'),
    [
      T('迈坡谷（Maipo Valley）', '邁坡谷（Maipo Valley）', 'Maipo Valley'),
      T('门多萨（Mendoza）', '門多薩（Mendoza）', 'Mendoza'),
      T('斯泰伦博斯（Stellenbosch）', '斯泰倫博斯（Stellenbosch）', 'Stellenbosch'),
      T('纳帕谷（Napa Valley）', '納帕谷（Napa Valley）', 'Napa Valley')
    ], 0,
    T('安第斯山麓吹来的冷凉山风让迈坡谷上普恩特（Puente Alto）成为南美顶级的赤霞珠黄金风土。', '安第斯山麓吹來的冷涼山風讓邁坡谷上普恩特（Puente Alto）成為南美頂級的赤霞珠黃金風土。', 'Cool Andean breezes make Puente Alto in Maipo Valley South America’s premier Cabernet terroir.')
  ),
  Q('r2-lebanon-musar', 'regions',
    T('中东黎巴嫩贝卡谷地（Bekaa Valley）穿越战火却享誉全球米其林酒窖的传奇名庄是？', '中東黎巴嫩貝卡谷地（Bekaa Valley）穿越戰火卻享譽全球米芝蓮酒窖的傳奇名莊是？', 'Which iconic estate from Lebanon’s Bekaa Valley is a cult favourite on global Michelin wine lists?'),
    [
      T('穆萨酒庄（Château Musar）', '穆薩酒莊（Château Musar）', 'Château Musar'),
      T('滴金酒庄（Château d’Yquem）', '滴金酒莊（Château d’Yquem）', 'Château d’Yquem'),
      T('拉菲古堡（Château Lafite）', '拉菲古堡（Château Lafite）', 'Château Lafite'),
      T('奔富葛兰许（Penfolds Grange）', '奔富葛蘭許（Penfolds Grange）', 'Penfolds Grange')
    ], 0,
    T('Château Musar 用赤霞珠、佳丽酿与神索在海拔千米山谷酿造，七年后才发布，极具陈年魅力。', 'Château Musar 用赤霞珠、佳麗釀與神索在海拔千米山谷釀造，七年後才發布，極具陳年魅力。', 'Released seven years after harvest, Château Musar is celebrated worldwide for soulful longevity.')
  ),

  /* ── 扩充：酒标与甜酒/加强酒 (labels) ── */
  Q('l2-trocken', 'labels',
    T('在德国或奥地利雷司令酒标上看到 “Trocken” 这个德语词，说明这款酒的甜度是？', '在德國或奧地利雷司令酒標上看到「Trocken」這個德語詞，說明這款酒的甜度是？', 'What does “Trocken” mean on a German or Austrian Riesling label?'),
    [
      T('干型（不甜、爽脆高酸）', '乾型（不甜、爽脆高酸）', 'Dry'),
      T('极甜的贵腐甜酒', '極甜的貴腐甜酒', 'Intensely sweet botrytis wine'),
      T('天然冰酒', '天然冰酒', 'Natural Icewine'),
      T('带气泡的起泡酒', '帶氣泡的氣泡酒', 'Sparkling wine')
    ], 0,
    T('记住 Trocken = 干型，以后在酒店看德国雷司令酒单（如 Robert Weil Trocken）再也不会踩甜度误区。', '記住 Trocken = 乾型，以後在酒店看德國雷司令酒單（如 Robert Weil Trocken）再也不會踩甜度誤區。', 'Trocken translates literally to “dry”, instantly clarifying German Riesling sweetness.')
  ),
  Q('l2-kabinett-spatlese', 'labels',
    T('德国优质酒（Prädikatswein）酒标常见的 Kabinett、Spätlese、Auslese 依次反映什么变化？', '德國優質酒（Prädikatswein）酒標常見的 Kabinett、Spätlese、Auslese 依次反映什麼變化？', 'What do German Prädikat levels (Kabinett → Spätlese → Auslese) directly measure?'),
    [
      T('葡萄采收时的成熟度与天然含糖量依次升高', '葡萄採收時的成熟度與天然含糖量依次升高', 'Increasing grape ripeness and natural sugar levels at harvest'),
      T('酒瓶玻璃重量依次加重', '酒瓶玻璃重量依次加重', 'Heavier bottle glass'),
      T('橡木桶陈年时间依次延长', '橡木桶陳年時間依次延長', 'Longer oak barrel ageing'),
      T('葡萄园海拔依次升高', '葡萄園海拔依次升高', 'Higher vineyard elevation')
    ], 0,
    T('德国传统甜度/成熟度阶梯从轻盈到浓稠依次为：Kabinett → Spätlese → Auslese → BA → Eiswein / TBA。', '德國傳統甜度/成熟度階梯從輕盈到濃稠依次為：Kabinett → Spätlese → Auslese → BA → Eiswein / TBA。', 'The German Prädikat ladder climbs strictly by grape sugar ripeness at harvest.')
  ),
  Q('l2-sherry-fino', 'labels',
    T('西班牙赫雷斯雪莉酒中的菲诺雪莉（Fino Sherry，如 Tío Pepe）喝起来其实是什么口感？', '西班牙赫雷斯雪莉酒中的菲諾雪莉（Fino Sherry，如 Tío Pepe）喝起來其實是什麼口感？', 'How does Fino Sherry (such as Tío Pepe) actually taste?'),
    [
      T('极干型、冰镇饮用、带烤杏仁、青橄榄与海风咸鲜，是顶级开胃酒', '極乾型、冰鎮飲用、帶烤杏仁、青橄欖與海風鹹鮮，是頂級開胃酒', 'Bone-dry, served chilled, with toasted almond, olive, and saline lift — a classic aperitif'),
      T('像糖浆一样浓稠极甜的红酒', '像糖漿一樣濃稠極甜的紅酒', 'Thick, syrupy sweet red wine'),
      T('高单宁常温干红', '高單寧常溫乾紅', 'Warm, tannic dry red'),
      T('无酒精葡萄汁', '無酒精葡萄汁', 'Non-alcoholic grape juice')
    ], 0,
    T('很多人误以为雪莉酒都是甜的，其实 Fino、Manzanilla 与传统 Amontillado 都是极干型，配伊比利亚火腿与杏仁堪称一绝。', '很多人誤以為雪莉酒都是甜的，其實 Fino、Manzanilla 與傳統 Amontillado 都是極乾型，配伊比利亞火腿與杏仁堪稱一絕。', 'Fino and Manzanilla are bone-dry and magical alongside Jamón Ibérico and salted almonds.')
  ),
  Q('l2-madeira', 'labels',
    T('葡萄牙大西洋海岛名酒马德拉（Madeira，如 Blandy’s）为什么被誉为“世界上几乎永不变质的不朽之酒”？', '葡萄牙大西洋海島名酒馬德拉（Madeira，如 Blandy’s）為什麼被譽為「世界上幾乎永不變質的不朽之酒」？', 'Why is Madeira famous as the world’s virtually indestructible wine?'),
    [
      T('酿造中刻意经高温加热氧化陈年，并具极高酸度，开瓶后甚至能保存数月不坏', '釀造中刻意經高溫加熱氧化陳年，並具極高酸度，開瓶後甚至能保存數月不壞', 'Deliberately heated and oxidised during ageing with searing acidity — stays vibrant even months after opening'),
      T('因为酒精度高达 60%', '因為酒精度高達 60%', 'Because it is 60% ABV'),
      T('因为添加了大量防腐化学剂', '因為添加了大量防腐化學劑', 'Heavy synthetic preservatives'),
      T('因为用铁罐真空密封', '因為用鐵罐真空密封', 'Vacuum-sealed in steel cans')
    ], 0,
    T('马德拉带着焦糖、橙皮、烤核桃与惊人高酸，百年老瓶至今依然鲜活。', '馬德拉帶著焦糖、橙皮、烤核桃與驚人高酸，百年老瓶至今依然鮮活。', 'Heat, oxidation, and piercing acidity allow century-old Madeira bottles to taste remarkably alive.')
  ),
  Q('l2-ruby-vs-tawny-port', 'labels',
    T('波特酒最常见的两大阵营“宝石红波特（Ruby / Vintage）”与“茶色波特（Tawny）”的核心风味区别是？', '波特酒最常見的兩大陣營「寶石紅波特（Ruby / Vintage）」與「茶色波特（Tawny）」的核心風味區別是？', 'How do Ruby/Vintage Port and aged Tawny Port differ in colour and flavour?'),
    [
      T('宝石红波特深紫浓果、黑莓巧克力感强；茶色波特经小木桶氧化呈琥珀色，焦糖核桃与无花果干香气突出', '寶石紅波特深紫濃果、黑莓朱古力感強；茶色波特經小木桶氧化呈琥珀色，焦糖核桃與無花果乾香氣突出', 'Ruby/Vintage stays deep purple and black-fruited; aged Tawny turns amber with caramel, walnut, and dried fig'),
      T('宝石红是干型；茶色是甜型', '寶石紅是乾型；茶色是甜型', 'Ruby is dry; Tawny is sweet'),
      T('茶色波特是用白葡萄酿的', '茶色波特是用白葡萄釀的', 'Tawny is made from white grapes'),
      T('两者风味完全相同', '兩者風味完全相同', 'Identical flavour profiles')
    ], 0,
    T('配黑巧克力熔岩蛋糕选宝石红/年份波特，配焦糖布丁或坚果塔选冰镇 20–30 年茶色波特。', '配黑朱古力心太軟選寶石紅/年份波特，配焦糖燉蛋或堅果撻選冰鎮 20–30 年茶色波特。', 'Pair dark chocolate with Ruby/Vintage Port, and caramel or nut desserts with chilled aged Tawny.')
  ),
  Q('l2-tokaji-puttonyos', 'labels',
    T('匈牙利托卡伊贵腐甜白（Tokaji Aszú）酒标上的 “5 Puttonyos / 6 Puttonyos” 表示什么？', '匈牙利托卡伊貴腐甜白（Tokaji Aszú）酒標上的「5 Puttonyos / 6 Puttonyos」表示什麼？', 'What do “5 Puttonyos” or “6 Puttonyos” indicate on a bottle of Hungarian Tokaji Aszú?'),
    [
      T('传统上加入基酒中的贵腐葡萄篓数，数字越高甜度与风味浓缩度越高', '傳統上加入基酒中的貴腐葡萄簍數，數字越高甜度與風味濃縮度越高', 'Traditional baskets of botrytised berries added to base wine — higher numbers mean richer sweetness'),
      T('代表这瓶酒陈年了 5 年或 6 年', '代表這瓶酒陳年了 5 年或 6 年', 'Five or six years in barrel'),
      T('代表使用了 5 种葡萄混酿', '代表使用了 5 種葡萄混釀', 'Five blended grape varieties'),
      T('代表酒精度为 5% 或 6%', '代表酒精度為 5% 或 6%', '5% or 6% alcohol by volume')
    ], 0,
    T('Royal Tokaji 与 Disznókő 的 5 篓、6 篓贵腐甜白常以 500 ml 装出现在顶级米其林甜酒单上。', 'Royal Tokaji 與 Disznókő 的 5 簍、6 簍貴腐甜白常以 500 ml 裝出現在頂級米芝蓮甜酒單上。', 'Puttonyos measure sweetness concentration; Tokaji Aszú is typically bottled in 500 ml.')
  ),
  Q('l2-passito', 'labels',
    T('意大利西西里名酒 Donnafugata Ben Ryé 酒标上的 “Passito” 说明它采用了哪种酿造方式？', '意大利西西里名酒 Donnafugata Ben Ryé 酒標上的「Passito」說明它採用了哪種釀造方式？', 'What does “Passito” signify on an Italian dessert wine like Donnafugata Ben Ryé?'),
    [
      T('将采收后的葡萄自然晾晒风干浓缩糖分，再酿成丰润芳香的甜酒', '將採收後的葡萄自然晾曬風乾濃縮糖分，再釀成豐潤芳香的甜酒', 'Grapes are sun-dried after harvest to concentrate sugars before fermentation into sweet wine'),
      T('直接把干白加冰浓缩', '直接把乾白加冰濃縮', 'Freeze-concentrated dry white'),
      T('加入蒸馏烈酒加强', '加入蒸餾烈酒加強', 'Fortified with neutral spirit'),
      T('传统瓶中二次发酵起泡酒', '傳統瓶中二次發酵氣泡酒', 'Bottle-fermented sparkling wine')
    ], 0,
    T('Passito di Pantelleria 用阳光风干的亚历山大麝香酿造，满溢蜜渍杏脯、橙皮与地中海花蜜香。', 'Passito di Pantelleria 用陽光風乾的亞歷山大麝香釀造，滿溢蜜漬杏脯、橙皮與地中海花蜜香。', 'Sun-dried Zibibbo grapes give Passito di Pantelleria unforgettable apricot and orange-blossom depth.')
  ),
  Q('l2-classico-riserva', 'labels',
    T('在意大利基安蒂、瓦尔波利切拉等酒标上看到 “Classico”，通常代表什么？', '在意大利基安蒂、瓦爾波利切拉等酒標上看到「Classico」，通常代表什麼？', 'What does “Classico” indicate on Italian labels such as Chianti Classico or Valpolicella Classico?'),
    [
      T('来自该产区历史最悠久、风土最核心的原始中心地带', '來自該產區歷史最悠久、風土最核心的原始中心地帶', 'Grown in the historic, original heartland zone of the appellation'),
      T('表示酒款经过了 10 年陈年', '表示酒款經過了 10 年陳年', 'Aged for at least 10 years'),
      T('表示这是一款起泡酒', '表示這是一款氣泡酒', 'Indicates sparkling wine'),
      T('表示采用不锈钢罐酿造', '表示採用不鏽鋼罐釀造', 'Fermented strictly in steel')
    ], 0,
    T('Classico 指向地理核心区，Riserva 则指向更长法定陈年时间，两者含义完全不同。', 'Classico 指向地理核心區，Riserva 則指向更長法定陳年時間，兩者含義完全不同。', 'Classico refers to historic core geography; Riserva refers to extended statutory ageing.')
  ),

  /* ── 扩充：餐酒搭配 (pairing) ── */
  Q('p2-fried-food', 'pairing',
    T('面对日式天妇罗、维也纳炸小牛排或脆皮炸鸡等油炸美食，最解腻提鲜的经典配酒是？', '面對日式天婦羅、維也納炸小牛排或脆皮炸雞等油炸美食，最解膩提鮮的經典配酒是？', 'What is the ultimate palate-cleansing wine pairing for crisp fried foods like tempura or schnitzel?'),
    [
      T('干型香槟、传统法起泡酒或高酸奥地利绿维特利纳', '乾型香檳、傳統法氣泡酒或高酸奧地利綠維特利納', 'Dry Champagne, traditional-method sparkling, or crisp Grüner Veltliner'),
      T('低酸厚重的半甜红酒', '低酸厚重的半甜紅酒', 'Low-acid off-dry red'),
      T('高甜度波特加强酒', '高甜度波特加強酒', 'Sweet Vintage Port'),
      T('常温年轻高单宁赤霞珠', '常溫年輕高單寧赤霞珠', 'Warm tannic Cabernet')
    ], 0,
    T('细密气泡与高酸度就像挤在炸物上的一瓣鲜柠檬，瞬间洗去油腻感，让酥脆感加倍。', '細密氣泡與高酸度就像擠在炸物上的一瓣鮮檸檬，瞬間洗去油膩感，讓酥脆感加倍。', 'Bubbles and bright acidity act like a squeeze of lemon, cutting fried richness cleanly.')
  ),
  Q('p2-goat-cheese', 'pairing',
    T('法式山羊奶酪（Chèvre）酸香浓郁，法国餐饮界公认的“原产地天作之合”配酒是？', '法式山羊芝士（Chèvre）酸香濃郁，法國餐飲界公認的「原產地天作之合」配酒是？', 'Which classic regional French pairing is celebrated alongside tangy goat cheese (Chèvre)?'),
    [
      T('卢瓦尔河谷桑塞尔长相思（Sancerre）', '盧瓦爾河谷桑塞爾長相思（Sancerre）', 'Loire Valley Sancerre (Sauvignon Blanc)'),
      T('波尔多波雅克年轻赤霞珠', '波爾多波雅克年輕赤霞珠', 'Young Pauillac Cabernet'),
      T('意大利威尼托阿玛罗尼', '意大利威尼托阿瑪羅尼', 'Veneto Amarone'),
      T('澳洲重桶设拉子', '澳洲重桶設拉子', 'Oaked Australian Shiraz')
    ], 0,
    T('所谓“长在一起的食材往往配在一起（What grows together, goes together）”，桑塞尔与当地克罗丹山羊奶酪堪称典范。', '所謂「長在一起的食材往往配在一起（What grows together, goes together）」，桑塞爾與當地克羅丹山羊芝士堪稱典範。', '“What grows together, goes together” — Sancerre and local Crottin goat cheese are a benchmark match.')
  ),
  Q('p2-sushi', 'pairing',
    T('吃江户前寿司和白身鱼刺身时，侍酒师最常推荐以下哪一类酒？', '吃江戶前壽司和白身魚刺身時，侍酒師最常推薦以下哪一類酒？', 'Which wine style do sommeliers most frequently recommend for Edomae sushi and white-fish sashimi?'),
    [
      T('日本甲州干白、白中白香槟或清冽夏布利', '日本甲州乾白、白中白香檳或清冽夏布利', 'Japanese Koshu, Blanc de Blancs Champagne, or crisp Chablis'),
      T('重桶浓郁美国橡木设拉子', '重桶濃郁美國橡木設拉子', 'Heavily oaked Shiraz'),
      T('高单宁巴罗洛干红', '高單寧巴羅洛乾紅', 'Tannic Barolo'),
      T('甜腻浓稠的波特酒', '甜膩濃稠的波特酒', 'Rich sweet Port')
    ], 0,
    T('生鱼片鲜味高且忌讳重单宁与重橡木味，低铁质干扰、清冽细腻的甲州、香槟与夏布利最为贴合。', '生魚片鮮味高且忌諱重單寧與重橡木味，低鐵質干擾、清冽細膩的甲州、香檳與夏布利最為貼合。', 'Delicate raw fish dislikes oak and tannin; Koshu, Champagne, and Chablis keep it pristine.')
  ),
  Q('p2-truffle', 'pairing',
    T('秋季品尝阿尔巴白松露或黑松露意面、烩饭时，侍酒师为何最偏爱陈年巴罗洛或成熟勃艮第黑皮诺？', '秋季品嚐阿爾巴白松露或黑松露意粉、燴飯時，侍酒師為何最偏愛陳年巴羅洛或成熟勃艮第黑皮諾？', 'Why are mature Barolo and aged Burgundy Pinot Noir considered the ultimate partners for white truffle dishes?'),
    [
      T('两者陈年后都会发展出森林地表、菌菇与松露三类香气，与食材产生奇妙的风味共振', '兩者陳年後都會發展出森林地表、菌菇與松露三類香氣，與食材產生奇妙的風味共振', 'Both develop earthy forest-floor and truffle tertiary notes that echo the dish seamlessly'),
      T('因为这两种酒甜度极高', '因為這兩種酒甜度極高', 'Because both wines are very sweet'),
      T('因为松露只能配意大利酒', '因為松露只能配意大利酒', 'Truffles only pair with Italian wine'),
      T('因为这两款酒完全没有酸度', '因為這兩款酒完全沒有酸度', 'Because both have zero acidity')
    ], 0,
    T('风味呼应（Mirroring）是高端配餐的精髓，陈年黑皮诺与内比奥罗的泥土松露感能把松露香气推向顶峰。', '風味呼應（Mirroring）是高端配餐的精髓，陳年黑皮諾與內比奧羅的泥土松露感能把松露香氣推向頂峰。', 'Tertiary truffle and woodland aromatics in aged Pinot Noir and Nebbiolo mirror truffles effortlessly.')
  ),
  Q('p2-dark-chocolate', 'pairing',
    T('面对苦甜黑巧克力熔岩蛋糕，以下哪款酒最不容易显酸显苦、反而相得益彰？', '面對苦甜黑朱古力心太軟，以下哪款酒最不容易顯酸顯苦、反而相得益彰？', 'Which wine pairs harmoniously with dark chocolate fondant without turning sour or bitter?'),
    [
      T('浓郁黑果风味的宝石红/年份波特酒或风干甜红 Recioto', '濃郁黑果風味的寶石紅/年份波特酒或風乾甜紅 Recioto', 'Rich dark-fruited Ruby/Vintage Port or sweet red Recioto'),
      T('极干型新西兰长相思', '極乾型紐西蘭長相思', 'Bone-dry Marlborough Sauvignon Blanc'),
      T('极干型 Brut Nature 香槟', '極乾型 Brut Nature 香檳', 'Zero-dosage Brut Nature Champagne'),
      T('清爽干型夏布利', '清爽乾型夏布利', 'Crisp dry Chablis')
    ], 0,
    T('黑巧克力既有甜度又有可可苦韵，需要同样浓郁且带甜度的红甜酒（波特、Recioto、Banyuls）才能稳稳接住。', '黑朱古力既有甜度又有可可苦韻，需要同樣濃郁且帶甜度的紅甜酒（波特、Recioto、Banyuls）才能穩穩接住。', 'Dark chocolate’s sweetness and cocoa bitterness call for rich, sweet reds like Port or Recioto.')
  ),
  Q('p2-weight-match', 'pairing',
    T('在西餐点酒拿不准配什么时，有一条极好用的通用原则叫“重量对等（Match the Weight）”，意思是？', '在西餐點酒拿不準配什麼時，有一條極好用的通用原則叫「重量對等（Match the Weight）」，意思是？', 'What does the universal wine-pairing rule “Match the Weight” mean?'),
    [
      T('清淡精致的菜配轻盈酒体的酒，浓郁厚重的菜配饱满酒体的酒，避免互相碾压', '清淡精緻的菜配輕盈酒體的酒，濃郁厚重的菜配飽滿酒體的酒，避免互相碾壓', 'Pair light, delicate dishes with light-bodied wines and rich, hearty dishes with full-bodied wines'),
      T('一斤牛排必须配一斤红酒', '一斤牛扒必須配一斤紅酒', 'Match the exact gram weight of meat and wine'),
      T('瓶子越重越适合配海鲜', '瓶子越重越適合配海鮮', 'Heavier glass bottles go with seafood'),
      T('只看菜肴颜色深浅配酒', '只看菜餚顏色深淺配酒', 'Match only food colour to wine colour')
    ], 0,
    T('按菜肴酱汁与烹调浓淡去匹配酒体轻重，比死记“红肉配红酒、白肉配白酒”实用得多。', '按菜餚醬汁與烹調濃淡去匹配酒體輕重，比死記「紅肉配紅酒、白肉配白酒」實用得多。', 'Matching palate weight and sauce richness beats rigid “red with meat, white with fish” rules.')
  ),

  /* ── 第二批深度扩充：基础与品鉴核心常识 (basics +35 → 共 80 题) ── */
  Q('b3-red-from-white', 'basics',
    T('用红葡萄品种（如黑皮诺）能不能酿出清澈透明的白葡萄酒？', '用紅葡萄品種（如黑皮諾）能不能釀出清澈透明的白葡萄酒？', 'Can clear white wine be made from red-skinned grapes such as Pinot Noir?'),
    [
      T('可以，因为绝大多数红葡萄果肉与果汁本身无色，只要轻柔压榨不浸皮即可', '可以，因為絕大多數紅葡萄果肉與果汁本身無色，只要輕柔壓榨不浸皮即可', 'Yes — most red grape pulp is colourless, so gentle pressing without skin contact yields white wine'),
      T('绝不可能，红葡萄榨出来的果汁一定是深红色的', '絕不可能，紅葡萄榨出來的果汁一定是深紅色的', 'Impossible — red grapes always produce dark red juice'),
      T('只能酿出桃红，绝对不能酿出白色酒液', '只能釀出桃紅，絕對不能釀出白色酒液', 'It can only ever produce pink rosé'),
      T('必须靠化学漂白才能变白', '必須靠化學漂白才能變白', 'Only through chemical bleaching')
    ], 0,
    T('香槟里的黑中白（Blanc de Noirs）就是用 100% 红葡萄黑皮诺/莫尼耶酿出的白香槟。', '香檳裡的黑中白（Blanc de Noirs）就是用 100% 紅葡萄黑皮諾/莫尼耶釀出的白香檳。', 'Blanc de Noirs Champagne is a classic example of white wine made entirely from red grapes.')
  ),
  Q('b3-malolactic', 'basics',
    T('品酒时常听到“苹果酸-乳酸发酵（MLF）”，它最典型地会让白葡萄酒发生什么风格变化？', '品酒時常聽到「蘋果酸-乳酸發酵（MLF）」，它最典型地會讓白葡萄酒發生什麼風格變化？', 'What style change does malolactic conversion (MLF) typically bring to white wine?'),
    [
      T('把尖锐青苹果酸转化为柔和乳酸，增添黄油、奶油与圆润质感', '把尖銳青蘋果酸轉化為柔和乳酸，增添牛油、忌廉與圓潤質感', 'Softens sharp malic acidity into creamy lactic texture with subtle butter notes'),
      T('让酒精度瞬间翻倍到 20%', '讓酒精度瞬間翻倍到 20%', 'Doubles the alcohol to 20% ABV'),
      T('给白葡萄酒加入强烈气泡', '給白葡萄酒加入強烈氣泡', 'Adds sparkling bubbles'),
      T('让白葡萄酒变成深紫色', '讓白葡萄酒變成深紫色', 'Turns white wine deep purple')
    ], 0,
    T('默尔索、纳帕谷霞多丽那迷人的奶香与滑润口感，正是苹果酸-乳酸发酵与橡木桶共同塑造的。', '默爾索、納帕谷霞多麗那迷人的奶香與滑潤口感，正是蘋果酸-乳酸發酵與橡木桶共同塑造的。', 'MLF softens sharp acidity and adds the signature creamy, buttery texture of rich Chardonnay.')
  ),
  Q('b3-lees-contact', 'basics',
    T('酒单介绍某款干白或香槟经过“酒泥陈酿（Sur Lie / Lees Ageing）”，这会给酒带来什么质感与风味？', '酒單介紹某款乾白或香檳經過「酒泥陳釀（Sur Lie / Lees Ageing）」，這會給酒帶來什麼質感與風味？', 'What texture and flavours does lees ageing (Sur Lie) contribute to white or sparkling wine?'),
    [
      T('更圆润饱满的酒体，以及烤面包、饼干、酵母与坚果香气', '更圓潤飽滿的酒體，以及烤麵包、餅乾、酵母與堅果香氣', 'Creamier mouthfeel plus bread, biscuit, brioche, and nutty complexity'),
      T('更尖锐的生青辣椒味', '更尖銳的生青辣椒味', 'Sharp green bell-pepper bitterness'),
      T('让甜度大幅升高变成甜酒', '讓甜度大幅升高變成甜酒', 'Turns dry wine intensely sweet'),
      T('大幅增加单宁干涩感', '大幅增加單寧乾澀感', 'Adds heavy drying tannins')
    ], 0,
    T('酒泥是发酵后沉底的失活酵母细胞，长时间接触自溶后能极大丰富酒液质地与烘烤复杂度。', '酒泥是發酵後沉底的失活酵母細胞，長時間接觸自溶後能極大豐富酒液質地與烘烤複雜度。', 'Dead yeast cells break down during lees contact, enriching palate texture and toasty complexity.')
  ),
  Q('b3-abv-normal', 'basics',
    T('绝大多数常规静止干红与干白葡萄酒（非加强酒、非低度甜起泡）的酒精度通常落在什么范围？', '絕大多數常規靜止乾紅與乾白葡萄酒（非加強酒、非低度甜氣泡）的酒精度通常落在什麼範圍？', 'What is the typical alcohol (ABV) range for most dry still table wines?'),
    [
      T('11.5% – 14.5% vol', '11.5% – 14.5% vol', '11.5% – 14.5% ABV'),
      T('3% – 5% vol', '3% – 5% vol', '3% – 5% ABV'),
      T('22% – 30% vol', '22% – 30% vol', '22% – 30% ABV'),
      T('38% – 45% vol', '38% – 45% vol', '38% – 45% ABV')
    ], 0,
    T('普通静止酒多在 11.5%–14.5%；波特/雪莉等加强酒在 15%–22%；Moscato d’Asti 约 5%–5.5%。', '普通靜止酒多在 11.5%–14.5%；波特/雪莉等加強酒在 15%–22%；Moscato d’Asti 約 5%–5.5%。', 'Still wines usually sit at 11.5–14.5% ABV; fortified wines reach 15–22% and Moscato d’Asti is ~5.5%.')
  ),
  Q('b3-fortified-def', 'basics',
    T('波特（Port）、雪莉（Sherry）与马德拉（Madeira）统称为“加强酒（Fortified Wine）”，其共同工艺是？', '波特（Port）、雪莉（Sherry）與馬德拉（Madeira）統稱為「加強酒（Fortified Wine）」，其共同工藝是？', 'What defining winemaking step unites fortified wines like Port, Sherry, and Madeira?'),
    [
      T('在发酵中或发酵后加入葡萄烈酒（白兰地）提高酒精度至约 15%–22%', '在發酵中或發酵後加入葡萄烈酒（白蘭地）提高酒精度至約 15%–22%', 'Adding grape spirit during or after fermentation to raise alcohol to ~15–22% ABV'),
      T('在瓶中二次发酵产生高压气泡', '在瓶中二次發酵產生高壓氣泡', 'Secondary bottle fermentation for bubbles'),
      T('把酒液蒸馏提纯到 40% 以上', '把酒液蒸餾提純到 40% 以上', 'Distilling wine above 40% ABV'),
      T('只用冰冻葡萄酿造且不加任何酒精', '只用冰凍葡萄釀造且不加任何酒精', 'Pressing frozen grapes with no spirit added')
    ], 0,
    T('发酵中途加烈酒会杀死酵母保留大量天然糖（如波特）；发酵完全后再加烈酒则可成干型加强酒（如 Fino 雪莉）。', '發酵中途加烈酒會殺死酵母保留大量天然糖（如波特）；發酵完全後再加烈酒則可成乾型加強酒（如 Fino 雪莉）。', 'Fortifying mid-fermentation preserves natural sweetness (Port); fortifying after fermentation yields dry styles (Fino Sherry).')
  ),
  Q('b3-ice-bucket', 'basics',
    T('想在餐厅或家中用冰桶把一瓶常温白葡萄酒或香槟快速冰镇到位，冰桶里应该怎么放？', '想在餐廳或家中用冰桶把一瓶常溫白葡萄酒或香檳快速冰鎮到位，冰桶裡應該怎麼放？', 'What is the fastest, proper way to chill a bottle of white wine or Champagne in an ice bucket?'),
    [
      T('冰块与冷水各占约一半（冰水混合物），让冷量全面包裹瓶身', '冰塊與冷水各佔約一半（冰水混合物），讓冷量全面包裹瓶身', 'Half ice and half cold water so liquid contacts the entire glass surface'),
      T('只装满干冰块，一滴水都不加', '只裝滿乾冰塊，一滴水都不加', 'Dry ice cubes only with zero water'),
      T('只倒自来水不加冰', '只倒自來水不加冰', 'Tap water without ice'),
      T('把冰块直接丢进香槟杯里', '把冰塊直接丟進香檳杯裡', 'Drop ice cubes directly into the wine glass')
    ], 0,
    T('纯冰块间全是空气缝隙导热很慢；冰水混合物能紧贴瓶壁，15–20 分钟即可冰透一瓶香槟。', '純冰塊間全是空氣縫隙導熱很慢；冰水混合物能緊貼瓶壁，15–20 分鐘即可冰透一瓶香檳。', 'Air pockets between dry ice cubes insulate the bottle; an ice-water bath chills it in 15–20 minutes.')
  ),
  Q('b3-red-too-warm', 'basics',
    T('人们常说红酒“室温饮用”，但在 26 °C 的暖气房或夏夜直接喝红酒会怎样？', '人們常說紅酒「室溫飲用」，但在 26 °C 的暖氣房或夏夜直接喝紅酒會怎樣？', 'What happens when red wine is served too warm (e.g. 25–26 °C) instead of cellar temperature?'),
    [
      T('酒精灼烧感放大、果香松散呆板，口感显得沉重失衡', '酒精灼燒感放大、果香鬆散呆板，口感顯得沉重失衡', 'Alcohol feels hot and fiery, fruit tastes flabby, and balance collapses'),
      T('酸度会变得无比爽脆', '酸度會變得無比爽脆', 'Acidity becomes crisp and lively'),
      T('单宁会完全消失不见', '單寧會完全消失不見', 'Tannins vanish completely'),
      T('红酒越热香气越纯净优雅', '紅酒越熱香氣越純淨優雅', 'Higher heat always improves elegance')
    ], 0,
    T('“室温”源自古代欧洲无暖气的城堡室温（约 16–18 °C），夏天喝红酒放冰箱冰 15 分钟体验立刻提升。', '「室溫」源自古代歐洲無暖氣的城堡室溫（約 16–18 °C），夏天喝紅酒放雪櫃冰 15 分鐘體驗立刻提升。', 'Traditional “room temperature” meant 16–18 °C in an unheated stone château, not a modern heated room.')
  ),
  Q('b3-white-too-cold', 'basics',
    T('如果把一瓶顶级勃艮第默尔索或蒙哈榭干白冰到接近 0 °C 才倒出来喝，会发生什么？', '如果把一瓶頂級勃艮第默爾索或蒙哈榭乾白冰到接近 0 °C 才倒出來喝，會發生什麼？', 'What happens if a fine oaked white Burgundy is served ice-cold near 0–2 °C?'),
    [
      T('低温会锁死复杂香气与细腻层次，喝起来只剩冰冷寡淡', '低溫會鎖死複雜香氣與細膩層次，喝起來只剩冰冷寡淡', 'Extreme cold mutes complex aromas and flavours, making it taste closed and muted'),
      T('橡木桶与坚果香会爆发十倍', '橡木桶與堅果香會爆發十倍', 'Oak and nutty aromas intensify tenfold'),
      T('酒精度会立刻升高', '酒精度會立刻升高', 'Alcohol increases instantly'),
      T('顶级干白越接近结冰越好喝', '頂級乾白越接近結冰越好喝', 'Fine whites always taste best near freezing')
    ], 0,
    T('越轻盈清爽的白酒与起泡酒越适合低温（6–9 °C）；越复杂饱满的顶级干白（如默尔索）越适合稍高温度（10–13 °C）。', '越輕盈清爽的白酒與氣泡酒越適合低溫（6–9 °C）；越複雜飽滿的頂級乾白（如默爾索）越適合稍高溫度（10–13 °C）。', 'Crisp whites shine at 6–9 °C, while complex full-bodied whites open up best at 10–13 °C.')
  ),
  Q('b3-somm-taste-step', 'basics',
    T('在西餐厅点了一整瓶酒，侍酒师先倒一小口给你“试酒”，这一步真正的目的是什么？', '在西餐廳點了一整瓶酒，侍酒師先倒一小口給你「試酒」，這一步真正的目的是什麼？', 'When a sommelier pours a small taste at the table after opening your bottle, what are you checking?'),
    [
      T('确认这瓶酒没有木塞污染（TCA）、氧化或变质等品质缺陷', '確認這瓶酒沒有木塞污染（TCA）、氧化或變質等品質缺陷', 'Confirming the bottle is sound and free of faults like cork taint or oxidation'),
      T('如果不喜欢自己点的品种可以免费换另一款', '如果不喜歡自己點的品種可以免費換另一款', 'Deciding if you fancy switching to a different grape'),
      T('检查侍酒师倒酒技术好不好', '檢查侍酒師倒酒技術好不好', 'Grading the sommelier’s pouring speed'),
      T('把第一口酒里的沉淀喝完', '把第一口酒裡的沉澱喝完', 'Drinking away the sediment first')
    ], 0,
    T('试酒核心是“验货防坏酒”；确认无缺陷后只需点头或微笑示意即可，若闻到湿纸板霉味则可礼貌要求更换。', '試酒核心是「驗貨防壞酒」；確認無缺陷後只需點頭或微笑示意即可，若聞到濕紙板霉味則可禮貌要求更換。', 'The table taste verifies the wine is fault-free, not whether you change your mind on style.')
  ),
  Q('b3-sniff-cork', 'basics',
    T('侍酒师开瓶后把软木塞放在桌边小碟上，最合理的检查方式是？', '侍酒師開瓶後把軟木塞放在桌邊小碟上，最合理的檢查方式是？', 'When the sommelier places the extracted cork on the table, what is the sensible way to inspect it?'),
    [
      T('看一看塞子是否干裂、漏酒浸湿顶端或有明显霉变，真正判断酒况仍以杯中试闻为准', '看一看塞子是否乾裂、漏酒浸濕頂端或有明顯霉變，真正判斷酒況仍以杯中試聞為準', 'Glance for seepage, crumbling, or dryness, while relying on tasting the wine in the glass'),
      T('用力咬一口软木塞尝味道', '用力咬一口軟木塞嚐味道', 'Bite the cork to taste it'),
      T('把软木塞丢回酒杯里泡香', '把軟木塞丟回酒杯裡泡香', 'Drop the cork into your glass'),
      T('只闻软木塞就能百分百确认好坏，不用尝酒', '只聞軟木塞就能百分百確認好壞，不用嚐酒', 'Sniffing the cork alone proves everything without tasting')
    ], 0,
    T('木塞本身总带有木头与湿酒气味，看保存状态即可，真正准确的判断永远来自杯中酒液。', '木塞本身總帶有木頭與濕酒氣味，看保存狀態即可，真正準確的判斷永遠來自杯中酒液。', 'Cork condition offers a storage clue, but only nosing and tasting the wine confirms soundness.')
  ),
  Q('b3-half-bottle', 'basics',
    T('甜酒（如苏玳滴金、冰酒、贵腐）和高端餐厅酒单上常见 375 ml 的酒瓶，它通常被称作？', '甜酒（如蘇玳滴金、冰酒、貴腐）和高端餐廳酒單上常見 375 ml 的酒瓶，它通常被稱作？', 'What is a 375 ml wine bottle (commonly used for dessert wines and solo pours) called?'),
    [
      T('半瓶装（Half Bottle / Demi）', '半瓶裝（Half Bottle / Demi）', 'Half-bottle (Demi / Split)'),
      T('马格南（Magnum）', '馬格南（Magnum）', 'Magnum'),
      T('双倍标准瓶（Double Magnum）', '雙倍標準瓶（Double Magnum）', 'Double Magnum'),
      T('帝王瓶（Imperial）', '帝王瓶（Imperial）', 'Imperial')
    ], 0,
    T('甜酒餐后每人喝 60–90 ml 即可，375 ml 半瓶装正好够三四人分饮，也不浪费。', '甜酒餐後每人喝 60–90 ml 即可，375 ml 半瓶裝正好夠三四人分飲，也不浪費。', 'A 375 ml half-bottle is ideal for rich dessert wines served in smaller pours.')
  ),
  Q('b3-punt', 'basics',
    T('很多人觉得葡萄酒瓶底的凹槽（Punt）越深酒就越贵、越好喝，这种说法对吗？', '很多人覺得葡萄酒瓶底的凹槽（Punt）越深酒就越貴、越好喝，這種說法對嗎？', 'Does a deeper indentation (punt) at the bottom of a wine bottle guarantee higher wine quality?'),
    [
      T('不对，凹槽深浅与葡萄酒品质没有必然关系，主要源于玻璃工艺、抗压结构或瓶型传统', '不對，凹槽深淺與葡萄酒品質沒有必然關係，主要源於玻璃工藝、抗壓結構或瓶型傳統', 'No — punt depth relates to bottle strength, tradition, or packaging, not wine quality'),
      T('完全正确，凹槽越深代表陈年越久', '完全正確，凹槽越深代表陳年越久', 'Yes — deeper punts always mean older vintages'),
      T('凹槽是用来装多出来的酒精的', '凹槽是用來裝多出來的酒精的', 'It stores extra alcohol'),
      T('所有顶级名庄酒瓶底都必须是平的', '所有頂級名莊酒瓶底都必須是平的', 'All top wines use flat bottoms')
    ], 0,
    T('顶级名酒如 Cristal 水晶香槟甚至是平底瓶，而很多廉价酒也可能刻意用重瓶深凹槽，绝不能靠瓶底判断好坏。', '頂級名酒如 Cristal 水晶香檳甚至是平底瓶，而很多廉價酒也可能刻意用重瓶深凹槽，絕不能靠瓶底判斷好壞。', 'Icons like Cristal use flat bottoms while inexpensive wines may use heavy bottles — punt depth is no quality gauge.')
  ),
  Q('b3-tartrate-crystals', 'basics',
    T('冰镇过的优质干白葡萄酒瓶底或软木塞底部偶尔出现晶莹剔透的“小玻璃渣”状晶体，它是什么？', '冰鎮過的優質乾白葡萄酒瓶底或軟木塞底部偶爾出現晶瑩剔透的「小玻璃渣」狀晶體，它是什麼？', 'What are the tiny, harmless clear crystals occasionally found on the cork or bottom of chilled white wines?'),
    [
      T('酒石酸结晶（酒钻 Tartrates），天然无害且说明酒款未经过度冷稳定过滤', '酒石酸結晶（酒鑽 Tartrates），天然無害且說明酒款未經過度冷穩定過濾', 'Natural tartrate crystals (“wine diamonds”) — completely harmless and often a sign of gentle winemaking'),
      T('酒瓶破碎掉进去的玻璃渣', '酒瓶破碎掉進去的玻璃渣', 'Broken glass shards from bottling'),
      T('非法添加的工业白砂糖', '非法添加的工業白砂糖', 'Illegal added table sugar'),
      T('酒已经发霉变质的毒物', '酒已經發霉變質的毒物', 'Toxic mould growth')
    ], 0,
    T('酒石酸是葡萄天然果酸，低温下自然析出结晶，欧洲藏家甚至亲切地称它为“酒钻”。', '酒石酸是葡萄天然果酸，低溫下自然析出結晶，歐洲藏家甚至親切地稱它為「酒鑽」。', 'Tartrates crystallise naturally when minimally processed wines are chilled.')
  ),
  Q('b3-light-strike', 'basics',
    T('透明玻璃瓶装的香槟或桃红（如 Cristal、普罗旺斯桃红）长期暴晒在强紫外线或射灯下容易产生哪种缺陷？', '透明玻璃瓶裝的香檳或桃紅（如 Cristal、普羅旺斯桃紅）長期暴曬在強紫外線或射燈下容易產生哪種缺陷？', 'What wine fault can develop when clear-bottle Champagnes or rosés are exposed to bright sunlight or UV lamps?'),
    [
      T('光击味（Lightstrike），闻起来像煮烂的卷心菜或湿羊毛', '光擊味（Lightstrike），聞起來像煮爛的椰菜或濕羊毛', 'Lightstrike — sulphurous cooked-cabbage or wet-wool off-odours'),
      T('变得更加甜美浓郁', '變得更加甜美濃郁', 'Sweeter, richer fruit'),
      T('气泡变得更细密持久', '氣泡變得更細密持久', 'Finer, longer-lasting bubbles'),
      T('酒精度自然降低一半', '酒精度自然降低一半', 'Half the alcohol evaporates')
    ], 0,
    T('这就是为什么 Cristal 透明瓶外常包着抗紫外线玻璃纸，且专业酒窖一律避光储存。', '這就是為什麼 Cristal 透明瓶外常包著抗紫外線玻璃紙，且專業酒窖一律避光儲存。', 'UV light triggers riboflavin reactions (lightstrike), which is why clear bottles need dark storage or UV wrap.')
  ),
  Q('b3-single-vs-blend', 'basics',
    T('单一品种葡萄酒（如 100% 黑皮诺）与多品种混酿（如波尔多混酿）相比，哪一种品质更高？', '單一品種葡萄酒（如 100% 黑皮諾）與多品種混釀（如波爾多混釀）相比，哪一種品質更高？', 'Between single-varietal wines (like Burgundy Pinot Noir) and blends (like Bordeaux), which is inherently higher quality?'),
    [
      T('没有高低之分，两者都诞生了世界最顶级的传奇名庄', '沒有高低之分，兩者都誕生了世界最頂級的傳奇名莊', 'Neither — both philosophies produce some of the world’s greatest wines'),
      T('单一品种一定比混酿高级', '單一品種一定比混釀高級', 'Single-varietal is always superior'),
      T('混酿都是为了掩盖劣质葡萄', '混釀都是為了掩蓋劣質葡萄', 'Blends only hide poor grapes'),
      T('只有旧世界可以做混酿', '只有舊世界可以做混釀', 'Only the Old World makes blends')
    ], 0,
    T('拉菲、库克香槟、教皇新堡都是伟大混酿，罗曼尼康帝、巴罗洛、拉图夏布利则是单一品种典范。', '拉菲、庫克香檳、教皇新堡都是偉大混釀，羅曼尼康帝、巴羅洛、夏布利則是單一品種典範。', 'Lafite and Krug are legendary blends; DRC and Barolo are iconic single-varietals.')
  ),
  Q('b3-terroir-slope', 'basics',
    T('在北半球冷凉产区（如勃艮第、摩泽尔、香槟），顶级葡萄园为什么往往选在朝南或朝东南的坡地上？', '在北半球冷涼產區（如勃艮第、摩澤爾、香檳），頂級葡萄園為什麼往往選在朝南或朝東南的坡地上？', 'In cool Northern Hemisphere regions like Burgundy or Mosel, why are top vineyards planted on south/southeast-facing slopes?'),
    [
      T('获得更充分的日照热量帮助葡萄成熟，同时坡地排水良好、减少霜冻积聚', '獲得更充分的日照熱量幫助葡萄成熟，同時坡地排水良好、減少霜凍積聚', 'Maximises sunlight for ripening while ensuring good drainage and lower frost risk'),
      T('只是为了方便游客拍照好看', '只是為了方便遊客拍照好看', 'Only for scenic vineyard views'),
      T('朝北背阴处太热了', '朝北背陰處太熱了', 'North-facing slopes are too hot'),
      T('坡地更容易积水淹没葡萄根', '坡地更容易積水淹沒葡萄根', 'Slopes trap standing water')
    ], 0,
    T('朝向（Aspect）与坡度是风土的核心细节，多那一点光照与排水就能造就特级园与大区酒的天壤之别。', '朝向（Aspect）與坡度是風土的核心細節，多那一點光照與排水就能造就特級園與大區酒的天壤之別。', 'Slope angle and aspect maximise sun capture and drainage in cool climates.')
  ),
  Q('b3-altitude-effect', 'basics',
    T('阿根廷门多萨与中国宁夏、香格里拉地处阳光炽烈地区，却能酿出高酸平衡的名酒，最关键的自然因素是？', '阿根廷門多薩與中國寧夏、香格里拉地處陽光熾烈地區，卻能釀出高酸平衡的名酒，最關鍵的自然因素是？', 'How do sunny regions like Mendoza (Argentina) or Shangri-La (China) preserve crisp acidity and elegance?'),
    [
      T('高海拔带来凉爽气候与显著昼夜温差，白天积累糖分、夜晚守住清爽酸度', '高海拔帶來涼爽氣候與顯著晝夜溫差，白天積累糖分、夜晚守住清爽酸度', 'High altitude brings cooler temperatures and wide day–night swings that preserve acidity'),
      T('当地全年终日下雨没有太阳', '當地全年終日下雨沒有太陽', 'Constant year-round rain'),
      T('葡萄树全部种在室内空调房里', '葡萄樹全部種在室內冷氣房裡', 'Vines grown in air-conditioned greenhouses'),
      T('在酿酒时往桶里大量加冰块', '在釀酒時往桶裡大量加冰塊', 'Adding ice cubes during fermentation')
    ], 0,
    T('海拔每升高 100 米气温约下降 0.6 °C，高海拔与大昼夜温差是温暖地带酿出优雅好酒的秘密武器。', '海拔每升高 100 米氣溫約下降 0.6 °C，高海拔與大晝夜溫差是溫暖地帶釀出優雅好酒的秘密武器。', 'Temperature drops with elevation, giving warm sunny regions cool nights that lock in vibrant acidity.')
  ),
  Q('b3-ocean-breeze', 'basics',
    T('智利海岸、南非沃克湾、加州索诺玛海岸和玛格丽特河能酿出清冽高级的黑皮诺与霞多丽，主要受益于？', '智利海岸、南非沃克灣、加州索諾瑪海岸和瑪格麗特河能釀出清冽高級的黑皮諾與霞多麗，主要受益於？', 'What natural cooling influence allows coastal California, Chile, South Africa, and Margaret River to grow crisp Pinot Noir and Chardonnay?'),
    [
      T('寒冷洋流带来的海风与晨雾，有效拉低白天气温、延长生长期', '寒冷洋流帶來的海風與晨霧，有效拉低白天氣溫、延長生長期', 'Cold ocean currents bringing cooling sea breezes and morning fog'),
      T('沙漠吹来的热干风', '沙漠吹來的熱乾風', 'Hot dry desert winds'),
      T('海滩上的海水直接灌溉葡萄园', '海灘上的海水直接灌溉葡萄園', 'Irrigating vines with salty seawater'),
      T('这些产区全都在北极圈内', '這些產區全都在北極圈內', 'Located inside the Arctic Circle')
    ], 0,
    T('洪堡寒流、本格拉寒流、加利福尼亚寒流像天然空调，让低纬度海岸也能酿出精致高酸的葡萄酒。', '洪堡寒流、本格拉寒流、加利福尼亞寒流像天然冷氣，讓低緯度海岸也能釀出精緻高酸的葡萄酒。', 'Cold ocean currents act as natural air conditioning along sunny coastlines.')
  ),
  Q('b3-yield-quality', 'basics',
    T('顶级名庄为什么常在夏季故意剪掉一部分未成熟的葡萄串（疏果 / Green Harvest）来控制低产量？', '頂級名莊為什麼常在夏季故意剪掉一部分未成熟的葡萄串（疏果 / Green Harvest）來控制低產量？', 'Why do top estates often remove excess grape bunches in summer (green harvesting) to limit yields?'),
    [
      T('让葡萄树把有限的养分与阳光集中到留下的果实中，提升风味浓郁度与结构', '讓葡萄樹把有限的養分與陽光集中到留下的果實中，提升風味濃郁度與結構', 'Concentrates the vine’s energy and nutrients into fewer, more intense and ripe berries'),
      T('因为果农采摘人手不够', '因為果農採摘人手不夠', 'Simply due to a shortage of pickers'),
      T('为了让酒液颜色变得像水一样淡', '為了讓酒液顏色變得像水一樣淡', 'To make the wine paler and watery'),
      T('法律规定每棵树只能留一串葡萄', '法律規定每棵樹只能留一串葡萄', 'Laws allow only one bunch per vine')
    ], 0,
    T('合理控产有助于提高酚类成熟度与风味集中度，是精品名庄区别于大宗工业酒的关键投入之一。', '合理控產有助於提高酚類成熟度與風味集中度，是精品名莊區別於大宗工業酒的關鍵投入之一。', 'Controlling yields focuses flavour, ripeness, and concentration in the remaining fruit.')
  ),
  Q('b3-organic-wine', 'basics',
    T('酒单上标注“有机种植（Organic）”的葡萄酒，在葡萄园管理上的核心要求是？', '酒單上標註「有機種植（Organic）」的葡萄酒，在葡萄園管理上的核心要求是？', 'What is the core vineyard principle of certified organic winegrowing?'),
    [
      T('禁用化学合成除草剂、杀虫剂与化肥，依靠自然生态维持葡萄园健康', '禁用化學合成除草劑、殺蟲劑與化肥，依靠自然生態維持葡萄園健康', 'No synthetic herbicides, pesticides, or fertilisers — relying on natural vineyard ecology'),
      T('酿造过程中绝对不允许酵母发酵', '釀造過程中絕對不允許酵母發酵', 'No yeast fermentation allowed'),
      T('所有酒必须装在木桶里卖，不能装玻璃瓶', '所有酒必須裝在木桶裡賣，不能裝玻璃瓶', 'Sold only in barrels, never glass'),
      T('一定是不含酒精的葡萄汁', '一定是不含酒精的葡萄汁', 'Always completely alcohol-free')
    ], 0,
    T('有机强调葡萄园零合成化学投入；生物动力法则在有机基础上进一步引入顺应自然节律与草本制剂。', '有機強調葡萄園零合成化學投入；生物動力法則在有機基礎上進一步引入順應自然節律與草本製劑。', 'Organic viticulture avoids synthetic chemicals; biodynamics builds on organic principles with holistic preparations.')
  ),
  Q('b3-spit-tasting', 'basics',
    T('参加大型葡萄酒品鉴会（Tasting）需要连续品尝二三十款名酒，专业人士为何都会把酒吐进吐酒桶？', '參加大型葡萄酒品鑑會（Tasting）需要連續品嚐二三十款名酒，專業人士為何都會把酒吐進吐酒桶？', 'Why do professionals routinely spit wine into a spittoon during large formal tastings?'),
    [
      T('味蕾在口中已能完整评估酸度、单宁与风味，吐酒能保持头脑清醒与感官敏锐', '味蕾在口中已能完整評估酸度、單寧與風味，吐酒能保持頭腦清醒與感官敏銳', 'The palate assesses structure and flavour fully without swallowing, keeping judgment sharp'),
      T('因为品鉴会上的酒全都是坏酒', '因為品鑑會上的酒全都是壞酒', 'Because tasting-room wines are faulty'),
      T('为了向庄主表达不满', '為了向莊主表達不滿', 'To insult the winemaker'),
      T('吐酒是只有法国人才有的奇怪规矩', '吐酒是只有法國人才有的奇怪規矩', 'An outdated regional custom only')
    ], 0,
    T('在专业酒展与庄园品鉴中，吐酒不仅完全不失礼，反而是严谨专注品酒的标志。', '在專業酒展與莊園品鑑中，吐酒不僅完全不失禮，反而是嚴謹專注品酒的標誌。', 'Spitting at trade tastings is standard etiquette and protects palate accuracy.')
  ),
  Q('b3-breathe-glass-vs-bottle', 'basics',
    T('有人把刚开瓶的年轻红酒拔掉塞子放在桌上“瓶醒”半小时，其实效果非常有限，原因是？', '有人把剛開瓶的年輕紅酒拔掉塞子放在桌上「瓶醒」半小時，其實效果非常有限，原因是？', 'Why does simply uncorking a bottle and leaving it upright on the table aerate young red wine very slowly?'),
    [
      T('瓶颈截面积太小，酒液接触空气的面积微乎其微；倒入宽底醒酒器或大酒杯醒酒才高效', '瓶頸截面積太小，酒液接觸空氣的面積微乎其微；倒入寬底醒酒器或大酒杯醒酒才高效', 'The tiny bottleneck exposes almost no surface area to oxygen; decanting or swirling in a wide glass works far faster'),
      T('因为拔掉塞子氧气会完全排斥酒精', '因為拔掉塞子氧氣會完全排斥酒精', 'Oxygen cannot enter an open bottleneck'),
      T('红酒永远不需要接触空气', '紅酒永遠不需要接觸空氣', 'Red wine never benefits from air'),
      T('瓶颈会让酒立刻变成醋', '瓶頸會讓酒立刻變成醋', 'It instantly turns to vinegar')
    ], 0,
    T('想快速柔化年轻单宁、打开封闭香气，倒入宽肚醒酒器或先倒进大酒杯摇杯醒酒效率高得多。', '想快速柔化年輕單寧、打開封閉香氣，倒入寬肚醒酒器或先倒進大酒杯搖杯醒酒效率高得多。', 'Pouring into a wide decanter or swirling in a large glass provides real oxygen contact.')
  ),
  Q('b3-old-wine-decant', 'basics',
    T('面对一瓶珍藏了 30 年的老波尔多或老勃艮第，使用醒酒器时要格外注意什么？', '面對一瓶珍藏了 30 年的老波爾多或老勃艮第，使用醒酒器時要格外注意什麼？', 'What should you be careful about when decanting a delicate 30-year-old Bordeaux or Burgundy?'),
    [
      T('主要目的是轻柔分离瓶底沉淀，避免剧烈长时间透气导致脆弱老酒香气迅速散失', '主要目的是輕柔分離瓶底沉澱，避免劇烈長時間透氣導致脆弱老酒香氣迅速散失', 'Pour gently primarily to separate sediment, avoiding prolonged aeration that can fade delicate mature aromas'),
      T('必须用力摇晃瓶子把沉淀摇匀', '必須用力搖晃瓶子把沉澱搖勻', 'Shake vigorously to mix the sediment'),
      T('一定要提前醒足 12 小时再喝', '一定要提前醒足 12 小時再喝', 'Always aerate for at least 12 hours'),
      T('老酒不能用玻璃杯喝', '老酒不能用玻璃杯喝', 'Old wines cannot be poured into glass')
    ], 0,
    T('年轻强劲红酒醒酒重在“透气柔化”，数十年老酒醒酒则重在“滤渣保鲜”，通常临喝前轻柔过醒即可。', '年輕強勁紅酒醒酒重在「透氣柔化」，數十年老酒醒酒則重在「濾渣保鮮」，通常臨喝前輕柔過醒即可。', 'Young tannic reds want air; fragile aged reds mainly need gentle sediment separation right before serving.')
  ),
  Q('b3-color-depth', 'basics',
    T('单看酒杯里红葡萄酒的颜色深浅（例如浅宝石红的黑皮诺 vs 深紫黑的西拉/马尔贝克），主要受什么影响？', '單看酒杯裡紅葡萄酒的顏色深淺（例如淺寶石紅的黑皮諾 vs 深紫黑的西拉/馬爾貝克），主要受什麼影響？', 'What primarily determines whether a young red wine looks pale ruby (like Pinot Noir) or deep purple (like Malbec/Syrah)?'),
    [
      T('葡萄品种果皮厚薄与浸皮萃取程度，并不代表颜色越深品质就越好', '葡萄品種果皮厚薄與浸皮萃取程度，並不代表顏色越深品質就越好', 'Grape skin thickness and extraction — deeper colour does not mean higher quality'),
      T('颜色越浅说明掺的水越多', '顏色越淺說明摻的水越多', 'Paler reds are diluted with water'),
      T('颜色越深酒精度一定越低', '顏色越深酒精度一定越低', 'Darker colour always means lower alcohol'),
      T('颜色深浅只取决于酒杯厚度', '顏色深淺只取決於酒杯厚度', 'Depends only on glass thickness')
    ], 0,
    T('黑皮诺、内比奥罗天生皮薄色浅，却是世界上最昂贵、最复杂的两大红葡萄品种。', '黑皮諾、內比奧羅天生皮薄色淺，卻是世界上最昂貴、最複雜的兩大紅葡萄品種。', 'Thin-skinned Pinot Noir and Nebbiolo pour pale yet produce some of the world’s finest reds.')
  ),
  Q('b3-off-dry-meaning', 'basics',
    T('品鉴笔记或酒单上写着 “Off-Dry / Medium-Dry（半干）”，喝起来大约是什么甜度？', '品鑑筆記或酒單上寫著「Off-Dry / Medium-Dry（半乾）」，喝起來大約是什麼甜度？', 'What does “Off-Dry” mean when describing a wine’s sweetness?'),
    [
      T('带有轻微隐约的微甜感，通常能很好地衬托果香并缓和辛辣菜肴的刺激', '帶有輕微隱約的微甜感，通常能很好地襯托果香並緩和辛辣菜餚的刺激', 'A subtle hint of residual sweetness that lifts fruit and cushions spicy food'),
      T('完全零糖、酸到发苦', '完全零糖、酸到發苦', 'Bone-dry with zero sugar'),
      T('像蜂蜜糖浆一样浓稠甜腻', '像蜂蜜糖漿一樣濃稠甜膩', 'Thick and syrupy like pure honey'),
      T('说明酒已经变酸坏掉了', '說明酒已經變酸壞掉了', 'Indicates the wine has turned sour')
    ], 0,
    T('很多德国 Kabinett 雷司令、卢瓦尔河谷白诗南都是迷人的半干型，微甜配高酸，极受亚洲餐饮欢迎。', '很多德國 Kabinett 雷司令、盧瓦爾河谷白詩南都是迷人的半乾型，微甜配高酸，極受亞洲餐飲歡迎。', 'Off-dry German Kabinett Riesling and Vouvray pair effortlessly with spice and Asian cuisine.')
  ),
  Q('b3-minerality', 'basics',
    T('酒评家形容夏布利、桑塞尔或圣托里尼干白带有“矿物感（Minerality）”，实际品尝时最像哪种体验？', '酒評家形容夏布利、桑塞爾或聖托里尼乾白帶有「礦物感（Minerality）」，實際品嚐時最像哪種體驗？', 'When critics describe Chablis, Sancerre, or Assyrtiko as having “minerality”, what sensation are they describing?'),
    [
      T('雨后湿石头、打火石、牡蛎壳或淡淡咸鲜的清爽紧致余味', '雨後濕石頭、打火石、生蠔殼或淡淡鹹鮮的清爽緊緻餘韻', 'Wet stone, flint, oyster-shell salinity, and a crisp taut finish'),
      T('喝起来像直接吞了一口泥巴', '喝起來像直接吞了一口泥巴', 'Tasting like literal mud'),
      T('浓郁的焦糖巧克力甜味', '濃郁的焦糖朱古力甜味', 'Rich caramel and milk chocolate'),
      T('强烈的草莓果酱甜香', '強烈的士多啤梨果醬甜香', 'Sweet strawberry jam')
    ], 0,
    T('矿物感不是葡萄根直接吸上来的石头味，而是高酸、低果甜与特定风土发酵共同营造的冷冽咸鲜感。', '礦物感不是葡萄根直接吸上來的石頭味，而是高酸、低果甜與特定風土發酵共同營造的冷冽鹹鮮感。', 'Minerality reflects crisp acidity, flinty aromatics, and savoury salinity rather than literal dissolved rock.')
  ),
  Q('b3-reduction-fault', 'basics',
    T('刚开瓶的某些优质螺旋盖白葡萄酒或勃艮第干白带有一丝火柴头或轻微硫磺味，摇杯透气几分钟后往往会？', '剛開瓶的某些優質螺旋蓋白葡萄酒或勃艮第乾白帶有一絲火柴頭或輕微硫磺味，搖杯透氣幾分鐘後往往會？', 'When a tightly sealed white wine opens with a faint struck-match (reductive) note, what usually happens after swirling with air?'),
    [
      T('轻微还原气息随氧气散去，转化为高级的烤榛子与打火石香气', '輕微還原氣息隨氧氣散去，轉化為高級的烤榛子與打火石香氣', 'Mild reduction blows off with oxygen, revealing flinty and toasted-hazelnut complexity'),
      T('立刻变成剧毒不能喝', '立刻變成劇毒不能喝', 'Becomes unsafe to drink'),
      T('永远不会散去，必须整瓶倒掉', '永遠不會散去，必須整瓶倒掉', 'Never changes and must be discarded immediately'),
      T('会立刻产生气泡变成香槟', '會立刻產生氣泡變成香檳', 'Turns sparkling like Champagne')
    ], 0,
    T('极轻微的“还原（Reduction）”甚至被顶级勃艮第与澳洲霞多丽视为标志性打火石魅力；只有臭鸡蛋般刺鼻不散才属缺陷。', '極輕微的「還原（Reduction）」甚至被頂級勃艮第與澳洲霞多麗視為標誌性打火石魅力；只有臭雞蛋般刺鼻不散才屬缺陷。', 'Subtle struck-match reduction is prized in top Chardonnay; only persistent rotten-egg odour is a fault.')
  ),
  Q('b3-sommelier-role', 'basics',
    T('在高端酒店餐厅点酒拿不定主意时，与侍酒师（Sommelier）沟通最有效的做法是？', '在高端酒店餐廳點酒拿不定主意時，與侍酒師（Sommelier）溝通最有效的做法是？', 'What is the most effective way to ask a sommelier for a wine recommendation at a fine restaurant?'),
    [
      T('直接说出预算范围、点好的菜品以及你偏好的风格（如清爽高酸或圆润饱满）', '直接說出預算範圍、點好的菜品以及你偏好的風格（如清爽高酸或圓潤飽滿）', 'Share your budget range, the dishes you ordered, and the style you enjoy (crisp vs rich)'),
      T('绝不提预算，假装自己是专家硬点最贵的', '絕不提預算，假裝自己是專家硬點最貴的', 'Never mention budget and guess randomly'),
      T('只说“随便来一瓶好喝的”不给任何线索', '只說「隨便來一瓶好喝的」不給任何線索', 'Say “just bring something nice” with zero context'),
      T('把酒单从第一页念到最后一页', '把酒單從第一頁唸到最後一頁', 'Read the entire cellar book aloud')
    ], 0,
    T('指着酒单上符合心理价位的一两款酒说“大概这个价位、偏清爽/偏浓郁”，是既优雅又高效的业内沟通方式。', '指著酒單上符合心理價位的一兩款酒說「大概這個價位、偏清爽/偏濃郁」，是既優雅又高效的業內溝通方式。', 'Pointing to a price range on the list and sharing style preferences lets a sommelier pick a gem.')
  ),
  Q('b3-wine-glass-clean', 'basics',
    T('在家清洗高端水晶葡萄酒杯时，为什么特别要避免残留浓郁香精洗洁精？', '在家清洗高端水晶葡萄酒杯時，為什麼特別要避免殘留濃郁香精洗潔精？', 'Why should you rinse crystal wine glasses thoroughly and avoid perfumed detergent residue?'),
    [
      T('微量表面活性剂与香精会破坏香槟气泡串，并严重干扰葡萄酒细腻的天然香气', '微量表面活性劑與香精會破壞香檳氣泡串，並嚴重干擾葡萄酒細膩的天然香氣', 'Surfactant and fragrance residues kill Champagne bubbles and mask delicate wine aromas'),
      T('洗洁精会让水晶杯融化', '洗潔精會讓水晶杯融化', 'Detergent melts crystal glass'),
      T('香精洗洁精能让红酒更香', '香精洗潔精能讓紅酒更香', 'Soap perfume enhances wine aroma'),
      T('水晶杯只能用酒精擦不能沾水', '水晶杯只能用酒精擦不能沾水', 'Crystal glasses cannot touch water')
    ], 0,
    T('热水冲洗、无香洗剂彻底过清并用无绒布擦干，是让好酒与香槟气泡展现最佳状态的基本功。', '熱水沖洗、無香洗劑徹底過清並用無絨布擦乾，是讓好酒與香檳氣泡展現最佳狀態的基本功。', 'Hot water rinsing and lint-free polishing keep aromas clean and Champagne bead lively.')
  ),
  Q('b3-corkage', 'basics',
    T('在酒店或西餐厅酒单上看到 “Corkage Fee（开瓶费）”，通常指的是什么？', '在酒店或西餐廳酒單上看到「Corkage Fee（開瓶費）」，通常指的是什麼？', 'What is a “Corkage Fee” at a hotel or restaurant?'),
    [
      T('客人自带酒水进店饮用时，餐厅收取的酒杯、冰镇与专业侍酒服务费', '客人自帶酒水進店飲用時，餐廳收取的酒杯、冰鎮與專業侍酒服務費', 'A service fee charged for glassware, chilling, and sommelier service when you bring your own bottle'),
      T('购买餐厅酒单上的酒还要额外加收的拔塞费', '購買餐廳酒單上的酒還要額外加收的拔塞費', 'An extra fee for opening bottles bought off the restaurant’s own list'),
      T('软木塞损坏时的罚款', '軟木塞損壞時的罰款', 'A fine if a cork breaks'),
      T('只针对螺旋盖酒收取的费用', '只針對螺旋蓋酒收取的費用', 'A fee charged only on screwcap wines')
    ], 0,
    T('自带珍藏老酒赴宴前，礼貌提前致电确认开瓶费政策，且尽量不带餐厅酒单上已有的同款酒。', '自帶珍藏老酒赴宴前，禮貌提前致電確認開瓶費政策，且盡量不帶餐廳酒單上已有的同款酒。', 'Always check corkage policy in advance and avoid bringing a bottle already on the restaurant’s list.')
  ),
  Q('b3-vintage-variation', 'basics',
    T('为什么像勃艮第、波尔多、香槟这类冷凉或海洋性旧世界产区，“年份（Vintage）”差异比澳洲、加州南部更受藏家关注？', '為什麼像勃艮第、波爾多、香檳這類冷涼或海洋性舊世界產區，「年份（Vintage）」差異比澳洲、加州南部更受藏家關注？', 'Why does vintage variation matter more in cool or maritime regions like Bordeaux, Burgundy, and Champagne than in reliably sunny warm climates?'),
    [
      T('冷凉产区每年霜冻、降雨与日照波动更大，不同年份的成熟度与酸度差异非常明显', '冷涼產區每年霜凍、降雨與日照波動更大，不同年份的成熟度與酸度差異非常明顯', 'Cool, changeable climates see bigger swings in frost, rain, and sunshine from year to year'),
      T('因为新世界国家法律禁止标注年份', '因為新世界國家法律禁止標註年份', 'New World countries ban vintage dates'),
      T('温暖产区每年气温都在零下', '溫暖產區每年氣溫都在零下', 'Warm climates stay below freezing'),
      T('冷凉产区每十年才采收一次', '冷涼產區每十年才採收一次', 'Cool regions harvest once a decade')
    ], 0,
    T('天气越贴近葡萄成熟临界点，好年份与凉湿年份的风格反差就越大，这也是品鉴旧世界名庄的乐趣所在。', '天氣越貼近葡萄成熟臨界點，好年份與涼濕年份的風格反差就越大，這也是品鑑舊世界名莊的樂趣所在。', 'Marginal climates amplify weather swings, making each vintage a distinct snapshot of that year.')
  ),
  Q('b3-sugar-alcohol', 'basics',
    T('在葡萄成熟过程中，越阳光充足、采收越晚的葡萄含糖量越高；如果全部发酵成干型酒，通常会怎样？', '在葡萄成熟過程中，越陽光充足、採收越晚的葡萄含糖量越高；如果全部發酵成乾型酒，通常會怎樣？', 'When sun-ripened grapes with higher sugar are fermented completely dry, what is the direct result?'),
    [
      T('酒精度更高、酒体更饱满浓郁', '酒精度更高、酒體更飽滿濃郁', 'Higher alcohol and a fuller, richer body'),
      T('酒精度更低、口感更清瘦', '酒精度更低、口感更清瘦', 'Lower alcohol and lighter body'),
      T('酒液一定变成气泡酒', '酒液一定變成氣泡酒', 'The wine automatically becomes sparkling'),
      T('酸度一定会飙升到极高', '酸度一定會飆升到極高', 'Acidity rises sharply')
    ], 0,
    T('因为酵母把糖转化成酒精——糖分越多，彻底发酵后的酒精度就越高，同时葡萄越熟天然酸度往往越低。', '因為酵母把糖轉化成酒精——糖分越多，徹底發酵後的酒精度就越高，同時葡萄越熟天然酸度往往越低。', 'More grape sugar fermented dry equals more alcohol, while ripening gradually lowers acidity.')
  ),
  Q('b3-acidity-aging', 'basics',
    T('为什么白葡萄酒（如雷司令、夏布利、苏玳甜白）虽然几乎没有单宁，顶级酒款却依然能陈年数十年？', '為什麼白葡萄酒（如雷司令、夏布利、蘇玳甜白）雖然幾乎沒有單寧，頂級酒款卻依然能陳年數十年？', 'How can great white wines like Riesling, Chablis, or Sauternes age for decades despite having almost no tannin?'),
    [
      T('依靠天然高酸度（以及甜酒的高残糖）作为天然防腐骨架，缓慢演进出复杂香气', '依靠天然高酸度（以及甜酒的高殘糖）作為天然防腐骨架，緩慢演進出複雜香氣', 'High natural acidity (and sugar in dessert wines) acts as a preservative backbone for long ageing'),
      T('因为瓶子里灌满了食用油', '因為瓶子裡灌滿了食用油', 'They are topped with edible oil'),
      T('因为白葡萄酒完全不会氧化', '因為白葡萄酒完全不會氧化', 'White wines never oxidise'),
      T('因为它们酒精度都高达 30%', '因為它們酒精度都高達 30%', 'They contain 30% ABV')
    ], 0,
    T('支撑葡萄酒长寿的四大防腐柱石是：高酸度、高单宁、高残糖与高酒精度；顶级白与甜酒正靠高酸高糖跨越数十年。', '支撐葡萄酒長壽的四大防腐柱石是：高酸度、高單寧、高殘糖與高酒精度；頂級白與甜酒正靠高酸高糖跨越數十年。', 'Acidity, tannin, sugar, and alcohol are wine’s four preservatives; great whites rely on vibrant acidity.')
  ),
  Q('b3-natural-wine', 'basics',
    T('在现代先锋餐厅酒单上常见 “Natural Wine（自然酒）” 或 “Skin-Contact / Orange Wine（橙酒）”，其中橙酒是如何酿造的？', '在現代先鋒餐廳酒單上常見「Natural Wine（自然酒）」或「Skin-Contact / Orange Wine（橙酒）」，其中橙酒是如何釀造的？', 'How is an “Orange Wine” (skin-contact white wine) made?'),
    [
      T('用白葡萄像酿红酒一样带皮浸渍发酵，提取出琥珀橙色与柔和单宁抓口感', '用白葡萄像釀紅酒一樣帶皮浸漬發酵，提取出琥珀橙色與柔和單寧抓口感', 'Fermenting white grapes with their skins like red wine, extracting amber colour and light tannin'),
      T('用新鲜橘子和橙子发酵酿成', '用新鮮橘子和橙子發酵釀成', 'Fermented from fresh oranges and tangerines'),
      T('把干白和橙汁按比例混合', '把乾白和橙汁按比例混合', 'Blending dry white wine with orange juice'),
      T('只用橘色包装纸包裹酒瓶', '只用橘色包裝紙包裹酒瓶', 'White wine wrapped in orange paper')
    ], 0,
    T('橙酒与橙子毫无关系！它是古老的格鲁吉亚陶罐与白葡萄带皮浸渍工艺，兼具白酒芳香与红酒般的微涩结构。', '橙酒與橙子毫無關係！它是古老的格魯吉亞陶罐與白葡萄帶皮浸漬工藝，兼具白酒芳香與紅酒般的微澀結構。', 'Orange wine uses no citrus — it is white grapes fermented on their skins for colour and gentle grip.')
  ),
  Q('b3-pairing-salt-acid', 'basics',
    T('基础餐酒互动原理中，食物里的哪两种常见味道最“友好”，通常能让搭配的葡萄酒喝起来更柔顺、果香更饱满？', '基礎餐酒互動原理中，食物裡的哪兩種常見味道最「友好」，通常能讓搭配的葡萄酒喝起來更柔順、果香更飽滿？', 'Which two food taste elements are the most wine-friendly, making wines taste smoother and fruitier?'),
    [
      T('咸味（盐分）与酸味', '鹹味（鹽分）與酸味', 'Salt and acidity'),
      T('极高甜度与强烈苦味', '極高甜度與強烈苦味', 'High sweetness and strong bitterness'),
      T('重辣与极浓鲜味（不加盐）', '重辣與極濃鮮味（不加鹽）', 'Heavy chilli heat and unsalted umami'),
      T('滚烫温度与焦糊苦味', '滾燙溫度與焦糊苦味', 'Scalding heat and burnt char')
    ], 0,
    T('食物中的盐与酸会降低酒的涩感与尖酸感，让果味更突出；相反，食物过甜或无盐高鲜容易让干型酒显得又酸又涩。', '食物中的鹽與酸會降低酒的澀感與尖酸感，讓果味更突出；相反，食物過甜或無鹽高鮮容易讓乾型酒顯得又酸又澀。', 'Salt and acid in food soften tannins and lift fruit; excess sweetness or unsalted umami makes dry wine taste harsher.')
  ),

  /* ── 第二批扩充：香槟与起泡酒 (sparkling +12 → 共 32 题) ── */
  Q('s3-dosage', 'sparkling',
    T('香槟除渣后、封最终软木塞前，往瓶中补充少量基酒与蔗糖液以微调最终甜度与平衡的工序叫什么？', '香檳除渣後、封最終軟木塞前，往瓶中補充少量基酒與蔗糖液以微調最終甜度與平衡的工序叫什麼？', 'What is the final splash of wine (and optional sugar) added to Champagne after disgorgement to balance style?'),
    [
      T('补液 / 补糖（Dosage / Liqueur d’Expédition）', '補液 / 補糖（Dosage / Liqueur d’Expédition）', 'Dosage (Liqueur d’Expédition)'),
      T('浸皮（Maceration）', '浸皮（Maceration）', 'Maceration'),
      T('加烈（Fortification）', '加烈（Fortification）', 'Fortification'),
      T('换桶（Racking）', '換桶（Racking）', 'Racking')
    ], 0,
    T('补糖量直接决定了一瓶香槟属于 Brut Nature（0–3 g/L）、Extra Brut、Brut 还是 Demi-Sec。', '補糖量直接決定了一瓶香檳屬於 Brut Nature（0–3 g/L）、Extra Brut、Brut 還是 Demi-Sec。', 'The dosage level sets whether Champagne finishes Brut Nature, Extra Brut, Brut, or Demi-Sec.')
  ),
  Q('s3-pressure', 'sparkling',
    T('一瓶标准香槟瓶内的气压大约达到多少个大气压（约相当于汽车轮胎的两三倍）？', '一瓶標準香檳瓶內的氣壓大約達到多少個大氣壓（約相當於汽車輪胎的兩三倍）？', 'Roughly how much pressure sits inside a standard bottle of Champagne?'),
    [
      T('约 5 – 6 个大气压', '約 5 – 6 個大氣壓', 'Around 5–6 atmospheres (bar)'),
      T('不到 0.5 个大气压', '不到 0.5 個大氣壓', 'Under 0.5 atmospheres'),
      T('刚好 1 个大气压与空气相同', '剛好 1 個大氣壓與空氣相同', '1 atmosphere (same as air)'),
      T('约 50 个大气压', '約 50 個大氣壓', 'Around 50 atmospheres')
    ], 0,
    T('正因高达 5–6 bar 气压，香槟必须使用加厚玻璃瓶与铁丝网套（Muselet），开瓶时绝不可将瓶口对准人。', '正因高達 5–6 bar 氣壓，香檳必須使用加厚玻璃瓶與鐵絲網套（Muselet），開瓶時絕不可將瓶口對準人。', '5–6 bar pressure demands heavy glass and a wire cage; always point the cork away from guests.')
  ),
  Q('s3-nv-aging', 'sparkling',
    T('按照法国香槟 AOC 法规，无年份香槟（NV）与年份香槟（Vintage）至少需要在瓶中带酒泥陈年多久才能上市？', '按照法國香檳 AOC 法規，無年份香檳（NV）與年份香檳（Vintage）至少需要在瓶中帶酒泥陳年多久才能上市？', 'What are the legal minimum ageing periods for Non-Vintage (NV) and Vintage Champagne?'),
    [
      T('无年份至少 15 个月（含 12 个月酒泥），年份香槟至少 36 个月（顶级名庄往往远超此数）', '無年份至少 15 個月（含 12 個月酒泥），年份香檳至少 36 個月（頂級名莊往往遠超此數）', 'At least 15 months for NV (12 on lees) and 36 months for Vintage (top houses age much longer)'),
      T('无年份 1 周，年份香槟 1 个月', '無年份 1 週，年份香檳 1 個月', '1 week for NV, 1 month for Vintage'),
      T('法规对陈年时间没有任何要求', '法規對陳年時間沒有任何要求', 'No legal minimum ageing'),
      T('所有香槟必须陈年满 20 年', '所有香檳必須陳年滿 20 年', 'All Champagne must age 20 years')
    ], 0,
    T('顶级名庄如 Krug、Dom Pérignon、Salon 往往带酒泥陈年 7 至 10 年以上，造就无与伦比的丝绒气泡与复杂烘烤香。', '頂級名莊如 Krug、Dom Pérignon、Salon 往往帶酒泥陳年 7 至 10 年以上，造就無與倫比的絲絨氣泡與複雜烘烤香。', 'Houses like Krug and Dom Pérignon routinely age 7–10+ years on lees, far beyond the legal floor.')
  ),
  Q('s3-trentodoc', 'sparkling',
    T('在意大利阿尔卑斯山脚的特伦托产区，由 Ferrari 酒庄带火、采用传统瓶中二次发酵的知名起泡酒体系叫？', '在意大利阿爾卑斯山腳的特倫托產區，由 Ferrari 酒莊帶火、採用傳統瓶中二次發酵的知名氣泡酒體系叫？', 'Which Alpine Italian traditional-method sparkling appellation is championed by Ferrari?'),
    [
      T('Trentodoc（特伦托传统法起泡酒）', 'Trentodoc（特倫托傳統法氣泡酒）', 'Trentodoc'),
      T('Asti Spumante', 'Asti Spumante', 'Asti Spumante'),
      T('Lambrusco', 'Lambrusco', 'Lambrusco'),
      T('Barolo Chinato', 'Barolo Chinato', 'Barolo Chinato')
    ], 0,
    T('意大利传统法起泡酒两大名片便是伦巴第的 Franciacorta 与高山冷凉的 Trentodoc。', '意大利傳統法氣泡酒兩大名片便是倫巴第的 Franciacorta 與高山冷涼的 Trentodoc。', 'Franciacorta and mountain-grown Trentodoc are Italy’s twin benchmarks for traditional-method sparkling.')
  ),
  Q('s3-corpinnat', 'sparkling',
    T('在西班牙精品酒单上看到 Gramona、Recaredo 等顶级起泡酒不再标 Cava，而改标 “Corpinnat”，说明它们主打什么？', '在西班牙精品酒單上看到 Gramona、Recaredo 等頂級氣泡酒不再標 Cava，而改標「Corpinnat」，說明它們主打什麼？', 'What does “Corpinnat” on top Spanish sparkling wines like Gramona signify?'),
    [
      T('佩内德斯核心区 100% 有机手工采收、酒庄自有酿造且超长酒泥陈年的顶级传统法起泡酒', '佩內德斯核心區 100% 有機手工採收、酒莊自有釀造且超長酒泥陳年的頂級傳統法氣泡酒', 'Organic, hand-harvested, estate-vinified, long-aged traditional-method sparkling from the heart of Penedès'),
      T('加入碳酸氢钠人工打气的起泡酒', '加入碳酸氫鈉人工打氣的氣泡酒', 'Artificially carbonated table wine'),
      T('高甜度低度水果起泡酒', '高甜度低度水果氣泡酒', 'Sweet low-alcohol fruit fizz'),
      T('只用罐中法发酵一周的快消酒', '只用罐中法發酵一週的快消酒', 'Fast tank-method sparkling')
    ], 0,
    T('Corpinnat 由西班牙最严苛的精品起泡酒庄联合创立，最低瓶陈 18 个月起，品质直追顶级香槟。', 'Corpinnat 由西班牙最嚴苛的精品氣泡酒莊聯合創立，最低瓶陳 18 個月起，品質直追頂級香檳。', 'Corpinnat sets strict organic, hand-harvest, and extended lees-ageing standards in Penedès.')
  ),
  Q('s3-cote-des-blancs', 'sparkling',
    T('香槟产区内以纯白垩土闻名、孕育出 Salon、Taittinger Comtes、Pierre Péters 等传奇白中白的黄金子产区是？', '香檳產區內以純白堊土聞名、孕育出 Salon、Taittinger Comtes、Pierre Péters 等傳奇白中白的黃金子產區是？', 'Which chalk-rich Champagne sub-region is the spiritual home of grand Blanc de Blancs like Salon and Pierre Péters?'),
    [
      T('白丘（Côte des Blancs）', '白丘（Côte des Blancs）', 'Côte des Blancs'),
      T('波雅克（Pauillac）', '波雅克（Pauillac）', 'Pauillac'),
      T('圣埃美隆（Saint-Émilion）', '聖埃美隆（Saint-Émilion）', 'Saint-Émilion'),
      T('基安蒂（Chianti）', '基安蒂（Chianti）', 'Chianti')
    ], 0,
    T('白丘的 Le Mesnil-sur-Oger、Avize、Cramant 等特级村几乎全种霞多丽，出产世上最清冽细致的白中白。', '白丘的 Le Mesnil-sur-Oger、Avize、Cramant 等特級村幾乎全種霞多麗，出產世上最清冽細緻的白中白。', 'Grand Cru villages like Le Mesnil-sur-Oger and Avize on the Côte des Blancs define Blanc de Blancs.')
  ),
  Q('s3-multi-vintage', 'sparkling',
    T('像 Krug Grande Cuvée 或 Laurent-Perrier Grand Siècle 这样混合多个年份、上百种基酒的顶级混酿被称为？', '像 Krug Grande Cuvée 或 Laurent-Perrier Grand Siècle 這樣混合多個年份、上百種基酒的頂級混釀被稱為？', 'What do houses like Krug Grande Cuvée and Laurent-Perrier Grand Siècle exemplify by blending many vintages?'),
    [
      T('多年份顶级混酿（Multi-Vintage Prestige Cuvée），追求超越单一年份局限的极致复杂度', '多年份頂級混釀（Multi-Vintage Prestige Cuvée），追求超越單一年份局限的極致複雜度', 'Multi-vintage prestige blending — harmonising many vintages for complexity beyond any single year'),
      T('库存卖不完的便宜尾酒混合', '庫存賣不完的便宜尾酒混合', 'Leftover discount blending'),
      T('未完成发酵的半成品', '未完成發酵的半成品', 'Unfinished base wine'),
      T('单一年份单一葡萄园作品', '單一年份單一葡萄園作品', 'Single-vineyard single-vintage bottling')
    ], 0,
    T('库克陈酿每一版（Edition）常调配超过 120 款、横跨十余年份的基酒，展现香槟调配艺术的巅峰。', '庫克陳釀每一版（Edition）常調配超過 120 款、橫跨十餘年份的基酒，展現香檳調配藝術的巔峰。', 'Each Krug Grande Cuvée Edition blends over 120 wines from 10+ vintages.')
  ),
  Q('s3-sparkling-keep', 'sparkling',
    T('喝剩半瓶香槟想放到第二天依然有充足气泡，最管用的保存工具是？', '喝剩半瓶香檳想放到第二天依然有充足氣泡，最管用的保存工具是？', 'What actually keeps an opened bottle of Champagne fizzy until the next day?'),
    [
      T('卡扣式专业香槟密封塞（Champagne Stopper）并放进冰箱冷藏', '卡扣式專業香檳密封塞（Champagne Stopper）並放進雪櫃冷藏', 'A proper pressure-locking Champagne stopper kept chilled in the fridge'),
      T('在瓶口倒插一把银勺子就能锁气', '在瓶口倒插一把銀勺子就能鎖氣', 'Hanging a silver spoon in the bottleneck'),
      T('用普通餐巾纸塞住瓶口放常温', '用普通餐巾紙塞住瓶口放常溫', 'Stuffing a napkin in the neck at room temperature'),
      T('倒进敞口水壶里', '倒進敞口水壺裡', 'Pouring it into an open pitcher')
    ], 0,
    T('“瓶口插银勺能保气泡”已被科学实验证伪；唯有密闭承压香槟塞加低温才能真正留住二氧化碳。', '「瓶口插銀勺能保氣泡」已被科學實驗證偽；唯有密閉承壓香檳塞加低溫才能真正留住二氧化碳。', 'The silver-spoon myth has been debunked — only a tight pressure stopper and cold temperature keep bubbles.')
  ),
  Q('s3-prosecco-superiore', 'sparkling',
    T('意大利普罗塞克起泡酒中，标注 “Conegliano Valdobbiadene Prosecco Superiore DOCG” 与普通 Prosecco DOC 相比意味着？', '意大利普羅塞克氣泡酒中，標註「Conegliano Valdobbiadene Prosecco Superiore DOCG」與普通 Prosecco DOC 相比意味著？', 'How does Conegliano Valdobbiadene Prosecco Superiore DOCG differ from standard Prosecco DOC?'),
    [
      T('来自核心陡峭丘陵产区，通常风味更细腻纯净、层次更高', '來自核心陡峭丘陵產區，通常風味更細膩純淨、層次更高', 'Grown on historic steep hillside vineyards, yielding finer aromatics and greater precision'),
      T('必须改用赤霞珠酿造', '必須改用赤霞珠釀造', 'Made from Cabernet Sauvignon'),
      T('没有任何气泡的静止干红', '沒有任何氣泡的靜止乾紅', 'Still red wine'),
      T('酒精度高达 20%', '酒精度高達 20%', '20% ABV fortified wine')
    ], 0,
    T('如果去意大利酒店或酒廊点 Prosecco，看到 Valdobbiadene DOCG 或 Cartizze 往往就是最精致的丘陵代表。', '如果去意大利酒店或酒廊點 Prosecco，看到 Valdobbiadene DOCG 或 Cartizze 往往就是最精緻的丘陵代表。', 'Valdobbiadene DOCG represents the classic hillside heartland of Prosecco.')
  ),
  Q('s3-lambrusco', 'sparkling',
    T('意大利艾米利亚-罗马涅产区（配帕尔马火腿与肉酱面一绝）的知名红色微起泡酒是？', '意大利艾米利亞-羅馬涅產區（配巴馬火腿與肉醬麵一絕）的知名紅色微氣泡酒是？', 'Which famous sparkling red wine from Emilia-Romagna is a classic partner for Parma ham and rich pasta?'),
    [
      T('蓝布鲁斯科（Lambrusco）', '藍布魯斯科（Lambrusco）', 'Lambrusco'),
      T('夏布利（Chablis）', '夏布利（Chablis）', 'Chablis'),
      T('巴罗洛（Barolo）', '巴羅洛（Barolo）', 'Barolo'),
      T('托卡伊（Tokaji）', '托卡伊（Tokaji）', 'Tokaji')
    ], 0,
    T('优质干型（Secco）Lambrusco 冰镇后喝起来爽脆多汁、气泡解腻，和意式腌肉堪称绝配。', '優質乾型（Secco）Lambrusco 冰鎮後喝起來爽脆多汁、氣泡解膩，和意式醃肉堪稱絕配。', 'Chilled dry Lambrusco cuts right through cured meats and rich Emilia-Romagna dishes.')
  ),
  Q('s3-sect', 'sparkling',
    T('在德国或奥地利酒店早餐与酒廊常看到的传统起泡酒称谓是？', '在德國或奧地利酒店早餐與酒廊常看到的傳統氣泡酒稱謂是？', 'What is the traditional name for sparkling wine in Germany and Austria?'),
    [
      T('塞克特（Sekt，顶级精品常标 Winzersekt）', '塞克特（Sekt，頂級精品常標 Winzersekt）', 'Sekt (with artisanal estate bottlings labelled Winzersekt)'),
      T('Cava', 'Cava', 'Cava'),
      T('Prosecco', 'Prosecco', 'Prosecco'),
      T('Vinho Verde', 'Vinho Verde', 'Vinho Verde')
    ], 0,
    T('德国酒庄自酿传统法雷司令 Winzersekt 酸度明亮、柑橘与酵母交织，性价比极高。', '德國酒莊自釀傳統法雷司令 Winzersekt 酸度明亮、柑橘與酵母交織，性價比極高。', 'Traditional-method Riesling Winzersekt is one of Europe’s crispest sparkling styles.')
  ),
  Q('s3-bollinger-style', 'sparkling',
    T('在重庆康莱德、半岛等奢华酒店高频登场的堡林爵（Bollinger）香槟，其公认的标志性家族风格是？', '在重慶康萊德、半島等奢華酒店高頻登場的堡林爵（Bollinger）香檳，其公認的標誌性家族風格是？', 'What is the signature house style of Champagne Bollinger?'),
    [
      T('黑皮诺主导、部分橡木桶发酵，酒体饱满有力、烤坚果与成熟梨香突出', '黑皮諾主導、部分橡木桶發酵，酒體飽滿有力、烤堅果與成熟梨香突出', 'Pinot Noir-driven and partly oak-fermented — full-bodied, rich, and toasty'),
      T('清瘦低酸、像糖水一样甜腻', '清瘦低酸、像糖水一樣甜膩', 'Thin, low-acid, and syrupy sweet'),
      T('100% 罐中二次发酵无酵母香', '100% 罐中二次發酵無酵母香', 'Tank-fermented with zero yeast notes'),
      T('只出产桃红不产白香槟', '只出產桃紅不產白香檳', 'Produces rosé exclusively')
    ], 0,
    T('堡林爵与库克同属饱满有力派香槟，非常适合搭餐（烤鸡、松露、海鲜奶油菜）而不仅限于餐前开胃。', '堡林爵與庫克同屬飽滿有力派香檳，非常適合搭餐（烤雞、松露、海鮮忌廉菜）而不僅限於餐前開胃。', 'Bollinger’s Pinot-rich, oak-fermented depth makes it a classic gastronomic Champagne.')
  ),

  /* ── 第二批扩充：葡萄品种 (grapes +14 → 共 40 题) ── */
  Q('g3-viognier', 'grapes',
    T('法国北罗讷河谷孔德里约（Condrieu）以杏桃、白桃、金银花芳香和丰腴油润酒体闻名的白葡萄是？', '法國北羅訥河谷孔德里約（Condrieu）以杏桃、白桃、金銀花芳香和豐腴油潤酒體聞名的白葡萄是？', 'Which aromatic, full-bodied white grape defines Condrieu in the Northern Rhône with apricot and blossom notes?'),
    [
      T('维欧尼（Viognier）', '維歐尼（Viognier）', 'Viognier'),
      T('长相思（Sauvignon Blanc）', '長相思（Sauvignon Blanc）', 'Sauvignon Blanc'),
      T('灰皮诺（Pinot Grigio）', '灰皮諾（Pinot Grigio）', 'Pinot Grigio'),
      T('霞多丽（Chardonnay）', '霞多麗（Chardonnay）', 'Chardonnay')
    ], 0,
    T('维欧尼花果香华丽奔放、酸度中低、酒体饱满，喝起来常带有丝滑油润感。', '維歐尼花果香華麗奔放、酸度中低、酒體飽滿，喝起來常帶有絲滑油潤感。', 'Viognier is prized for perfumed stone-fruit aromas and lush, oily mouthfeel.')
  ),
  Q('g3-gamay', 'grapes',
    T('法国博若莱（Beaujolais，尤其是莫尔贡 Morgon 等十个特级村）用以酿造多汁果香、低单宁易饮红酒的葡萄是？', '法國博若萊（Beaujolais，尤其是莫爾貢 Morgon 等十個特級村）用以釀造多汁果香、低單寧易飲紅酒的葡萄是？', 'Which juicy, low-tannin red grape is the sole star of Beaujolais and Crus like Morgon?'),
    [
      T('佳美（Gamay）', '佳美（Gamay）', 'Gamay'),
      T('赤霞珠（Cabernet Sauvignon）', '赤霞珠（Cabernet Sauvignon）', 'Cabernet Sauvignon'),
      T('丹魄（Tempranillo）', '丹魄（Tempranillo）', 'Tempranillo'),
      T('内比奥罗（Nebbiolo）', '內比奧羅（Nebbiolo）', 'Nebbiolo')
    ], 0,
    T('佳美酸度清新、单宁柔和、充满红莓果香，夏天稍微冰镇到 13–14 °C 饮用极为愉悦。', '佳美酸度清新、單寧柔和、充滿紅莓果香，夏天稍微冰鎮到 13–14 °C 飲用極為愉悅。', 'Gamay delivers bright red-berry fruit and soft tannin, shining lightly chilled.')
  ),
  Q('g3-zinfandel', 'grapes',
    T('美国加州以浓郁黑莓果酱、黑胡椒与甜美辛香著称的招牌红葡萄（在意大利普利亚叫 Primitivo）是？', '美國加州以濃郁黑莓果醬、黑胡椒與甜美辛香著稱的招牌紅葡萄（在意大利普利亞叫 Primitivo）是？', 'Which bold Californian red grape (known as Primitivo in southern Italy) is famed for bramble jam and spice?'),
    [
      T('仙粉黛（Zinfandel）', '仙粉黛（Zinfandel）', 'Zinfandel'),
      T('黑皮诺（Pinot Noir）', '黑皮諾（Pinot Noir）', 'Pinot Noir'),
      T('佳美（Gamay）', '佳美（Gamay）', 'Gamay'),
      T('梅洛（Merlot）', '梅洛（Merlot）', 'Merlot')
    ], 0,
    T('老藤仙粉黛浓郁热情、酒精度偏高，和美式烧烤猪肋排是经典搭配。', '老藤仙粉黛濃郁熱情、酒精度偏高，和美式燒烤豬肋排是經典搭配。', 'Old-vine Zinfandel packs ripe dark berries and spice, matching smoky barbecue effortlessly.')
  ),
  Q('g3-corvina', 'grapes',
    T('意大利威尼托瓦尔波利切拉（Valpolicella）与阿玛罗尼（Amarone）干红最核心的本土主力红葡萄是？', '意大利威尼托瓦爾波利切拉（Valpolicella）與阿瑪羅尼（Amarone）乾紅最核心的本土主力紅葡萄是？', 'What is the primary native grape behind Valpolicella and Amarone della Valpolicella?'),
    [
      T('科维纳（Corvina）', '科維納（Corvina）', 'Corvina'),
      T('内比奥罗（Nebbiolo）', '內比奧羅（Nebbiolo）', 'Nebbiolo'),
      T('桑娇维塞（Sangiovese）', '桑嬌維塞（Sangiovese）', 'Sangiovese'),
      T('赤霞珠（Cabernet Sauvignon）', '赤霞珠（Cabernet Sauvignon）', 'Cabernet Sauvignon')
    ], 0,
    T('科维纳酸樱桃香气迷人、皮厚适合风干（Appassimento），是造就阿玛罗尼浓郁口感的灵魂品种。', '科維納酸車厘子香氣迷人、皮厚適合風乾（Appassimento），是造就阿瑪羅尼濃郁口感的靈魂品種。', 'Thick-skinned Corvina dries cleanly for Amarone’s signature cherry, fig, and spice depth.')
  ),
  Q('g3-nerello-mascalese', 'grapes',
    T('意大利西西里埃特纳火山（Etna Rosso）高海拔火山岩坡地上，风格神似勃艮第黑皮诺与巴罗洛的明星本土红葡萄是？', '意大利西西里埃特納火山（Etna Rosso）高海拔火山岩坡地上，風格神似勃艮第黑皮諾與巴羅洛的明星本土紅葡萄是？', 'Which elegant volcanic-slope red grape stars in Sicily’s Etna Rosso, often compared to Pinot Noir and Nebbiolo?'),
    [
      T('马斯卡斯奈莱洛（Nerello Mascalese）', '馬斯卡斯奈萊洛（Nerello Mascalese）', 'Nerello Mascalese'),
      T('赤霞珠（Cabernet Sauvignon）', '赤霞珠（Cabernet Sauvignon）', 'Cabernet Sauvignon'),
      T('马尔贝克（Malbec）', '馬爾貝克（Malbec）', 'Malbec'),
      T('佳美娜（Carménère）', '佳美娜（Carménère）', 'Carménère')
    ], 0,
    T('埃特纳红酒色泽通透、自带烟熏火山灰矿感与红果花香，近年极受全球侍酒师追捧。', '埃特納紅酒色澤通透、自帶煙燻火山灰礦感與紅果花香，近年極受全球侍酒師追捧。', 'Etna Rosso’s translucent colour, red berries, and smoky volcanic tension have made it a sommelier darling.')
  ),
  Q('g3-nero-davola', 'grapes',
    T('意大利西西里岛种植最广、果味浓郁多汁、带黑李子与地中海草本风味的经典本土红葡萄是？', '意大利西西里島種植最廣、果味濃郁多汁、帶黑李子與地中海草本風味的經典本土紅葡萄是？', 'Which widely planted Sicilian native red grape is known for ripe dark plum and Mediterranean spice?'),
    [
      T('黑达沃拉（Nero d’Avola）', '黑達沃拉（Nero d’Avola）', 'Nero d’Avola'),
      T('黑皮诺（Pinot Noir）', '黑皮諾（Pinot Noir）', 'Pinot Noir'),
      T('歌海娜（Grenache）', '歌海娜（Grenache）', 'Grenache'),
      T('雷司令（Riesling）', '雷司令（Riesling）', 'Riesling')
    ], 0,
    T('黑达沃拉在西西里既可酿出亲切多汁的日常餐酒，也能由 Planeta 等名庄酿出结构深邃的陈年佳酿。', '黑達沃拉在西西里既可釀出親切多汁的日常餐酒，也能由 Planeta 等名莊釀出結構深邃的陳年佳釀。', 'Nero d’Avola spans approachable juicy reds to age-worthy Sicilian flagships.')
  ),
  Q('g3-moscato', 'grapes',
    T('全世界极少数喝起来真的充满“新鲜葡萄果肉、橙花、荔枝与蜜桃”香气（所谓葡萄味最像葡萄）的古老品种家族是？', '全世界極少數喝起來真的充滿「新鮮葡萄果肉、橙花、荔枝與蜜桃」香氣（所謂葡萄味最像葡萄）的古老品種家族是？', 'Which ancient aromatic grape family smells unmistakably of fresh table grapes, orange blossom, and peach?'),
    [
      T('麝香葡萄（Muscat / Moscato）', '麝香葡萄（Muscat / Moscato）', 'Muscat (Moscato)'),
      T('霞多丽（Chardonnay）', '霞多麗（Chardonnay）', 'Chardonnay'),
      T('赤霞珠（Cabernet Sauvignon）', '赤霞珠（Cabernet Sauvignon）', 'Cabernet Sauvignon'),
      T('灰皮诺（Pinot Grigio）', '灰皮諾（Pinot Grigio）', 'Pinot Grigio')
    ], 0,
    T('从意大利微起泡甜酒 Moscato d’Asti 到南非传奇甜酒 Vin de Constance，背后都是麝香葡萄的迷人花果香。', '從意大利微氣泡甜酒 Moscato d’Asti 到南非傳奇甜酒 Vin de Constance，背後都是麝香葡萄的迷人花果香。', 'From Moscato d’Asti to Vin de Constance, Muscat delivers signature grapey-floral perfume.')
  ),
  Q('g3-furmint', 'grapes',
    T('匈牙利托卡伊（Tokaji）贵腐甜白与近年爆火的矿感干白，最核心的高酸本土白葡萄品种是？', '匈牙利托卡伊（Tokaji）貴腐甜白與近年爆火的礦感乾白，最核心的高酸本土白葡萄品種是？', 'What is the high-acid native Hungarian white grape at the heart of Tokaji Aszú?'),
    [
      T('富尔民特（Furmint）', '富爾民特（Furmint）', 'Furmint'),
      T('长相思（Sauvignon Blanc）', '長相思（Sauvignon Blanc）', 'Sauvignon Blanc'),
      T('霞多丽（Chardonnay）', '霞多麗（Chardonnay）', 'Chardonnay'),
      T('白诗南（Chenin Blanc）', '白詩南（Chenin Blanc）', 'Chenin Blanc')
    ], 0,
    T('富尔民特皮薄易染贵腐菌且酸度极高，让托卡伊甜酒在极高糖分下依然保持惊人清爽度。', '富爾民特皮薄易染貴腐菌且酸度極高，讓托卡伊甜酒在極高糖分下依然保持驚人清爽度。', 'Furmint’s thin skins welcome botrytis while its piercing acidity balances intense sweetness.')
  ),
  Q('g3-petit-verdot', 'grapes',
    T('在波尔多左岸经典混酿中，通常只占极小比例（1%–5%），却像“调味香料”一样贡献深邃紫黑色泽、单宁骨架与紫罗兰香的品种是？', '在波爾多左岸經典混釀中，通常只佔極小比例（1%–5%），卻像「調味香料」一樣貢獻深邃紫黑色澤、單寧骨架與紫羅蘭香的品種是？', 'Which late-ripening Bordeaux grape is used in small proportions to add deep colour, tannin, and violet spice?'),
    [
      T('小维多（Petit Verdot）', '小維多（Petit Verdot）', 'Petit Verdot'),
      T('长相思（Sauvignon Blanc）', '長相思（Sauvignon Blanc）', 'Sauvignon Blanc'),
      T('黑皮诺（Pinot Noir）', '黑皮諾（Pinot Noir）', 'Pinot Noir'),
      T('赛美蓉（Sémillon）', '賽美蓉（Sémillon）', 'Sémillon')
    ], 0,
    T('小维多成熟极晚，在温暖年份常为玛歌、波雅克名庄锦上添花。', '小維多成熟極晚，在溫暖年份常為瑪歌、波雅克名莊錦上添花。', 'Late-ripening Petit Verdot acts like seasoning in top Left Bank Bordeaux blends.')
  ),
  Q('g3-mourvedre', 'grapes',
    T('法国普罗旺斯邦多勒（Bandol，如 Domaine Tempier）以及南罗讷 “GSM” 混酿中的 “M” 指的是哪种皮厚耐热的红葡萄？', '法國普羅旺斯邦多勒（Bandol，如 Domaine Tempier）以及南羅訥「GSM」混釀中的「M」指的是哪種皮厚耐熱的紅葡萄？', 'What does the “M” stand for in the classic Rhône and Australian GSM blend (and Bandol)?'),
    [
      T('慕合怀特（Mourvèdre，西班牙称 Monastrell）', '慕合懷特（Mourvèdre，西班牙稱 Monastrell）', 'Mourvèdre (Monastrell in Spain)'),
      T('梅洛（Merlot）', '梅洛（Merlot）', 'Merlot'),
      T('马尔贝克（Malbec）', '馬爾貝克（Malbec）', 'Malbec'),
      T('莫尼耶（Meunier）', '莫尼耶（Meunier）', 'Meunier')
    ], 0,
    T('GSM 即歌海娜（Grenache）、西拉（Syrah）与慕合怀特（Mourvèdre），慕合怀特提供黑果结构与野味香料。', 'GSM 即歌海娜（Grenache）、西拉（Syrah）與慕合懷特（Mourvèdre），慕合懷特提供黑果結構與野味香料。', 'GSM blends Grenache, Syrah, and Mourvèdre — Mourvèdre adds dark grip and savoury depth.')
  ),
  Q('g3-touriga-nacional', 'grapes',
    T('葡萄牙杜罗河谷酿造顶级年份波特酒与干红最受推崇的旗舰本土红葡萄是？', '葡萄牙杜羅河谷釀造頂級年份波特酒與乾紅最受推崇的旗艦本土紅葡萄是？', 'Which prized native Portuguese red grape is the backbone of great Vintage Port and Douro reds?'),
    [
      T('国产多瑞加（Touriga Nacional）', '國產多瑞加（Touriga Nacional）', 'Touriga Nacional'),
      T('赤霞珠（Cabernet Sauvignon）', '赤霞珠（Cabernet Sauvignon）', 'Cabernet Sauvignon'),
      T('内比奥罗（Nebbiolo）', '內比奧羅（Nebbiolo）', 'Nebbiolo'),
      T('梅洛（Merlot）', '梅洛（Merlot）', 'Merlot')
    ], 0,
    T('国产多瑞加颗粒小、色泽深浓、自带黑莓与佛手柑紫罗兰花香，单宁结构极强。', '國產多瑞加顆粒小、色澤深濃、自帶黑莓與佛手柑紫羅蘭花香，單寧結構極強。', 'Touriga Nacional brings deep colour, bergamot floral perfume, and firm tannins to Port.')
  ),
  Q('g3-pinot-gris-alsace', 'grapes',
    T('基因上同源的意大利灰皮诺（Pinot Grigio）与法国阿尔萨斯灰皮诺（Pinot Gris），风格上常见什么区别？', '基因上同源的意大利灰皮諾（Pinot Grigio）與法國阿爾薩斯灰皮諾（Pinot Gris），風格上常見什麼區別？', 'How does Alsatian Pinot Gris typically differ in style from crisp northern Italian Pinot Grigio?'),
    [
      T('意大利版通常清瘦爽脆、高酸干型；阿尔萨斯版通常更圆润饱满，带熟梨、蜂蜜与微辛香', '意大利版通常清瘦爽脆、高酸乾型；阿爾薩斯版通常更圓潤飽滿，帶熟梨、蜂蜜與微辛香', 'Italian Pinot Grigio is light, crisp, and dry; Alsace Pinot Gris is richer, rounder, and spicier'),
      T('一个是红酒，一个是白酒', '一個是紅酒，一個是白酒', 'One is red and one is white'),
      T('意大利版全都是甜酒', '意大利版全都是甜酒', 'Italian versions are always sweet'),
      T('两者喝起来完全一模一样', '兩者喝起來完全一模一樣', 'Both taste completely identical')
    ], 0,
    T('同一品种在不同采收成熟度与酿法下风格迥异，这是认识品种与产区互动的绝佳案例。', '同一品種在不同採收成熟度與釀法下風格迥異，這是認識品種與產區互動的絕佳案例。', 'The same grape expresses two distinct styles depending on harvest ripeness and winemaking.')
  ),
  Q('g3-cab-vs-pinot', 'grapes',
    T('初学者逛酒单最容易记住的一对“反义词红葡萄”：赤霞珠（Cabernet Sauvignon）与黑皮诺（Pinot Noir）的核心对比是？', '初學者逛酒單最容易記住的一對「反義詞紅葡萄」：赤霞珠（Cabernet Sauvignon）與黑皮諾（Pinot Noir）的核心對比是？', 'What is the cleanest contrast between Cabernet Sauvignon and Pinot Noir for wine-list reading?'),
    [
      T('赤霞珠皮厚色深、高单宁重酒体黑果风味；黑皮诺皮薄色浅、轻至中酒体红果细腻高酸', '赤霞珠皮厚色深、高單寧重酒體黑果風味；黑皮諾皮薄色淺、輕至中酒體紅果細膩高酸', 'Cabernet is thick-skinned, dark, tannic, and full-bodied; Pinot Noir is thin-skinned, pale, silky, and red-fruited'),
      T('赤霞珠是白葡萄，黑皮诺是红葡萄', '赤霞珠是白葡萄，黑皮諾是紅葡萄', 'Cabernet is white and Pinot Noir is red'),
      T('黑皮诺单宁比赤霞珠涩三倍', '黑皮諾單寧比赤霞珠澀三倍', 'Pinot Noir is three times more tannic'),
      T('赤霞珠只产在冷凉气候', '赤霞珠只產在冷涼氣候', 'Cabernet only grows in icy climates')
    ], 0,
    T('先锚定赤霞珠（饱满有力）和黑皮诺（轻盈优雅）这两端，再把其他红葡萄按轻重排在中间，酒单立刻一目了然。', '先錨定赤霞珠（飽滿有力）和黑皮諾（輕盈優雅）這兩端，再把其他紅葡萄按輕重排在中間，酒單立刻一目了然。', 'Anchoring Cabernet at the bold end and Pinot Noir at the delicate end makes any red list easy to navigate.')
  ),
  Q('g3-riesling-petrol', 'grapes',
    T('陈年多年的干型或半干雷司令（如德国、澳洲克莱尔谷）常会演化出一种辨识度极高的三类香气，酒评家常形容为？', '陳年多年的乾型或半乾雷司令（如德國、澳洲克萊爾谷）常會演化出一種辨識度極高的三類香氣，酒評家常形容為？', 'What unmistakable tertiary aroma often develops in mature Riesling from Germany or Australia’s Clare Valley?'),
    [
      T('汽油 / 煤油与蜂蜜蜡质香气（Petrol / Beeswax）', '汽油 / 煤油與蜂蜜蠟質香氣（Petrol / Beeswax）', 'Petrol / kerosene alongside honey and beeswax'),
      T('浓重生青椒味', '濃重生青椒味', 'Raw green bell pepper'),
      T('浓郁黑胡椒与培根烟熏', '濃郁黑胡椒與煙肉煙燻', 'Black pepper and smoked bacon'),
      T('厚重牛奶巧克力味', '厚重牛奶朱古力味', 'Thick milk chocolate')
    ], 0,
    T('这种微带矿感煤油与蜂蜜交织的气息源于天然芳香物质 TDN，是盲品中识别陈年雷司令的头号线索。', '這種微帶礦感煤油與蜂蜜交織的氣息源於天然芳香物質 TDN，是盲品中識別陳年雷司令的頭號線索。', 'Driven by TDN, subtle petrol with honeyed lime is aged Riesling’s classic blind-tasting signature.')
  ),

  /* ── 第二批扩充：核心产区 (regions +14 → 共 42 题) ── */
  Q('r3-saint-emilion', 'regions',
    T('波尔多右岸历史悠久、拥有独立分级制度，诞生了白马（Cheval Blanc）、欧颂（Ausone）、金钟（Angélus）等传奇名庄的产区是？', '波爾多右岸歷史悠久、擁有獨立分級制度，誕生了白馬（Cheval Blanc）、歐頌（Ausone）、金鐘（Angélus）等傳奇名莊的產區是？', 'Which historic Right Bank Bordeaux appellation is home to Cheval Blanc, Ausone, and Angélus?'),
    [
      T('圣埃美隆（Saint-Émilion）', '聖埃美隆（Saint-Émilion）', 'Saint-Émilion'),
      T('波雅克（Pauillac）', '波雅克（Pauillac）', 'Pauillac'),
      T('夏布利（Chablis）', '夏布利（Chablis）', 'Chablis'),
      T('阿尔萨斯（Alsace）', '阿爾薩斯（Alsace）', 'Alsace')
    ], 0,
    T('圣埃美隆以梅洛和品丽珠为主导，口感通常比左岸更丰润圆滑、花果香华丽。', '聖埃美隆以梅洛和品麗珠為主導，口感通常比左岸更豐潤圓滑、花果香華麗。', 'Merlot and Cabernet Franc lead in Saint-Émilion, giving plush, aromatic Right Bank reds.')
  ),
  Q('r3-left-bank-communes', 'regions',
    T('波尔多左岸梅多克（Médoc）四大顶级名村酒单出镜率极高，分别是波雅克、玛歌、圣朱利安以及哪一个？', '波爾多左岸梅多克（Médoc）四大頂級名村酒單出鏡率極高，分別是波雅克、瑪歌、聖朱利安以及哪一個？', 'Alongside Pauillac, Margaux, and Saint-Julien, which village completes Bordeaux’s Left Bank “Big Four” communes?'),
    [
      T('圣埃斯泰夫（Saint-Estèphe，代表名庄如 Cos d’Estournel、Montrose）', '聖埃斯泰夫（Saint-Estèphe，代表名莊如 Cos d’Estournel、Montrose）', 'Saint-Estèphe (home to Cos d’Estournel and Montrose)'),
      T('玻玛（Pommard）', '玻瑪（Pommard）', 'Pommard'),
      T('普里尼蒙哈榭（Puligny-Montrachet）', '普里尼蒙哈榭（Puligny-Montrachet）', 'Puligny-Montrachet'),
      T('巴罗洛（Barolo）', '巴羅洛（Barolo）', 'Barolo')
    ], 0,
    T('记住左岸四村：Pauillac（阳刚结构）、Margaux（优雅花香）、Saint-Julien（经典平衡）、Saint-Estèphe（黏土雄浑）。', '記住左岸四村：Pauillac（陽剛結構）、Margaux（優雅花香）、Saint-Julien（經典平衡）、Saint-Estèphe（黏土雄渾）。', 'Pauillac, Margaux, Saint-Julien, and Saint-Estèphe are the four benchmark Left Bank villages.')
  ),
  Q('r3-cote-de-nuits-beaune', 'regions',
    T('法国勃艮第核心金丘（Côte d’Or）分为南北两段，其中以顶级黑皮诺红酒称王的是北段还是南段？', '法國勃艮第核心金丘（Côte d’Or）分為南北兩段，其中以頂級黑皮諾紅酒稱王的是北段還是南段？', 'In Burgundy’s Côte d’Or, which half is famed above all for legendary Grand Cru Pinot Noir reds?'),
    [
      T('北段夜丘（Côte de Nuits），南段伯恩丘（Côte de Beaune）则汇聚最顶级干白', '北段夜丘（Côte de Nuits），南段伯恩丘（Côte de Beaune）則匯聚最頂級乾白', 'The northern Côte de Nuits for iconic reds; the southern Côte de Beaune for grand whites'),
      T('南段伯恩丘只产红酒，不产白酒', '南段伯恩丘只產紅酒，不產白酒', 'Côte de Beaune produces reds exclusively'),
      T('北段夜丘全是起泡酒', '北段夜丘全是氣泡酒', 'Côte de Nuits makes sparkling only'),
      T('两段都只种长相思', '兩段都只種長相思', 'Both grow only Sauvignon Blanc')
    ], 0,
    T('夜丘云集哲维瑞香贝丹、沃恩罗曼尼等传奇红酒村；伯恩丘则拥有默尔索、普里尼、夏山蒙哈榭等干白圣地。', '夜丘雲集哲維瑞香貝丹、沃恩羅曼尼等傳奇紅酒村；伯恩丘則擁有默爾索、普里尼、夏山蒙哈榭等乾白聖地。', 'Côte de Nuits houses Gevrey and Vosne-Romanée; Côte de Beaune houses Meursault and Montrachet.')
  ),
  Q('r3-alsace-style', 'regions',
    T('位于法德边境、常在酒标上直接标注雷司令/琼瑶浆/灰皮诺等单一品种名，且绝大多数酒款属于干型芳香白酒的法国产区是？', '位於法德邊境、常在酒標上直接標註雷司令/瓊瑤漿/灰皮諾等單一品種名，且絕大多數酒款屬於乾型芳香白酒的法國產區是？', 'Which French region bordering Germany labels wines directly by grape variety (Riesling, Gewürztraminer, Pinot Gris)?'),
    [
      T('阿尔萨斯（Alsace）', '阿爾薩斯（Alsace）', 'Alsace'),
      T('波尔多（Bordeaux）', '波爾多（Bordeaux）', 'Bordeaux'),
      T('香槟（Champagne）', '香檳（Champagne）', 'Champagne'),
      T('教皇新堡（Châteauneuf-du-Pape）', '教皇新堡（Châteauneuf-du-Pape）', 'Châteauneuf-du-Pape')
    ], 0,
    T('阿尔萨斯是法国传统产区中少有的“品种标”代表，且受孚日山脉阻挡雨云，日照充足、果香纯净。', '阿爾薩斯是法國傳統產區中少有的「品種標」代表，且受孚日山脈阻擋雨雲，日照充足、果香純淨。', 'Sheltered by the Vosges mountains, Alsace is uniquely varietal-labelled among classic French regions.')
  ),
  Q('r3-chateauneuf-du-pape', 'regions',
    T('法国南罗讷河谷以大块鹅卵石土壤、瓶身浮雕教皇徽章闻名，常由歌海娜主导混酿的饱满红酒名区是？', '法國南羅訥河谷以大塊鵝卵石土壤、瓶身浮雕教皇徽章聞名，常由歌海娜主導混釀的飽滿紅酒名區是？', 'Which Southern Rhône appellation is famed for sun-warmed river stones (galets), embossed bottles, and Grenache blends?'),
    [
      T('教皇新堡（Châteauneuf-du-Pape）', '教皇新堡（Châteauneuf-du-Pape）', 'Châteauneuf-du-Pape'),
      T('夏布利（Chablis）', '夏布利（Chablis）', 'Chablis'),
      T('桑塞尔（Sancerre）', '桑塞爾（Sancerre）', 'Sancerre'),
      T('苏玳（Sauternes）', '蘇玳（Sauternes）', 'Sauternes')
    ], 0,
    T('教皇新堡允许使用多达 13 个法定品种（包括白品种），鹅卵石白天吸热夜间释放，赋予酒液温暖香料与充沛酒体。', '教皇新堡允許使用多達 13 個法定品種（包括白品種），鵝卵石白天吸熱夜間釋放，賦予酒液溫暖香料與充沛酒體。', 'Heat-retaining galets and Grenache-led blends give Châteauneuf-du-Pape warmth and spice.')
  ),
  Q('r3-bolgheri', 'regions',
    T('意大利托斯卡纳海滨以波尔多品种（赤霞珠、梅洛、品丽珠）缔造出 Sassicaia、Ornellaia、Masseto 等顶级名酒的产区是？', '意大利托斯卡納海濱以波爾多品種（赤霞珠、梅洛、品麗珠）締造出 Sassicaia、Ornellaia、Masseto 等頂級名酒的產區是？', 'Which coastal Tuscan appellation is home to Bordeaux-varietal icons Sassicaia, Ornellaia, and Masseto?'),
    [
      T('保格利（Bolgheri）', '保格利（Bolgheri）', 'Bolgheri'),
      T('巴罗洛（Barolo）', '巴羅洛（Barolo）', 'Barolo'),
      T('瓦尔波利切拉（Valpolicella）', '瓦爾波利切拉（Valpolicella）', 'Valpolicella'),
      T('弗朗齐亚科塔（Franciacorta）', '弗朗齊亞科塔（Franciacorta）', 'Franciacorta')
    ], 0,
    T('保格利靠海的砾石坡地与地中海海风极为契合赤霞珠和梅洛，被誉为“托斯卡纳的波尔多传奇”。', '保格利靠海的礫石坡地與地中海海風極為契合赤霞珠和梅洛，被譽為「托斯卡納的波爾多傳奇」。', 'Coastal breezes and gravelly soils made Bolgheri Italy’s showcase for Cabernet and Merlot.')
  ),
  Q('r3-montalcino', 'regions',
    T('意大利托斯卡纳以 100% 桑娇维塞酿造、法定陈年要求极长、风格雄浑深邃的 DOCG 名区是？', '意大利托斯卡納以 100% 桑嬌維塞釀造、法定陳年要求極長、風格雄渾深邃的 DOCG 名區是？', 'Which Tuscan DOCG produces powerful, long-aged 100% Sangiovese reds like Biondi-Santi and Casanova di Neri?'),
    [
      T('布鲁奈罗蒙塔尔奇诺（Brunello di Montalcino）', '布魯奈羅蒙塔爾奇諾（Brunello di Montalcino）', 'Brunello di Montalcino'),
      T('普罗塞克（Prosecco）', '普羅塞克（Prosecco）', 'Prosecco'),
      T('索阿韦（Soave）', '索阿韋（Soave）', 'Soave'),
      T('阿斯蒂（Asti）', '阿斯蒂（Asti）', 'Asti')
    ], 0,
    T('布鲁奈罗需在采收后第五年方可上市，风味饱满厚重、陈年潜力可达数十年，与巴罗洛并称意大利红酒双壁。', '布魯奈羅需在採收後第五年方可上市，風味飽滿厚重、陳年潛力可達數十年，與巴羅洛並稱意大利紅酒雙璧。', 'Brunello di Montalcino ages nearly five years before release and rivals Barolo as Italy’s grandest red.')
  ),
  Q('r3-sonoma', 'regions',
    T('紧邻美国加州纳帕谷西侧、更靠近太平洋冷凉海风与晨雾，以顶级黑皮诺与优雅霞多丽（如 Kistler、Williams Selyem）闻名的产区是？', '緊鄰美國加州納帕谷西側、更靠近太平洋冷涼海風與晨霧，以頂級黑皮諾與優雅霞多麗（如 Kistler、Williams Selyem）聞名的產區是？', 'Which California region just west of Napa gets cooler Pacific fog and excels at Pinot Noir and Chardonnay?'),
    [
      T('索诺玛（Sonoma，含俄罗斯河谷与索诺玛海岸）', '索諾瑪（Sonoma，含俄羅斯河谷與索諾瑪海岸）', 'Sonoma (Russian River Valley & Sonoma Coast)'),
      T('门多萨（Mendoza）', '門多薩（Mendoza）', 'Mendoza'),
      T('巴罗萨谷（Barossa Valley）', '巴羅薩谷（Barossa Valley）', 'Barossa Valley'),
      T('杜罗河谷（Douro）', '杜羅河谷（Douro）', 'Douro')
    ], 0,
    T('简单记法：山脊内侧温暖的纳帕谷称霸赤霞珠，靠海多雾凉爽的索诺玛则擅长黑皮诺与霞多丽。', '簡單記法：山脊內側溫暖的納帕谷稱霸赤霞珠，靠海多霧涼爽的索諾瑪則擅長黑皮諾與霞多麗。', 'Warmer inland Napa leads for Cabernet; foggy coastal Sonoma shines for Pinot Noir and Chardonnay.')
  ),
  Q('r3-priorat', 'regions',
    T('西班牙加泰罗尼亚地区以陡峭黑色板岩（Llicorella）老藤歌海娜闻名的两大最高级 DOCa 产区之一（与里奥哈齐名）是？', '西班牙加泰羅尼亞地區以陡峭黑色板岩（Llicorella）老藤歌海娜聞名的兩大最高級 DOCa 產區之一（與里奧哈齊名）是？', 'Alongside Rioja, which steep slate-soil Catalan region holds Spain’s top DOCa status?'),
    [
      T('普里奥拉托（Priorat）', '普里奧拉托（Priorat）', 'Priorat'),
      T('雪莉（Jerez）', '雪莉（Jerez）', 'Jerez'),
      T('下海湾（Rías Baixas）', '下海灣（Rías Baixas）', 'Rías Baixas'),
      T('卡瓦（Cava）', '卡瓦（Cava）', 'Cava')
    ], 0,
    T('西班牙全国仅有 Rioja 与 Priorat 两大 DOCa 最高产区，Priorat 凭借百年老藤与板岩风土造就浓烈深邃的矿感红酒。', '西班牙全國僅有 Rioja 與 Priorat 兩大 DOCa 最高產區，Priorat 憑藉百年老藤與板岩風土造就濃烈深邃的礦感紅酒。', 'Rioja and Priorat are Spain’s only two DOCa appellations.')
  ),
  Q('r3-wachau', 'regions',
    T('奥地利多瑙河沿岸以陡峭石砌梯田闻名，出产顶级绿维特利纳与干型雷司令（如 F.X. Pichler、Domäne Wachau）的黄金产区是？', '奧地利多瑙河沿岸以陡峭石砌梯田聞名，出產頂級綠維特利納與乾型雷司令（如 F.X. Pichler、Domäne Wachau）的黃金產區是？', 'Which dramatic terraced Danube Valley region in Austria is famed for Grüner Veltliner and dry Riesling?'),
    [
      T('瓦豪河谷（Wachau）', '瓦豪河谷（Wachau）', 'Wachau'),
      T('摩泽尔（Mosel）', '摩澤爾（Mosel）', 'Mosel'),
      T('马尔堡（Marlborough）', '馬爾堡（Marlborough）', 'Marlborough'),
      T('里奥哈（Rioja）', '里奧哈（Rioja）', 'Rioja')
    ], 0,
    T('瓦豪河谷采用独特的 Steinfeder → Federspiel → Smaragd 三级体系，Smaragd 代表最饱满浓郁的干型珍酿。', '瓦豪河谷採用獨特的 Steinfeder → Federspiel → Smaragd 三級體系，Smaragd 代表最飽滿濃郁的乾型珍釀。', 'Wachau classifies dry whites by ripeness as Steinfeder, Federspiel, and rich Smaragd.')
  ),
  Q('r3-stellenbosch', 'regions',
    T('南非最核心、历史最悠久的精品红酒产区，孕育了 Kanonkop、Meerlust 等国宝级名庄的是？', '南非最核心、歷史最悠久的精品紅酒產區，孕育了 Kanonkop、Meerlust 等國寶級名莊的是？', 'Which historic South African region near Cape Town is home to benchmark estates like Kanonkop and Meerlust?'),
    [
      T('斯泰伦博斯（Stellenbosch）', '斯泰倫博斯（Stellenbosch）', 'Stellenbosch'),
      T('霍克斯湾（Hawke’s Bay）', '霍克斯灣（Hawke’s Bay）', 'Hawke’s Bay'),
      T('迈坡谷（Maipo Valley）', '邁坡谷（Maipo Valley）', 'Maipo Valley'),
      T('猎人谷（Hunter Valley）', '獵人谷（Hunter Valley）', 'Hunter Valley')
    ], 0,
    T('斯泰伦博斯融合了旧世界的骨架与新世界的纯净果味，波尔多混酿与皮诺塔吉极具国际声誉。', '斯泰倫博斯融合了舊世界的骨架與新世界的純淨果味，波爾多混釀與皮諾塔吉極具國際聲譽。', 'Stellenbosch combines Old World structure with New World fruit in Cabernet blends and Pinotage.')
  ),
  Q('r3-hawkes-bay', 'regions',
    T('新西兰北岛以砾石土“吉布利特砾石区（Gimblett Gravels）”闻名，盛产顶级西拉与波尔多混酿（如 Craggy Range）的温暖产区是？', '紐西蘭北島以礫石土「吉布利特礫石區（Gimblett Gravels）」聞名，盛產頂級西拉與波爾多混釀（如 Craggy Range）的溫暖產區是？', 'Which warm North Island New Zealand region is famous for Gimblett Gravels Syrah and Bordeaux blends?'),
    [
      T('霍克斯湾（Hawke’s Bay）', '霍克斯灣（Hawke’s Bay）', 'Hawke’s Bay'),
      T('马尔堡（Marlborough）', '馬爾堡（Marlborough）', 'Marlborough'),
      T('中奥塔哥（Central Otago）', '中奧塔哥（Central Otago）', 'Central Otago'),
      T('雅拉谷（Yarra Valley）', '雅拉谷（Yarra Valley）', 'Yarra Valley')
    ], 0,
    T('记住新西兰三大代表：马尔堡长相思、中奥塔哥黑皮诺、霍克斯湾波尔多混酿与西拉。', '記住紐西蘭三大代表：馬爾堡長相思、中奧塔哥黑皮諾、霍克斯灣波爾多混釀與西拉。', 'New Zealand’s trio: Marlborough Sauvignon Blanc, Central Otago Pinot Noir, and Hawke’s Bay Syrah/red blends.')
  ),
  Q('r3-hunter-clare', 'regions',
    T('澳大利亚除了南澳巴罗萨的饱满设拉子，哪两个产区分别以“极长寿干型赛美蓉”与“青柠矿感干型雷司令”闻名世界？', '澳洲除了南澳巴羅薩的飽滿設拉子，哪兩個產區分別以「極長壽乾型賽美蓉」與「青檸礦感乾型雷司令」聞名世界？', 'Which two Australian regions are world-famous for long-lived dry Sémillon and crisp lime-driven dry Riesling?'),
    [
      T('猎人谷（Hunter Valley）与克莱尔谷/伊顿谷（Clare / Eden Valley）', '獵人谷（Hunter Valley）與克萊爾谷/伊頓谷（Clare / Eden Valley）', 'Hunter Valley (Sémillon) and Clare / Eden Valley (Riesling)'),
      T('全部产自悉尼歌剧院旁', '全部產自悉尼歌劇院旁', 'Sydney Harbour'),
      T('仅产自塔斯马尼亚', '僅產自塔斯馬尼亞', 'Tasmania exclusively'),
      T('澳大利亚完全不产干白', '澳洲完全不產乾白', 'Australia makes no dry white wine')
    ], 0,
    T('Tyrrell’s Vat 1 猎人谷赛美蓉与 Pewsey Vale / Grosset 干型雷司令是澳洲白葡萄酒的世界级名片。', 'Tyrrell’s Vat 1 獵人谷賽美蓉與 Pewsey Vale / Grosset 乾型雷司令是澳洲白葡萄酒的世界級名片。', 'Hunter Valley Sémillon and Clare/Eden Valley Riesling are two of Australia’s greatest white-wine treasures.')
  ),
  Q('r3-douro', 'regions',
    T('葡萄牙北部群山环绕、以片岩梯田著称，不仅是波特酒唯一法定故乡，也酿出高品质干红的世界遗产产区是？', '葡萄牙北部群山環繞、以片岩梯田著稱，不僅是波特酒唯一法定故鄉，也釀出高品質乾紅的世界遺產產區是？', 'Which UNESCO-listed terraced valley in northern Portugal is the sole home of authentic Port?'),
    [
      T('杜罗河谷（Douro Valley）', '杜羅河谷（Douro Valley）', 'Douro Valley'),
      T('杜埃罗河岸（Ribera del Duero）', '杜埃羅河岸（Ribera del Duero）', 'Ribera del Duero'),
      T('卢瓦尔河谷（Loire Valley）', '盧瓦爾河谷（Loire Valley）', 'Loire Valley'),
      T('罗讷河谷（Rhône Valley）', '羅訥河谷（Rhône Valley）', 'Rhône Valley')
    ], 0,
    T('注意区分：河的上游在西班牙叫 Ribera del Duero（出产 Vega Sicilia），流入葡萄牙下游叫 Douro（出产波特酒）。', '注意區分：河的上游在西班牙叫 Ribera del Duero（出產 Vega Sicilia），流入葡萄牙下游叫 Douro（出產波特酒）。', 'Upstream in Spain it is Ribera del Duero; downstream in Portugal it becomes the Douro Valley of Port.')
  ),

  /* ── 第二批扩充：酒标与甜酒 (labels +12 → 共 33 题) ── */
  Q('l3-grand-cru-burgundy', 'labels',
    T('在法国勃艮第酒标上看到 “Grand Cru（特级园）” 与 “Premier Cru / 1er Cru（一级园）”，它们的高低关系是？', '在法國勃艮第酒標上看到「Grand Cru（特級園）」與「Premier Cru / 1er Cru（一級園）」，它們的高低關係是？', 'In Burgundy’s four-tier hierarchy, how do Grand Cru and Premier Cru (1er Cru) rank?'),
    [
      T('Grand Cru（特级园）最高，仅占全区产量约 1%–2%；其次为 Premier Cru（一级园）', 'Grand Cru（特級園）最高，僅佔全區產量約 1%–2%；其次為 Premier Cru（一級園）', 'Grand Cru is the pinnacle (~1–2% of output), followed by Premier Cru, Village, and Regional'),
      T('Premier Cru（一级园）比 Grand Cru 更高', 'Premier Cru（一級園）比 Grand Cru 更高', 'Premier Cru ranks above Grand Cru'),
      T('两者完全同级没有区别', '兩者完全同級沒有區別', 'They are identical tiers'),
      T('两者都低于大区级（Bourgogne）', '兩者都低於大區級（Bourgogne）', 'Both rank below Bourgogne regional wine')
    ], 0,
    T('勃艮第金字塔由下到上：大区级（Bourgogne）→ 村庄级（Village）→ 一级园（1er Cru）→ 特级园（Grand Cru）。', '勃艮第金字塔由下到上：大區級（Bourgogne）→ 村莊級（Village）→ 一級園（1er Cru）→ 特級園（Grand Cru）。', 'Burgundy ascends from Regional → Village → Premier Cru → Grand Cru.')
  ),
  Q('l3-mis-en-bouteille', 'labels',
    T('法国名庄酒标底行常见法语 “Mis en bouteille au Château / au Domaine”，这句传统标识说明什么？', '法國名莊酒標底行常見法語「Mis en bouteille au Château / au Domaine」，這句傳統標識說明什麼？', 'What does “Mis en bouteille au Château / au Domaine” mean on a French wine label?'),
    [
      T('由酒庄原产地亲自装瓶（而非卖给外部酒商散装罐装），代表酒庄对品质全程把关', '由酒莊原產地親自裝瓶（而非賣給外部酒商散裝罐裝），代表酒莊對品質全程把關', 'Estate-bottled at the château or domaine, confirming end-to-end producer control'),
      T('这款酒必须在餐厅现喝不能带走', '這款酒必須在餐廳現喝不能帶走', 'Must be consumed on premises'),
      T('表示酒液没有经过橡木桶', '表示酒液沒有經過橡木桶', 'Unoaked wine'),
      T('表示酒瓶是手工吹制的', '表示酒瓶是手工吹製的', 'Hand-blown glass bottle')
    ], 0,
    T('原酒庄装瓶是现代精品名庄的重要品质背书，杜绝散装运输过程中的掺假或品质下滑。', '原酒莊裝瓶是現代精品名莊的重要品質背書，杜絕散裝運輸過程中的摻假或品質下滑。', 'Estate bottling protects authenticity and provenance from vineyard to glass.')
  ),
  Q('l3-gg-vdp', 'labels',
    T('在德国顶级雷司令（如 Keller、Robert Weil、Dr. Loosen）酒标上看到 “GG（Grosses Gewächs）”，代表什么意思？', '在德國頂級雷司令（如 Keller、Robert Weil、Dr. Loosen）酒標上看到「GG（Grosses Gewächs）」，代表什麼意思？', 'What does “GG” (Grosses Gewächs) signify on top German wines?'),
    [
      T('德国 VDP 名庄联盟的特级园干型葡萄酒（相当于德国的干型 Grand Cru）', '德國 VDP 名莊聯盟的特級園乾型葡萄酒（相當於德國的乾型 Grand Cru）', 'Top-tier dry Grand Cru wine from a VDP Grosse Lage vineyard'),
      T('高甜度的贵腐甜白', '高甜度的貴腐甜白', 'Ultra-sweet botrytis dessert wine'),
      T('德国基础餐酒', '德國基礎餐酒', 'Basic everyday table wine'),
      T('起泡酒的德语缩写', '氣泡酒的德語縮寫', 'German abbreviation for sparkling wine')
    ], 0,
    T('记住：看到德国酒标有 GG 浮雕或字样，一定是该名庄最顶级的特级园干型佳酿。', '記住：看到德國酒標有 GG 浮雕或字樣，一定是該名莊最頂級的特級園乾型佳釀。', 'GG bottles are always bone-dry Grand Cru flagships of Germany’s VDP estates.')
  ),
  Q('l3-spain-aging', 'labels',
    T('西班牙里奥哈（Rioja）红酒按法定陈年时长由短到长分为四个经典级别，正确顺序是？', '西班牙里奧哈（Rioja）紅酒按法定陳年時長由短到長分為四個經典級別，正確順序是？', 'What is the ascending order of Spanish Rioja red ageing tiers from youngest to longest-aged?'),
    [
      T('Joven → Crianza → Reserva → Gran Reserva', 'Joven → Crianza → Reserva → Gran Reserva', 'Joven → Crianza → Reserva → Gran Reserva'),
      T('Gran Reserva → Reserva → Crianza → Joven', 'Gran Reserva → Reserva → Crianza → Joven', 'Gran Reserva → Reserva → Crianza → Joven'),
      T('Reserva → Joven → Gran Reserva → Crianza', 'Reserva → Joven → Gran Reserva → Crianza', 'Reserva → Joven → Gran Reserva → Crianza'),
      T('Crianza → Joven → Reserva → Gran Reserva', 'Crianza → Joven → Reserva → Gran Reserva', 'Crianza → Joven → Reserva → Gran Reserva')
    ], 0,
    T('Gran Reserva 只在极佳年份酿造，红酒至少陈年 5 年（含橡木桶至少 2 年）才上市，入口常如丝绸般顺滑。', 'Gran Reserva 只在極佳年份釀造，紅酒至少陳年 5 年（含橡木桶至少 2 年）才上市，入口常如絲綢般順滑。', 'Gran Reserva reds age at least five years before release, offering silky maturity right out of the gate.')
  ),
  Q('l3-italy-igt', 'labels',
    T('意大利名酒 Sassicaia（早期）、Tignanello、Masseto 酒标上标着 “Toscana IGT” 而非 DOCG，这说明它们品质比 DOCG 差吗？', '意大利名酒 Sassicaia（早期）、Tignanello、Masseto 酒標上標著「Toscana IGT」而非 DOCG，這說明它們品質比 DOCG 差嗎？', 'Famous Super Tuscans like Tignanello and Masseto carry Toscana IGT rather than DOCG — does that mean lower quality?'),
    [
      T('绝非如此，它们是为了打破传统品种限制（如用赤霞珠/梅洛）才选择 IGT，属于世界顶级名酒', '絕非如此，它們是為了打破傳統品種限制（如用赤霞珠/梅洛）才選擇 IGT，屬於世界頂級名酒', 'Not at all — winemakers choose IGT for blending freedom (e.g. Cabernet/Merlot) while crafting world-class icons'),
      T('是的，IGT 永远不如 DOCG 值钱', '是的，IGT 永遠不如 DOCG 值錢', 'Yes — IGT is always cheaper and inferior'),
      T('IGT 代表进口散装酒', 'IGT 代表進口散裝酒', 'IGT means imported bulk wine'),
      T('IGT 只用于甜起泡酒', 'IGT 只用於甜氣泡酒', 'IGT is only for sweet sparkling wines')
    ], 0,
    T('看意大利酒标绝不能唯 DOCG 论，顶级 IGT 超级托斯卡纳常比许多 DOCG 价格高出十倍。', '看意大利酒標絕不能唯 DOCG 論，頂級 IGT 超級托斯卡納常比許多 DOCG 價格高出十倍。', 'In Italy, prestigious IGT Super Tuscans often command far higher prices than standard DOCGs.')
  ),
  Q('l3-px-sherry', 'labels',
    T('酒单甜酒栏看到西班牙 “PX（Pedro Ximénez）” 雪莉酒（如 Lustau San Emilio），它喝起来是什么风格？', '酒單甜酒欄看到西班牙「PX（Pedro Ximénez）」雪莉酒（如 Lustau San Emilio），它喝起來是什麼風格？', 'What style is a Spanish Pedro Ximénez (PX) Sherry on a dessert wine list?'),
    [
      T('深棕色如糖浆般浓郁极甜，充满葡萄干、无花果、黑枣与咖啡香，淋在香草冰淇淋上一绝', '深棕色如糖漿般濃郁極甜，充滿葡萄乾、無花果、黑棗與咖啡香，淋在雲呢拿雪糕上一絕', 'Dark, syrupy, ultra-sweet sun-dried grape flavours of raisin, fig, and espresso — heavenly over vanilla ice cream'),
      T('清澈淡黄、极干带海盐味', '清澈淡黃、極乾帶海鹽味', 'Pale, bone-dry, and salty'),
      T('粉红色干型起泡酒', '粉紅色乾型氣泡酒', 'Dry pink sparkling wine'),
      T('轻盈低度青苹果干白', '輕盈低度青蘋果乾白', 'Light green-apple dry white')
    ], 0,
    T('雪莉酒从极干的 Fino/Manzanilla 到极甜的 PX 跨度极大，点雪莉前一定要先看清类型名。', '雪莉酒從極乾的 Fino/Manzanilla 到極甜的 PX 跨度極大，點雪莉前一定要先看清類型名。', 'Sherry spans bone-dry Fino to lusciously sweet PX, so always check the style name.')
  ),
  Q('l3-vdp-ba-tba', 'labels',
    T('德国与奥地利甜白最高等级 “BA（逐粒精选）” 与 “TBA（逐粒枯葡萄精选）” 之所以极其稀少昂贵，主要是因为？', '德國與奧地利甜白最高等級「BA（逐粒精選）」與「TBA（逐粒枯葡萄精選）」之所以極其稀少昂貴，主要是因為？', 'Why are German and Austrian Beerenauslese (BA) and Trockenbeerenauslese (TBA) sweet wines so rare and prized?'),
    [
      T('需要人工逐粒挑选感染贵腐菌高度浓缩的葡萄，产量极低却拥有惊人蜂蜜果干与高酸平衡', '需要人工逐粒挑選感染貴腐菌高度濃縮的葡萄，產量極低卻擁有驚人蜂蜜果乾與高酸平衡', 'Hand-selected berry by berry from botrytis-shriveled fruit, yielding tiny volumes of electric sweet nectar'),
      T('因为每瓶酒里加入了真金箔', '因為每瓶酒裡加入了真金箔', 'Real gold leaf is added'),
      T('必须埋在地下 50 年才挖出来', '必須埋在地下 50 年才挖出來', 'Buried underground for 50 years'),
      T('是用普通干白加蜂蜜勾兑而成', '是用普通乾白加蜂蜜勾兌而成', 'Made by mixing honey into dry wine')
    ], 0,
    T('TBA 往往数棵葡萄树才酿得出一小杯酒液，陈年潜力轻松跨越半个世纪。', 'TBA 往往數棵葡萄樹才釀得出一小杯酒液，陳年潛力輕鬆跨越半個世紀。', 'TBA yields drops per vine and can age effortlessly for fifty years or more.')
  ),
  Q('l3-colheita-lbv', 'labels',
    T('在头等舱或高端餐厅点波特酒时，酒标写着 “LBV（Late Bottled Vintage）” 通常意味着什么？', '在頭等艙或高端餐廳點波特酒時，酒標寫著「LBV（Late Bottled Vintage）」通常意味著什麼？', 'What does “LBV” (Late Bottled Vintage) tell you on a bottle of Port?'),
    [
      T('单一年份宝石红波特，在大木桶陈年 4–6 年后装瓶，开瓶即饮且性价比极高', '單一年份寶石紅波特，在大木桶陳年 4–6 年後裝瓶，開瓶即飲且性價比極高', 'Single-vintage Ruby Port aged 4–6 years in wood before bottling — ready to drink on release with great value'),
      T('必须陈年 30 年才能喝的年份波特', '必須陳年 30 年才能喝的年份波特', 'Must age 30 years before opening'),
      T('干型白葡萄酒', '乾型白葡萄酒', 'Dry white table wine'),
      T('低酒精起泡酒', '低酒精氣泡酒', 'Low-alcohol sparkling wine')
    ], 0,
    T('相比需要陈年数十年且有厚沉淀的 Vintage Port，LBV 风格饱满浓醇又开瓶即喝，非常适合日常享饮。', '相比需要陳年數十年且有厚沉澱的 Vintage Port，LBV 風格飽滿濃醇又開瓶即喝，非常適合日常享飲。', 'LBV gives rich single-vintage Port character ready to pour without decades of cellaring.')
  ),
  Q('l3-cru-bourgeois', 'labels',
    T('波尔多梅多克地区除 1855 列级庄外，在酒店和航空商务舱经常出现的高性价比优质分级标识是？', '波爾多梅多克地區除 1855 列級莊外，在酒店和航空商務艙經常出現的高性價比優質分級標識是？', 'Outside the 1855 Classification, which quality designation is frequently seen on great-value Médoc Bordeaux bottles?'),
    [
      T('中级庄（Cru Bourgeois）', '中級莊（Cru Bourgeois）', 'Cru Bourgeois'),
      T('特级园（Grand Cru）', '特級園（Grand Cru）', 'Grand Cru'),
      T('超级托斯卡纳（Super Tuscan）', '超級托斯卡納（Super Tuscan）', 'Super Tuscan'),
      T('自然极干（Brut Nature）', '自然極乾（Brut Nature）', 'Brut Nature')
    ], 0,
    T('中级庄定期重新评定，许多优秀酒庄风土紧邻列级名庄，是探索波尔多左岸的高性价比宝库。', '中級莊定期重新評定，許多優秀酒莊風土緊鄰列級名莊，是探索波爾多左岸的高性價比寶庫。', 'Cru Bourgeois estates are regularly assessed and offer classic Left Bank quality at accessible prices.')
  ),
  Q('l3-vendanges-tardives', 'labels',
    T('在法国阿尔萨斯白葡萄酒（如 Trimbach、Hugel）酒标上看到 “Vendanges Tardives（VT）”，代表它是？', '在法國阿爾薩斯白葡萄酒（如 Trimbach、Hugel）酒標上看到「Vendanges Tardives（VT）」，代表它是？', 'What does “Vendanges Tardives” mean on an Alsace white wine label?'),
    [
      T('晚收甜白（Late Harvest），由延迟采收的高成熟度葡萄酿造，浓郁香甜', '晚收甜白（Late Harvest），由延遲採收的高成熟度葡萄釀造，濃郁香甜', 'Late-harvest wine made from extra-ripe grapes, rich and typically off-dry to sweet'),
      T('极度清爽的干型起泡酒', '極度清爽的乾型氣泡酒', 'Crisp dry sparkling wine'),
      T('最早采收的青涩干白', '最早採收的青澀乾白', 'Early-harvest tart dry white'),
      T('红葡萄酿造的干红', '紅葡萄釀造的乾紅', 'Dry red wine')
    ], 0,
    T('比 Vendanges Tardives 更稀有浓缩的阿尔萨斯顶级贵腐甜白则标注 Sélection de Grains Nobles（SGN）。', '比 Vendanges Tardives 更稀有濃縮的阿爾薩斯頂級貴腐甜白則標註 Sélection de Grains Nobles（SGN）。', 'Vendanges Tardives is late-harvest; SGN is Alsace’s even richer botrytis tier.')
  ),
  Q('l3-single-vineyard-napa', 'labels',
    T('美国或新世界酒标上标明 “Estate Bottled（酒庄自产装瓶）” 或具体单一葡萄园名（如 Hillside Select），通常意味着？', '美國或新世界酒標上標明「Estate Bottled（酒莊自產裝瓶）」或具體單一葡萄園名（如 Hillside Select），通常意味著？', 'What does “Estate Bottled” or a named single vineyard signify on New World wine labels?'),
    [
      T('葡萄全部来自酒庄自有或直接管理的特定地块，更强调风土个性与严格溯源', '葡萄全部來自酒莊自有或直接管理的特定地塊，更強調風土個性與嚴格溯源', 'Grapes come entirely from vineyards owned or controlled by the winery, spotlighting site character'),
      T('说明酒是用多个国家葡萄混合的', '說明酒是用多個國家葡萄混合的', 'Blended from multiple countries'),
      T('说明这瓶酒只能卖给酒店不能零售', '說明這瓶酒只能賣給酒店不能零售', 'Sold exclusively to hotels'),
      T('说明这瓶酒未经过任何发酵', '說明這瓶酒未經過任何發酵', 'Unfermented grape juice')
    ], 0,
    T('在新世界缺乏百年列级庄体系时，名庄的“单一园 / Estate”标识就是辨认旗舰风土酒的绝佳指针。', '在新世界缺乏百年列級莊體系時，名莊的「單一園 / Estate」標識就是辨認旗艦風土酒的絕佳指針。', 'Single-vineyard and Estate bottlings highlight a New World producer’s finest terroir.')
  ),
  Q('l3-natural-sweet-ice', 'labels',
    T('贵腐甜酒、冰酒与风干甜酒（Passito）在酿造逻辑上的共同点是什么？', '貴腐甜酒、冰酒與風乾甜酒（Passito）在釀造邏輯上的共同點是什麼？', 'What fundamental mechanism do botrytis wines, Icewine, and Passito dessert wines all share?'),
    [
      T('通过不同自然方式去除葡萄里的水分，把天然糖分、酸度与风味高度浓缩后再发酵', '通過不同自然方式去除葡萄裡的水分，把天然糖分、酸度與風味高度濃縮後再發酵', 'Naturally removing water from grapes to concentrate sugars, acidity, and flavour before fermentation'),
      T('在普通干白里直接倒进大量白砂糖', '在普通乾白裡直接倒進大量白砂糖', 'Dissolving refined sugar into dry wine'),
      T('靠加入烈酒把酒精度拉到 40%', '靠加入烈酒把酒精度拉到 40%', 'Fortifying up to 40% ABV'),
      T('用碳酸气体增加甜味错觉', '用碳酸氣體增加甜味錯覺', 'Using carbonation to fake sweetness')
    ], 0,
    T('贵腐菌刺破果皮蒸发水分、冰酒把水冻成冰渣压掉、Passito 靠风干脱水——殊途同归都是浓缩自然精华。', '貴腐菌刺破果皮蒸發水分、冰酒把水凍成冰渣壓掉、Passito 靠風乾脫水——殊途同歸都是濃縮自然精華。', 'Botrytis evaporates water, ice freezes it out, and Passito dries it off — all concentrate pure grape essence.')
  ),

  /* ── 第二批扩充：餐酒搭配 (pairing +13 → 共 30 题) ── */
  Q('p3-lamb-bordeaux', 'pairing',
    T('法式香草烤羊排或烤羊鞍，几百年来公认最具教科书意义的经典红酒搭档是？', '法式香草烤羊排或烤羊鞍，幾百年來公認最具教科書意義的經典紅酒搭檔是？', 'Which classic red wine has been the textbook partner for roast herb-crusted lamb for centuries?'),
    [
      T('波尔多左岸波雅克或圣朱利安干红（以及陈年里奥哈珍藏）', '波爾多左岸波雅克或聖朱利安乾紅（以及陳年里奧哈珍藏）', 'Left Bank Bordeaux (Pauillac / Saint-Julien) or mature Rioja Reserva'),
      T('超甜冰酒', '超甜冰酒', 'Sweet Vidal Icewine'),
      T('清瘦低酸微甜起泡酒', '清瘦低酸微甜氣泡酒', 'Sweet low-acid sparkling'),
      T('高残糖莫斯卡托', '高殘糖莫斯卡托', 'Sweet Moscato d’Asti')
    ], 0,
    T('羊肉的鲜嫩油脂完美软化赤霞珠单宁，波雅克的雪松草本气息则与迷迭香烤羊排相得益彰。', '羊肉的鮮嫩油脂完美軟化赤霞珠單寧，波雅克的雪松草本氣息則與迷迭香烤羊排相得益彰。', 'Lamb’s rich protein tames Bordeaux tannins while cedar and herb notes echo rosemary roast lamb.')
  ),
  Q('p3-salmon-pinot', 'pairing',
    T('吃香煎三文鱼排或烤金枪鱼时，如果不爱喝白葡萄酒，哪种红酒可以极少踩雷、不产生鱼腥金属味？', '吃香煎三文魚扒或烤吞拿魚時，如果不愛喝白葡萄酒，哪種紅酒可以極少踩雷、不產生魚腥金屬味？', 'If you prefer red wine with seared salmon or tuna, which style avoids clash and metallic fishiness?'),
    [
      T('低单宁、高酸、微冰镇的勃艮第/俄勒冈黑皮诺或博若莱佳美', '低單寧、高酸、微冰鎮的勃艮第/俄勒岡黑皮諾或博若萊佳美', 'Low-tannin, crisp, lightly chilled Pinot Noir or Beaujolais Gamay'),
      T('重单宁年轻赤霞珠或巴罗洛', '重單寧年輕赤霞珠或巴羅洛', 'Heavily tannic young Cabernet or Barolo'),
      T('重桶高酒精澳洲老藤设拉子', '重桶高酒精澳洲老藤設拉子', 'Heavy oaked Shiraz'),
      T('浓稠年份波特酒', '濃稠年份波特酒', 'Dense Vintage Port')
    ], 0,
    T('海鲜鱼油遇到高单宁红酒容易激发出铁锈腥味，而单宁轻柔、酸度活泼的黑皮诺与微烤三文鱼恰恰非常合拍。', '海鮮魚油遇到高單寧紅酒容易激發出鐵鏽腥味，而單寧輕柔、酸度活潑的黑皮諾與微烤三文魚恰恰非常合拍。', 'High tannin clashes with fish oils; light, low-tannin Pinot Noir pairs gracefully with meaty seared fish.')
  ),
  Q('p3-peking-duck', 'pairing',
    T('吃北京烤鸭（酥脆鸭皮、甜面酱、葱丝卷饼），以下哪类葡萄酒既能解腻又能呼应甜面酱的微甜酱香？', '吃北京烤鴨（酥脆鴨皮、甜麵醬、蔥絲卷餅），以下哪類葡萄酒既能解膩又能呼應甜麵醬的微甜醬香？', 'Which wine style brilliantly balances crispy Peking duck, rich skin, and sweet hoisin sauce?'),
    [
      T('果香充沛的勃艮第/俄勒冈黑皮诺、桃红香槟或半干雷司令', '果香充沛的勃艮第/俄勒岡黑皮諾、桃紅香檳或半乾雷司令', 'Fruity Pinot Noir, Rosé Champagne, or off-dry Riesling'),
      T('极高单宁极干年轻巴罗洛', '極高單寧極乾年輕巴羅洛', 'Bone-dry austere young Barolo'),
      T('淡如白水的高酸廉价干白', '淡如白水的高酸廉價乾白', 'Thin, watery dry white'),
      T('极苦黑啤', '極苦黑啤', 'Intensely bitter dark stout')
    ], 0,
    T('黑皮诺的红果酸度能切开鸭皮油脂，微甜果感或桃红香槟的气泡则把甜面酱衬托得无比和谐。', '黑皮諾的紅果酸度能切開鴨皮油脂，微甜果感或桃紅香檳的氣泡則把甜麵醬襯托得無比和諧。', 'Pinot Noir’s acidity cuts duck fat while juicy fruit or Rosé Champagne harmonises with sweet hoisin sauce.')
  ),
  Q('p3-dim-sum', 'pairing',
    T('在香港半岛、四季等奢华酒店吃粤式早茶点心（虾饺、烧卖、叉烧酥、春卷），最百搭的全能配酒是？', '在香港半島、四季等奢華酒店吃粵式早茶點心（蝦餃、燒賣、叉燒酥、春卷），最百搭的全能配酒是？', 'What is the most versatile wine for a multi-dish Cantonese dim sum spread (har gow, siu mai, crispy rolls)?'),
    [
      T('干型香槟 / 白中白或清爽高酸的雷司令、绿维特利纳', '乾型香檳 / 白中白或清爽高酸的雷司令、綠維特利納', 'Dry Champagne / Blanc de Blancs, crisp Riesling, or Grüner Veltliner'),
      T('重桶纳帕谷赤霞珠', '重桶納帕谷赤霞珠', 'Heavily oaked Napa Cabernet'),
      T('陈年阿玛罗尼干红', '陳年阿瑪羅尼乾紅', 'Full-bodied Amarone'),
      T('甜腻的 PX 雪莉', '甜膩的 PX 雪莉', 'Syrupy sweet PX Sherry')
    ], 0,
    T('早茶既有清蒸海鲜又有油炸点心与微甜叉烧，高酸细泡的香槟能一站式贯穿整桌菜肴。', '早茶既有清蒸海鮮又有油炸點心與微甜叉燒，高酸細泡的香檳能一站式貫穿整桌菜餚。', 'Champagne’s crisp acidity and fine bubbles handle steamed seafood, fried bites, and savoury pork alike.')
  ),
  Q('p3-hotpot-sichuan', 'pairing',
    T('吃麻辣重庆火锅或红油水煮鱼时，为什么一定要避开高酒精度、高单宁的干红葡萄酒？', '吃麻辣重慶火鍋或紅油水煮魚時，為什麼一定要避開高酒精度、高單寧的乾紅葡萄酒？', 'Why should you avoid high-alcohol, high-tannin red wines with fiery Sichuan hotpot?'),
    [
      T('辣椒素会大幅放大酒精灼热感与单宁苦涩感，让口腔又辣又苦；应选冰镇微甜起泡或半干雷司令', '辣椒素會大幅放大酒精灼熱感與單寧苦澀感，讓口腔又辣又苦；應選冰鎮微甜起泡或半乾雷司令', 'Chilli heat amplifies alcohol burn and bitter tannins; chilled off-dry Riesling or crisp sparkling works far better'),
      T('因为高酒精红酒会完全消除辣味', '因為高酒精紅酒會完全消除辣味', 'High alcohol erases spice'),
      T('因为单宁会让火锅汤底变凉', '因為單寧會讓火鍋湯底變涼', 'Tannins cool down the broth'),
      T('因为红酒不能配肉类', '因為紅酒不能配肉類', 'Red wine never pairs with meat')
    ], 0,
    T('记住防踩雷铁律：越辣的菜，酒越要“低温、低酒精、低单宁、带一点点微甜或清脆果香”。', '記住防踩雷鐵律：越辣的菜，酒越要「低溫、低酒精、低單寧、帶一點點微甜或清脆果香」。', 'For spicy dishes, choose chilled, lower-alcohol, low-tannin wines with a touch of fruit or sweetness.')
  ),
  Q('p3-oyster-oak', 'pairing',
    T('为什么配冰镇生蚝时，侍酒师更推荐夏布利（Chablis）或白中白香槟，而较少推荐重度新橡木桶过桶的加州霞多丽？', '為什麼配冰鎮生蠔時，侍酒師更推薦夏布利（Chablis）或白中白香檳，而較少推薦重度新橡木桶過桶的加州霞多麗？', 'Why do sommeliers prefer unoaked Chablis or Blanc de Blancs over heavily oaked buttery Chardonnay for raw oysters?'),
    [
      T('生蚝鲜咸清冽，需要高酸与矿感提鲜；厚重奶油烤木桶味会压垮生蚝细腻的海洋甜味', '生蠔鮮鹹清冽，需要高酸與礦感提鮮；厚重忌廉烤木桶味會壓垮生蠔細膩的海洋甜味', 'Raw oysters need brisk acidity and salinity; heavy vanilla oak and butter overwhelm their delicate briny sweetness'),
      T('因为橡木桶酒不能冰镇', '因為橡木桶酒不能冰鎮', 'Oaked wines cannot be chilled'),
      T('因为夏布利是用红葡萄酿的', '因為夏布利是用紅葡萄釀的', 'Chablis is made from red grapes'),
      T('因为加州霞多丽没有酒精度', '因為加州霞多麗沒有酒精度', 'California Chardonnay has no alcohol')
    ], 0,
    T('同样是 100% 霞多丽，配生蚝选不锈钢罐清冽夏布利，配奶油焗龙虾则选过桶默尔索或纳帕霞多丽。', '同樣是 100% 霞多麗，配生蠔選不鏽鋼罐清冽夏布利，配忌廉焗龍蝦則選過桶默爾索或納帕霞多麗。', 'Unoaked Chablis matches raw oysters; rich oaked Meursault or Napa Chardonnay matches butter-poached lobster.')
  ),
  Q('p3-braised-beef', 'pairing',
    T('法式红酒炖牛肉（Boeuf Bourguignon）或慢炖牛膝骨酱汁浓醇、胶质丰富，最契合哪类红酒？', '法式紅酒燉牛肉（Boeuf Bourguignon）或慢燉牛膝骨醬汁濃醇、膠質豐富，最契合哪類紅酒？', 'Which red wine style best complements rich slow-braised beef dishes like Boeuf Bourguignon or osso buco?'),
    [
      T('中等至饱满酒体、酸度清晰且带泥土香料的勃艮第红酒、巴罗洛或教皇新堡', '中等至飽滿酒體、酸度清晰且帶泥土香料的勃艮第紅酒、巴羅洛或教皇新堡', 'Structured, savoury reds with good acidity such as Burgundy, Barolo, or Châteauneuf-du-Pape'),
      T('清瘦冰镇长相思干白', '清瘦冰鎮長相思乾白', 'Crisp chilled Sauvignon Blanc'),
      T('超甜莫斯卡托起泡酒', '超甜莫斯卡托氣泡酒', 'Sweet Moscato d’Asti'),
      T('清爽干型灰皮诺', '清爽乾型灰皮諾', 'Light dry Pinot Grigio')
    ], 0,
    T('慢炖菜肴的丰富胶质与菌菇肉香，需要兼具酸度解腻与风味深度的红酒才能势均力敌。', '慢燉菜餚的豐富膠質與菌菇肉香，需要兼具酸度解膩與風味深度的紅酒才能勢均力敵。', 'Rich braised meats and savoury sauces call for earthy reds with enough acidity to keep the palate lively.')
  ),
  Q('p3-caviar', 'pairing',
    T('奢华航空头等舱（如新航、国泰、汉莎）提供鱼子酱配荞麦薄饼时，除了冰镇伏特加外，最顶级的葡萄酒搭档是？', '奢華航空頭等艙（如新航、國泰、漢莎）提供魚子醬配蕎麥薄餅時，除了冰鎮伏特加外，最頂級的葡萄酒搭檔是？', 'Besides chilled vodka, what is the quintessential First Class wine pairing for caviar and blinis?'),
    [
      T('极干型顶级年份香槟或白中白香槟（如 Krug、Dom Pérignon、Salon）', '極乾型頂級年份香檳或白中白香檳（如 Krug、Dom Pérignon、Salon）', 'Prestige vintage or Blanc de Blancs Champagne (Krug, Dom Pérignon, Salon)'),
      T('重单宁赤霞珠红酒', '重單寧赤霞珠紅酒', 'Tannic Cabernet Sauvignon'),
      T('高甜度波特加强酒', '高甜度波特加強酒', 'Sweet Vintage Port'),
      T('温暖浓郁的马尔贝克', '溫暖濃郁的馬爾貝克', 'Rich Malbec')
    ], 0,
    T('鱼子酱鲜咸爆浆且油脂丰润，顶级香槟的白垩矿感、高酸与烘烤面包香与鱼子酱堪称奢华餐饮黄金组合。', '魚子醬鮮鹹爆漿且油脂豐潤，頂級香檳的白堊礦感、高酸與烘烤麵包香與魚子醬堪稱奢華餐飲黃金組合。', 'Chalky minerality, high acidity, and brioche depth make prestige Champagne caviar’s finest wine partner.')
  ),
  Q('p3-parmigiano', 'pairing',
    T('意式硬质熟成奶酪（如 36 个月帕玛森干酪 Parmigiano-Reggiano）咸香鲜浓，搭配哪类酒极易惊艳？', '意式硬質熟成芝士（如 36 個月巴馬臣芝士 Parmigiano-Reggiano）鹹香鮮濃，搭配哪類酒極易驚豔？', 'Which wines shine alongside salty, crystalline aged Parmigiano-Reggiano cheese?'),
    [
      T('年份香槟、弗朗齐亚科塔或陈年阿玛罗尼 / 巴罗洛', '年份香檳、弗朗齊亞科塔或陳年阿瑪羅尼 / 巴羅洛', 'Vintage Champagne, Franciacorta, or mature Amarone / Barolo'),
      T('清淡寡味的新酒干白', '清淡寡味的新酒乾白', 'Light neutral table white'),
      T('低酸甜型果味桃红', '低酸甜型果味桃紅', 'Sweet low-acid rosé'),
      T('完全不适合配任何葡萄酒', '完全不適合配任何葡萄酒', 'Never pairs with wine')
    ], 0,
    T('熟成硬质奶酪的浓郁鲜咸与干果味，与年份香槟的酵母烘烤香或阿玛罗尼的醇厚果干感产生绝妙共鸣。', '熟成硬質芝士的濃郁鮮鹹與乾果味，與年份香檳的酵母烘烤香或阿瑪羅尼的醇厚果乾感產生絕妙共鳴。', 'Parmigiano’s nutty umami crystallises alongside vintage sparkling yeast notes or rich Amarone.')
  ),
  Q('p3-asparagus', 'pairing',
    T('芦笋、朝鲜蓟等富含草本硫醇物质的绿色蔬菜一向被称为“葡萄酒杀手”，但以下哪款白葡萄酒最擅长驯服它们？', '蘆筍、朝鮮薊等富含草本硫醇物質的綠色蔬菜一向被稱為「葡萄酒殺手」，但以下哪款白葡萄酒最擅長馴服它們？', 'Asparagus and green vegetables are notoriously tricky with wine — which crisp white tames them best?'),
    [
      T('新西兰/卢瓦尔长相思或奥地利绿维特利纳（Grüner Veltliner）', '紐西蘭/盧瓦爾長相思或奧地利綠維特利納（Grüner Veltliner）', 'Sauvignon Blanc or Austrian Grüner Veltliner'),
      T('高单宁年轻波尔多赤霞珠', '高單寧年輕波爾多赤霞珠', 'Young tannic Bordeaux Cabernet'),
      T('浓郁甜美贵腐酒', '濃郁甜美貴腐酒', 'Rich sweet Sauternes'),
      T('重桶加州梅洛', '重桶加州梅洛', 'Oaked California Merlot')
    ], 0,
    T('长相思与绿维特利纳天生自带青草、白胡椒与鲜亮酸度，正好与芦笋的植物清香同频共振。', '長相思與綠維特利納天生自帶青草、白胡椒與鮮亮酸度，正好與蘆筍的植物清香同頻共振。', 'Herbaceous notes and bright acidity in Sauvignon Blanc and Grüner Veltliner harmonise with asparagus.')
  ),
  Q('p3-bbq-steak-malbec', 'pairing',
    T('面对炭火直烤、焦香四溢的阿根廷战斧牛排或黑椒牛柳，为什么阿根廷门多萨马尔贝克或澳洲巴罗萨设拉子是绝佳拍档？', '面對炭火直烤、焦香四溢的阿根廷戰斧牛扒或黑椒牛柳，為什麼阿根廷門多薩馬爾貝克或澳洲巴羅薩設拉子是絕佳拍檔？', 'Why do Mendoza Malbec and Barossa Shiraz excel alongside smoky char-grilled steaks and peppercorn sauces?'),
    [
      T('浓郁成熟黑果、微辛胡椒香与扎实单宁，既能匹配炭烤焦香又能化解牛排丰厚脂肪', '濃郁成熟黑果、微辛胡椒香與紮實單寧，既能匹配炭烤焦香又能化解牛扒豐厚脂肪', 'Plush dark fruit, peppery spice, and firm tannins match smoky char and cut through rich beef fat'),
      T('因为它们完全不含单宁', '因為它們完全不含單寧', 'Because they contain zero tannin'),
      T('因为它们是冰镇甜白', '因為它們是冰鎮甜白', 'Because they are chilled sweet whites'),
      T('因为它们酒体最轻盈', '因為它們酒體最輕盈', 'Because they are the lightest-bodied wines')
    ], 0,
    T('重口炭烤红肉配浓郁黑果胡椒系饱满干红，肉香与果香交融，是全球牛排馆长盛不衰的经典法则。', '重口炭烤紅肉配濃郁黑果胡椒系飽滿乾紅，肉香與果香交融，是全球牛扒館長盛不衰的經典法則。', 'Smoky grilled beef and bold, peppery Malbec or Shiraz are a timeless steakhouse alliance.')
  ),
  Q('p3-aperitif', 'pairing',
    T('正餐开始前的“开胃酒（Apéritif）”环节，侍酒师最常推荐的葡萄酒风格特征是？', '正餐開始前的「開胃酒（Apéritif）」環節，侍酒師最常推薦的葡萄酒風格特徵是？', 'What wine traits make the finest pre-dinner apéritif to awaken the appetite?'),
    [
      T('干型、轻盈至中等酒体、高酸清爽（如白中白香槟、干型 Fino 雪莉、清冽夏布利或普罗旺斯桃红）', '乾型、輕盈至中等酒體、高酸清爽（如白中白香檳、乾型 Fino 雪莉、清冽夏布利或普羅旺斯桃紅）', 'Dry, light-to-medium body, brisk acidity (Blanc de Blancs Champagne, Fino Sherry, Chablis, dry rosé)'),
      T('高甜度浓稠餐后甜酒', '高甜度濃稠餐後甜酒', 'Syrupy sweet dessert wine'),
      T('酒精度 15.5% 的重桶浓烈红酒', '酒精度 15.5% 的重桶濃烈紅酒', 'Heavy 15.5% ABV oaked red'),
      T('单宁极涩的年轻巴罗洛', '單寧極澀的年輕巴羅洛', 'Grippy young Barolo')
    ], 0,
    T('清爽高酸能刺激唾液分泌、唤醒味蕾；太甜或太厚重的酒则会在第一道菜上桌前就把胃口压饱。', '清爽高酸能刺激唾液分泌、喚醒味蕾；太甜或太厚重的酒則會在第一道菜上桌前就把胃口壓飽。', 'Crisp acidity stimulates appetite, whereas heavy or syrupy wines dull the palate before dinner.')
  ),
  Q('p3-digestif-cheese', 'pairing',
    T('法式或英式正式晚宴末尾的奶酪盘与坚果甜点环节，哪一组酒款最符合传统“餐后收尾”礼仪？', '法式或英式正式晚宴末尾的芝士盤與堅果甜點環節，哪一組酒款最符合傳統「餐後收尾」禮儀？', 'Which wines are classic traditional choices for the cheese course and nutty desserts at the end of a formal dinner?'),
    [
      T('20/30 年陈茶色波特、苏玳贵腐甜白、托卡伊或陈年马德拉', '20/30 年陳茶色波特、蘇玳貴腐甜白、托卡伊或陳年馬德拉', '20/30-Year Tawny Port, Sauternes, Tokaji Aszú, or aged Madeira'),
      T('干型意大利灰皮诺', '乾型意大利灰皮諾', 'Crisp dry Pinot Grigio'),
      T('普罗旺斯干型桃红', '普羅旺斯乾型桃紅', 'Dry Provence rosé'),
      T('年轻博若莱新酒', '年輕博若萊新酒', 'Young Beaujolais')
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
  )
];
