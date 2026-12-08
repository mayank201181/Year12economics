/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Terms of Trade-Off',
      words: [
        ['Comparative advantage [HL]', 'ability to produce a good at a lower opportunity cost than another country'],
        ['Common External Tariff (CET)', 'unified external tariff charged by Customs Union members against all non-members'],
        ['Domestic production subsidy', 'per-unit payment to local firms keeping domestic consumer price pinned at P_w'],
        ['Quota rent', 'windfall revenue on limited imports captured by licence holders unless auctioned']
      ],
      qs: [
        { q: 'Which feature strictly separates a Customs Union from a Free Trade Area (FTA)?', o: ['Eliminating tariffs between member states', 'Adopting a Common External Tariff (CET) against non-members', 'Introducing a single shared currency and central bank', 'Allowing free cross-border movement of labour and capital'], a: 1, e: 'Both FTAs and Customs Unions abolish internal tariffs, but only a Customs Union (like Mercosur or SACU) adds a Common External Tariff (CET); FTAs keep independent external tariffs and rules of origin.' },
        { q: 'In a small importing economy, what happens to the domestic consumer price under a domestic production subsidy?', o: ['It falls below the world price P_w by the full subsidy amount', 'It rises above the world price P_w exactly like an import tariff', 'It stays pinned at the world price P_w, leaving consumer surplus unchanged', 'It rises to the domestic autarky equilibrium price'], a: 2, e: 'Because tariff-free imports remain freely available at P_w, consumers still pay P_w (zero consumption DWL) while domestic producers receive P_w + s.' }
      ]
    },
    trade: {
      title: '4.1 Free trade & HL comparative advantage',
      words: [
        ['Economies of scale', 'falling long-run average costs as firms expand output for larger global markets'],
        ['Absolute advantage [HL]', 'producing more of a good than another country using identical resources'],
        ['Comparative advantage [HL]', 'producing a good at a lower opportunity cost than another trading partner'],
        ['Terms of Trade (ToT) [HL]', 'international exchange ratio of one good for another between trading partners'],
        ['Dynamic comparative advantage', 'building new competitive strengths over time through education, R&D, and infrastructure']
      ],
      qs: [
        { q: '[HL] With identical resources, Country X makes max 160 laptops or 80 drones, while Country Y makes max 60 laptops or 60 drones. Who has comparative advantage in drones, and what Terms of Trade benefit both?', o: ['Country X (2 laptops/drone); ToT above 2 laptops per drone', 'Country Y (1 laptop/drone); any ToT strictly between 1 and 2 laptops per drone', 'Neither country, because Country X has absolute advantage in both goods', 'Country X in both goods, because 160 > 60 and 80 > 60'], a: 1, e: 'Using Other Over This: OC of 1 drone is 160 ÷ 80 = 2 laptops in Country X and 60 ÷ 60 = 1 laptop in Country Y. Country Y has the lower OC (1 < 2), and any ToT strictly inside 1 < P < 2 pushes both outside their PPCs.' },
        { q: '[HL] When two countries have parallel linear Production Possibilities Curves (identical slopes), what does comparative advantage theory predict?', o: ['Both nations double consumption by specialising 100% in opposite goods', 'The larger nation captures all gains from trade while the smaller loses', 'There are zero mutually beneficial comparative-advantage gains from trade', 'Both nations must adopt a Monetary Union before trading'], a: 2, e: 'Parallel linear PPCs mean identical opportunity costs in both countries, leaving no gap between domestic OCs for mutually beneficial Terms of Trade.' }
      ]
    },
    tariffs: {
      title: '4.2 Import tariffs & HL welfare geometry',
      words: [
        ['Specific tariff', 'fixed tax levied per unit of an imported good, shifting S_world up'],
        ['Government tariff revenue', 'post-tariff import volume (Q₄ − Q₃) multiplied by the specific tariff t'],
        ['Production inefficiency DWL [HL]', 'triangle ½(Q₃ − Q₁) × t from higher-cost domestic output replacing cheaper imports'],
        ['Consumption inefficiency DWL [HL]', 'triangle ½(Q₂ − Q₄) × t from consumers priced out above world price P_w'],
        ['Consumer surplus loss [HL]', 'total welfare loss to domestic buyers equal to PS Gain + Revenue + 2 DWL']
      ],
      qs: [
        { q: '[HL] In a small steel market (P_w = $400/t, Q₁ = 20k, Q₂ = 100k), a $100/t specific tariff lifts price to $500/t (Q₃ = 40k, Q₄ = 80k). Calculate government tariff revenue and total deadweight welfare loss.', o: ['Revenue = $4 million; Total DWL = $2 million', 'Revenue = $8 million; Total DWL = $4 million', 'Revenue = $4 million; Total DWL = $4 million', 'Revenue = $3 million; Total DWL = $1 million'], a: 0, e: 'Post-tariff imports = 80,000 − 40,000 = 40,000 tonnes → Revenue = 40,000 × $100 = $4m. Production DWL = ½(20k)($100) = $1m and Consumption DWL = ½(20k)($100) = $1m → Total DWL = $2m.' },
        { q: '[HL] In that same steel market, if the government halves the tariff from $100/t to $50/t (so Q₃ = 30k and Q₄ = 90k), what happens to total deadweight welfare loss?', o: ['It stays constant at $2.0 million', 'It halves from $2.0 million to $1.0 million', 'It drops to one-quarter: $0.5 million (because DWL is proportional to t²)', 'It drops to zero immediately'], a: 2, e: 'DWL₁ = ½(10,000)($50) = $0.25m and DWL₂ = ½(10,000)($50) = $0.25m, totalling $0.5m — one-quarter of $2m because both triangle base and height halve.' }
      ]
    },
    quotsub: {
      title: '4.2 Quotas, subsidies & admin barriers',
      words: [
        ['Import quota', 'legal physical limit on the volume of a good imported each period'],
        ['Quota rent [HL]', 'windfall rectangle (Q₄ − Q₃)(P_q − P_w) captured by domestic or foreign licence holders'],
        ['Domestic production subsidy', 'per-unit payment shifting S_dom right while keeping consumer price pinned at P_w'],
        ['Subsidy government expenditure [HL]', 'total taxpayer cost Q₃ × s paid across every domestically produced unit'],
        ['Administrative barriers', 'red tape, customs delays, safety or environmental rules restricting imports without tariff revenue']
      ],
      qs: [
        { q: '[HL] Instead of a $100/t tariff, the government pays steelmakers a $100/t domestic production subsidy (Q₁ = 20k → Q₃ = 40k, P_w = $400, Q₂ = 100k). Calculate government subsidy expenditure and total DWL.', o: ['Expenditure = $2 million; Total DWL = $2 million', 'Expenditure = $4 million; Total DWL = $1 million (production DWL only)', 'Expenditure = $4 million; Total DWL = $2 million (production + consumption)', 'Expenditure = $3 million; Total DWL = $0'], a: 1, e: 'Subsidy expenditure is paid on ALL 40,000 post-subsidy domestic units (40,000 × $100 = $4m). Consumers still pay $400 so consumption DWL = $0, leaving only production DWL = ½(20k)($100) = $1m.' },
        { q: 'Why can an import quota cause a larger domestic welfare loss than an equivalent tariff raising price to the exact same level?', o: ['Because quotas always reduce consumer prices below P_w', 'Because quotas completely eliminate domestic producer surplus', 'Because quota rents leak abroad if import licences are handed free to foreign exporters', 'Because quotas double the size of the consumption deadweight loss triangle'], a: 2, e: 'Under a tariff the middle rectangle stays inside the home country as government revenue; under a quota it becomes quota rent that leaks abroad if foreign exporters hold free licences.' }
      ]
    },
    protect: {
      title: '4.3 Evaluating trade protectionism',
      words: [
        ['Infant industry argument', 'temporary protection allowing emerging domestic industries to gain economies of scale down LRAC'],
        ['Dumping', 'exporting goods below production cost or home-market price, permitting WTO anti-dumping duties'],
        ['Disguised protectionism', 'using strict health, safety, or environmental standards primarily to block foreign rivals'],
        ['Cost-push input inflation', 'tariffs on intermediate inputs like steel shifting domestic SRAS left and hurting exports'],
        ['Concentrated benefits vs dispersed costs', 'political-economy bias where few protected firms lobby harder than millions of consumers']
      ],
      qs: [
        { q: 'A 25% steel tariff saves 4,000 domestic mill jobs while raising steel prices by $180/tonne across 500,000 tonnes bought annually by local car and appliance makers. What is the extra annual input cost per saved steel job?', o: ['$18,000 per job per year', '$90,000 per job per year', '$22,500 per job per year', '$4,500 per job per year'], a: 2, e: 'Extra downstream steel cost = 500,000 × $180 = $90,000,000 per year. Dividing by 4,000 saved steel jobs yields $22,500 per job per year in extra steel costs alone.' },
        { q: 'Which pairing accurately evaluates the Infant Industry Argument using a real-world example from the syllabus?', o: ['South Korea temporarily supported POSCO, Hyundai, and Samsung tied to export targets, though governments often fail to pick winners and create perpetual infants', 'South Korea maintained permanent 100% tariffs forever so domestic firms never needed economies of scale', 'The Infant Industry Argument proves blanket permanent tariffs always maximise global efficiency', 'Infant industry tariffs never raise prices for domestic consumers in the short run'], a: 0, e: 'South Korea built dynamic comparative advantage by phasing out export-linked support once LRAC fell below P_w, whereas poorly designed protection breeds entrenched lobbying and permanent inefficiency.' }
      ]
    },
    integ: {
      title: '4.4 Integration ladder & monetary union',
      words: [
        ['Preferential Trade Area (PTA)', 'first integration stage lowering tariffs on selected goods with independent external policies'],
        ['Free Trade Area (FTA)', 'zero internal tariffs between members while keeping separate external tariffs and rules of origin'],
        ['Customs Union', 'Free Trade Area plus a Common External Tariff (CET) and joint external deals'],
        ['Common Market', 'Customs Union plus free movement of labour and capital and harmonised regulations'],
        ['Monetary Union', 'Common Market plus a single shared currency and single common central bank'],
        ['Asymmetric shock', 'economic disturbance hitting member nations differently under one shared central-bank interest rate']
      ],
      qs: [
        { q: 'Which ascending sequence accurately lists all five cumulative stages of economic integration?', o: ['FTA → PTA → Common Market → Customs Union → Monetary Union', 'PTA → Customs Union → FTA → Monetary Union → Common Market', 'PTA → FTA → Customs Union → Common Market → Monetary Union', 'Customs Union → PTA → FTA → Common Market → Monetary Union'], a: 2, e: 'Remember P-F-C-C-M (Prefer Free Customs, Common Money): PTA → FTA → Customs Union (+CET) → Common Market (+labour & capital) → Monetary Union (+single currency & central bank).' },
        { q: 'During the 2010–2015 Eurozone crisis, why did Greece and Spain struggle to recover while Germany boomed?', o: ['Eurozone membership prevented Greece and Spain from trading tariff-free with Germany', 'Monetary Union members surrendered independent interest rates and national currency depreciation under one ECB rate', 'The Common External Tariff barred Greece from exporting services inside the EU', 'The ECB forced Germany to abandon the euro in 2012'], a: 1, e: 'In a Monetary Union facing an asymmetric shock without a unified fiscal union, struggling countries cannot cut domestic interest rates or devalue their currency, leaving painful austerity and wage deflation.' }
      ]
    },
    tcwto: {
      title: '4.4 HL trade diversion & the WTO',
      words: [
        ['Trade creation [HL]', 'welfare gain replacing higher-cost domestic output with lower-cost imports from a bloc partner'],
        ['Trade diversion [HL]', 'welfare loss switching imports from a lower-cost non-member to a higher-cost bloc partner'],
        ['Most-Favoured-Nation (MFN)', 'WTO non-discrimination principle extending tariff concessions equally across all member countries'],
        ['Doha Development Round', 'multilateral WTO negotiation round stalled by consensus deadlock over agricultural subsidies'],
        ['WTO Appellate Body paralysis', 'loss of dispute-appeals quorum since December 2019 due to blocked judicial appointments']
      ],
      qs: [
        { q: '[HL] Country A imposes a $20/pair shoe tariff. Costs are Domestic $65, Country B $50, Country C $40. Country A forms a Customs Union with B (0% on B, $20 CET kept on C). What occurs and what is the net national welfare change per pair?', o: ['Trade creation; net gain of +$10 per pair', 'Trade diversion; net national welfare loss of −$10 per pair', 'Trade diversion; net gain of +$10 per pair because consumers pay $50 instead of $60', 'Trade creation; net loss of −$20 per pair'], a: 1, e: 'Imports switch from efficient Country C ($40 cost, $60 with tariff) to costlier partner B ($50 duty-free): Trade Diversion! Consumers save +$10, but government loses −$20 tariff revenue → net loss of −$10 per pair.' },
        { q: 'Which statement provides a balanced IB evaluation of the World Trade Organization (WTO)?', o: ['The WTO has completely eliminated all agricultural subsidies and regional FTAs worldwide', 'The WTO has zero influence because every country ignores multilateral tariff rules', 'The WTO delivered major historical tariff cuts and predictable MFN rules, yet faces Doha Round deadlock and Appellate Body paralysis since 2019', 'The WTO sets one single global currency and interest rate for all 160+ member economies'], a: 2, e: 'Top-band IB evaluation balances the WTO’s historic tariff reductions and rules-based stability for small economies against consensus stalemate, agricultural asymmetries, and blocked Appellate Body appointments.' }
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
