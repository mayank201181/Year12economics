/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'No Economy Is an Island',
      words: [
        ['Forex diagram axes', 'vertical Exchange Rate (Foreign per Domestic) and horizontal Quantity of Domestic Currency'],
        ['Depreciation vs devaluation', 'depreciation is a floating market fall; devaluation is an official fixed-peg reset'],
        ['Balance of Payments identity', 'Current plus Capital plus Financial Account plus Errors always sums to zero'],
        ['Remittances', 'migrant transfers recorded under Secondary Income in the Current Account'],
        ['GII and MPI direction', 'both measure deprivation or inequality, so lower values closer to zero are better']
      ],
      qs: [
        { q: 'On an IB forex diagram for the Singapore Dollar (SGD) against the US Dollar (USD), how must both axes be labelled?', o: ['Vertical Price (P) and horizontal Quantity (Q)', 'Vertical Exchange Rate (USD per SGD) and horizontal Quantity of SGD', 'Vertical Exchange Rate (SGD per USD) and horizontal Quantity of SGD', 'Vertical Real GDP (Y) and horizontal Quantity of USD'], a: 1, e: 'Always match the horizontal currency (Quantity of SGD) to the vertical price of 1 unit of that currency (USD per SGD), never generic P and Q.' },
        { q: 'Which statement accurately applies IB Unit 4B terminology?', o: ['A floating currency that drops in value has been officially devalued', 'A persistent Current Account deficit means the overall Balance of Payments cannot equal zero', 'Migrant remittances belong in Secondary Income, and lower GII or MPI means better development', 'A higher Gender Inequality Index (GII) indicates stronger equality for women'], a: 2, e: 'Floating currencies depreciate (not devalue), BoP always sums to zero, remittances are Secondary Income, and GII/MPI improve toward 0.' }
      ]
    },
    forex: {
      title: '4.5 Floating, fixed & managed rates',
      words: [
        ['Floating exchange rate', 'currency value set solely by market demand and supply with zero intervention'],
        ['Appreciation vs revaluation', 'appreciation is a floating market rise; revaluation is an official fixed-peg increase'],
        ['Hot money flows', 'short-term financial capital attracted by higher domestic interest rates, lifting currency demand'],
        ['Managed float (MAS S$NEER)', 'currency fluctuates inside a central-bank trade-weighted policy band with periodic intervention'],
        ['T-I-I-F-S shifters', 'Trade, relative Inflation, relative Interest rates, FDI or remittances, and Speculation']
      ],
      qs: [
        { q: 'In January, 1 USD = 1.40 SGD; by December, 1 USD = 1.33 SGD. What does a SGD 2,660 laptop cost in USD in December, and what happened to the USD?', o: ['2,000 USD; the USD depreciated by 5%', '1,900 USD; the USD appreciated by 5%', '2,000 USD; the USD appreciated by 5.26%', '3,538 USD; the USD devalued by 7%'], a: 0, e: '2,660 ÷ 1.33 = 2,000 USD. USD % change = ((1.33 − 1.40) ÷ 1.40) × 100 = −5% (a 5% depreciation against the SGD).' },
        { q: 'Country Z pegs its Zeta at 2.00 USD, but free-market equilibrium falls to 1.80 USD. How can its central bank defend the 2.00 USD peg?', o: ['Sell Zetas on the forex market and cut domestic interest rates', 'Buy Zetas using foreign exchange reserves or raise domestic interest rates', 'Shift the Supply of Zetas right while banning all exports', 'Let the Zeta float freely without intervention'], a: 1, e: 'At 2.00 USD there is excess supply of Zetas; buying Zetas with finite USD reserves or raising interest rates restores demand, though risking reserve depletion or recession.' }
      ]
    },
    bop: {
      title: '4.6 Balance of Payments & deficits',
      words: [
        ['Current Account (G-S-P-S)', 'Trade in Goods, Trade in Services, Net Primary Income, and Net Secondary Income'],
        ['Primary vs Secondary Income', 'factor rewards like MNC profits and interest versus one-way transfers like remittances'],
        ['Financial Account (FA)', 'cross-border asset ownership: FDI (at least 10% stake), portfolio investment, and reserves'],
        ['Expenditure-switching policy', 'redirects demand from imports to domestic goods via depreciation or trade protection'],
        ['Expenditure-reducing policy', 'contractionary fiscal or monetary policy cutting AD and income to lower import spending'],
        ['Supply-side policy', 'education, infrastructure, R&D and deregulation lowering unit costs and shifting LRAS right']
      ],
      qs: [
        { q: 'Country K records Trade in Goods = −$55 bn, Services = +$23 bn, Net Primary = −$18 bn, Net Secondary = +$12 bn, Capital Account = +$3 bn, Net FDI = +$22 bn, Net Portfolio = +$19 bn (Errors = 0). Find CA, FA, and Reserve Assets.', o: ['CA = −$38 bn; FA = +$35 bn; Reserve Assets = −$6 bn', 'CA = −$38 bn; FA = +$38 bn; Reserve Assets = +$6 bn', 'CA = −$26 bn; FA = +$23 bn; Reserve Assets = −$18 bn', 'CA = −$38 bn; FA = −$35 bn; Reserve Assets = +$6 bn'], a: 0, e: 'CA = −55 + 23 − 18 + 12 = −$38 bn. Since −38 + 3 + FA = 0, FA = +$35 bn. Then 22 + 19 + Reserves = 35 → Reserve Assets = −$6 bn (accumulating reserves is a debit).' },
        { q: 'What is a key macroeconomic trade-off of using contractionary monetary policy (higher interest rates) as an expenditure-reducing cure for a Current Account deficit?', o: ['It triggers instant hyperinflation and permanently expands national output', 'It causes recession and cyclical unemployment, while hot-money inflows appreciate the currency', 'It automatically violates WTO tariff rules and triggers foreign quotas', 'It lowers the Marginal Propensity to Import to zero without affecting AD'], a: 1, e: 'Higher interest rates cut AD and cause cyclical unemployment, while simultaneously attracting hot money that appreciates the currency and undermines export competitiveness.' }
      ]
    },
    jcurve: {
      title: '4.6 [HL] Marshall–Lerner & J-Curve',
      words: [
        ['Marshall–Lerner condition [HL]', 'depreciation improves the trade balance only if |PED_X| + |PED_M| exceeds 1'],
        ['Price vs volume effect [HL]', 'pricier remaining imports raising M versus shifting export and import quantities'],
        ['J-Curve effect [HL]', 'trade balance dips deeper into short-run deficit before climbing into long-run surplus'],
        ['Short-run rigidity [HL]', 'locked trade contracts and slow buyer switching keep combined elasticities below 1'],
        ['Primary-commodity trap [HL]', 'inelastic raw exports and essential imports keep combined elasticities below 1 long run']
      ],
      qs: [
        { q: '[HL] After a 12% depreciation, Country M has 6-month PED_X = −0.35 and PED_M = −0.40, shifting by 18 months to PED_X = −0.80 and PED_M = −0.65. What happens to its Current Account?', o: ['Improves immediately because both elasticities are negative', 'Worsens at 6 months (0.75 < 1) then improves at 18 months (1.45 > 1), tracing a J-curve', 'Stays unchanged in both periods because the currency only fell 12%', 'Worsens permanently because −0.80 + (−0.65) = −1.45 is below 1'], a: 1, e: 'Take absolute values! Short run: 0.35 + 0.40 = 0.75 < 1 (worsens). Long run: 0.80 + 0.65 = 1.45 > 1 (improves) — classic J-curve.' },
        { q: '[HL] Why does a country’s Current Account balance typically dip downward immediately after currency depreciation?', o: ['Export contracts cancel instantly and foreign demand drops to zero', 'Existing contracts and slow buyer switching make |PED_X| + |PED_M| < 1 so higher import prices dominate', 'Central banks automatically buy extra imports during the first six months', 'Domestic wages triple overnight before import prices change'], a: 1, e: 'In the short run, locked contracts and slow habit/supplier adjustment keep volumes sticky while import unit prices jump instantly in domestic currency.' }
      ]
    },
    devind: {
      title: '4.7–4.8 Growth, HDI, IHDI, GII & MPI',
      words: [
        ['Economic growth vs development', 'quantitative rise in Real GDP versus multidimensional improvements in human well-being and sustainability'],
        ['Purchasing Power Parity (PPP)', 'adjusts income for lower local prices of non-traded goods like rent and haircuts'],
        ['Human Development Index (HDI)', '0 to 1 (higher better) combining life expectancy, schooling, and GNI per capita PPP'],
        ['Inequality-Adjusted HDI (IHDI)', 'discounts HDI for inequality; percentage loss equals ((HDI − IHDI) ÷ HDI) × 100'],
        ['GII and MPI', '0 to 1 (LOWER better) measuring gender barriers and overlapping household poverty deprivations'],
        ['Happy Planet Index (HPI)', 'higher-is-better index dividing well-being, life expectancy and equity by ecological footprint']
      ],
      qs: [
        { q: 'Country A has HDI = 0.750, IHDI = 0.540, and GII = 0.490; Country B has HDI = 0.740, IHDI = 0.666, and GII = 0.210. Which evaluation is strictly accurate?', o: ['Country A is more inclusive because its raw HDI and GII are both higher', 'Country A loses 28% of HDI to inequality vs 10% in Country B, and Country B has far better gender equality', 'Country B loses 28% to inequality because its GII is lower than Country A', 'Both countries have identical inclusive development because their raw HDIs are close'], a: 1, e: 'Country A loss = ((0.750 − 0.540) ÷ 0.750) × 100 = 28%; Country B loss = ((0.740 − 0.666) ÷ 0.740) × 100 = 10%, plus much lower GII (0.210 vs 0.490).' },
        { q: 'Why is Equatorial Guinea’s GNI per capita above $18,000 (PPP) contrasted with Costa Rica’s higher life expectancy and renewable power?', o: ['To show that PPP exchange rates make oil exports worthless', 'To prove high average income alone does not guarantee broad health, literacy, equity, or sustainability', 'To prove that economic development never requires any tax base or GDP growth', 'To show that GNI per capita is identical to the Multidimensional Poverty Index'], a: 1, e: 'High oil-driven income per capita can coexist with ~60-year life expectancy and poor clean water — proving economic growth is not identical to multidimensional development.' }
      ]
    },
    barriers: {
      title: '4.9 Poverty cycle & barriers',
      words: [
        ['Poverty cycle', 'low income causes low savings, low investment, low productivity, and persistently low income'],
        ['Primary-product dependence', 'inelastic commodity PED and PES cause price volatility plus deteriorating Terms of Trade'],
        ['Terms of Trade (ToT)', 'ratio of export price index to import price index times 100 (Prebisch–Singer decline)'],
        ['Debt-Service Ratio (DSR)', 'annual external debt repayments as a percentage of annual export earnings'],
        ['Property rights', 'secure land titles and enforceable contracts enabling formal loan collateral and investment'],
        ['Gender inequality barrier', 'blocking women from schooling, land and credit wastes half a nation’s human capital']
      ],
      qs: [
        { q: 'How does reliance on a single primary commodity like copper or cocoa create severe price volatility and long-run Terms of Trade deterioration?', o: ['High PED and PES stabilise prices while high YED boosts export prices faster than machinery', 'Inelastic PED and PES amplify price swings, while low YED (0 < YED < 1) lags manufactured import prices', 'Primary commodities are excluded from the Current Account and Terms of Trade index', 'Inelastic demand guarantees rising real export earnings every year'], a: 1, e: 'Inelastic PED (<1) and PES (<1) produce violent revenue swings from small shocks, while low YED drives Prebisch–Singer long-run Terms of Trade deterioration.' },
        { q: 'How did Botswana escape the natural-resource curse after 1966 despite relying heavily on diamond exports?', o: ['By banning all foreign trade and abandoning property rights', 'By pairing diamond revenues with strong property rights, anti-corruption courts, the Pula Fund, and health/education spending', 'By borrowing heavily in foreign currency to fund consumption subsidies only', 'By keeping its entire workforce inside the untaxed informal economy'], a: 1, e: 'Strong institutions, secure property rights, anti-corruption oversight, a sovereign fiscal buffer (Pula Fund), and public human-capital outlays broke the resource curse.' }
      ]
    },
    strat: {
      title: '4.10 Trade, FDI, aid & institutions',
      words: [
        ['ISI vs Export Promotion', 'tariff-protected domestic substitution versus outward comparative-advantage exports capturing global scale'],
        ['Tied bilateral aid', 'donor-linked aid requiring overpriced donor purchases, slashing real world-market purchasing power'],
        ['Microfinance & mobile banking', 'collateral-free microloans (Grameen Bank) and phone banking (Kenya M-Pesa) boosting inclusion'],
        ['World Bank (IBRD & IDA)', 'multilateral institution funding long-term economic development, infrastructure, and poverty reduction'],
        ['IMF & conditionality', 'provides short-term BoP crisis loans often tied to austerity cuts that risk deeper slumps'],
        ['Institutional synergy', 'pairing market incentives and openness with strong institutions, property rights, and merit goods']
      ],
      qs: [
        { q: 'A developing country receives $400 million in bilateral tied aid where mandated donor goods cost 25% more than world-market prices. What is the real equivalent value?', o: ['$300 million', '$320 million', '$375 million', '$500 million'], a: 1, e: 'Real value = $400 m ÷ 1.25 = $320 million — showing how a 25% donor price markup erodes 20% of the aid package’s real purchasing power.' },
        { q: 'Which pairing accurately distinguishes the primary mandates of the World Bank and the IMF?', o: ['World Bank = emergency BoP liquidity loans; IMF = building rural clinics and power grids', 'World Bank = long-term development and poverty reduction; IMF = short-term BoP and macro crisis stability', 'Both exclusively distribute bilateral tied aid to multinational corporations', 'World Bank regulates floating exchange rates while IMF funds microfinance banks only'], a: 1, e: 'The World Bank targets long-term development and poverty reduction (infrastructure, education, health), whereas the IMF focuses on short-term BoP/currency stability.' }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
