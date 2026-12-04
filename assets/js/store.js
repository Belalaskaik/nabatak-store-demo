/* Nabatak store design demo: shared header, footer, cart, language and page rendering.
   Catalogue: window.NB_CATALOGUE (snapshot of nabatak.sa, 26 Oct 2026, Arabic + English names from Zid).
   Language: Zid stores offer Arabic and English (ar-sa / en-sa); the toggle mirrors that. Cart is a demo kept in this browser. */
(function () {
  'use strict';
  var C = window.NB_CATALOGUE || [];
  // [Arabic category name in Zid, Arabic label, English label (Zid's English category name, tidied)]
  var CATS = [
    ['بذور خضار بكيت', 'بذور خضار بكيت', 'Vegetable seed packets'],
    ['بذور خضار 100 جرام و50 جرام', 'بذور 100 و50 جرام', 'Vegetable seeds 100g & 50g'],
    ['بذورخضار 400 جرام و 1 كيلو', 'بذور 400 جرام و1 كيلو', 'Vegetable seeds 400g & 1kg'],
    ['بذور خضار هجين', 'بذور هجين', 'Hybrid vegetable seeds'],
    ['بذور زهور', 'بذور زهور', 'Flower seeds'],
    ['معدات', 'المعدات', 'Equipment'],
    ['باقات التوفير', 'باقات التوفير', 'Savings packages']
  ];
  var IMG = 'assets/img/';
  var TABBY = 'https://media.zid.store/static/tabby2.svg'; // Zid's own Tabby logo asset
  var page = document.body.dataset.page;
  var qs = new URLSearchParams(location.search);

  /* ---------- language ---------- */
  function savedLang() { try { return localStorage.getItem('nb-lang'); } catch (e) { return null; } }
  var lang = qs.get('lang') === 'en' || qs.get('lang') === 'ar' ? qs.get('lang') : (savedLang() || 'ar');
  try { localStorage.setItem('nb-lang', lang); } catch (e) {}
  var EN = lang === 'en';
  var BOXMODE = qs.get('mode') === 'box';
  document.documentElement.lang = lang;
  document.documentElement.dir = EN ? 'ltr' : 'rtl';

  var T = EN ? {
    brand: 'Nabatak', ship: 'Delivery across Saudi Arabia', split: 'Split it with', original: 'Original seeds', wa: 'WhatsApp',
    announce: 'Delivery to all regions of Saudi Arabia within a week at most', search: 'Search seeds, tools…', searchBtn: 'Search',
    home: 'Home', all: 'All products', finder: 'Pick your seed', cart: 'Cart', menu: 'Menu', close: 'Close',
    heroH: 'Plant the right seed', heroP: 'Original vegetable and flower seeds in home and farm pack sizes, delivered across Saudi Arabia.',
    help: 'Help me choose', browse: 'Browse products', byWay: 'Start by how you grow',
    ways: [['Home growing', 'Balcony or indoors'], ['Garden', 'Bed or yard'], ['Farm', '400 g and 1 kg packs'], ['Nursery', 'Hybrid seeds']],
    seeAll: 'See all →', story: 'From seed to harvest',
    steps: ['Choose your seeds', 'Prepare the spot', 'Sow in season', 'Water and watch', 'Prune and protect', 'Harvest and store'],
    boxH: 'Build your own box', boxP: 'Pick your seeds in one box for less.', boxBtn: 'Build your box',
    tools: 'Equipment & harvest supplies', reviews: 'What customers say', reviewsNote: 'Reviews as written by customers (Arabic).',
    about: 'Nabatak sells Turkish and Indian vegetable and flower seeds in home and farm pack sizes, plus pruning shears and harvest storage bags, delivered across Saudi Arabia.',
    add: 'Add to cart', added: 'Added ✓', addedToast: 'Added to cart', addedN: '%n added to cart',
    results: 'Search results: “%s”', products: '%n products', none: 'No matching products. Try “%f”.',
    sortDefault: 'Default order', sortLow: 'Price: low to high', sortHigh: 'Price: high to low',
    plant: 'Planting info:', plantTxt: 'best season for your region, plant spacing and days to harvest.', plantNote: 'Added for each variety once the agronomist approves it.',
    bnpl: 'From %m SAR/month in up to 12 monthly payments, Sharia-compliant.',
    descSeed: 'original seeds with the variety name on every pack.', descTool: 'from our growing and harvest supplies.',
    desc: '%p from Nabatak, %d Delivery to all regions of Saudi Arabia within a week at most.',
    alsoNeed: "You'll also need", sameCat: 'More from this category', qtyUp: 'Increase', qtyDown: 'Decrease',
    finderIntro: 'Answer three questions and we suggest products that are in stock.',
    season: 'Pick your seed', seasonNew: 'New',
    bundleTag: 'Savings box', bundleP: 'Pick your favourite seeds into one box and save.', bundleGo: 'Build your box', bundleHelp: 'Let the assistant fill it', boxIntro: 'Answer two questions and we pick 10 flower seeds for your region and season.', boxAdded: 'Your box (10 seeds) is in the cart', boxHas: 'In your box:', toBox: 'Or add it to your box', toBoxSub: '10 flowers for %b instead of %s', pTrust1: 'Delivery to every region within a week', pTrust2: 'Original seeds, variety name on the pack', knowIt: 'Get to know it', addedOk: 'Added to your cart', inBoxOk: 'In your box (%n of 10)', boxStart: 'Make it the first flower in your box', boxProgress: 'Your box: %n of 10', boxLeft: 'Pick %n more from the same season; the full box is %b instead of %s', boxFull: 'Your box is full ✓', plusBox: '+ Box', boxAddedOne: 'Added to your box', goCart: 'Go to cart',
    askH: 'Not sure what to plant?', askP: 'Pick your seed by region and season, in four quick questions.', askQ: 'Where will you plant?', askMore: 'Other regions',
    seasonIntro: 'Tell us your region and where you plant, and we suggest what can be sown there this season.',
    emptyCart: 'Your cart is empty', keep: 'Continue shopping',
    freeLeft: 'Add %a for free shipping', freeOk: 'Your order qualifies for free shipping', freeNote: 'The free-shipping threshold here is an example.',
    remove: 'Remove', subtotal: 'Subtotal', shipping: 'Shipping', shipLater: 'Calculated at checkout', free: 'Free', total: 'Total',
    checkout: 'Complete your order on nabatak.sa', cartNote: 'This is a design demo; this cart is for show and does not carry over to the store. Prices include VAT.',
    fAbout: 'Original vegetable and flower seeds and growing tools for every region of Saudi Arabia.', fLinks: 'Links', fStore: 'Official store',
    fContact: 'Contact us', fFollow: 'Follow us', ig: 'Instagram', tt: 'TikTok',
    demo: 'Design demo only, built with what can be published on the current Zid store. Products and prices from nabatak.sa on 26 Oct 2026. To buy: ',
    other: 'العربية', otherCode: 'ar', cur: 'SAR', breadHome: 'Home', payWith: 'Pay with', shipWith: 'Shipped by'
  } : {
    brand: 'نباتك', ship: 'توصيل لكل مناطق المملكة', split: 'قسّطها مع', original: 'بذور أصلية', wa: 'واتساب',
    announce: 'شحن لجميع مناطق المملكة خلال أسبوع كحد أقصى', search: 'ابحث عن بذور، أدوات…', searchBtn: 'بحث',
    home: 'الرئيسية', all: 'جميع المنتجات', finder: 'اختر بذرتك', cart: 'السلة', menu: 'القائمة', close: 'إغلاق',
    heroH: 'ازرع بذرتك الصحيحة', heroP: 'بذور خضار وزهور أصلية بعبوات للبيت والمزرعة، مع توصيل لكل مناطق المملكة.',
    help: 'ساعدني أختار', browse: 'تصفّح المنتجات', byWay: 'ابدأ حسب نوع زراعتك',
    ways: [['زراعة منزلية', 'بلكونة أو داخل البيت'], ['حديقة', 'حوض أو فناء'], ['مزرعة', 'عبوات 400 جرام وكيلو'], ['مشتل', 'بذور هجين']],
    seeAll: 'عرض الكل ←', story: 'من البذرة إلى الحصاد',
    steps: ['تختار بذورك', 'تجهّز المكان', 'تزرع في موسمها', 'تسقي وتتابع', 'تقلّم وتحمي', 'تحصد وتخزّن'],
    boxH: 'كوّن بوكسك بنفسك', boxP: 'اختر بذورك في بوكس واحد بسعر أقل.', boxBtn: 'كوّن بوكسك',
    tools: 'المعدات ومستلزمات الحصاد', reviews: 'آراء عملائنا', reviewsNote: '',
    about: 'متجر نباتك لبذور الخضار والزهور التركية والهندية بعبوات للمنزل والمزارع، مع مقصات التقليم وأكياس تخزين المحصول، وتوصيل لجميع مناطق السعودية.',
    add: 'أضف للسلة', added: 'أُضيف ✓', addedToast: 'أُضيف إلى السلة', addedN: 'أُضيف %n إلى السلة',
    results: 'نتائج البحث: «%s»', products: '%n منتج', none: 'لا توجد منتجات مطابقة. جرّب «%f».',
    sortDefault: 'الترتيب الافتراضي', sortLow: 'السعر: من الأقل', sortHigh: 'السعر: من الأعلى',
    plant: 'معلومات الزراعة:', plantTxt: 'الموسم المناسب لمنطقتك، المسافة بين النباتات، والأيام حتى الحصاد.', plantNote: 'تُضاف لكل صنف بعد اعتماد المهندس الزراعي.',
    bnpl: 'ابتداءً من %m ر.س/شهر على ما يصل إلى 12 دفعة شهرية، متوافق مع أحكام الشريعة.',
    descSeed: 'بذور أصلية مع اسم الصنف على كل عبوة.', descTool: 'من مستلزمات الزراعة والحصاد.',
    desc: '%p من متجر نباتك، %d توصيل لجميع مناطق المملكة خلال أسبوع كحد أقصى.',
    alsoNeed: 'تحتاجه معها', sameCat: 'منتجات من نفس القسم', qtyUp: 'زيادة', qtyDown: 'إنقاص',
    finderIntro: 'أجب عن ثلاثة أسئلة ونرشّح لك من منتجات المتجر المتوفرة.',
    season: 'اختر بذرتك', seasonNew: 'جديد',
    bundleTag: 'باقة التوفير', bundleP: 'اختر بذورك المفضلة في بوكس واحد ووفّر.', bundleGo: 'كوّن بوكسك', bundleHelp: 'خلّ المساعد يعبّي بوكسك', boxIntro: 'جاوب على سؤالين، ونختار لك 10 بذور زهور تناسب منطقتك وموسمك.', boxAdded: 'أُضيف بوكسك (10 بذور) إلى السلة', boxHas: 'في بوكسك:', toBox: 'أو أضفها لبوكسك', toBoxSub: '10 زهور بـ %b بدل %s', pTrust1: 'توصيل لكل المناطق خلال أسبوع', pTrust2: 'بذور أصلية باسم الصنف', knowIt: 'تعرّف عليها', addedOk: 'أُضيفت للسلة', inBoxOk: 'في بوكسك (%n من 10)', boxStart: 'خلّها أول زهرة في بوكسك', boxProgress: 'بوكسك: %n من 10', boxLeft: 'اختر %n زهور ثانية من نفس الموسم، والبوكس كامل بـ %b بدل %s', boxFull: 'بوكسك مكتمل ✓', plusBox: '+ للبوكس', boxAddedOne: 'أُضيفت لبوكسك', goCart: 'اذهب للسلة',
    askH: 'مو متأكد وش تزرع؟', askP: 'اختر بذرتك حسب منطقتك وموسمك، في أربعة أسئلة سريعة.', askQ: 'وين بتزرع؟', askMore: 'مناطق أخرى',
    seasonIntro: 'أخبرنا بمنطقتك ومكان زراعتك، ونرشّح لك ما يُزرع عندك في هذا الموسم.',
    emptyCart: 'سلة التسوق فارغة', keep: 'متابعة التسوق',
    freeLeft: 'أضف %a للحصول على شحن مجاني', freeOk: 'طلبك مؤهل للشحن المجاني', freeNote: 'حد الشحن المجاني هنا قيمة توضيحية.',
    remove: 'حذف', subtotal: 'المجموع الفرعي', shipping: 'الشحن', shipLater: 'يُحسب عند الدفع', free: 'مجاني', total: 'الإجمالي',
    checkout: 'أكمل الطلب على nabatak.sa', cartNote: 'هذه نسخة تصميمية؛ السلة هنا للعرض فقط ولا تنتقل إلى المتجر. الأسعار تشمل الضريبة.',
    fAbout: 'بذور خضار وزهور وأدوات زراعية أصلية لكل مناطق المملكة.', fLinks: 'روابط مهمة', fStore: 'المتجر الرسمي',
    fContact: 'تواصل معنا', fFollow: 'تابعنا', ig: 'انستقرام', tt: 'تيك توك',
    demo: 'نسخة تصميمية للعرض فقط، مبنية بما يمكن نشره على متجر زد الحالي. المنتجات والأسعار من nabatak.sa بتاريخ 26 أكتوبر 2026. للشراء: ',
    other: 'English', otherCode: 'en', cur: 'ر.س', breadHome: 'الرئيسية', payWith: 'طرق الدفع', shipWith: 'شركات الشحن'
  };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sar(v) { return Number(v).toFixed(2) + ' ' + T.cur; }
  function priceOf(p) { return Number(p.sale_price || p.price); }
  function nm(p) { return EN && p.name_en ? p.name_en : p.name; }
  function catLabel(arName) { var c = CATS.filter(function (x) { return x[0] === arName; })[0]; return c ? (EN ? c[2] : c[1]) : arName; }
  function byId(id) { return C.filter(function (p) { return p.id === id; })[0]; }
  function inCat(cat) { return C.filter(function (p) { return p.categories.indexOf(cat) >= 0; }); }
  function pUrl(p) { return 'product.html?id=' + encodeURIComponent(p.id); }
  function cUrl(cat) { return 'category.html?c=' + encodeURIComponent(cat); }
  function swapLangUrl() { var q = new URLSearchParams(location.search); q.set('lang', T.otherCode); return location.pathname + '?' + q.toString() + location.hash; }

  /* ---------- demo cart (this browser only) ---------- */
  var mem = {};
  function load() { try { return JSON.parse(localStorage.getItem('nb-demo-cart') || '{}'); } catch (e) { return mem; } }
  function save(c) { mem = c; try { localStorage.setItem('nb-demo-cart', JSON.stringify(c)); } catch (e) {} badge(); }
  function add(id, n) { var c = load(); c[id] = (c[id] || 0) + (n || 1); save(c); }
  function count() { var c = load(); return Object.keys(c).filter(byId).reduce(function (s, k) { return s + c[k]; }, 0); }
  function badge() { [].forEach.call(document.querySelectorAll('.cartCount'), function (b) { b.textContent = count(); }); }
  function toast(msg) {
    var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('on'); }, 1800);
  }
  window.NB_CART = { add: add, count: count };

  /* ---------- shared chrome ---------- */
  var LOGO = '<img src="' + IMG + 'logo.png" alt="' + T.brand + '" width="270" height="350">';
  var ICON = {
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    cart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
    menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    globe: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
    x: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };
  function navLinks() {
    var cur = qs.get('c');
    return [['index.html', T.home, page === 'home'], ['category.html', T.all, page === 'category' && !cur && !qs.get('q')]]
      .concat(CATS.map(function (c) { return [cUrl(c[0]), EN ? c[2] : c[1], cur === c[0]]; }))
      .concat([['finder-season.html', T.season, page === 'season', 'finder']]);
  }
  function header() {
    var links = navLinks();
    return '' +
      '<div class="announce">' + T.announce + '</div>' +
      '<header class="hdr"><div class="wrap row">' +
      '<button class="burger" type="button" aria-label="' + T.menu + '" aria-expanded="false" aria-controls="drawer">' + ICON.menu + '</button>' +
      '<a class="logo" href="index.html">' + LOGO + '</a>' +
      '<form class="search" action="category.html" role="search"><input name="q" placeholder="' + T.search + '" value="' + esc(qs.get('q') || '') + '" aria-label="' + T.searchBtn + '"><button aria-label="' + T.searchBtn + '">' + ICON.search + '</button></form>' +
      '<div class="icons"><a class="langbtn" href="' + esc(swapLangUrl()) + '" lang="' + T.otherCode + '">' + ICON.globe + '<span>' + T.other + '</span></a>' +
      '<a class="cartlink" href="cart.html" aria-label="' + T.cart + '">' + ICON.cart + '<b class="cartCount">0</b></a></div>' +
      '</div><nav class="menu" aria-label="' + T.menu + '"><div class="wrap">' +
      links.map(function (l) { return '<a href="' + l[0] + '"' + (l[2] ? ' class="on"' : '') + '>' + l[1] + '</a>'; }).join('') +
      '</div></nav></header>' +
      '<div class="scrim" hidden></div>' +
      '<aside class="drawer" id="drawer" aria-label="' + T.menu + '" hidden>' +
      '<div class="dhead"><a class="logo" href="index.html">' + LOGO + '</a><button class="dclose" type="button" aria-label="' + T.close + '">' + ICON.x + '</button></div>' +
      '<nav class="dlinks">' + links.filter(function (l) { return l[3] === 'finder'; }).concat(links.filter(function (l) { return l[3] !== 'finder'; })).map(function (l) {
        return '<a href="' + l[0] + '" class="' + (l[2] ? 'on ' : '') + (l[3] === 'finder' ? 'dfinder' : '') + '">' + l[1] + '</a>';
      }).join('') + '</nav>' +
      '<div class="dfoot"><a class="btn dlang" href="' + esc(swapLangUrl()) + '" lang="' + T.otherCode + '">' + ICON.globe + ' ' + T.other + '</a>' +
      '<a class="btn ghost" href="https://wa.me/966538776569">💬 ' + T.wa + '</a></div></aside>';
  }
  // Same logos the live Zid footer shows from the store's payment and shipping settings (26 Oct 2026).
  var ZS = 'https://media.zid.store/static/', ZR = 'https://media.zid.store/cdn-cgi/image/w=160,q=90/https://media.zidship.com/thumbs/servicelevel/';
  var PAY = [['Apple Pay', ZS + 'apple_pay.svg'], ['mada', ZS + 'mada-circle.png'], ['Visa', ZS + 'visa-circle.png'], ['Mastercard', ZS + 'mastercard-circle.png'], ['Tabby', ZS + 'tabby2.svg']];
  var SHIP = [['Aramex', ZR + '936c0695-2967-4ef8-afd9-a75d5e2feb4d-thumbnail-370x370.png'], ['Naqel', ZR + '79146413-5005-49b8-9621-47ac8f210e6f-thumbnail-370x370.png'], ['J&T Express', ZR + 'a01ffb8c-695e-4824-a6c8-de85e6ec4250-thumbnail-370x370.png']];
  function logos(list) { return list.map(function (l) { return '<span class="lg" title="' + l[0] + '"><img src="' + l[1] + '" alt="' + l[0] + '" loading="lazy"></span>'; }).join(''); }
  function footer() {
    return '<section class="paybar"><div class="wrap"><div class="pgroup"><b>' + T.payWith + '</b><div class="lgs">' + logos(PAY) + '</div></div>' +
      '<div class="pgroup"><b>' + T.shipWith + '</b><div class="lgs">' + logos(SHIP) + '</div></div></div></section>' +
      '<footer class="ftr"><div class="wrap">' +
      '<div><b>' + T.brand + '</b>' + T.fAbout + '</div>' +
      '<div><b>' + T.fLinks + '</b><a href="https://nabatak.sa/">' + T.fStore + '</a><br><a href="finder-season.html">' + T.finder + '</a><br><a href="category.html">' + T.all + '</a></div>' +
      '<div><b>' + T.fContact + '</b>nabatak@outlook.com<br><bdi dir="ltr">+966 53 877 6569</bdi></div>' +
      '<div><b>' + T.fFollow + '</b><a href="https://www.instagram.com/nabatak.sa">' + T.ig + '</a> · <a href="https://www.tiktok.com/@nabatakstore">' + T.tt + '</a></div>' +
      '<div class="demo">' + T.demo + '<a href="https://nabatak.sa/">nabatak.sa</a></div>' +
      '</div></footer>' +
      (page !== 'finder' && page !== 'season' ? '<a class="fab" href="finder-season.html">' + T.help + '</a>' : '') +
      '<div class="toast" id="toast" role="status"></div>';
  }

  function card(p) {
    var was = p.sale_price && Number(p.sale_price) < Number(p.price) ? '<s>' + sar(p.price) + '</s>' : '';
    return '<div class="pc"><a class="im" href="' + pUrl(p) + '"><img src="' + esc(p.img) + '" alt="' + esc(nm(p)) + '" loading="lazy"></a>' +
      '<a class="n" href="' + pUrl(p) + '">' + esc(nm(p)) + '</a><span class="pr">' + sar(priceOf(p)) + was + '</span>' +
      '<button class="add" data-add="' + p.id + '">' + T.add + '</button></div>';
  }

  /* ---------- pages ---------- */
  function home() {
    var steps = ['story-1-choose', 'story-2-prepare', 'story-3-sow', 'story-4-water', 'story-5-prune', 'story-6-harvest'];
    // Seasonal banner by date (Saudi growing calendar); ?date= previews another day.
    var bd = qs.get('date') ? new Date(qs.get('date') + 'T12:00:00') : new Date(); if (isNaN(bd)) bd = new Date();
    var md = (bd.getMonth() + 1) * 100 + bd.getDate();
    var bk = md >= 1215 || md <= 115 ? 'ny' : md <= 210 ? 'winter' : md <= 331 ? 'warm' : md <= 630 ? 'hot' : md <= 831 ? 'qaydh' : md <= 1015 ? 'warm' : 'wasm';
    var BALT = EN ? { ny: 'New year, more to grow', wasm: 'Al-Wasm is here, time to sow', winter: 'A greener winter, a richer harvest', warm: 'Plant more, harvest more', hot: 'Hot summer, steady harvest', qaydh: 'Prepare your soil, Suhail is near' }
      : { ny: 'عام جديد وخيرك يزيد', wasm: 'جا الوسم ووقت الزرع', winter: 'شتاء أخضر وخيرك أكثر', warm: 'زرعك يكبر وخيرك يكثر', hot: 'حرّ الصيف ما يوقف خيرك', qaydh: 'جهّز أرضك سهيل قرّب' };
    var hero = '<section class="nb-hero" data-season="' + bk + '"><a href="category.html"><picture><source media="(max-width: 767px)" srcset="' + IMG + 'banners/' + bk + '-phone' + (EN ? '-en' : '') + '.jpg">' +
      '<img src="' + IMG + 'banners/' + bk + '-desktop' + (EN ? '-en' : '') + '.jpg" alt="' + BALT[bk] + '" width="1920" height="1080"></picture></a></section>' +
      (window.NabatakSeedGuide ? '<div class="wrap">' + window.NabatakSeedGuide.trustBar(lang) + '</div>' : '');
    // Bundle first (as on the live store), with the seed assistant beside it as the way to fill the box.
    var box = C.filter(function (p) { return p.slug === 'كون-بوكسك-بنفسك'; })[0];
    var off = box && box.sale_price ? Math.round((1 - box.sale_price / box.price) * 100) : 0;
    var REG = EN ? [['riyadh', 'Riyadh'], ['qassim', 'Al-Qassim'], ['makkah', 'Makkah'], ['eastern', 'Eastern'], ['asir', 'Asir'], ['tabuk', 'Tabuk']]
      : [['riyadh', 'الرياض'], ['qassim', 'القصيم'], ['makkah', 'مكة المكرمة'], ['eastern', 'الشرقية'], ['asir', 'عسير'], ['tabuk', 'تبوك']];
    var start = box ? '<section class="nb-start"><div class="wrap nb-start-grid">' +
      '<div class="nb-bundle"><a class="pic" href="' + pUrl(box) + '"><img src="' + esc(box.img) + '" alt="' + esc(nm(box)) + '">' + (off ? '<em>-' + off + '%</em>' : '') + '</a>' +
      '<div class="txt"><small>' + T.bundleTag + '</small><h2>' + esc(nm(box)) + '</h2><p>' + T.bundleP + '</p>' +
      '<p class="pr"><b>' + sar(priceOf(box)) + '</b>' + (off ? ' <s>' + sar(box.price) + '</s>' : '') + '</p>' +
      '<div class="ctas"><a class="btn" href="' + pUrl(box) + '">' + T.bundleGo + '</a><a class="btn ghost" href="finder-season.html?mode=box">' + T.bundleHelp + '</a></div></div></div>' +
      '<div class="nb-ask"><h3>' + T.askH + '</h3><p>' + T.askP + '</p><b class="q">' + T.askQ + '</b><div class="chips">' +
      REG.map(function (r) { return '<a href="finder-season.html?region=' + r[0] + '">' + r[1] + '</a>'; }).join('') +
      '<a class="more" href="finder-season.html">' + T.askMore + '</a></div></div></div></section>' : '';
    return hero + start +
      row('بذور خضار بكيت', 5) +
      row('بذور زهور', 5) + row('معدات', 5, T.tools) +
      '<section class="sec"><div class="wrap"><h2>' + T.story + '</h2><div class="gal">' +
      steps.map(function (s, i) { return '<figure><img src="' + IMG + s + '.jpg" alt="' + T.steps[i] + '" loading="lazy"><figcaption>' + T.steps[i] + '</figcaption></figure>'; }).join('') +
      '</div></div></section>' +
      '<section class="sec"><div class="wrap"><h2>' + T.reviews + '</h2><div class="revs" dir="rtl" lang="ar">' +
      '<div class="rv"><b>مريم عاطف</b><span class="st">★★★★★</span><p>بصراحة نباتك فاجأني بالجودة والتنوع… كل شي احتجته لقيته عندهم.</p></div>' +
      '<div class="rv"><b>شادن احمد</b><span class="st">★★★★★</span><p>تسلمو ماتوقعت توصلني بالجودة هاذي ماقصرتو.</p></div>' +
      '<div class="rv"><b>ميرال احمد</b><span class="st">★★★★★</span><p>من افضل المتاجر اللي تعاملنا معهم.</p></div>' +
      '</div>' + (T.reviewsNote ? '<p class="muted">' + T.reviewsNote + '</p>' : '') + '</div></section>' +
      '<section class="desc"><h2>' + T.brand + '</h2><p>' + T.about + '</p></section>';
  }
  function row(cat, n, title) {
    return '<section class="sec"><div class="wrap"><div class="head"><h2>' + (title || catLabel(cat)) + '</h2><a href="' + cUrl(cat) + '">' + T.seeAll + '</a></div>' +
      '<div class="plist">' + inCat(cat).slice(0, n).map(card).join('') + '</div></div></section>';
  }

  function category() {
    var c = qs.get('c'), q = (qs.get('q') || '').trim(), sort = qs.get('sort') || '';
    var list = c ? inCat(c) : C.slice();
    var title = c ? catLabel(c) : T.all;
    if (q) {
      // Search both the Arabic and the English product name, whatever the page language.
      var words = q.toLowerCase().split(/\s+/).filter(Boolean);
      list = list.filter(function (p) {
        var hay = (p.name + ' ' + (p.name_en || '')).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) >= 0; });
      });
      title = T.results.replace('%s', esc(q));
    }
    if (sort === 'low') list.sort(function (a, b) { return priceOf(a) - priceOf(b); });
    if (sort === 'high') list.sort(function (a, b) { return priceOf(b) - priceOf(a); });
    document.title = title.replace(/<[^>]+>/g, '') + ' | ' + T.brand;
    return '<div class="wrap"><p class="crumb"><a href="index.html">' + T.breadHome + '</a> › ' + title + '</p>' +
      '<div class="cathead"><h1>' + title + ' <small>(' + T.products.replace('%n', list.length) + ')</small></h1>' +
      '<select id="sort" aria-label="sort"><option value="">' + T.sortDefault + '</option><option value="low"' + (sort === 'low' ? ' selected' : '') + '>' + T.sortLow + '</option><option value="high"' + (sort === 'high' ? ' selected' : '') + '>' + T.sortHigh + '</option></select></div>' +
      (list.length ? '<div class="plist">' + list.map(card).join('') + '</div>' : '<p class="empty">' + T.none.replace('%f', '<a href="finder-season.html">' + T.finder + '</a>') + '</p>') +
      '</div><div style="height:40px"></div>';
  }

  function product() {
    var p = byId(qs.get('id')) || C[0];
    document.title = nm(p) + ' | ' + T.brand;
    var cat = p.categories[0] || '';
    var monthly = (priceOf(p) / 12).toFixed(2);
    var related = inCat(cat).filter(function (x) { return x.id !== p.id; }).slice(0, 3);
    var tools = C.filter(function (x) { return /مقص تقليم صغير|5 كيلو|كون بوكسك/.test(x.name) && x.id !== p.id; }).slice(0, 3);
    var isSeed = /بذور/.test(cat);
    var SI = window.NabatakSeedInfo, box = boxProduct();
    var inBox = !!(SI && box && window.NB_BOX.flowers.indexOf(String(p.name).trim()) >= 0);
    var about = SI ? SI.about(p, C, lang, pUrl) : '';
    return '<div class="wrap"><p class="crumb"><a href="index.html">' + T.breadHome + '</a> › <a href="' + cUrl(cat) + '">' + catLabel(cat) + '</a> › ' + esc(nm(p)) + '</p>' +
      '<div class="pdp"><div class="gallery"><img src="' + esc(p.img) + '" alt="' + esc(nm(p)) + '">' + (SI ? SI.badge(p, lang) : '') + '</div><div>' +
      '<p class="cat">' + catLabel(cat) + '</p><h1>' + esc(nm(p)) + '</h1>' + (SI ? SI.latinLine(p, lang) : '') +
      '<div class="price">' + sar(priceOf(p)) + (p.sale_price && Number(p.sale_price) < Number(p.price) ? '<s>' + sar(p.price) + '</s>' : '') + '</div>' +
      (SI ? SI.chips(p, lang) : '') +
      (isSeed && window.NabatakSeedGuide ? window.NabatakSeedGuide.packCards(p, C, lang, pUrl, priceOf) : '') +
      '<div class="buyrow"><div class="qty"><button type="button" data-q="1" aria-label="' + T.qtyUp + '">+</button><span id="qty">1</span><button type="button" data-q="-1" aria-label="' + T.qtyDown + '">−</button></div>' +
      '<button class="atc" data-addq="' + p.id + '">' + ICON.cart + ' ' + T.add + '</button></div>' +
      (inBox ? '<button type="button" class="boxbtn" data-tobox="' + p.id + '"><span><b>' + T.toBox + '</b><small>' + T.toBoxSub.replace('%b', sar(priceOf(box))).replace('%s', sar(priceOf(p) * BOXN)) + '</small></span><span aria-hidden="true">🎁</span></button>' : '') +
      '<div class="bnpl"><span>' + T.bnpl.replace('%m', monthly) + '</span><img src="' + TABBY + '" alt="Tabby" height="22"></div>' +
      (isSeed ? '<div class="ptrust"><span>🚚 ' + T.pTrust1 + '</span><span>🌱 ' + T.pTrust2 + '</span></div>' : '') +
      about +
      '<p style="margin-top:16px">' + T.desc.replace('%p', esc(nm(p))).replace('%d', isSeed ? T.descSeed : T.descTool) + '</p>' +
      (isSeed && window.NabatakSeedGuide ? window.NabatakSeedGuide.plantingGuide(p, lang, 'finder-season.html') : '') +
      '<p class="also-h">' + T.alsoNeed + '</p><div class="also">' + tools.map(card).join('') + '</div>' +
      '</div></div>' +
      (related.length ? '<section class="sec" style="padding-top:0"><h2>' + T.sameCat + '</h2><div class="plist">' + related.map(card).join('') + '</div></section>' : '') +
      '</div><div class="sticky-atc"><img src="' + esc(p.img) + '" alt=""><span class="st"><b>' + esc(nm(p)) + '</b><strong>' + sar(priceOf(p)) + '</strong></span><button class="atc" data-addq="' + p.id + '">' + T.add + '</button></div>';
  }

  function finder() {
    return '<div class="wrap pghead"><p class="crumb" style="padding:0"><a href="index.html">' + T.breadHome + '</a> › ' + T.finder + '</p>' +
      '<h1>' + T.finder + '</h1><p>' + T.finderIntro + '</p></div><div id="nb-finder" data-manual="1"></div><div style="height:30px"></div>';
  }

  function season() {
    return '<div class="wrap pghead"><p class="crumb" style="padding:0"><a href="index.html">' + T.breadHome + '</a> › ' + T.season + '</p>' +
      '<h1>' + (BOXMODE ? T.bundleHelp : T.season) + '</h1><p>' + (BOXMODE ? T.boxIntro : T.seasonIntro) + '</p></div><div id="nb-season"></div><div style="height:30px"></div>';
  }

  /* ---------- the box (10 flowers) and the "added" panel ---------- */
  var BOXN = 10;
  function boxProduct() { return C.filter(function (x) { return x.slug === 'كون-بوكسك-بنفسك'; })[0]; }
  function picks() { try { return JSON.parse(localStorage.getItem('nb-box-picks') || '[]'); } catch (e) { return []; } }
  function setPicks(a) { try { localStorage.setItem('nb-box-picks', JSON.stringify(a)); } catch (e) {} }
  // Puts a flower in the box; the box itself goes in the cart once, with the picks listed under it.
  function toBox(id) {
    var a = picks(), bx = boxProduct(); if (!bx) return a;
    if (a.indexOf(id) < 0 && a.length < BOXN) a.push(id);
    setPicks(a);
    var c = load(); if (!c[bx.id]) { c[bx.id] = 1; save(c); }
    return a;
  }
  function closeSheet() { var s = document.getElementById('nb-sheet'); if (s) s.remove(); }
  function sheet(p, n, viaBox) {
    closeSheet();
    var SI = window.NabatakSeedInfo, bx = boxProduct(), a = picks();
    var isBoxFlower = !!(window.NB_BOX && window.NB_BOX.flowers.indexOf(String(p.name).trim()) >= 0);
    var head = viaBox ? T.inBoxOk.replace('%n', a.length) : T.addedOk;
    var item = viaBox ? '' : '<div class="sh-item"><img src="' + esc(p.img) + '" alt=""><span><b>' + esc(nm(p)) + '</b><small>' + n + ' × ' + sar(priceOf(p)) + '</small></span></div>';
    var up = '';
    if (isBoxFlower && bx && SI) {
      var more = SI.pairs(p, C, lang).filter(function (x) { return a.indexOf(x.id) < 0; });
      var left = BOXN - a.length;
      up = '<div class="sh-up"><h4>🎁 ' + (a.length ? T.boxProgress.replace('%n', a.length) : T.boxStart) + '</h4>' +
        '<p>' + (left > 0 ? T.boxLeft.replace('%n', viaBox || a.length ? left : BOXN - 1).replace('%b', sar(priceOf(bx))).replace('%s', sar(priceOf(p) * BOXN)) : T.boxFull) + '</p>' +
        '<div class="sh-bar"><i style="width:' + Math.max(a.length, viaBox ? 1 : 0) / BOXN * 100 + '%"></i></div>' +
        (left > 0 && more.length ? '<div class="sh-ups">' + more.map(function (x) {
          return '<div><img src="' + esc(x.img) + '" alt=""><span>' + esc(nm(x)) + '</span><button type="button" data-tobox="' + x.id + '" data-keep="' + p.id + '">' + T.plusBox + '</button></div>';
        }).join('') + '</div>' : '') +
        (left > 0 ? '<a class="sh-fill" href="finder-season.html?mode=box">' + T.bundleHelp + ' ←</a>' : '') + '</div>';
    }
    var el = document.createElement('div');
    el.id = 'nb-sheet';
    el.innerHTML = '<div class="sh-dim" data-close="1"></div><div class="sh" role="dialog" aria-modal="true" aria-label="' + esc(head) + '"><div class="sh-grab"></div>' +
      '<div class="sh-ok"><i>✓</i>' + head + '</div>' + item + up +
      '<div class="sh-acts"><a class="btn" href="cart.html">' + T.goCart + '</a><button type="button" class="btn ghost" data-close="1">' + T.keep + '</button></div></div>';
    document.body.appendChild(el);
  }
  function boxPicksNote(p) {
    if (p.slug !== 'كون-بوكسك-بنفسك') return '';
    var ids = []; try { ids = JSON.parse(localStorage.getItem('nb-box-picks') || '[]'); } catch (e) {}
    var names = ids.map(byId).filter(Boolean).map(nm);
    return names.length ? '<br><small class="muted">' + T.boxHas + ' (' + names.length + '/10) ' + esc(names.join(EN ? ', ' : '، ')) + '</small>' : '';
  }
  var FREE = 150; // illustrative free-shipping threshold until the store sets one
  function cart() {
    var c = load(), ids = Object.keys(c).filter(byId), sub = ids.reduce(function (s, id) { return s + priceOf(byId(id)) * c[id]; }, 0);
    var crumb = '<p class="crumb"><a href="index.html">' + T.breadHome + '</a> › ' + T.cart + '</p>';
    if (!ids.length) return '<div class="wrap">' + crumb + '<div class="empty"><p style="font-size:20px">' + T.emptyCart + '</p><a class="btn" href="category.html">' + T.keep + '</a> <a class="btn ghost" href="finder-season.html">' + T.help + '</a></div></div>';
    var left = Math.max(0, FREE - sub);
    return '<div class="wrap">' + crumb + '<div class="cart"><div>' +
      '<div class="ship"><b>' + (left > 0 ? T.freeLeft.replace('%a', sar(left)) : T.freeOk) + '</b>' +
      '<div class="bar"><i style="width:' + Math.min(100, sub / FREE * 100) + '%"></i></div><small>' + T.freeNote + '</small></div>' +
      '<ul class="cl">' + ids.map(function (id) {
        var p = byId(id);
        return '<li><img src="' + esc(p.img) + '" alt=""><div class="nm"><a href="' + pUrl(p) + '">' + esc(nm(p)) + '</a><br><small>' + c[id] + ' × ' + sar(priceOf(p)) + '</small>' + boxPicksNote(p) + '</div>' +
          '<strong>' + sar(priceOf(p) * c[id]) + '</strong><button class="rm" data-rm="' + id + '">' + T.remove + '</button></li>';
      }).join('') + '</ul></div>' +
      '<aside class="sum"><div class="line"><span>' + T.subtotal + '</span><span>' + sar(sub) + '</span></div>' +
      '<div class="line"><span>' + T.shipping + '</span><span>' + (left > 0 ? T.shipLater : T.free) + '</span></div>' +
      '<div class="line tot"><span>' + T.total + '</span><span>' + sar(sub) + '</span></div>' +
      '<a class="btn" style="display:block;text-align:center;margin-top:12px" href="https://nabatak.sa/">' + T.checkout + '</a>' +
      '<p class="demo-note">' + T.cartNote + '</p></aside></div></div>';
  }

  /* ---------- boot ---------- */
  var main = { home: home, category: category, product: product, finder: finder, season: season, cart: cart }[page] || home;
  if (EN) {
    var titles = { home: 'Nabatak | Vegetable & flower seeds and growing supplies', finder: T.finder + ' | Nabatak', season: T.season + ' | Nabatak', cart: T.cart + ' | Nabatak' };
    if (titles[page]) document.title = titles[page];
  }
  document.getElementById('top').innerHTML = header();
  var ann = document.querySelector('.announce');
  if (ann && window.NabatakAnnounce) {
    var ad = qs.get('date') ? new Date(qs.get('date') + 'T12:00:00') : new Date(); // ?date= previews another month
    NabatakAnnounce.mount(ann, lang, isNaN(ad) ? new Date() : ad, C);
  }
  document.getElementById('main').innerHTML = main();
  document.getElementById('bottom').innerHTML = footer();
  if (page === 'product') document.body.classList.add('pdp-page');
  badge();

  // mobile drawer
  var drawer = document.getElementById('drawer'), scrim = document.querySelector('.scrim'), burger = document.querySelector('.burger');
  function setDrawer(open) {
    drawer.hidden = !open; scrim.hidden = !open; burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('noscroll', open);
    if (open) drawer.querySelector('.dclose').focus(); else burger.focus();
  }
  burger.addEventListener('click', function () { setDrawer(true); });
  drawer.querySelector('.dclose').addEventListener('click', function () { setDrawer(false); });
  scrim.addEventListener('click', function () { setDrawer(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) setDrawer(false); });

  if (page === 'season' && window.NabatakSeasonFinder) {
    var d = qs.get('date') ? new Date(qs.get('date') + 'T12:00:00') : null; // ?date=2027-03-15 previews another month
    NabatakSeasonFinder.mount(document.getElementById('nb-season'), {
      catalogue: C, lang: lang, bare: true, today: d && !isNaN(d) ? d : null, region: qs.get('region'), mode: BOXMODE ? 'box' : null,
      onBox: function (box, seeds) {
        add(box.id, 1);
        try { localStorage.setItem('nb-box-picks', JSON.stringify(seeds.map(function (p) { return p.id; }))); } catch (e) {}
        toast(T.boxAdded);
      },
      onAdd: function (items) { items.forEach(function (x) { add(x.p.id, 1); }); toast(items.length > 1 ? T.addedN.replace('%n', items.length) : T.addedToast); }
    });
  }
  var qty = 1;
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) { closeSheet(); return; }
    var b = e.target.closest('.add[data-add],[data-addq],[data-q],[data-rm],[data-tobox]'); if (!b) return;
    if (b.dataset.tobox) {
      // From the "added" panel: the flower just added moves from the cart into the box as its first pick.
      if (b.dataset.keep && picks().indexOf(b.dataset.keep) < 0) {
        var c0 = load(); if (c0[b.dataset.keep]) { c0[b.dataset.keep] -= 1; if (c0[b.dataset.keep] <= 0) delete c0[b.dataset.keep]; save(c0); }
        toBox(b.dataset.keep);
      }
      toBox(b.dataset.tobox); badge();
      var keep = byId(b.dataset.keep || b.dataset.tobox);
      if (keep) sheet(keep, 1, !b.dataset.keep);
      if (b.dataset.keep) toast(T.boxAddedOne);
      return;
    }
    if (b.dataset.add) { add(b.dataset.add, 1); b.textContent = T.added; b.classList.add('done'); toast(T.addedToast); }
    if (b.dataset.addq) { add(b.dataset.addq, qty); var ap = byId(b.dataset.addq); if (ap) sheet(ap, qty, false); else toast(T.addedN.replace('%n', qty)); }
    if (b.dataset.q) { qty = Math.max(1, qty + Number(b.dataset.q)); document.getElementById('qty').textContent = qty; }
    if (b.dataset.rm) { var c = load(); delete c[b.dataset.rm]; save(c); var bxp = boxProduct(); if (bxp && b.dataset.rm === bxp.id) setPicks([]); document.getElementById('main').innerHTML = cart(); }
  });
  // Sticky add bar on phones: only once the main add button has scrolled out of view.
  var mainAtc = document.querySelector('.buyrow .atc'), stickyBar = document.querySelector('.sticky-atc');
  if (mainAtc && stickyBar && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { stickyBar.classList.toggle('on', !en[0].isIntersecting && en[0].boundingClientRect.top < 0); }).observe(mainAtc);
  } else if (stickyBar) stickyBar.classList.add('on');
  var s = document.getElementById('sort');
  if (s) s.addEventListener('change', function () { qs.set('sort', s.value); location.search = qs.toString(); });
})();
