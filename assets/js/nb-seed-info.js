/*
 * «تعرّف عليها»: the seed-info block on every seed product page (packet-back card + questions + FAQ schema),
 * plus the small pieces the buy area uses (season badge, Latin line, quick chips) and the box definition.
 * Facts come only from window.NB_PLANT (sourced, see plant-data.js) and window.NB_KB (season windows, DRAFT).
 * Nothing is written per product by hand: a field with no sourced value is left out.
 * Variety words on the pack (double, mixed, dwarf, F1…) are explained from the fixed glossary below.
 */
(function () {
  'use strict';

  // The live «كون بوكسك بنفسك» bundle: 10 picks from these flowers (checked on nabatak.sa 2026-12-04).
  window.NB_BOX = {
    slug: 'كون-بوكسك-بنفسك', size: 10,
    flowers: ['فلوكس ابيض', 'اقحوان توتش', 'فم السمكة', 'ايبوميا جراندفلورا', 'الاليسم لوبلريا ماري تيما', 'داليا', 'فيربينيا مخلوط',
      'جوديتا مخلوط', 'بيتونيا رد', 'خطمية', 'زينيا اليجانسليلبوت', 'داليا فيرابليس', 'سنتاوريا دوارف الوان', 'قرنفل صيني', 'جيلارديا', 'اقحوان',
      'اقحوان مخلوط', 'دلفينم', 'سلفيا مخلوط', 'ماثيولا مخلوط', 'جازانيا', 'ايبوميا تريكولو ازرق', 'اقحوان دوارف', 'سيناريا داستي ملير سلفر داست',
      'كوزموس', 'ثيسبيشيا', 'تاجيتس مخلوط', 'اجيراتم', 'جمفرينا', 'بذور زهور استر البينوس (النجمة الألبية)']
  };

  // Standard botanical names for the vegetable and herb crops in season-kb.js (flowers carry theirs in plant-data.js).
  var LATIN = {
    tomato: 'Solanum lycopersicum', cucumber: 'Cucumis sativus', qitha: 'Cucumis melo var. flexuosus', pepper: 'Capsicum annuum',
    eggplant: 'Solanum melongena', zucchini: 'Cucurbita pepo', squash: 'Cucurbita', tinda: 'Praecitrullus fistulosus',
    karela: 'Momordica charantia', okra: 'Abelmoschus esculentus', molokhia: 'Corchorus olitorius', lobia: 'Vigna unguiculata',
    beans: 'Phaseolus vulgaris', corn: 'Zea mays', melon: 'Cucumis melo', watermelon: 'Citrullus lanatus', peas: 'Pisum sativum',
    cabbage: 'Brassica oleracea var. capitata', cauliflower: 'Brassica oleracea var. botrytis', broccoli: 'Brassica oleracea var. italica',
    carrot: 'Daucus carota subsp. sativus', turnip: 'Brassica rapa subsp. rapa', radish: 'Raphanus sativus', beet: 'Beta vulgaris',
    onion: 'Allium cepa', leek: 'Allium porrum', artichoke: 'Cynara cardunculus var. scolymus', asparagus: 'Asparagus officinalis',
    lettuce: 'Lactuca sativa', spinach: 'Spinacia oleracea', rocket: 'Eruca vesicaria subsp. sativa', rashad: 'Lepidium sativum',
    parsley: 'Petroselinum crispum', coriander: 'Coriandrum sativum', dill: 'Anethum graveolens', mint: 'Mentha', basil: 'Ocimum basilicum',
    moringa: 'Moringa oleifera', papaya: 'Carica papaya', sunflower: 'Helianthus annuus'
  };

  // Words on the pack -> what they mean for the customer. Matched on the English product name (and «مخلوط»/«هجين»).
  var GLOSS = [
    [/\bdouble\b/i, 'مزدوجة: أزهار ممتلئة ببتلات كثيرة بدل الزهرة البسيطة', 'Double: full flowers with many petals instead of a single ring'],
    [/\bmix(ed|d|ture)?\b|مخلوط/i, 'مخلوطة: ألوان متنوعة في نفس العبوة', 'Mixed: several colours in the same pack'],
    [/\bdwarf\b|دوارف/i, 'قزمية: نبات قصير يناسب الأصص وحواف الأحواض', 'Dwarf: a short plant for pots and bed edges'],
    [/\bf1\b|\bhybrid\b|هجين/i, 'هجين F1: نباتات متجانسة وإنتاج أعلى، ولا تُعاد زراعة بذور ثمارها', 'F1 hybrid: even plants and higher yield; seed saved from the fruit won’t come true'],
    [/\bgiant\b/i, 'عملاقة: أزهار أو ثمار أكبر من المعتاد', 'Giant: larger flowers or fruit than usual'],
    [/grandiflora/i, 'Grandiflora: صنف بأزهار كبيرة', 'Grandiflora: a large-flowered variety'],
    [/\bcherry\b|شيري/i, 'شيري: ثمار صغيرة بحجم الكرز', 'Cherry: small, cherry-sized fruit']
  ];

  var ZONES = [['central', 'الوسطى', 'Central'], ['west_low', 'الغربية', 'Western'], ['highlands', 'المرتفعات', 'Highlands'], ['eastern', 'الشرقية', 'Eastern']];
  var MONTHS = { ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };

  var T = {
    ar: {
      about: 'تعرّف عليها', stamp: 'نباتك', season: 'الموسم', germ: 'تنبت خلال', bloom: 'تزهر بعد', harvest: 'تُحصد بعد', depth: 'عمق الزراعة',
      pot: 'الأصيص', variety: 'الصنف', level: 'المستوى', days: 'يوم', cm: 'سم', surface: 'على سطح التربة', potYes: 'تناسب الأصص', potNo: 'الأفضل في الأرض',
      potL: 'أصيص %n لتر أو أكثر', lv: ['', 'سهلة للمبتدئين', 'تحتاج بعض الخبرة', 'للخبراء'],
      seasons: { cool: ['❄️', 'شتوية', 'محصول شتوي'], warm: ['☀️', 'صيفية', 'محصول صيفي'], hot: ['🔥', 'تتحمّل الحر', 'محصول يتحمّل الحر'] },
      flowerIs: 'زهرة %s، اسمها العلمي %l.', vegIs: '%c %s، اسمه العلمي %l.', lightIs: ' بذورها تحتاج الضوء لتنبت، فتُزرع على سطح التربة دون تغطية.',
      potIs: ' تناسب الأصص والبلكونات.', potNoIs: ' تنجح أكثر في حوض بالأرض من الأصيص.',
      chipBloom: '🌸 تزهر بعد %v', chipHarvest: '🧺 تُحصد بعد %v', chipPot: '🪴 تنفع بالأصيص', chipLight: '💡 تُزرع على السطح',
      qVar: 'وش يعني «%v»؟', qWhen: 'متى أزرعها؟', qTime: 'كم تاخذ عشان تنبت و%t؟', tBloom: 'تزهر', tHarvest: 'تُحصد',
      aTime: 'تنبت خلال %g، و%t بعد %b تقريبًا من الزراعة.', qPot: 'تنفع في أصيص بالبلكونة؟', aPotYes: 'نعم، تناسب الأصص. استخدم أصيصًا بفتحات تصريف وخلطة تربة خفيفة.',
      aPotNo: 'تنجح أكثر في حوض بالأرض، لأن جذورها تحتاج مساحة.', aPotL: 'نعم، في أصيص سعة %n لتر أو أكثر لكل نبتة، بفتحات تصريف.',
      qLight: 'أغطّي البذور بالتربة؟', aLight: 'لا. بذورها تحتاج الضوء لتنبت، فانثرها على سطح التربة واضغطها بخفة ورشّها بالماء.',
      qPair: 'وش أزرع معها؟', aPair: 'من نفس موسمها: %p.', aWhenDraft: ' (مواعيد مسودة حتى يعتمدها المهندس الزراعي)',
      src: 'المعلومات من مصادر زراعية منشورة، والمواعيد مسودة حتى يراجعها المهندس الزراعي.', and: '، ', sep: ' – ', dot: ' · '
    },
    en: {
      about: 'Get to know it', stamp: 'Nabatak', season: 'Season', germ: 'Sprouts in', bloom: 'Flowers after', harvest: 'Harvest after', depth: 'Sowing depth',
      pot: 'Pots', variety: 'Variety', level: 'Level', days: 'days', cm: 'cm', surface: 'On the surface', potYes: 'Suits pots', potNo: 'Best in the ground',
      potL: 'A %n L pot or larger', lv: ['', 'Easy for beginners', 'Needs some experience', 'For experienced growers'],
      seasons: { cool: ['❄️', 'Winter', 'A winter crop'], warm: ['☀️', 'Summer', 'A summer crop'], hot: ['🔥', 'Heat-loving', 'A heat-loving crop'] },
      flowerIs: 'A %s flower; botanical name %l.', vegIs: '%c: %s; botanical name %l.', lightIs: ' The seeds need light to sprout, so sow them on the surface without covering.',
      potIs: ' Suits pots and balconies.', potNoIs: ' Does better in a bed than in a pot.',
      chipBloom: '🌸 Flowers after %v', chipHarvest: '🧺 Harvest after %v', chipPot: '🪴 Grows in pots', chipLight: '💡 Sow on the surface',
      qVar: 'What does “%v” mean?', qWhen: 'When do I sow it?', qTime: 'How long until it sprouts and %t?', tBloom: 'flowers', tHarvest: 'can be harvested',
      aTime: 'It sprouts in %g and %t about %b after sowing.', qPot: 'Can I grow it in a pot on the balcony?', aPotYes: 'Yes, it suits pots. Use a pot with drainage holes and a light potting mix.',
      aPotNo: 'It does better in a bed in the ground, as its roots need room.', aPotL: 'Yes, in a pot of %n L or more per plant, with drainage holes.',
      qLight: 'Do I cover the seeds with soil?', aLight: 'No. The seeds need light to sprout: scatter them on the surface, press lightly and mist with water.',
      qPair: 'What can I grow with it?', aPair: 'From the same season: %p.', aWhenDraft: ' (draft dates until the agronomist approves them)',
      src: 'Figures from published growing guides; sowing dates are a draft until the agronomist reviews them.', and: ', ', sep: '–', dot: ' · '
    }
  };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rng(a, unit, t) { if (!a) return null; return (a[0] === a[1] || a[1] == null ? a[0] : a[0] + t.sep + a[1]) + ' ' + unit; }
  function nm(p, en) { return en && p.name_en ? p.name_en : p.name; }
  function ranges(months, t, L) {
    var seen = {}, out = []; months.forEach(function (m) { seen[m] = 1; });
    months.forEach(function (m) {
      var prev = m === 1 ? 12 : m - 1; if (seen[prev] && months.length < 12) return;
      var end = m, n = m === 12 ? 1 : m + 1, g = 0;
      while (seen[n] && n !== m && g++ < 12) { end = n; n = n === 12 ? 1 : n + 1; }
      out.push(end === m ? MONTHS[L][m - 1] : MONTHS[L][m - 1] + t.sep + MONTHS[L][end - 1]);
    });
    return out.join(t.and);
  }

  // Everything the page knows about this seed, or null for non-seed products.
  function info(p, lang) {
    var G = window.NabatakSeedGuide, kb = window.NB_KB;
    if (!G || !kb || !/بذور/.test((p.categories || [])[0] || '')) return null;
    var x = G.dataOf(p), crop = x ? x.crop : G.cropOf(p);
    if (!crop) return null;
    var flower = x ? x.kind === 'flower' : crop.group === 'flower';
    var d = x ? x.d : {};
    var season = flower ? (d.season_type === 'warm' ? 'warm' : d.season_type === 'cool' ? 'cool' : null)
      : (crop.type === 'cool' || crop.type === 'warm' || crop.type === 'hot' ? crop.type : null);
    var label = (p.name_en || '') + ' ' + p.name;
    var terms = GLOSS.filter(function (g) { return g[0].test(label); }).map(function (g) { return lang === 'en' ? g[2] : g[1]; });
    var kbType = flower ? (season === 'warm' ? 'flower_warm' : 'flower_cool') : crop.type;
    return {
      flower: flower, crop: crop, d: d, season: season, kbType: kbType,
      latin: flower ? d.latin : LATIN[crop.id],
      common: flower ? p.name.replace(/^بذور\s+(زهور\s+)?/, '') : crop.ar,
      terms: terms, variety: terms.length && p.name_en ? p.name_en.replace(/\.$/, '') : null,
      inBox: window.NB_BOX.flowers.indexOf(String(p.name).trim()) >= 0
    };
  }

  function badge(p, lang) {
    var i = info(p, lang); if (!i || !i.season) return '';
    var s = T[lang === 'en' ? 'en' : 'ar'].seasons[i.season];
    return '<span class="nb-sbadge">' + s[0] + ' ' + (i.flower ? (lang === 'en' ? s[1] + ' flower' : 'زهرة ' + s[1]) : s[2]) + '</span>';
  }
  function latinLine(p, lang) {
    var i = info(p, lang); if (!i || !i.latin) return '';
    var other = lang !== 'en' && i.common && String(p.name).indexOf(i.common) < 0 ? ' · ' + esc(i.common) : '';
    return '<p class="nb-latin">' + esc(i.latin) + other + '</p>';
  }
  function chips(p, lang) {
    var i = info(p, lang); if (!i) return '';
    var t = T[lang === 'en' ? 'en' : 'ar'], d = i.d, out = [];
    if (i.flower && d.bloom) out.push(t.chipBloom.replace('%v', rng(d.bloom, t.days, t)));
    if (!i.flower && d.harvest) out.push(t.chipHarvest.replace('%v', rng(d.harvest, t.days, t)));
    if (d.pot === true || d.pot_l) out.push(t.chipPot);
    if (d.surface) out.push(t.chipLight);
    return out.length ? '<div class="nb-chips">' + out.slice(0, 3).map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' : '';
  }

  // Same-season companions: box flowers for flowers, same-season packet seeds for vegetables.
  function pairs(p, C, lang) {
    var i = info(p, lang); if (!i) return [];
    return C.filter(function (x) {
      if (x.id === p.id || x.in_stock === false) return false;
      if (i.flower) {
        if (window.NB_BOX.flowers.indexOf(String(x.name).trim()) < 0) return false;
        var j = info(x, lang); return j && j.season === i.season;
      }
      if ((x.categories || [])[0] !== 'بذور خضار بكيت') return false;
      var k = info(x, lang); return k && !k.flower && k.season === i.season && k.crop.id !== i.crop.id;
    }).slice(0, 3);
  }

  function about(p, C, lang, url) {
    var i = info(p, lang); if (!i) return '';
    var L = lang === 'en' ? 'en' : 'ar', t = T[L], d = i.d, en = L === 'en', s = i.season ? t.seasons[i.season] : null;
    // One factual line built from the data, not free text.
    var line = '';
    if (i.latin && s) {
      line = i.flower ? t.flowerIs.replace('%s', en ? s[1].toLowerCase() : s[1]).replace('%l', '<i>' + esc(i.latin) + '</i>')
        : t.vegIs.replace('%c', en ? esc(nm(p, true)) : esc(i.common)).replace('%s', en ? s[2].toLowerCase() : s[2]).replace('%l', '<i>' + esc(i.latin) + '</i>');
      if (d.surface) line += t.lightIs;
      if (i.flower && d.pot === true) line += t.potIs;
      if (i.flower && d.pot === false) line += t.potNoIs;
    }
    var rows = [];
    if (s) rows.push([t.season, s[0] + ' ' + (i.flower ? s[1] : s[2])]);
    if (d.germ) rows.push([t.germ, rng(d.germ, t.days, t)]);
    if (i.flower && d.bloom) rows.push([t.bloom, rng(d.bloom, t.days, t)]);
    if (!i.flower && d.harvest) rows.push([t.harvest, rng(d.harvest, t.days, t)]);
    if (d.surface) rows.push([t.depth, t.surface]); else if (d.depth) rows.push([t.depth, rng(d.depth, t.cm, t)]);
    if (d.pot === true) rows.push([t.pot, t.potYes]); else if (d.pot === false) rows.push([t.pot, t.potNo]); else if (d.pot_l) rows.push([t.pot, t.potL.replace('%n', d.pot_l)]);
    if (!i.flower && i.crop.diff) rows.push([t.level, t.lv[i.crop.diff]]);
    if (i.variety) rows.push([t.variety, '<span dir="ltr">' + esc(i.variety) + '</span>']);

    // Questions, only where the data answers them.
    var qa = [];
    if (i.terms.length) qa.push([t.qVar.replace('%v', i.variety || ''), i.terms.join(en ? '. ' : '. ')]);
    var win = (window.NB_KB.windows || {});
    var when = ZONES.map(function (z) { var m = (win[z[0]] || {})[i.kbType]; return m && m.length ? z[en ? 2 : 1] + ': ' + ranges(m, t, L) : null; }).filter(Boolean);
    if (when.length) qa.push([t.qWhen, when.join(t.dot) + t.aWhenDraft]);
    var after = i.flower ? d.bloom : d.harvest;
    if (d.germ && after) qa.push([t.qTime.replace('%t', i.flower ? t.tBloom : t.tHarvest),
      t.aTime.replace('%g', rng(d.germ, t.days, t)).replace('%t', i.flower ? t.tBloom : t.tHarvest).replace('%b', rng(after, t.days, t))]);
    if (d.pot === true) qa.push([t.qPot, t.aPotYes]); else if (d.pot === false) qa.push([t.qPot, t.aPotNo]); else if (d.pot_l) qa.push([t.qPot, t.aPotL.replace('%n', d.pot_l)]);
    if (d.surface) qa.push([t.qLight, t.aLight]);
    var pr = pairs(p, C, lang);
    if (pr.length) qa.push([t.qPair, t.aPair.replace('%p', pr.map(function (x) { return '<a href="' + url(x) + '">' + esc(nm(x, en)) + '</a>'; }).join(t.and))]);

    var h = '<section class="nb-about" id="about"><h3>' + t.about + '</h3><div class="nb-pk"><span class="stamp">' + t.stamp + '</span>' +
      '<h4>' + esc(en ? nm(p, true) : i.common) + '</h4>' + (i.latin ? '<p class="nb-latin">' + esc(i.latin) + '</p>' : '') +
      (line ? '<p class="ln">' + line + '</p>' : '') +
      (rows.length ? '<table>' + rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'; }).join('') + '</table>' : '') +
      '</div>';
    if (qa.length) h += '<div class="nb-fq">' + qa.map(function (q, n) {
      return '<details' + (n === 0 ? ' open' : '') + '><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>';
    }).join('') + '</div>';
    h += '<p class="nb-src">' + t.src + '</p></section>';
    // FAQ schema for search engines and AI answers (plain-text answers).
    if (qa.length) {
      var ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa.map(function (q) {
        return { '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: String(q[1]).replace(/<[^>]+>/g, '') } };
      }) };
      h += '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, '\\u003c') + '</script>';
    }
    return h;
  }

  window.NabatakSeedInfo = { info: info, badge: badge, latinLine: latinLine, chips: chips, about: about, pairs: pairs };
})();
