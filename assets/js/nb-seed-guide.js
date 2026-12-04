/*
 * Nabatak product-page blocks: trust bar, pack-size cards and the «طريقة الزراعة» planting guide.
 * Plain functions that return HTML, so the same code can run in this demo and later on nabatak.sa
 * (Google Tag Manager tag), where it would read live products instead of window.NB_CATALOGUE.
 * Brand: leaf green #307A3E and soil brown #7A4A0C from the logo; "leaf" corners (two rounded, two tight).
 * Sowing months come from window.NB_KB (season-kb.js, DRAFT). Depth, spacing, germination and harvest
 * days are NOT invented: they show as "awaiting the agronomist" until finder/data has approved values.
 */
(function () {
  'use strict';

  var ICON = {
    truck: '<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    seed: '<path d="M12 21c-4-3-6-6.5-6-10a6 6 0 0 1 12 0c0 3.5-2 7-6 10z"/><path d="M12 8v8"/>',
    chat: '<path d="M4 18l1.5-4A7 7 0 1 1 9 18.5z"/><path d="M9 11h6M9 14h4"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
    soil: '<path d="M3 17h18M5 17c1-3 3-4 7-4s6 1 7 4"/><path d="M8 13c0-2 1-3 4-3"/>',
    depth: '<path d="M3 9h18"/><circle cx="12" cy="15" r="2"/><path d="M12 4v3"/>',
    space: '<circle cx="6" cy="14" r="2"/><circle cx="18" cy="14" r="2"/><path d="M8 9h8M8 9l2-2M16 9l-2-2"/>',
    water: '<path d="M12 3c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z"/>',
    sprout: '<path d="M12 21v-9"/><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 12c0-3 2-5 6-5 0 3-2 5-6 5z"/>',
    basket: '<path d="M4 10h16l-2 9H6z"/><path d="M8 10l4-6 4 6"/>',
    warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>'
  };
  function svg(name) {
    return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[name] + '</svg>';
  }

  var MONTHS = { ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  var ZONES = [['central', 'الوسطى', 'Central'], ['eastern', 'الشرقية', 'Eastern'], ['west_low', 'الغربية', 'Western'],
    ['highlands', 'المرتفعات', 'Highlands'], ['north', 'الشمالية', 'Northern'], ['south_low', 'الجنوبية', 'Southern']];
  // Store category -> pack tier, in the order the cards show.
  var TIERS = [
    ['بذور خضار بكيت', 'balcony', 'للبلكونة', 'For the balcony', 'باكيت صغير', 'Small packet'],
    ['بذور خضار 100 جرام و50 جرام', 'garden', 'للحديقة', 'For the garden', '50 أو 100 جرام', '50 or 100 g'],
    ['بذورخضار 400 جرام و 1 كيلو', 'farm', 'للمزرعة', 'For the farm', '400 جرام أو كيلو', '400 g or 1 kg'],
    ['بذور خضار هجين', 'hybrid', 'هجين للمحترفين', 'Hybrid, for growers', 'عبوة هجين', 'Hybrid pack']
  ];

  var T = {
    ar: {
      trust: [['truck', 'توصيل لكل مناطق المملكة', 'خلال أسبوع كحد أقصى'], ['sprout', 'بذور أصلية', 'اسم الصنف على كل عبوة'],
        ['card', 'قسّطها مع تابي', 'بدون فوائد'], ['chat', 'مساعدة زراعية', 'على واتساب']],
      packs: 'اختر الحجم المناسب لمكانك', current: 'تشاهده الآن',
      guide: 'طريقة الزراعة', tabs: [['pot', 'أصيص'], ['garden', 'حديقة'], ['farm', 'مزرعة']],
      steps: {
        pot: [['soil', 'جهّز الأصيص', 'أصيص بفتحات تصريف وخلطة تربة زراعية خفيفة.'],
          ['depth', 'عمق البذرة', '%v'], ['space', 'حجم الأصيص', '%v'],
          ['water', 'الري', 'حافظ على رطوبة التربة دون أن تتشبع بالماء.'], ['sprout', 'الإنبات خلال', '%v'], ['basket', 'الحصاد بعد', '%v']],
        garden: [['soil', 'جهّز الحوض', 'نظّف الحوض من الحشائش وقلّب التربة جيدًا.'],
          ['depth', 'عمق البذرة', '%v'], ['space', 'المسافة بين النباتات', '%v'],
          ['water', 'الري', 'ري منتظم في الصباح الباكر أو المساء.'], ['sprout', 'الإنبات خلال', '%v'], ['basket', 'الحصاد بعد', '%v']],
        farm: [['soil', 'جهّز الأرض', 'حراثة وتسوية، وتمديد شبكة الري بالتنقيط.'],
          ['depth', 'عمق البذرة', '%v'], ['space', 'المسافة بين الخطوط', '%v'],
          ['water', 'الري', 'بالتنقيط، وحسب حرارة الموسم.'], ['sprout', 'الإنبات خلال', '%v'], ['basket', 'الحصاد بعد', '%v']]
      },
      pending: 'بانتظار اعتماد المهندس الزراعي',
      season: 'موسم الزراعة حسب منطقتك', now: 'موسمها الآن', findSeason: 'اعرف ما يُزرع في منطقتك الآن ←',
      notes: { sun: 'تحتاج شمسًا مباشرة 6 ساعات على الأقل في اليوم.', heat: 'تجنّب زراعتها في القيظ (يونيو إلى أغسطس) في المناطق الحارة.',
        cool: 'محصول شتوي: ازرعها في الخريف والشتاء، وتجنّب الحر.', frost: 'في الشمال والمرتفعات احمِ الشتلات من الصقيع في ليالي الشتاء.',
        wet: 'لا تُبقِ التربة مشبّعة بالماء حتى لا تتعفّن البذور.' },
      who: 'لمين يناسب؟', diff: ['', 'مناسب للمبتدئين: سهل الزراعة والعناية.', 'يحتاج بعض الخبرة في الزراعة.', 'للمزارعين ذوي الخبرة.'],
      draft: 'مواعيد الزراعة مسودة حتى يعتمدها المهندس الزراعي.', sep: ' – ', and: '، ',
      draftSourced: 'الأرقام من مصادر زراعية منشورة، والمواعيد مسودة حتى يراجعها المهندس الزراعي.', sources: 'المصادر', bloomLabel: 'التزهير بعد',
      units: { cm: 'سم', days: 'يوم', surface: 'على سطح التربة (تحتاج الضوء لتنبت)', pot: 'أصيص سعة %n لتر أو أكثر', noPot: 'لا تناسب الأصص', potOk: 'تناسب الأصص', fromSowing: ' من الزراعة', fromTransplant: ' من الشتل', toBloom: ' من الزراعة' }
    },
    en: {
      trust: [['truck', 'Delivery across Saudi Arabia', 'Within a week at most'], ['sprout', 'Original seeds', 'Variety name on every pack'],
        ['card', 'Split it with Tabby', 'Interest-free'], ['chat', 'Growing help', 'On WhatsApp']],
      packs: 'Pick the size for your space', current: 'Viewing',
      guide: 'How to plant', tabs: [['pot', 'Pot'], ['garden', 'Garden'], ['farm', 'Farm']],
      steps: {
        pot: [['soil', 'Prepare the pot', 'A pot with drainage holes and a light potting mix.'], ['depth', 'Sowing depth', '%v'],
          ['space', 'Pot size', '%v'], ['water', 'Watering', 'Keep the soil moist but never waterlogged.'], ['sprout', 'Sprouts in', '%v'], ['basket', 'Harvest after', '%v']],
        garden: [['soil', 'Prepare the bed', 'Clear weeds and turn the soil well.'], ['depth', 'Sowing depth', '%v'],
          ['space', 'Plant spacing', '%v'], ['water', 'Watering', 'Regularly, early morning or evening.'], ['sprout', 'Sprouts in', '%v'], ['basket', 'Harvest after', '%v']],
        farm: [['soil', 'Prepare the land', 'Plough, level and lay drip irrigation.'], ['depth', 'Sowing depth', '%v'],
          ['space', 'Row spacing', '%v'], ['water', 'Watering', 'Drip irrigation, adjusted to the season’s heat.'], ['sprout', 'Sprouts in', '%v'], ['basket', 'Harvest after', '%v']]
      },
      pending: 'Awaiting the agronomist',
      season: 'Sowing season by region', now: 'In season now', findSeason: 'See what to sow in your region now →',
      notes: { sun: 'Needs at least 6 hours of direct sun a day.', heat: 'Avoid sowing in peak summer (June to August) in hot regions.',
        cool: 'A winter crop: sow in autumn and winter, avoid the heat.', frost: 'In the north and highlands, protect seedlings from frost on winter nights.',
        wet: 'Don’t keep the soil waterlogged, or the seeds may rot.' },
      who: 'Who is it for?', diff: ['', 'Good for beginners: easy to grow and care for.', 'Needs some growing experience.', 'For experienced growers.'],
      draft: 'Sowing dates are a draft until the agronomist approves them.', sep: ' – ', and: ', ',
      draftSourced: 'Figures from published growing guides; sowing dates are a draft until the agronomist reviews them.', sources: 'Sources', bloomLabel: 'Flowers after',
      units: { cm: 'cm', days: 'days', surface: 'On the surface (needs light to sprout)', pot: 'A pot of %n L or more', noPot: 'Not suited to pots', potOk: 'Suits pots', fromSowing: ' from sowing', fromTransplant: ' from transplanting', toBloom: ' from sowing' }
    }
  };
  var SUN_HUNGRY = ['tomato', 'cucumber', 'qitha', 'pepper', 'eggplant', 'zucchini', 'squash', 'tinda', 'karela', 'okra',
    'melon', 'watermelon', 'corn', 'beans', 'lobia', 'sunflower'];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function name(p) { return (p.name && (p.name.ar || p.name.en)) || p.name || ''; }
  function cropOf(p) {
    var kb = window.NB_KB; if (!kb) return null;
    return kb.crops.filter(function (c) { return c.kw && c.kw.length && c.kw.some(function (k) { return name(p).indexOf(k) >= 0; }); })[0] || null;
  }
  // Sourced planting data (plant-data.js): crops keyed by kb crop id, flowers keyed by product name.
  function dataOf(p) {
    var d = window.NB_PLANT; if (!d) return null;
    var c = cropOf(p);
    if (c && d.crops[c.id]) return { kind: 'veg', crop: c, d: d.crops[c.id] };
    var f = d.flowers[name(p).trim()];
    return f ? { kind: 'flower', crop: { id: f.id, type: f.season_type === 'warm' ? 'flower_warm' : 'flower_cool', diff: 0 }, d: f } : null;
  }
  function rng(a, unit, L) {
    if (!a) return null;
    var x = a[0], y = a[1];
    return (x === y || y == null ? x : (L === 'en' ? x + '–' + y : x + ' – ' + y)) + ' ' + unit;
  }
  // [9,10,11,12,1] -> "سبتمبر – يناير"; [2,3,8,9] -> "فبراير – مارس، أغسطس – سبتمبر"
  function ranges(months, t, lang) {
    var set = months.slice(), out = [], seen = {};
    set.forEach(function (m) { seen[m] = 1; });
    set.forEach(function (m) {
      var prev = m === 1 ? 12 : m - 1;
      if (seen[prev] && set.length < 12) return;
      var end = m, n = m === 12 ? 1 : m + 1, guard = 0;
      while (seen[n] && n !== m && guard++ < 12) { end = n; n = n === 12 ? 1 : n + 1; }
      out.push(end === m ? MONTHS[lang][m - 1] : MONTHS[lang][m - 1] + t.sep + MONTHS[lang][end - 1]);
    });
    return out.join(t.and);
  }

  function trustBar(lang) {
    var t = T[lang === 'en' ? 'en' : 'ar'];
    return '<ul class="nb-trust">' + t.trust.map(function (x) {
      return '<li><span class="ic">' + svg(x[0]) + '</span><span><b>' + x[1] + '</b><small>' + x[2] + '</small></span></li>';
    }).join('') + '</ul>';
  }

  function packCards(p, catalogue, lang, url, price) {
    var L = lang === 'en' ? 1 : 0, t = T[L ? 'en' : 'ar'], crop = cropOf(p);
    if (!crop) return '';
    var cards = [];
    TIERS.forEach(function (tier) {
      var pick = catalogue.filter(function (x) {
        return x.in_stock !== false && (x.categories || []).indexOf(tier[0]) >= 0 && crop.kw.some(function (k) { return name(x).indexOf(k) >= 0; });
      }).sort(function (a, b) { return (a.id === p.id ? -1 : 0) - (b.id === p.id ? -1 : 0) || price(a) - price(b); })[0];
      if (pick) cards.push({ tier: tier, p: pick });
    });
    if (cards.length < 2) return '';
    return '<section class="nb-packs"><h3>' + t.packs + '</h3><div class="nb-packs-row">' + cards.map(function (c) {
      var on = c.p.id === p.id;
      return '<a class="nb-pack' + (on ? ' on' : '') + '" href="' + url(c.p) + '">' + (on ? '<em>' + t.current + '</em>' : '') +
        '<b>' + c.tier[2 + L] + '</b><small>' + c.tier[4 + L] + '</small><strong>' + Number(price(c.p)).toFixed(2) + ' ' + (L ? 'SAR' : 'ر.س') + '</strong></a>';
    }).join('') + '</div></section>';
  }

  function plantingGuide(p, lang, findUrl) {
    var L = lang === 'en' ? 'en' : 'ar', t = T[L], kb = window.NB_KB, info = dataOf(p);
    var crop = info ? info.crop : cropOf(p), d = info ? info.d : null, isFlower = info && info.kind === 'flower';
    if (!crop || !kb) return '';
    var U = t.units;
    // Values per step: [depth, spacing, sprouts, harvest/bloom]; null keeps the "awaiting" chip.
    function val(tab, i) {
      if (!d) return null;
      if (i === 1) return d.surface ? U.surface : rng(d.depth, U.cm, L);
      if (i === 2) return tab === 'pot' ? (d.pot_l ? U.pot.replace('%n', d.pot_l) : d.pot === true ? (rng(d.row, U.cm, L) || U.potOk) : d.pot === false ? U.noPot : null) :
        tab === 'farm' ? (rng(d.rows, U.cm, L) || rng(d.row, U.cm, L)) : rng(d.row, U.cm, L);
      if (i === 4) return rng(d.germ, U.days, L);
      if (i === 5) return d.bloom ? rng(d.bloom, U.days, L) + U.toBloom : d.harvest ? rng(d.harvest, U.days, L) + (d.from === 'transplant' ? U.fromTransplant : U.fromSowing) : null;
      return null;
    }
    var month = new Date().getMonth() + 1;
    var tabList = isFlower ? t.tabs.slice(0, 2) : t.tabs;
    var tabs = tabList.map(function (x, i) {
      return '<button type="button" role="tab" class="nb-tab' + (i === 0 ? ' on' : '') + '" data-tab="' + x[0] + '" aria-selected="' + (i === 0) + '">' + x[1] + '</button>';
    }).join('');
    var panels = tabList.map(function (x, i) {
      return '<ol class="nb-steps" data-panel="' + x[0] + '"' + (i ? ' hidden' : '') + '>' + t.steps[x[0]].map(function (s, n) {
        var v = s[2] === '%v' ? val(x[0], n) : null;
        var label = (isFlower && n === 5) ? t.bloomLabel : s[1];
        var body = s[2] !== '%v' ? s[2] : v ? '<span class="nb-val">' + v + '</span>' : '<span class="nb-pending">' + t.pending + '</span>';
        return '<li><span class="n">' + (n + 1) + '</span><span class="ic">' + svg(s[0]) + '</span><b>' + label + '</b><p>' + body + '</p></li>';
      }).join('') + '</ol>';
    }).join('');
    var chips = ZONES.map(function (z) {
      var w = (kb.windows[z[0]] || {})[crop.type] || [];
      if (!w.length) return '';
      var now = w.indexOf(month) >= 0;
      return '<li class="' + (now ? 'now' : '') + '"><b>' + z[L === 'en' ? 2 : 1] + '</b><span>' + ranges(w, t, L) + '</span>' + (now ? '<em>' + t.now + '</em>' : '') + '</li>';
    }).join('');
    var notes = [];
    if (SUN_HUNGRY.indexOf(crop.id) >= 0) notes.push(['sun', t.notes.sun]);
    if (crop.type === 'warm') notes.push(['warn', t.notes.heat]);
    if (crop.type === 'cool') { notes.push(['warn', t.notes.cool]); notes.push(['warn', t.notes.frost]); }
    notes.push(['water', t.notes.wet]);
    return '<section class="nb-guide"><h3>' + t.guide + '</h3>' +
      '<div class="nb-tabs" role="tablist">' + tabs + '</div>' + panels +
      '<h4>' + t.season + '</h4><ul class="nb-season">' + chips + '</ul>' +
      (findUrl ? '<a class="nb-find" href="' + findUrl + '">' + t.findSeason + '</a>' : '') +
      '<ul class="nb-notes">' + notes.map(function (x) { return '<li>' + svg(x[0]) + '<span>' + x[1] + '</span></li>'; }).join('') + '</ul>' +
      (d && d.note ? '<ul class="nb-notes"><li>' + svg('sun') + '<span>' + (L === 'en' ? d.note_en || d.note : d.note) + '</span></li></ul>' : '') +
      (crop.diff ? '<details class="nb-acc"><summary>' + t.who + '</summary><p>' + t.diff[crop.diff] + '</p></details>' : '') +
      (d && d.src && d.src.length ? '<details class="nb-acc"><summary>' + t.sources + '</summary><ul class="nb-src">' +
        d.src.map(function (u) { return '<li><a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]) + '</a></li>'; }).join('') + '</ul></details>' : '') +
      '<p class="nb-draft">' + (d ? t.draftSourced : t.draft) + '</p></section>';
  }

  // Tabs work wherever the guide is inserted.
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.nb-tab'); if (!b) return;
    var g = b.closest('.nb-guide');
    [].forEach.call(g.querySelectorAll('.nb-tab'), function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', String(x === b)); });
    [].forEach.call(g.querySelectorAll('.nb-steps'), function (x) { x.hidden = x.dataset.panel !== b.dataset.tab; });
  });

  window.NabatakSeedGuide = { trustBar: trustBar, packCards: packCards, plantingGuide: plantingGuide, cropOf: cropOf, dataOf: dataOf };
})();
