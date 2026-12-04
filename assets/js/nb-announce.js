/*
 * Seasonal announcement bar: three short messages that change with the date.
 *   1. A greeting: New Year (15 Dec – 31 Jan), else the Saudi season or star season.
 *   2. The crops in sowing season in most regions (4+ of 6 climate zones) this month, read from
 *      window.NB_KB (DRAFT windows) and limited to crops the store stocks.
 *   3. Delivery promise.
 * Returns plain strings; the host page decides how to show them. ?date=2027-04-10 previews a month.
 */
(function () {
  'use strict';
  // Order = which crops to name first when several are in season.
  var PRI = ['lettuce', 'carrot', 'onion', 'cabbage', 'cauliflower', 'broccoli', 'radish', 'spinach', 'peas', 'coriander',
    'tomato', 'cucumber', 'pepper', 'eggplant', 'zucchini', 'okra', 'molokhia', 'lobia', 'melon', 'watermelon', 'corn', 'beans'];
  var EN = { lettuce: 'lettuce', carrot: 'carrots', onion: 'onions', cabbage: 'cabbage', cauliflower: 'cauliflower', broccoli: 'broccoli',
    radish: 'radish', spinach: 'spinach', peas: 'peas', coriander: 'coriander', tomato: 'tomatoes', cucumber: 'cucumbers', pepper: 'peppers',
    eggplant: 'eggplant', zucchini: 'zucchini', okra: 'okra', molokhia: 'molokhia', lobia: 'cowpeas', melon: 'melons', watermelon: 'watermelons',
    corn: 'sweet corn', beans: 'beans' };
  var T = {
    ar: {
      year: '🌱 %y… عام جديد وخيرك يزيد',
      greet: { wasm: '🌧️ موسم الوسم… أحلى وقت للزراعة', suhail: '🌙 طلع سهيل… وبدأ موسم الزراعة', spring: '🌱 أهلًا بالربيع… موسم الزراعة الصيفية',
        summer: '☀️ صيف نباتك… ازرع اللي يحب الحر', winter: '❄️ شتاء نباتك… قصير وأخضر', autumn: '🍂 الخريف… بداية موسم الزراعة', qaydh: '🌴 عزّ القيظ… وقت تجهيز الأرض' },
      cropLine: '%e موسم %c في أغلب المناطق',
      rest: '🪴 القيظ: جهّز تربتك الآن، وموسم الزراعة يبدأ مع سهيل',
      ship: '🚚 توصيل لكل مناطق المملكة خلال أسبوع',
      and: ' و', al: 'ال'
    },
    en: {
      year: '🌱 %y: a new year, a growing harvest',
      greet: { wasm: '🌧️ Al-Wasm season: the best time to sow', suhail: '🌙 Suhail has risen: sowing season begins', spring: '🌱 Spring is here: summer-crop season',
        summer: '☀️ Summer: grow what loves the heat', winter: '❄️ Winter: short and green', autumn: '🍂 Autumn: sowing season starts', qaydh: '🌴 Peak summer: time to prepare the soil' },
      cropLine: '%e In season in most regions: %c',
      rest: '🪴 Peak heat: prepare your soil now, sowing starts with Suhail',
      ship: '🚚 Delivery across Saudi Arabia within a week',
      and: ' and ', al: ''
    }
  };
  // Emoji follows the crops named: leafy winter crops, summer fruiting crops, heat-lovers.
  var ICON = { cool: '🥬', warm: '🍅', hot: '🌿' };
  function season(m) { return m === 12 || m <= 2 ? 'winter' : m <= 5 ? 'spring' : m <= 8 ? 'summer' : 'autumn'; }
  function inRange(m, d, a, b) { var v = m * 100 + d; return a <= b ? v >= a && v <= b : v >= a || v <= b; }

  function messages(lang, date, catalogue) {
    var L = lang === 'en' ? 'en' : 'ar', t = T[L], kb = window.NB_KB;
    var m = date.getMonth() + 1, d = date.getDate(), s = season(m), out = [];
    // Same calendar as the homepage banner: New Year 15 Dec–15 Jan, winter 16 Jan–10 Feb, spring sowing to 31 Mar,
    // summer Apr–Jun, Al-Qaydh Jul–Aug, Suhail Sep–15 Oct, Al-Wasm 16 Oct–14 Dec.
    var md = m * 100 + d;
    if (md >= 1215 || md <= 115) out.push(t.year.replace('%y', m === 12 ? date.getFullYear() + 1 : date.getFullYear()));
    else if (md <= 210) out.push(t.greet.winter);
    else if (md <= 331) out.push(t.greet.spring);
    else if (md <= 630) out.push(t.greet.summer);
    else if (md <= 831) out.push(t.greet.qaydh);
    else if (md <= 1015) out.push(t.greet.suhail);
    else out.push(t.greet.wasm);
    var open = [], firstType = null;
    if (kb) {
      var zones = Object.keys(kb.windows).filter(function (z) { return z.charAt(0) !== '_'; });
      PRI.forEach(function (id) {
        var c = kb.crops.filter(function (x) { return x.id === id; })[0];
        if (!c || open.length >= 3) return;
        var stocked = !catalogue || catalogue.some(function (p) { return p.in_stock !== false && c.kw.some(function (k) { return String(p.name).indexOf(k) >= 0; }); });
        var n = zones.filter(function (z) { return (kb.windows[z][c.type] || []).indexOf(m) >= 0; }).length;
        if (stocked && n >= 4) { if (!open.length) firstType = c.type; open.push(L === 'en' ? EN[id] : t.al + c.ar); }
      });
    }
    if (open.length) {
      var list = L === 'en' ? (open.length === 1 ? open[0] : open.slice(0, -1).join(', ') + t.and + open[open.length - 1]) : open.join(t.and);
      out.push(t.cropLine.replace('%e', ICON[firstType] || '🌱').replace('%c', list));
    } else out.push(t.rest);
    out.push(t.ship);
    return out;
  }

  // Shows one message at a time, fading every few seconds (no motion if the visitor prefers reduced motion).
  function mount(el, lang, date, catalogue) {
    var msgs = messages(lang, date, catalogue), i = 0;
    el.innerHTML = '<span class="nb-ann" aria-live="polite">' + msgs[0] + '</span>';
    el.title = msgs.join(' | ');
    var span = el.firstChild, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    setInterval(function () {
      i = (i + 1) % msgs.length;
      if (still) { span.textContent = msgs[i]; return; }
      span.style.opacity = 0;
      setTimeout(function () { span.textContent = msgs[i]; span.style.opacity = 1; }, 350);
    }, 4500);
    return msgs;
  }

  window.NabatakAnnounce = { messages: messages, mount: mount };
})();
