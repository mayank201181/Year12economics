/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Mind the Output Gap',
      words: [
        ['Macro AD/AS axes', 'vertical Average Price Level (PL) and horizontal Real GDP (Y), never P and Q'],
        ['Transfer payments', 'state payouts like pensions excluded from GDP because no current output is produced'],
        ['Disinflation', 'a slower positive rate of inflation where average prices still keep rising'],
        ['Regressive indirect tax', 'flat consumption tax like GST taking a larger income share from poorer households']
      ],
      qs: [
        { q: 'Which axis labels are required on every IB macroeconomic AD/AS diagram?', o: ['Price (P) on the vertical axis and Quantity (Q) on the horizontal axis', 'Wage Rate (W) on the vertical axis and Employment (L) on the horizontal axis', 'Average Price Level (PL) on the vertical axis and Real GDP (Y) on the horizontal axis', 'Interest Rate (r) on the vertical axis and Money Supply (M) on the horizontal axis'], a: 2, e: 'Microeconomic labels P and Q lose IB diagram marks immediately; macro AD/AS diagrams must label Average Price Level (PL) and Real GDP (Y).' },
        { q: 'Headline CPI inflation slows from 8.0% to 3.5%. What is happening to the general price level?', o: ['Deflation: everyday prices are getting cheaper across the economy', 'Disinflation: average prices are still rising, just at a slower positive rate', 'Hyperinflation: prices have doubled within a single quarter', 'Stagflation: prices are frozen at zero change'], a: 1, e: 'A fall in the positive inflation rate from 8.0% to 3.5% is disinflation (prices still climb slower), NOT deflation (falling prices).' }
      ]
    },
    gdp: {
      title: '3.1 GDP, GNI, PPP & business cycle',
      words: [
        ['Gross Domestic Product (GDP)', 'total monetary value of final output produced within national borders in a period'],
        ['Gross National Income (GNI)', 'ownership-based total: GDP plus Net Property Income earned from abroad'],
        ['GDP Deflator', 'price index converting Nominal GDP into inflation-adjusted Real GDP (base = 100)'],
        ['Purchasing Power Parity (PPP)', 'exchange-rate adjustment accounting for cross-country differences in local living costs'],
        ['Recession', 'business-cycle contraction defined as two consecutive quarters of negative real GDP growth'],
        ['Green GDP', 'conventional GDP minus estimated monetary costs of environmental degradation and resource depletion']
      ],
      qs: [
        { q: 'An economy records C = $310 bn, I = $95 bn, G = $110 bn, state pensions = $40 bn, X = $85 bn, M = $100 bn, and Net Property Income from Abroad = −$18 bn. Calculate GDP and GNI.', o: ['GDP = $500 bn; GNI = $482 bn', 'GDP = $540 bn; GNI = $522 bn', 'GDP = $530 bn; GNI = $548 bn', 'GDP = $515 bn; GNI = $497 bn'], a: 0, e: 'Exclude $40 bn pension transfers. GDP = 310 + 95 + 110 + (85 − 100) = 515 − 15 = $500 bn. GNI = 500 + (−18) = $482 bn.' },
        { q: 'Nominal GDP rises from $420 bn in 2024 (GDP Deflator 105) to $483 bn in 2025 (GDP Deflator 115). What is the real economic growth rate?', o: ['15.0%', '9.5%', '10.0%', '5.0%'], a: 3, e: 'Real GDP 2024 = (420 ÷ 105) × 100 = $400 bn; 2025 = (483 ÷ 115) × 100 = $420 bn. Real growth = ((420 − 400) ÷ 400) × 100 = 5.0%.' }
      ]
    },
    adas: {
      title: '3.2 AD/AS: Monetarist vs Keynesian',
      words: [
        ['Aggregate Demand (AD)', 'total planned spending C + I + G + (X − M) at each price level'],
        ['W-I-N effects', 'wealth, interest-rate, and net-export effects explaining downward-sloping AD'],
        ['SRAS supply shock', 'economy-wide cost change like energy spikes shifting SRAS left into stagflation'],
        ['Monetarist vertical LRAS', 'flexible wages self-correct output gaps back to full-employment output Y_fe'],
        ['Keynesian 3-section AS', 'sticky downward wages allow persistent horizontal spare capacity before bottlenecks and Y_fe'],
        ['Hysteresis', 'severe recession permanently eroding worker skills and capital investment, shifting LRAS left']
      ],
      qs: [
        { q: 'Why does the macroeconomic Aggregate Demand (AD) curve slope downwards?', o: ['Because consumers substitute into cheaper rival goods using the micro substitution effect', 'Through the wealth effect, interest-rate effect, and international trade (net-export) effect', 'Because nominal wages fall automatically whenever firms expand production', 'Because governments always cut spending when prices fall'], a: 1, e: 'AD covers all goods together so there is no micro substitute; lower PL boosts real wealth (C↑), lowers interest rates (C, I↑), and lifts net exports (X↑, M↓).' },
        { q: 'Country Z has potential full-employment Real GDP of $500 bn and actual Real GDP of $460 bn. What is the output gap, and what does the Keynesian model predict for moderate fiscal stimulus?', o: ['+8.0% inflationary gap; stimulus triggers immediate hyperinflation', '−4.0% deflationary gap; flexible wages close it instantly without policy', '−8.0% deflationary gap; horizontal spare capacity lifts Real GDP with minimal initial inflation', '−8.0% inflationary gap; vertical LRAS prevents any real output increase'], a: 2, e: 'Output gap = ((460 − 500) ÷ 500) × 100 = −8.0%. In Keynesian horizontal spare capacity, AD expansion mobilises idle resources with little or no immediate inflation.' }
      ]
    },
    unemp: {
      title: '3.3 Growth, unemployment & NRU',
      words: [
        ['Actual vs potential growth', 'using idle resources toward PPC versus expanding capacity via outward PPC/LRAS'],
        ['Labour Force', 'employed workers plus working-age people actively seeking employment (excludes economically inactive)'],
        ['Unemployment Rate', 'unemployed divided by Labour Force times 100, never divided by total population'],
        ['Hidden unemployment', 'discouraged workers and involuntary part-time underemployed omitted from official unemployment figures'],
        ['Natural Rate of Unemployment', 'Structural plus Frictional plus Seasonal unemployment remaining even at full employment Y_fe']
      ],
      qs: [
        { q: 'An economy has 19.0 million employed, 1.0 million unemployed actively seeking work, and 5.0 million economically inactive working-age adults. Calculate the unemployment rate and LFPR.', o: ['Unemployment rate = 5.0%; LFPR = 80.0%', 'Unemployment rate = 4.0%; LFPR = 76.0%', 'Unemployment rate = 5.3%; LFPR = 95.0%', 'Unemployment rate = 6.0%; LFPR = 80.0%'], a: 0, e: 'Labour Force = 19.0 + 1.0 = 20.0 m; Working-Age Pop = 25.0 m. Unemployment rate = (1.0 ÷ 20.0) × 100 = 5.0%; LFPR = (20.0 ÷ 25.0) × 100 = 80.0%.' },
        { q: 'Country M’s official unemployment rate falls from 6.4% to 5.5% even though zero new jobs were created. What best explains this drop?', o: ['Cyclical unemployment automatically turned negative at full employment', 'All seasonal workers moved permanently into structural unemployment', 'The ILO changed the working-age threshold to include retirees', 'Discouraged workers stopped actively searching and exited the labour force'], a: 3, e: 'When discouraged workers give up searching, they exit both the numerator (unemployed) and denominator (labour force), artificially lowering the official rate.' }
      ]
    },
    inflpc: {
      title: '3.3 CPI, deflation & HL Phillips Curve',
      words: [
        ['Weighted CPI', 'expenditure-weighted representative household basket index measuring general price-level inflation'],
        ['Deflationary spiral', 'falling prices delay spending, lowering AD, cutting jobs, and raising real debt burdens'],
        ['Budget deficit vs debt [HL]', 'deficit is an annual flow (G > T); debt is accumulated stock (Debt-to-GDP)'],
        ['Short-Run Phillips Curve [HL]', 'downward-sloping AD trade-off between inflation and unemployment; supply shocks shift it outward'],
        ['Long-Run Phillips Curve [HL]', 'vertical at NRU because rising inflation expectations eliminate any lasting AD trade-off']
      ],
      qs: [
        { q: 'A country’s CPI rises from 120.0 in Year 1 to 126.0 in Year 2. What is the annual inflation rate?', o: ['6.0%', '5.0%', '4.8%', '26.0%'], a: 1, e: 'Always divide the CPI change by Year 1’s CPI (NOT 100!): ((126.0 − 120.0) ÷ 120.0) × 100 = (6 ÷ 120) × 100 = 5.0%.' },
        { q: '[HL] Starting at NRU on vertical LRPC, expansionary AD lowers unemployment briefly before rising inflation expectations shift SRPC rightward. Where does the economy settle long run?', o: ['Permanently below NRU with falling inflation', 'At zero unemployment and zero inflation on SRPC1', 'Back at the Natural Rate of Unemployment (NRU) on vertical LRPC with permanently higher inflation', 'At higher unemployment above NRU with benign supply-side deflation'], a: 2, e: 'Friedman and Phelps showed that once workers raise nominal wage claims for expected inflation, SRAS shifts left and SRPC shifts outward back to vertical LRPC at NRU.' }
      ]
    },
    ineq: {
      title: '3.4 Inequality, Lorenz, Gini & poverty',
      words: [
        ['Equality vs equity', 'equality means identical measurable outcomes; equity means normative fairness'],
        ['Income vs wealth', 'income is a flow of earnings; wealth is a stock of net assets'],
        ['Lorenz curve', 'graphs cumulative % population against cumulative % income versus the 45° equality line'],
        ['Gini coefficient', 'Area A ÷ (A + B) spanning 0 (perfect equality) to 1 (complete inequality)'],
        ['Absolute vs relative poverty', 'survival basics ($3.00/day, 2021 PPP) versus falling below 50–60% of national median'],
        ['Multidimensional Poverty Index', 'composite indicator tracking non-income deprivations in Health, Education, and Living Standards']
      ],
      qs: [
        { q: 'Country L’s Lorenz curve has Area A = 0.18 (between the 45° diagonal and Lorenz curve) and Area B = 0.32 (below the Lorenz curve). Calculate its Gini coefficient.', o: ['0.36', '0.18', '0.56', '0.64'], a: 0, e: 'Gini = A ÷ (A + B) = 0.18 ÷ (0.18 + 0.32) = 0.18 ÷ 0.50 = 0.36 (equivalently 2A = 0.36).' },
        { q: 'Which distinction between poverty indicators is strictly accurate under the IB syllabus?', o: ['A country with a lower Gini coefficient must automatically have zero absolute poverty', 'Relative poverty uses the World Bank $3.00/day extreme line while absolute uses median income', 'MPI tracks only cash earnings and excludes health and schooling deprivations', 'Absolute poverty tracks survival needs ($3.00/day, 2021 PPP), while relative poverty tracks income below 50–60% of median'], a: 3, e: 'Absolute poverty measures physical survival basics ($3.00/day, 2021 PPP); relative poverty compares households to 50–60% of national median income.' }
      ]
    },
    tax: {
      title: '3.4 Taxation, HL math & redistribution',
      words: [
        ['Progressive tax', 'Average Tax Rate rises with income (MTR > ATR), reducing post-tax inequality'],
        ['Regressive tax', 'Average Tax Rate falls as income rises, as with flat indirect VAT/GST'],
        ['Marginal Tax Rate [HL]', 'tax rate paid solely on the additional dollar earned inside the top slice'],
        ['Average Tax Rate [HL]', 'Total Tax Paid divided by Total Income times 100'],
        ['Universal Basic Income (UBI)', 'unconditional cash transfer cutting poverty traps against high fiscal and inflation costs'],
        ['Targeted human capital', 'public education and healthcare promoting equality of opportunity while shifting LRAS right']
      ],
      qs: [
        { q: '[HL] Country K taxes $0–$15k at 0%, $15,001–$40k at 10%, and $40,001–$80k at 25%. For a worker earning $60,000, find total income tax, MTR, and ATR.', o: ['Total tax = $15,000; MTR = 25%; ATR = 25.00%', 'Total tax = $7,500; MTR = 25%; ATR = 12.50%', 'Total tax = $6,000; MTR = 10%; ATR = 10.00%', 'Total tax = $8,500; MTR = 25%; ATR = 14.17%'], a: 1, e: 'Slice by bracket: $15k×0% ($0) + $25k×10% ($2,500) + $20k×25% ($5,000) = $7,500. MTR = 25%; ATR = ($7,500 ÷ $60,000) × 100 = 12.50%.' },
        { q: 'Why is a uniform 10% GST/VAT classified as a regressive tax even though everyone pays 10% at the checkout?', o: ['Because wealthy households are legally exempt from paying GST on purchases', 'Because indirect taxes only apply to capital gains and inheritance', 'Because poorer households spend a higher fraction of income, paying a larger percentage of total income in GST', 'Because MTR is higher than ATR on every consumer purchase'], a: 2, e: 'Tax progressivity is measured against total income: Worker A ($20k, spends $18k) pays 9.0% of income vs Worker B ($100k, spends $50k) paying 5.0%.' }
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
