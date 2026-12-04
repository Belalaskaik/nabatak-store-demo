/*
 * Nabatak seed finder «اختر بذرتك»: asks where in Saudi Arabia and where exactly the customer
 * plants, reads today's date, and only offers crops whose sowing window is open in that climate zone.
 * Sowing windows, crops and difficulty come from window.NB_KB (season-kb.js, a copy of finder/data/kb.json).
 * Host contract: {catalogue, lang, onAdd} for the demo, or window.zid (live products and cart) on nabatak.sa.
 * DRAFT: every window needs an agronomist's sign-off before customers rely on it.
 */
(function () {
  'use strict';
  var KB = window.NB_KB;

  // 13 administrative regions -> climate zone; split regions ask coast/lowland or mountain.
  // [id, Arabic, English, cities (ar), zone or null, splits]
  var REGIONS = [
    ['riyadh', 'الرياض', 'Riyadh', 'الرياض، الخرج، الدوادمي', 'central'],
    ['qassim', 'القصيم', 'Al-Qassim', 'بريدة، عنيزة، الرس', 'central'],
    ['makkah', 'مكة المكرمة', 'Makkah', 'جدة، مكة، الطائف', null, [
      ['west_low', 'الساحل والسهول', 'Coast and plains', 'جدة، مكة، رابغ، الليث'],
      ['highlands', 'المرتفعات', 'Mountains', 'الطائف، الهدا، الشفا']]],
    ['madinah', 'المدينة المنورة', 'Madinah', 'المدينة، ينبع، العلا', 'west_low'],
    ['eastern', 'المنطقة الشرقية', 'Eastern Province', 'الدمام، الخبر، الأحساء، الجبيل، حفر الباطن', 'eastern'],
    ['asir', 'عسير', 'Asir', 'أبها، خميس مشيط، محايل', null, [
      ['highlands', 'المرتفعات', 'Mountains', 'أبها، خميس مشيط، النماص'],
      ['south_low', 'تهامة', 'Tihama lowlands', 'محايل، رجال ألمع، البرك']]],
    ['baha', 'الباحة', 'Al-Baha', 'الباحة، بلجرشي، المخواة', null, [
      ['highlands', 'السراة (المرتفعات)', 'Sarawat mountains', 'الباحة، بلجرشي'],
      ['south_low', 'تهامة', 'Tihama lowlands', 'المخواة، قلوة']]],
    ['tabuk', 'تبوك', 'Tabuk', 'تبوك، تيماء، ضباء', 'north'],
    ['hail', 'حائل', 'Hail', 'حائل، بقعاء', 'north'],
    ['jouf', 'الجوف', 'Al-Jouf', 'سكاكا، دومة الجندل، القريات', 'north'],
    ['north', 'الحدود الشمالية', 'Northern Borders', 'عرعر، رفحاء، طريف', 'north'],
    ['jazan', 'جازان', 'Jazan', 'جازان، صبيا، أبو عريش', 'south_low'],
    ['najran', 'نجران', 'Najran', 'نجران، شرورة', 'south_low']
  ];
  var ZONES = {
    central: ['وسطى صحراوية', 'Central desert'], eastern: ['شرقية ساحلية', 'Eastern coast'],
    west_low: ['غربية منخفضة', 'Western lowlands'], highlands: ['مرتفعات', 'Highlands'],
    north: ['شمالية', 'Northern'], south_low: ['جنوبية منخفضة', 'Southern lowlands']
  };
  // Where exactly: [id, ar, ar hint, en, en hint, pack setting in kb.pack_tiers, asks about sun]
  var SPOTS = [
    ['balcony', 'بلكونة أو داخل البيت', 'أصص صغيرة', 'Balcony or indoors', 'Small pots', 'home', true],
    ['roof', 'سطح البيت', 'أحواض أو أصص كبيرة', 'Rooftop', 'Planters or big pots', 'home', true],
    ['garden', 'حديقة البيت', 'حوض أو فناء', 'Home garden', 'Bed or yard', 'garden', false],
    ['greenhouse', 'بيت محمي', 'صوبة أو بيت بلاستيكي', 'Greenhouse', 'Polytunnel or glasshouse', 'farm', false],
    ['farm', 'مزرعة مفتوحة', 'مساحات كبيرة', 'Open farm', 'Large fields', 'farm', false],
    ['nursery', 'مشتل', 'إنتاج شتلات', 'Nursery', 'Seedling production', 'nursery', false]
  ];
  var SUN = [['full', 'شمس كاملة', '٦ ساعات أو أكثر', 'Full sun', '6+ hours'],
    ['half', 'نصف ظل', '٣ إلى ٥ ساعات', 'Part shade', '3 to 5 hours'],
    ['shade', 'ظل', 'أقل من ٣ ساعات', 'Shade', 'Under 3 hours']];
  var LEVELS = [['beginner', 'مبتدئ', 'أول مرة أزرع', 'Beginner', 'First time'],
    ['mid', 'لدي بعض الخبرة', '', 'Some experience', ''], ['expert', 'خبير', 'مزارع أو صاحب مشتل', 'Expert', 'Farmer or nursery']];
  var WHEN = [[0, 'الآن', 'Now'], [1, 'الشهر القادم', 'Next month'], [2, 'بعد شهرين', 'In two months']];
  var EN_CROP = {
    tomato: 'Tomato', cucumber: 'Cucumber', qitha: 'Snake cucumber', pepper: 'Peppers', eggplant: 'Eggplant', zucchini: 'Zucchini',
    squash: 'Squash', tinda: 'Tinda', karela: 'Bitter gourd', okra: 'Okra', molokhia: 'Molokhia', lobia: 'Lobia (cowpea)',
    beans: 'Beans', corn: 'Sweet corn', melon: 'Melon', watermelon: 'Watermelon', peas: 'Peas', cabbage: 'Cabbage',
    cauliflower: 'Cauliflower', broccoli: 'Broccoli', carrot: 'Carrot', turnip: 'Turnip', radish: 'Radish', beet: 'Beetroot',
    onion: 'Onion', leek: 'Leek', artichoke: 'Artichoke', asparagus: 'Asparagus', lettuce: 'Lettuce', spinach: 'Spinach',
    rocket: 'Rocket', rashad: 'Garden cress', parsley: 'Parsley', coriander: 'Coriander', dill: 'Dill', mint: 'Mint',
    basil: 'Basil', moringa: 'Moringa', papaya: 'Papaya', sunflower: 'Sunflower', flowers_cool: 'Winter flowers', flowers_warm: 'Summer flowers'
  };
  var WHY_EN = { 'small-pruning-shear': 'For soft stems and picking', 'large-pruning-shears': 'For thick branches and shrubs',
    'hedge-shears': 'For trimming hedges around beds', 'onion-bags-5kg-25pcs-bundle': 'For storing your onion harvest',
    '10kg-onion-bags-25-pack': 'For storing a large onion harvest' };
  // Crops that need 6+ hours of sun to fruit; shade spots get leafy greens and herbs first.
  var SUN_HUNGRY = ['tomato', 'cucumber', 'qitha', 'pepper', 'eggplant', 'zucchini', 'squash', 'tinda', 'karela', 'okra',
    'melon', 'watermelon', 'corn', 'beans', 'lobia', 'sunflower', 'flowers_warm', 'papaya', 'moringa'];
  var MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // Gregorian seasons, plus the traditional Saudi star seasons (approximate dates, used only as a friendly hint).
  var SEASONS = { 12: 'winter', 1: 'winter', 2: 'winter', 3: 'spring', 4: 'spring', 5: 'spring',
    6: 'summer', 7: 'summer', 8: 'summer', 9: 'autumn', 10: 'autumn', 11: 'autumn' };
  var SEASON_NAMES = { winter: ['الشتاء', 'Winter'], spring: ['الربيع', 'Spring'], summer: ['الصيف', 'Summer'], autumn: ['الخريف', 'Autumn'] };
  // [from month, day, to month, day, Arabic name, English gloss]
  var STARS = [
    [8, 24, 10, 15, 'سهيل', 'Suhail, when the heat starts to break'],
    [10, 16, 12, 6, 'الوسم', 'Al-Wasm, the autumn rains and prime sowing time'],
    [12, 7, 1, 15, 'المربعانية', 'Al-Murabbaniya, the coldest nights'],
    [1, 16, 2, 10, 'الشبط', 'Al-Shabt, the late cold spell'],
    [2, 11, 3, 21, 'العقارب', 'Al-Aqarib, the warming days'],
    [6, 7, 8, 10, 'القيظ', 'Al-Qaydh, the peak summer heat']
  ];
  var CAT_TIER = {
    'بذور خضار بكيت': 'seeds_packet', 'بذور خضار 100 جرام و50 جرام': 'seeds_50_100g', 'بذورخضار 400 جرام و 1 كيلو': 'seeds_bulk',
    'بذور خضار هجين': 'hybrid', 'بذور زهور': 'flowers', 'معدات': 'tools', 'باقات التوفير': 'boxes'
  };
  // Months when an unheated greenhouse is too hot to sow in, by zone.
  var GH_TOO_HOT = { central: [6, 7, 8], eastern: [6, 7, 8], west_low: [6, 7, 8], south_low: [6, 7, 8], north: [7], highlands: [] };

  var T = {
    ar: {
      title: 'اختر بذرتك', intro: 'نسألك عن منطقتك ومكان زراعتك، ونقترح البذور التي يناسب زرعها الآن عندك.',
      qRegion: 'في أي منطقة ستزرع؟', qSplit: 'أي جزء من %r؟', qSpot: 'أين ستزرع بالضبط؟', qSun: 'كم ساعة تصل الشمس لمكان الزراعة؟',
      qWhen: 'متى تريد أن تزرع؟', qCrops: 'ماذا تريد أن تزرع؟ (اختر أكثر من واحد)', qLevel: 'ما مستوى خبرتك؟',
      nowIs: 'نحن الآن في %s', star: 'موسم %n تقريبًا', zoneIs: 'مناخ منطقتك: %z',
      sowNow: 'يُزرع في موسمك', soon: 'يبدأ موسمه قريبًا', later: 'ليس موسمه في منطقتك', bestIn: 'أفضل وقت: %m',
      ghOk: 'ممكن داخل البيت المحمي', nothingNow: 'هذا الشهر بارد جدًا للزراعة في منطقتك. اختر من المحاصيل التي يبدأ موسمها قريبًا، أو غيّر وقت الزراعة.', suggestSoon: 'من محاصيل الموسم القادم', shadeNo: 'يحتاج شمسًا أكثر', suggest: 'لا أعرف، اقترح لي',
      back: 'السابق', next: 'التالي', show: 'اعرض بوكسك', box: 'بوكسك لموسم %s · %z', seeds: 'البذور', extras: 'تحتاجه معها',
      none: 'لم نجد بذورًا متوفرة لهذا الاختيار حاليًا.', whyNow: 'موسم الزراعة مفتوح في منطقتك', whySoon: 'ابدأ بها في %m',
      whyGh: 'في البيت المحمي', fit: 'نجاحها أقل في منطقتك، جرّبها بكمية صغيرة', hard: 'تحتاج بعض الخبرة', total: 'المجموع',
      addAll: 'أضف الكل للسلة', add: 'أضف', added: 'أُضيف ✓', adding: 'جارٍ الإضافة…', addedAll: 'أُضيفت %n منتجات إلى السلة',
      previewAll: 'معاينة: ستُضاف %n منتجات إلى السلة', retry: 'تعذّرت الإضافة، حاول مرة أخرى', edit: 'عدّل إجاباتك', cur: 'ر.س',
      boxTip: 'وفّر: اجمع بذورك في «%s».', farmTip: 'للمزارع والبيوت المحمية والمشاتل: اخترنا عبوات 400 جرام وكيلو والبذور الهجينة.',
      loading: 'جارٍ تحميل منتجات المتجر…', failed: 'تعذّر تحميل المنتجات.', more: 'عرض البقية (%n)',
      note: 'نموذج تجريبي: مواعيد الزراعة هنا مسودة، وستُعتمد من مهندس زراعي قبل استخدامها في المتجر. أسماء المواسم النجمية تقريبية.',
      sep: '، ', months: MONTHS_AR,
      bxTitle: 'نعبّي بوكسك لك', bxIntro: 'جاوب على سؤالين، ونختار لك 10 بذور زهور تناسب منطقتك وموسمك من البذور اللي يقبلها البوكس.',
      bxShow: 'اختر لي 10 بذور', bxHead: 'بوكسك لموسم %s · %z', bxCount: '%n من 10',
      bxNow: 'موسمها مفتوح في منطقتك', bxSoon: 'تُزرع من %m', bxOff: 'خارج موسمها في منطقتك، أضفناها لإكمال البوكس',
      bxCool: 'زهرة شتوية', bxWarm: 'زهرة صيفية', bxSwap: 'بدّل', bxAdd: 'ضعها في بوكسك', bxAdded: 'البوكس جاهز في السلة ✓',
      bxPreview: 'معاينة: سيُضاف البوكس بهذه البذور', bxSave: 'بدل %a لو اشتريتها منفصلة', bxNote: 'البوكس يقبل بذور الزهور فقط (30 صنفًا في المتجر).'
    },
    en: {
      title: 'Pick your seed', intro: 'Tell us your region and where you plant, and we suggest seeds that can be sown there now.',
      qRegion: 'Which region will you plant in?', qSplit: 'Which part of %r?', qSpot: 'Where exactly will you plant?', qSun: 'How much sun does the spot get?',
      qWhen: 'When do you want to plant?', qCrops: 'What would you like to grow? (pick one or more)', qLevel: 'How experienced are you?',
      nowIs: "It's %s", star: 'roughly the season of %n', zoneIs: 'Your climate: %z',
      sowNow: 'Sow in your season', soon: 'Season starts soon', later: 'Not in season in your area', bestIn: 'Best: %m',
      ghOk: 'Possible in a greenhouse', nothingNow: 'This month is too cold to sow in your area. Pick from the crops whose season starts soon, or change when you plant.', suggestSoon: 'From next season’s crops', shadeNo: 'Needs more sun', suggest: "I'm not sure, suggest for me",
      back: 'Back', next: 'Next', show: 'Show my box', box: 'Your %s box · %z', seeds: 'Seeds', extras: "You'll also need",
      none: 'No seeds in stock for this choice right now.', whyNow: 'Sowing season is open in your area', whySoon: 'Start in %m',
      whyGh: 'in a greenhouse', fit: 'Less reliable in your area; try a small amount', hard: 'Needs some experience', total: 'Total',
      addAll: 'Add all to cart', add: 'Add', added: 'Added ✓', adding: 'Adding…', addedAll: '%n products added to your cart',
      previewAll: 'Preview: %n products would be added', retry: 'Could not add, please try again', edit: 'Change answers', cur: 'SAR',
      boxTip: 'Save: put your seeds together in “%s”.', farmTip: 'For farms, greenhouses and nurseries we picked 400 g and 1 kg packs and hybrid seeds.',
      loading: 'Loading store products…', failed: 'Could not load products.', more: 'Show the rest (%n)',
      note: 'Prototype: the sowing dates here are a draft and will be approved by an agronomist before the store uses them. Star-season names are approximate.',
      sep: ', ', months: MONTHS_EN,
      bxTitle: 'We fill your box for you', bxIntro: 'Answer two questions and we pick 10 flower seeds for your region and season, from the seeds the box takes.',
      bxShow: 'Pick 10 seeds for me', bxHead: 'Your %s box · %z', bxCount: '%n of 10',
      bxNow: 'In season in your area', bxSoon: 'Sow from %m', bxOff: 'Out of season in your area, added to complete the box',
      bxCool: 'Winter flower', bxWarm: 'Summer flower', bxSwap: 'Swap', bxAdd: 'Put them in my box', bxAdded: 'Your box is in the cart ✓',
      bxPreview: 'Preview: the box would be added with these seeds', bxSave: 'instead of %a bought separately', bxNote: 'The box takes flower seeds only (30 kinds in the store).'
    }
  };

  // The flowers the live «كون بوكسك بنفسك» bundle accepts (Zid dynamic bundle, 10 picks; checked on nabatak.sa 2026-12-04).
  var BOX_SLUG = 'كون-بوكسك-بنفسك', BOX_SIZE = 10;
  var BOX_FLOWERS = ['فلوكس ابيض', 'اقحوان توتش', 'فم السمكة', 'ايبوميا جراندفلورا', 'الاليسم لوبلريا ماري تيما', 'داليا', 'فيربينيا مخلوط',
    'جوديتا مخلوط', 'بيتونيا رد', 'خطمية', 'زينيا اليجانسليلبوت', 'داليا فيرابليس', 'سنتاوريا دوارف الوان', 'قرنفل صيني', 'جيلارديا', 'اقحوان',
    'اقحوان مخلوط', 'دلفينم', 'سلفيا مخلوط', 'ماثيولا مخلوط', 'جازانيا', 'ايبوميا تريكولو ازرق', 'اقحوان دوارف', 'سيناريا داستي ملير سلفر داست',
    'كوزموس', 'ثيسبيشيا', 'تاجيتس مخلوط', 'اجيراتم', 'جمفرينا', 'بذور زهور استر البينوس (النجمة الألبية)'];

  var CSS = '.nbs{font-family:inherit;color:#14231A;max-width:780px;margin:0 auto;padding:16px}' +
    '.nbs h2{font-size:1.6rem;margin:0 0 4px}.nbs-sub{color:#4D5C52;margin:0 0 12px}' +
    '.nbs-ctx{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 4px}.nbs-chip{background:#EFE6D4;padding:4px 10px;font-size:.85rem}' +
    '.nbs-bar{height:6px;background:#F1F4EE;margin:12px 0}.nbs-bar i{display:block;height:6px;background:#2F6B3D;transition:width .3s}' +
    '.nbs-q{font-weight:600;font-size:1.15rem;margin:8px 0 12px}' +
    '.nbs-opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}' +
    '.nbs-opt{background:#F1F4EE;border:0;padding:12px 14px;text-align:start;font:inherit;cursor:pointer;min-height:52px;color:inherit}' +
    '.nbs-opt small{display:block;color:#4D5C52;font-size:.8rem;margin-top:2px}.nbs-opt.on{background:#14231A;color:#fff}.nbs-opt.on small{color:#dfe7e1}' +
    '.nbs-opt.soon{background:#F7F3EA}.nbs-opt.off{background:#fff;border:1px dashed #cfd6cc;color:#7a857d}.nbs-opt.off.on{background:#4D5C52;color:#fff;border-style:solid}' +
    '.nbs-h{font-size:.9rem;font-weight:600;color:#4D5C52;margin:16px 0 8px}' +
    '.nbs-more{background:none;border:0;color:#2F6B3D;font:inherit;font-weight:600;cursor:pointer;padding:8px 0;text-decoration:underline}' +
    '.nbs-nav{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap}.nbs-btn{border:0;padding:12px 20px;font:inherit;font-weight:600;cursor:pointer;background:#2F6B3D;color:#fff}' +
    '.nbs-btn.ghost{background:#F1F4EE;color:#14231A}.nbs-btn[disabled]{opacity:.4;cursor:not-allowed}' +
    '.nbs-grp{color:#4D5C52;margin:16px 0 6px;font-weight:500}.nbs-list{list-style:none;margin:0;padding:0}' +
    '.nbs-list li{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #EEF1EC}' +
    '.nbs-list img{width:52px;height:52px;object-fit:cover;flex:none;background:#F2F2EE}.nbs-list a{color:inherit;text-decoration:none;flex:1;min-width:0}' +
    '.nbs-list .why{display:block;color:#4D5C52;font-size:.8rem}.nbs-list .warn{display:block;color:#8a5a12;font-size:.8rem}' +
    '.nbs-list .p{white-space:nowrap;font-variant-numeric:tabular-nums}' +
    '.nbs-one{border:1px solid #2F6B3D;background:#fff;color:#2F6B3D;font:inherit;font-size:.85rem;font-weight:600;padding:6px 12px;cursor:pointer;white-space:nowrap}' +
    '.nbs-one.done{background:#2F6B3D;color:#fff}.nbs-one[disabled]{cursor:default}' +
    '.nbs-total{display:flex;justify-content:space-between;font-weight:700;margin:14px 0}' +
    '.nbs-tip{background:#EFE6D4;padding:10px 14px;margin:10px 0;font-size:.9rem}.nbs-note{color:#4D5C52;font-size:.8rem;margin-top:12px}' +
    '@media (max-width:520px){.nbs-opts{grid-template-columns:repeat(2,minmax(0,1fr))}.nbs-list li{flex-wrap:wrap}.nbs-list a{flex-basis:calc(100% - 62px)}' +
    '.nbs-list .p{margin-inline-start:62px}.nbs-one{margin-inline-start:auto}}';

  /* ---------- season logic ---------- */
  function addMonths(m, n) { return ((m - 1 + n) % 12) + 1; }
  function starOn(date) {
    var m = date.getMonth() + 1, d = date.getDate(), v = m * 100 + d;
    for (var i = 0; i < STARS.length; i++) {
      var s = STARS[i], a = s[0] * 100 + s[1], b = s[2] * 100 + s[3];
      if (a <= b ? v >= a && v <= b : v >= a || v <= b) return s;
    }
    return null;
  }
  function windowOf(crop, zone) { return ((KB.windows[zone] || {})[crop.type]) || []; }
  function fitOf(crop, zone) { var z = KB.zone_fit[zone]; return z && z[crop.id] != null ? z[crop.id] : 1; }
  // 'now' if the month is in the sowing window, 'gh' if only a greenhouse makes it possible, 'soon' if it opens within 2 months.
  function status(crop, zone, month, spot) {
    var w = windowOf(crop, zone);
    if (w.indexOf(month) >= 0) return 'now';
    var warm = crop.type === 'warm' || crop.type === 'hot' || crop.type === 'flower_warm';
    if (spot === 'greenhouse' && warm && (GH_TOO_HOT[zone] || []).indexOf(month) < 0) return 'gh';
    if (w.indexOf(addMonths(month, 1)) >= 0 || w.indexOf(addMonths(month, 2)) >= 0) return 'soon';
    return 'later';
  }
  function nextOpen(crop, zone, month) {
    var w = windowOf(crop, zone);
    for (var i = 1; i <= 12; i++) if (w.indexOf(addMonths(month, i)) >= 0) return addMonths(month, i);
    return null;
  }

  /* ---------- catalogue ---------- */
  function rawName(p) { return (p.name && (p.name.ar || p.name.en)) || p.name || ''; }
  function catNames(p) { return (p.categories || []).map(function (c) { return (c && c.name && (c.name.ar || c.name)) || c; }); }
  function tierOf(p) { var t = catNames(p).map(function (n) { return CAT_TIER[String(n).trim()]; }).filter(Boolean); return t[0] || null; }
  function imgOf(p) {
    if (p.img) return p.img;
    var im = p.images && p.images[0] && p.images[0].image;
    return im ? (im.medium || im.small || im.full_size || '') : '';
  }
  function urlOf(p) { return window.NB_CART ? 'product.html?id=' + encodeURIComponent(p.id) : (p.url || ('/products/' + p.slug)); }
  function productsFor(crop, cat) {
    var inStock = cat.filter(function (p) { return p.in_stock !== false; });
    if (crop.group === 'flower' && crop.type.indexOf('flower_') === 0) {
      var kws = KB.flower_kw[crop.type] || [];
      return inStock.filter(function (p) {
        return tierOf(p) === 'flowers' && kws.some(function (k) { return rawName(p).indexOf(k) >= 0; });
      });
    }
    return inStock.filter(function (p) {
      var t = tierOf(p);
      return t && t !== 'tools' && t !== 'boxes' && crop.kw.some(function (k) { return rawName(p).indexOf(k) >= 0; });
    });
  }
  function loadCatalogue(opts) {
    if (opts.catalogue) return Promise.resolve(opts.catalogue);
    if (!window.zid || !zid.products) return Promise.reject(new Error('no catalogue'));
    var all = [];
    function page(n) {
      return zid.products.list({ page: n, page_size: 24 }).then(function (r) {
        all = all.concat(r.results || []);
        return r.next && n < 12 ? page(n + 1) : all;
      });
    }
    return page(1);
  }

  function mount(el, opts) {
    opts = opts || {};
    if (!KB) { el.textContent = 'Missing NB_KB'; return; }
    var lang = opts.lang === 'en' ? 'en' : 'ar', t = T[lang], L = lang === 'en' ? 1 : 0, BOX = opts.mode === 'box', swaps = 0;
    var today = opts.today || new Date();
    var cur = function (v) { return Number(v).toFixed(2) + ' ' + t.cur; };
    var shown = function (p) { return lang === 'en' && p.name_en ? p.name_en : rawName(p); };
    var cropName = function (c) { return lang === 'en' ? (EN_CROP[c.id] || c.id) : c.ar; };
    var monthName = function (m) { return t.months[m - 1]; };
    if (!document.getElementById('nbs-css')) {
      var st = document.createElement('style'); st.id = 'nbs-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    var a = { region: null, zone: null, spot: null, sun: null, when: null, crops: [], level: null };
    var step = 'region', cat = null, showLater = false;
    // ?region=riyadh (from the homepage chips) answers the first question.
    var pre = REGIONS.filter(function (r) { return r[0] === opts.region; })[0];
    if (pre) { a.region = pre[0]; a.zone = pre[4] || null; step = pre[5] ? 'split' : 'spot'; }
    el.className = (el.className.replace(/\bnbs\b/, '') + ' nbs').trim();
    el.dir = lang === 'en' ? 'ltr' : 'rtl';
    el.innerHTML = '<p class="nbs-sub">' + t.loading + '</p>';
    loadCatalogue(opts).then(function (c) { cat = c; render(); })
      .catch(function () { el.innerHTML = '<p class="nbs-sub">' + t.failed + '</p>'; });

    function region() { return REGIONS.filter(function (r) { return r[0] === a.region; })[0]; }
    function spot() { return SPOTS.filter(function (s) { return s[0] === a.spot; })[0]; }
    function steps() {
      var s = ['region'];
      if (region() && region()[5]) s.push('split');
      if (BOX) return s.concat(['when', 'result']);
      s.push('spot');
      if (spot() && spot()[6]) s.push('sun');
      return s.concat(['when', 'crops', 'level', 'result']);
    }
    // The place as the customer chose it: region, plus the part for split regions.
    function place() {
      var r = region(), part = r[5] && r[5].filter(function (x) { return x[0] === a.zone; })[0];
      return r[1 + L] + (part ? ' (' + part[1 + L] + ')' : '');
    }
    function month() { return addMonths(today.getMonth() + 1, a.when || 0); }
    function seasonLabel() {
      var m = month();
      return SEASON_NAMES[SEASONS[m]][L] + ' (' + monthName(m) + ')';
    }
    // Crops that have stock, sorted into now / greenhouse / soon / later for the chosen zone and month.
    function cropRows() {
      var m = month(), cap = KB.level_cap[a.level] || 3;
      return KB.crops.map(function (c) {
        var items = productsFor(c, cat);
        if (!items.length) return null;
        var s = status(c, a.zone, m, a.spot);
        if (a.sun === 'shade' && SUN_HUNGRY.indexOf(c.id) >= 0 && s !== 'later') s = 'shade';
        if (a.sun === 'half' && (c.id === 'melon' || c.id === 'watermelon' || c.id === 'corn') && s !== 'later') s = 'shade';
        return { c: c, s: s, items: items, ok: c.diff <= cap };
      }).filter(Boolean);
    }
    function opt(val, label, sub, on, cls) {
      return '<button type="button" class="nbs-opt' + (on ? ' on' : '') + (cls ? ' ' + cls : '') + '" data-v="' + val + '">' + label +
        (sub ? '<small>' + sub + '</small>' : '') + '</button>';
    }
    function context() {
      var chips = [];
      if (a.zone) chips.push(place() + ' · ' + t.zoneIs.replace('%z', ZONES[a.zone][L]));
      if (a.when !== null) {
        var s = t.nowIs.replace('%s', seasonLabel());
        var star = a.when === 0 ? starOn(today) : null;
        if (star) s += ' · ' + t.star.replace('%n', lang === 'en' ? star[5] : star[4]);
        chips.push(s);
      }
      return chips.length ? '<div class="nbs-ctx">' + chips.map(function (c) { return '<span class="nbs-chip">' + c + '</span>'; }).join('') + '</div>' : '';
    }
    function render() {
      var list = steps(), i = list.indexOf(step);
      var h = (opts.bare ? '' : '<h2>' + (BOX ? t.bxTitle : t.title) + '</h2><p class="nbs-sub">' + (BOX ? t.bxIntro : t.intro) + '</p>') + context();
      h += '<div class="nbs-bar"><i style="width:' + Math.round(i / (list.length - 1) * 100) + '%"></i></div>';
      var ok = true;
      if (step === 'region') {
        h += '<p class="nbs-q">' + t.qRegion + '</p><div class="nbs-opts">' +
          REGIONS.map(function (r) { return opt(r[0], r[1 + L], lang === 'en' ? '' : r[3], a.region === r[0]); }).join('') + '</div>';
        ok = !!a.region;
      } else if (step === 'split') {
        var r = region();
        h += '<p class="nbs-q">' + t.qSplit.replace('%r', r[1 + L]) + '</p><div class="nbs-opts">' +
          r[5].map(function (s) { return opt(s[0], s[1 + L], lang === 'en' ? '' : s[3], a.zone === s[0]); }).join('') + '</div>';
        ok = !!a.zone;
      } else if (step === 'spot') {
        h += '<p class="nbs-q">' + t.qSpot + '</p><div class="nbs-opts">' +
          SPOTS.map(function (s) { return opt(s[0], lang === 'en' ? s[3] : s[1], lang === 'en' ? s[4] : s[2], a.spot === s[0]); }).join('') + '</div>';
        ok = !!a.spot;
      } else if (step === 'sun') {
        h += '<p class="nbs-q">' + t.qSun + '</p><div class="nbs-opts">' +
          SUN.map(function (s) { return opt(s[0], lang === 'en' ? s[3] : s[1], lang === 'en' ? s[4] : s[2], a.sun === s[0]); }).join('') + '</div>';
        ok = !!a.sun;
      } else if (step === 'when') {
        var base = today.getMonth() + 1;
        h += '<p class="nbs-q">' + t.qWhen + '</p><div class="nbs-opts">' +
          WHEN.map(function (w) {
            var m = addMonths(base, w[0]);
            return opt(String(w[0]), w[1 + L], SEASON_NAMES[SEASONS[m]][L] + ' · ' + monthName(m), a.when === w[0]);
          }).join('') + '</div>';
        ok = a.when !== null;
      } else if (step === 'crops') {
        h += cropsStep();
        ok = a.crops.length > 0;
      } else if (step === 'level') {
        h += '<p class="nbs-q">' + t.qLevel + '</p><div class="nbs-opts">' +
          LEVELS.map(function (l) { return opt(l[0], lang === 'en' ? l[3] : l[1], lang === 'en' ? l[4] : l[2], a.level === l[0]); }).join('') + '</div>';
        ok = !!a.level;
      } else {
        h += BOX ? boxResult() : result();
      }
      if (step !== 'result') {
        h += '<div class="nbs-nav">' + (i ? '<button type="button" class="nbs-btn ghost" data-nav="-1">' + t.back + '</button>' : '') +
          '<button type="button" class="nbs-btn" data-nav="1"' + (ok ? '' : ' disabled') + '>' + (list[i + 1] === 'result' ? (BOX ? t.bxShow : t.show) : t.next) + '</button></div>';
      }
      el.innerHTML = h;
    }
    function cropsStep() {
      var rows = cropRows(), m = month();
      var groups = { now: [], gh: [], soon: [], shade: [], later: [] };
      rows.forEach(function (r) { groups[r.s].push(r); });
      function btn(r) {
        var sub = '';
        if (r.s === 'soon' || r.s === 'later') { var n = nextOpen(r.c, a.zone, m); sub = n ? t.bestIn.replace('%m', monthName(n)) : ''; }
        if (r.s === 'gh') sub = t.ghOk;
        if (r.s === 'shade') sub = t.shadeNo;
        var cls = r.s === 'soon' ? 'soon' : (r.s === 'later' || r.s === 'shade') ? 'off' : '';
        return opt(r.c.id, cropName(r.c), sub, a.crops.indexOf(r.c.id) >= 0, cls);
      }
      var h = '<p class="nbs-q">' + t.qCrops + '</p>';
      var sowable = groups.now.concat(groups.gh);
      var sug = opt('suggest', t.suggest, sowable.length ? '' : t.suggestSoon, a.crops.indexOf('suggest') >= 0);
      if (sowable.length) h += '<p class="nbs-h">' + t.sowNow + ' · ' + seasonLabel() + '</p><div class="nbs-opts">' + sowable.map(btn).join('') + sug + '</div>';
      else h += '<p class="nbs-tip">' + t.nothingNow + '</p>';
      if (!sowable.length && !groups.soon.length) h += '<div class="nbs-opts">' + sug + '</div>';
      if (groups.soon.length) h += '<p class="nbs-h">' + t.soon + '</p><div class="nbs-opts">' + groups.soon.map(btn).join('') + (sowable.length ? '' : sug) + '</div>';
      var rest = groups.shade.concat(groups.later);
      if (rest.length) {
        if (showLater) h += '<p class="nbs-h">' + t.later + '</p><div class="nbs-opts">' + rest.map(btn).join('') + '</div>';
        else h += '<button type="button" class="nbs-more" data-more="1">' + t.more.replace('%n', rest.length) + '</button>';
      }
      return h;
    }
    function pick(r) {
      var tiers = KB.pack_tiers[spot()[5]] || {};
      var best = r.items.slice().sort(function (x, y) { return (tiers[tierOf(y)] || 0) - (tiers[tierOf(x)] || 0); });
      var top = best.filter(function (p) { return tiers[tierOf(p)]; });
      return (top.length ? top : best).slice(0, r.c.group === 'flower' ? 2 : 1);
    }
    function recommend() {
      var rows = cropRows(), m = month();
      var chosen;
      if (a.crops.indexOf('suggest') >= 0) {
        var open = rows.filter(function (r) { return (r.s === 'now' || r.s === 'gh') && r.ok; });
        if (!open.length) open = rows.filter(function (r) { return r.s === 'soon' && r.ok; });
        chosen = open
          .sort(function (x, y) { return x.c.diff - y.c.diff || fitOf(y.c, a.zone) - fitOf(x.c, a.zone); }).slice(0, 4);
      } else {
        chosen = rows.filter(function (r) { return a.crops.indexOf(r.c.id) >= 0; });
      }
      var core = [];
      chosen.forEach(function (r) {
        var why = r.s === 'now' ? t.whyNow : r.s === 'gh' ? t.whyNow + ' ' + t.whyGh :
          (function () { var n = nextOpen(r.c, a.zone, m); return n ? t.whySoon.replace('%m', monthName(n)) : t.later; })();
        if (r.s === 'shade') why = t.shadeNo;
        var warn = [fitOf(r.c, a.zone) < 0.7 ? t.fit : '', r.ok ? '' : t.hard].filter(Boolean).join(t.sep);
        pick(r).forEach(function (p) {
          if (!core.some(function (x) { return x.p === p; })) core.push({ p: p, why: cropName(r.c) + ' · ' + why, warn: warn });
        });
      });
      var setting = spot()[5];
      var crops = chosen.map(function (r) { return r.c.id; });
      var extra = (KB.complements || []).filter(function (c) {
        return (!c.when.setting || c.when.setting.indexOf(setting) >= 0) &&
          (!c.when.crop || c.when.crop.some(function (k) { return crops.indexOf(k) >= 0; }));
      }).map(function (c) {
        var p = cat.filter(function (x) { return x.slug === c.slug && x.in_stock !== false; })[0];
        return p ? { p: p, why: lang === 'en' ? (WHY_EN[c.slug] || '') : c.why } : null;
      }).filter(Boolean);
      var box = (core.length >= 3 && (setting === 'home' || setting === 'garden')) ?
        cat.filter(function (p) { return p.slug === 'كون-بوكسك-بنفسك'; })[0] : null;
      return { core: core, extra: extra, box: box };
    }
    // Box mode: rank the box's flowers by how open their sowing window is in this zone and month, keep 10.
    function boxCandidates() {
      var m = month(), cool = KB.flower_kw.flower_cool || [];
      var inBox = cat.filter(function (p) { return p.in_stock !== false && BOX_FLOWERS.indexOf(rawName(p).trim()) >= 0; });
      return inBox.map(function (p, idx) {
        var type = cool.some(function (k) { return rawName(p).indexOf(k) >= 0; }) ? 'flower_cool' : 'flower_warm';
        var crop = { type: type }, win = windowOf(crop, a.zone), n = win.indexOf(m) >= 0 ? 0 : null;
        if (n === null) for (var k = 1; k <= 11; k++) if (win.indexOf(addMonths(m, k)) >= 0) { n = k; break; }
        var score = n === 0 ? 3 : n !== null && n <= 2 ? 2 : 0;
        var why = (type === 'flower_cool' ? t.bxCool : t.bxWarm) + ' · ' +
          (n === 0 ? t.bxNow : n !== null && n <= 2 ? t.bxSoon.replace('%m', monthName(addMonths(m, n))) : t.bxOff);
        return { p: p, why: why, score: score, idx: idx };
      }).sort(function (x, y) { return y.score - x.score || x.idx - y.idx; });
    }
    function boxPicks() {
      var c = boxCandidates(), n = Math.min(BOX_SIZE, c.length);
      // Each swap rotates one slot (from the last) to the next unused candidate.
      var picks = c.slice(0, n), rest = c.slice(n);
      for (var s = 0; s < swaps && rest.length; s++) {
        var slot = n - 1 - (s % n), out = picks[slot];
        picks[slot] = rest.shift(); rest.push(out);
      }
      return picks;
    }
    function boxResult() {
      var picks = boxPicks(), box = cat.filter(function (p) { return p.slug === BOX_SLUG; })[0];
      var h = '<p class="nbs-q">' + t.bxHead.replace('%s', SEASON_NAMES[SEASONS[month()]][L]).replace('%z', place()) + '</p>';
      if (!picks.length || !box) return h + '<p>' + t.none + '</p>';
      var single = picks.reduce(function (s, x) { return s + Number(x.p.sale_price || x.p.price); }, 0);
      h += '<p class="nbs-grp">' + t.bxCount.replace('%n', picks.length) + '</p><ul class="nbs-list">' + picks.map(function (x, i) {
        return '<li><img src="' + imgOf(x.p) + '" alt="" loading="lazy"><a href="' + urlOf(x.p) + '">' + shown(x.p) +
          '<span class="why">' + x.why + '</span></a><span></span>' +
          '<button type="button" class="nbs-one" data-swap="' + i + '">' + t.bxSwap + '</button></li>';
      }).join('') + '</ul>';
      h += '<div class="nbs-total"><span>' + shown(box) + '</span><span>' + cur(box.sale_price || box.price) + '</span></div>';
      if (single > (box.sale_price || box.price)) h += '<p class="nbs-sub">' + t.bxSave.replace('%a', cur(single)) + '</p>';
      h += '<button type="button" class="nbs-btn" data-box="1">' + t.bxAdd + '</button>';
      h += '<div class="nbs-nav"><button type="button" class="nbs-btn ghost" data-nav="-1">' + t.edit + '</button></div>';
      h += '<p class="nbs-note">' + t.bxNote + ' ' + t.note + '</p>';
      el._box = { box: box, picks: picks };
      return h;
    }
    function row(x, i) {
      var p = x.p;
      return '<li><img src="' + imgOf(p) + '" alt="" loading="lazy"><a href="' + urlOf(p) + '">' + shown(p) +
        (x.why ? '<span class="why">' + x.why + '</span>' : '') + (x.warn ? '<span class="warn">' + x.warn + '</span>' : '') +
        '</a><span class="p">' + cur(p.sale_price || p.price) + '</span>' +
        '<button type="button" class="nbs-one" data-one="' + i + '">' + t.add + '</button></li>';
    }
    function result() {
      var r = recommend(), ids = r.core.concat(r.extra);
      var total = ids.reduce(function (s, x) { return s + Number(x.p.sale_price || x.p.price); }, 0);
      var h = '<p class="nbs-q">' + t.box.replace('%s', SEASON_NAMES[SEASONS[month()]][L]).replace('%z', place()) + '</p>';
      h += r.core.length ? '<p class="nbs-grp">' + t.seeds + '</p><ul class="nbs-list">' + r.core.map(row).join('') + '</ul>' : '<p>' + t.none + '</p>';
      if (r.extra.length) h += '<p class="nbs-grp">' + t.extras + '</p><ul class="nbs-list">' + r.extra.map(function (x, i) { return row(x, r.core.length + i); }).join('') + '</ul>';
      var setting = spot()[5];
      if (setting === 'farm' || setting === 'nursery') h += '<p class="nbs-tip">' + t.farmTip + '</p>';
      if (r.box) h += '<p class="nbs-tip">' + t.boxTip.replace('%s', '<a href="' + urlOf(r.box) + '">' + shown(r.box) + '</a>') + '</p>';
      if (ids.length) h += '<div class="nbs-total"><span>' + t.total + '</span><span>' + cur(total) + '</span></div>' +
        '<button type="button" class="nbs-btn" data-add="1">' + t.addAll + '</button>';
      h += '<div class="nbs-nav"><button type="button" class="nbs-btn ghost" data-nav="-1">' + t.edit + '</button></div>';
      h += '<p class="nbs-note">' + t.note + '</p>';
      el._ids = ids;
      return h;
    }

    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.dataset.more) { showLater = true; render(); return; }
      if (b.dataset.nav) {
        var list = steps(), i = list.indexOf(step);
        step = list[Math.max(0, Math.min(list.length - 1, i + Number(b.dataset.nav)))];
        render(); return;
      }
      if (b.dataset.swap) { swaps++; render(); return; }
      if (b.dataset.box) {
        var bx = el._box; if (!bx) return;
        b.disabled = true;
        b.textContent = opts.onBox ? t.bxAdded : t.bxPreview;
        if (opts.onBox) opts.onBox(bx.box, bx.picks.map(function (x) { return x.p; }));
        return;
      }
      if (b.dataset.add) { addItems(el._ids || [], b, true); return; }
      if (b.dataset.one) { addItems([(el._ids || [])[Number(b.dataset.one)]].filter(Boolean), b, false); return; }
      var v = b.dataset.v; if (v == null) return;
      if (step === 'region') {
        if (a.region !== v) { a.region = v; var r = region(); a.zone = r[4] || null; a.crops = []; }
      } else if (step === 'split') { a.zone = v; a.crops = []; }
      else if (step === 'spot') { a.spot = v; if (!spot()[6]) a.sun = null; }
      else if (step === 'sun') a.sun = v;
      else if (step === 'when') { a.when = Number(v); a.crops = []; showLater = false; swaps = 0; }
      else if (step === 'crops') {
        if (v === 'suggest') a.crops = a.crops.indexOf('suggest') >= 0 ? [] : ['suggest'];
        else {
          a.crops = a.crops.filter(function (c) { return c !== 'suggest'; });
          var i = a.crops.indexOf(v); if (i >= 0) a.crops.splice(i, 1); else a.crops.push(v);
        }
      } else if (step === 'level') a.level = v;
      render();
    });
    function addItems(items, b, all) {
      if (!items.length) return;
      var before = b.textContent;
      b.disabled = true; b.textContent = t.adding;
      var live = !opts.catalogue && window.zid && zid.cart && zid.cart.addProduct;
      var chain = items.reduce(function (pr, x) {
        return pr.then(function () { return live ? zid.cart.addProduct({ product_id: x.p.id, quantity: 1 }) : null; });
      }, Promise.resolve());
      chain.then(function () {
        if (all) {
          b.textContent = (live || opts.onAdd) ? t.addedAll.replace('%n', items.length) : t.previewAll.replace('%n', items.length);
          [].forEach.call(el.querySelectorAll('.nbs-one'), function (o) { o.textContent = t.added; o.classList.add('done'); o.disabled = true; });
        } else { b.textContent = t.added; b.classList.add('done'); }
        if (opts.onAdd) opts.onAdd(items);
      }).catch(function () { b.disabled = false; b.textContent = all ? t.retry : before; });
    }
  }

  window.NabatakSeasonFinder = { mount: mount, status: status, starOn: starOn };
})();
