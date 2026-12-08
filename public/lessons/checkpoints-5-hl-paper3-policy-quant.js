/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Model Behaviour',
      words: [
        ['HL Paper 3', '30% of HL Economics grade: two 30-mark quantitative policy case studies in 1h 45m'],
        ['Recommend command term', 'compulsory 10-mark question worth 20 of 60 Paper 3 marks'],
        ['Specific tax shift', 'substitute (P − t) for P in linear supply, never subtract t from c'],
        ['D-A-T-E-C blueprint', 'Decide, Anchor, Transmission, Evaluate and Complement for Band 9–10 policy answers'],
        ['Rounding precision', 'keep at least four significant figures mid-chain, then round final answers to 2 d.p.']
      ],
      qs: [
        { q: 'How many marks in IB Economics HL Paper 3 come from the two compulsory 10-mark Policy Recommendation questions?', o: ['10 out of 60 marks (17%)', '20 out of 60 marks (33%)', '30 out of 60 marks (50%)', '40 out of 60 marks (67%)'], a: 1, e: 'Each of the two 30-mark Paper 3 case studies ends with a 10-mark Recommend question, totalling 20 out of 60 marks (one-third of Paper 3).' },
        { q: 'A $4 specific indirect tax is imposed on supply Q_s = −10 + 5P. What is the correct post-tax supply equation?', o: ['Q_s’ = −14 + 5P', 'Q_s’ = −6 + 5P', 'Q_s’ = −30 + 5P', 'Q_s’ = −10 + 9P'], a: 2, e: 'Substitute (P − 4) for P: Q_s’ = −10 + 5(P − 4) = −30 + 5P. Subtracting 4 straight from c shifts quantity left, not price up.' }
      ]
    },
    microeq: {
      title: 'Micro I: linear markets, surplus & tax',
      words: [
        ['Vertical price intercept', 'price where Q equals zero: P_max = a/b for demand, P_min = −c/d for supply'],
        ['Trapezoid Producer Surplus', 'PS = ½(c + Q_e)P_e whenever linear supply has a positive Q-intercept (c > 0)'],
        ['Tax incidence ratio', 'consumer linear tax share is d/(b+d) and producer share is b/(b+d)'],
        ['Deadweight Welfare Loss', 'welfare triangle lost from under- or overproduction: ½ × wedge × ΔQ'],
        ['Per-unit subsidy shift', 'substitute (P + s) for P in supply: Q_s’ = (c + ds) + dP'],
        ['Ad valorem tax', 'percentage tax τ where producers keep P/(1 + τ), pivoting supply steeper']
      ],
      qs: [
        { q: 'Bottled iced tea has Q_d = 200 − 5P and Q_s = −40 + 3P (thousands/week). After an $8 specific tax, what are consumer price P_c, producer net price P_p, and deadweight loss?', o: ['P_c = $38, P_p = $30, DWL = $120 thousand', 'P_c = $33, P_p = $25, DWL = $60 thousand', 'P_c = $35, P_p = $27, DWL = $80 thousand', 'P_c = $33, P_p = $25, DWL = $120 thousand'], a: 1, e: 'Pre-tax: P_e = $30, Q_e = 50k. Q_s’ = −40 + 3(P − 8) = −64 + 3P → 8P_c = 264 → P_c = $33, P_p = $25, Q_t = 35k. DWL = ½ × $8 × (50 − 35) = $60 thousand.' },
        { q: 'When a linear supply curve Q_s = c + dP has a positive horizontal intercept (c > 0), what shape is Producer Surplus?', o: ['A triangle of area ½ × Q_e × P_e', 'A rectangle of area Q_e × P_e', 'A trapezoid of area ½ × (c + Q_e) × P_e', 'Zero because supply touches the Q-axis'], a: 2, e: 'If c > 0, supply meets the Q-axis at Q = c with P_min = 0, so Producer Surplus includes the base rectangle c × P_e and forms trapezoid ½(c + Q_e)P_e.' }
      ]
    },
    microfirm: {
      title: 'Micro II: elasticities & firm schedules',
      words: [
        ['PED magnitude', 'absolute value of %ΔQ_d divided by %ΔP; above 1 elastic, below 1 inelastic'],
        ['YED sign rule', 'keep sign: negative inferior, between 0 and 1 necessity, above 1 luxury'],
        ['Profit maximisation', 'output where MC equals MR, giving abnormal profit (AR − AC) × Q'],
        ['Revenue maximisation', 'output where MR equals zero (last positive MR on discrete firm schedules)'],
        ['Short-run shut-down', 'firm ceases production immediately if price falls below average variable cost (P < AVC)']
      ],
      qs: [
        { q: 'In the regional ferry schedule, at Q = 6 we have AR = $32, TR = $192, MR = $17, TC = $132, and MC = $17. What is the firm’s abnormal profit?', o: ['$26', '$48', '$60', '$192'], a: 2, e: 'At Q = 6 (MC = MR = $17), AC = $132 / 6 = $22. Abnormal profit = ($32 − $22) × 6 = $60, verified directly by TR − TC = $192 − $132 = $60.' },
        { q: 'Why does the ferry operator choose Q = 8 (TR = $208, MR = $5) rather than Q = 9 (TR = $207, MR = −$1) when maximising revenue?', o: ['Because Q = 8 is the last unit with positive MR before total revenue starts falling', 'Because marginal cost equals zero at Q = 8', 'Because abnormal profit is higher at Q = 8 than at Q = 6', 'Because average fixed cost is minimised at Q = 8'], a: 0, e: 'On discrete schedules, revenue maximisation occurs at the final output where MR > 0 before MR turns negative; at Q = 8, TR peaks at $208 (profit drops to $26).' }
      ]
    },
    macrogdp: {
      title: 'Macro I: Real GDP, CPI & progressive tax',
      words: [
        ['Real GDP formula', 'Nominal GDP divided by GDP Deflator multiplied by 100'],
        ['Weighted CPI', 'sum of each basket category weight multiplied by its price index'],
        ['Labour Force', 'employed plus unemployed actively seeking work, excluding discouraged workers'],
        ['Marginal Tax Rate (MTR)', 'tax rate applied to the next dollar earned inside the top bracket'],
        ['Average Tax Rate (ATR)', 'total income tax paid divided by gross income; strictly below MTR if progressive'],
        ['Regressive indirect tax', 'flat VAT or GST taking a higher income share from lower-income households']
      ],
      qs: [
        { q: 'Country A’s Nominal GDP rises 8.0% (index 108), GDP deflator climbs from 100 to 105, and population grows 2.0% (index 102). What is Real GDP per capita growth?', o: ['+8.00%', '+2.86%', '+1.00%', '+0.84%'], a: 3, e: 'Real GDP = (108 / 105) × 100 = 102.86 (+2.86%). Dividing by population index 102 gives (102.86 / 102) × 100 = 100.84, which is +0.84% real growth per person.' },
        { q: 'If a country’s CPI increases from 120 in Year 1 to 126 in Year 2, what is the annual inflation rate?', o: ['5.0%', '6.0%', '4.8%', '26.0%'], a: 0, e: 'Always divide by the starting CPI: [(126 − 120) / 120] × 100 = 5.0%. Subtracting raw index points (6%) is only valid when starting from base 100.' }
      ]
    },
    macromult: {
      title: 'Macro II: Keynesian multiplier & gaps',
      words: [
        ['Marginal Propensity to Withdraw', 'sum of all three circular-flow leakages: MPW = MPS + MPT + MPM'],
        ['Open-economy multiplier (k)', '1 divided by MPW, or 1 divided by (1 − MPC_d)'],
        ['Gap-closing fiscal injection', 'required government spending ΔG equals output gap (Y_f − Y_1) divided by k'],
        ['Domestic MPC (MPC_d)', 'fraction of each extra dollar re-spent on domestic goods rather than leaked'],
        ['Small open-economy leakage', 'high MPM in hubs like Singapore shrinks short-run fiscal multiplier to ~0.5–1.0']
      ],
      qs: [
        { q: 'Actual Real GDP is $420 bn, full-employment GDP is $480 bn, and MPS = 0.15, MPT = 0.15, MPM = 0.10. What initial ΔG closes the deflationary gap?', o: ['$15 billion', '$24 billion', '$30 billion', '$60 billion'], a: 1, e: 'Gap = $480 bn − $420 bn = $60 bn. MPW = 0.15 + 0.15 + 0.10 = 0.40, so k = 1 / 0.40 = 2.5. Required ΔG = $60 bn / 2.5 = $24 billion.' },
        { q: 'An open economy has total MPC = 0.80 including MPM = 0.20. What is the true spending multiplier k?', o: ['5.0', '4.0', '2.5', '1.25'], a: 2, e: 'Because total MPC includes spending on imports, domestic re-spending is MPC_d = 0.80 − 0.20 = 0.60, giving k = 1 / (1 − 0.60) = 2.5 (not 5.0).' }
      ]
    },
    globalq: {
      title: 'Global quant: trade, tariffs, forex & BoP',
      words: [
        ['Comparative advantage', 'specialising and exporting the good produced at the lower domestic opportunity cost'],
        ['Tariff welfare identity', 'CS Loss equals producer gain (a) + prod DWL (b) + revenue (c) + cons DWL (d)'],
        ['Unauctioned quota rent', 'area c captured by licence holders or foreign exporters rather than domestic government'],
        ['Asymmetric forex swing', 'quote-currency percentage change equals [(e_1 / e_2) − 1] × 100%, not −%Δbase'],
        ['Balance of Payments identity', 'Current Account + Capital Account + Financial Account + Net Errors & Omissions = 0'],
        ['Official reserve accumulation', 'adding foreign-exchange reserves enters the Financial Account as a minus (−) debit']
      ],
      qs: [
        { q: 'A $40 solar-panel tariff lifts domestic supply from Q_1 = 20k to Q_3 = 35k and cuts demand from Q_2 = 100k to Q_4 = 80k. What are tariff revenue (c) and total deadweight loss (b + d)?', o: ['Revenue = $1,800k; Total DWL = $700k', 'Revenue = $1,800k; Total DWL = $300k', 'Revenue = $1,100k; Total DWL = $700k', 'Revenue = $3,600k; Total DWL = $400k'], a: 0, e: 'Revenue c = (80 − 35) × $40 = $1,800k. Production DWL b = ½ × 15 × $40 = $300k and Consumption DWL d = ½ × 20 × $40 = $400k, totalling $700k.' },
        { q: 'The exchange rate moves from 1 USD = 1.35 SGD to 1 USD = 1.26 SGD. What are the exact percentage changes in USD and SGD (to 2 d.p.)?', o: ['USD −6.67%, SGD +6.67%', 'USD −7.14%, SGD +6.67%', 'USD −6.67%, SGD +7.14%', 'USD +6.67%, SGD −7.14%'], a: 2, e: 'USD changes by [(1.26 − 1.35) / 1.35] × 100 = −6.67%. Inverting for SGD gives [(1.35 / 1.26) − 1] × 100 = +7.14% (asymmetric!).' }
      ]
    },
    policy: {
      title: '10-mark policy: D-A-T-E-C blueprint',
      words: [
        ['Decide decisively (D)', 'commit upfront to ONE primary policy rather than listing several generic options'],
        ['Anchor in data (A)', 'weave 3–4 stimulus figures and your own part (a) calculations into the rationale'],
        ['Transmission mechanism (T)', 'trace step-by-step causal chain with exact AD/AS, LRAS, or market curve shifts'],
        ['SLAP evaluation (E)', 'evaluate Stakeholders, Lags (SR vs LR), Assumptions/elasticities, and Priorities/constraints'],
        ['Complementary policy (C)', 'add ONE targeted mitigator fixing your primary policy’s biggest limitation (Tinbergen Principle)']
      ],
      qs: [
        { q: 'Why did Valoria’s Candidate A stall in Band 3–4 on the 10-mark Paper 3 Policy Recommendation?', o: ['Because they forgot to bring external Paper 1 real-world case studies', 'Because they wrote a generic shopping list of five policies with zero stimulus numbers', 'Because they committed to a single primary policy paired with one complementary mitigator', 'Because they cited their own multiplier calculation from part (a)'], a: 1, e: 'IB Paper 3 explicitly caps unfocused shopping lists in Band 3–4, and forbids external anecdotes — Band 9–10 requires ONE decisive policy anchored in stimulus data and your own calculations.' },
        { q: 'In Meridia’s stimulus (base interest rate 0.5%, low business confidence, debt-to-GDP 38%, k = 2.5, $15 bn gap), why does targeted $6 bn fiscal capital spending beat expansionary monetary policy?', o: ['Because 0.5% interest rates near the zero lower bound stall monetary transmission amid weak confidence', 'Because fiscal stimulus has zero implementation lag and zero import leakage', 'Because Meridia’s debt-to-GDP ratio of 38% is dangerously unsustainable', 'Because cutting interest rates shifts LRAS immediately to the left'], a: 0, e: 'At a 0.5% base rate with weak business confidence (liquidity-trap conditions), monetary easing struggles to spur investment, whereas $6 bn × 2.5 = $15 bn uses Meridia’s low 38% debt headroom directly.' }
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
