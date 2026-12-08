/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Pushing on a String',
      words: [
        ['Monetary policy', 'central bank use of interest rates and money supply to steer AD'],
        ['Fiscal policy', 'government use of taxation and public spending to manage AD and equity'],
        ['Budget deficit vs debt', 'annual spending shortfall flow versus cumulative stock of past net borrowing'],
        ['Keynesian multiplier [HL]', 'ratio k = 1 ÷ (1 − MPC) = 1 ÷ (MPS + MPT + MPM)'],
        ['Dual supply-side effect', 'capital spending and tax cuts shift AD now before shifting LRAS later']
      ],
      qs: [
        { q: 'Which institution conducts monetary policy, and how does a budget deficit differ from national debt?', o: ['Government Treasury conducts monetary policy; deficit and debt are both stocks', 'The central bank conducts monetary policy; a deficit is a yearly flow while debt is a cumulative stock', 'The central bank conducts fiscal policy; a deficit is a stock while debt is a yearly flow', 'Commercial banks conduct monetary policy; trimming a deficit immediately lowers total debt'], a: 1, e: 'Central banks steer interest rates and money supply (monetary policy), whereas governments set taxes and spending (fiscal policy). A budget deficit is an annual flow that adds to the cumulative stock of national debt.' },
        { q: 'On an IB AD/AS diagram, what must the axes be labelled, and what is the correct HL Keynesian multiplier formula?', o: ['P and Q; k = 1 ÷ MPC', 'Average Price Level and Real GDP; k = 1 ÷ MPC', 'Average Price Level and Real GDP; k = 1 ÷ (1 − MPC)', 'Interest Rate and Quantity of Money; k = 1 ÷ (1 − MPC)'], a: 2, e: 'AD/AS axes must be labelled Average Price Level and Real GDP (never P and Q), and the HL Keynesian multiplier is k = 1 ÷ (1 − MPC) = 1 ÷ (MPS + MPT + MPM).' }
      ]
    },
    monpol: {
      title: '3.5 Monetary policy & transmission (SL)',
      words: [
        ['Operational independence', 'central bank sets interest rates free from short-term electoral political interference'],
        ['Inflation targeting', 'publicly committing to a CPI rate near 2% to anchor inflation expectations'],
        ['Real interest rate', 'approximate borrowing cost adjusted for inflation: nominal rate minus CPI inflation'],
        ['C–I–X channels', 'rate cuts boost consumption, investment, and net exports via currency depreciation'],
        ['Zero lower bound (ZLB)', 'floor near 0% where nominal rates stall because agents can hold cash'],
        ['Pushing on a string', 'weak consumer and firm confidence neutralising ultra-low interest rates in slumps']
      ],
      qs: [
        { q: 'A central bank holds its nominal policy rate at 3.5% while CPI inflation jumps from 2.0% to 5.5%. What happens to the approximate real interest rate and monetary stance?', o: ['Rises from +1.5% to +9.0%, tightening monetary policy sharply', 'Remains unchanged at +3.5% because the central bank did not move nominal rates', 'Falls from +1.5% to −2.0%, making monetary policy effectively more expansionary', 'Falls from +5.5% to +2.0%, curbing demand-pull inflation automatically'], a: 2, e: 'Real interest rate ≈ nominal rate − inflation: initially 3.5% − 2.0% = +1.5%, then 3.5% − 5.5% = −2.0%, loosening borrowing conditions in real terms.' },
        { q: 'Through which three components of AD = C + I + G + (X − M) does a central-bank interest rate cut stimulate Aggregate Demand?', o: ['C↑ (cheaper credit and wealth effects), I↑ (lower borrowing cost), and (X − M)↑ (hot-money outflows depreciate currency)', 'G↑ (higher tax revenue), I↑ (higher savings), and (X − M)↓ (currency appreciation)', 'C↓ (lower deposit returns), G↑ (bond sales), and (X − M)↑ (tariffs)', 'Only I↑ because households do not borrow and currencies are fixed'], a: 0, e: 'Lower interest rates boost C via cheaper loans and wealth effects, lift I by lowering hurdle rates, and raise (X − M) because hot-money outflows depreciate the exchange rate.' }
      ]
    },
    monhl: {
      title: '3.5 Money creation & tools [HL]',
      words: [
        ['Fractional reserve banking', 'commercial banks keep reserve fraction r and lend excess, creating deposits'],
        ['Credit / money multiplier', 'theoretical maximum deposit expansion equal to 1 ÷ minimum reserve ratio (1 ÷ r)'],
        ['HL Money Market', 'vertical central-bank money supply crossing downward money demand to set rate i'],
        ['Open-Market Operations', 'central bank buying bonds to inject reserves (i↓) or selling bonds (i↑)'],
        ['Quantitative Easing (QE)', 'creating electronic reserves at ZLB to buy long-term bonds and lower yields'],
        ['Bond price–yield inverse', 'bidding up fixed-coupon bond prices mathematically lowers their percentage interest yield']
      ],
      qs: [
        { q: '[HL] A central bank buys $20 million of government bonds from commercial banks when the statutory minimum reserve ratio is 10% (0.10). Assuming full lending and zero cash drain, what is the maximum total expansion in the money supply?', o: ['$2 million', '$180 million', '$200 million', '$220 million'], a: 2, e: 'Theoretical credit/money multiplier = 1 ÷ r = 1 ÷ 0.10 = 10. Maximum total expansion = $20 million × 10 = $200 million (smaller in reality due to cash drain or excess reserves).' },
        { q: '[HL] How is the Money Supply (M_s) curve drawn on the HL Money Market diagram, and how does Quantitative Easing (QE) actually work?', o: ['Upward-sloping M_s; QE prints physical banknotes and mails them to households', 'Vertical M_s fixed by the central bank; QE creates electronic reserves to buy long-term bonds, lowering long-term yields', 'Horizontal M_s set by commercial banks; QE raises the statutory reserve ratio', 'Downward-sloping M_s; QE cuts personal income tax rates directly'], a: 1, e: 'M_s is drawn vertical because the central bank fixes it. QE electronically creates reserves to buy long-term financial assets, raising bond prices and lowering long-term yields.' }
      ]
    },
    fiscal: {
      title: '3.6 Fiscal policy & stabilizers (SL)',
      words: [
        ['Current expenditure', 'recurring public-service operating costs like teacher and nurse salaries entering G'],
        ['Capital expenditure', 'long-lived infrastructure like rail and schools shifting AD now and LRAS later'],
        ['Transfer payments', 'welfare and pensions with no output exchange; excluded from G, boosting C'],
        ['Debt-to-GDP ratio', 'national debt stock divided by nominal GDP (× 100%) measuring fiscal sustainability'],
        ['Automatic stabilizers', 'progressive income taxes and unemployment benefits dampening cycles with zero legislative lag'],
        ['Discretionary fiscal policy', 'deliberate parliamentary changes in tax rates or spending to close output gaps']
      ],
      qs: [
        { q: 'Country X has nominal GDP of $800bn, existing national debt of $520bn, tax revenue of $260bn, and government spending of $292bn. What are its budget balance, deficit % of GDP, and new Debt-to-GDP ratio?', o: ['+$32bn surplus; 4.0% of GDP; 61.0% Debt-to-GDP', '−$32bn deficit; 4.0% of GDP; 69.0% Debt-to-GDP', '−$32bn deficit; 6.2% of GDP; 65.0% Debt-to-GDP', '−$260bn deficit; 32.5% of GDP; 97.5% Debt-to-GDP'], a: 1, e: 'Budget balance = $260bn − $292bn = −$32bn deficit, which is (32 ÷ 800) × 100% = 4.0% of GDP. New debt = $520bn + $32bn = $552bn → (552 ÷ 800) × 100% = 69.0%.' },
        { q: 'Why are state pensions and unemployment benefits excluded from G in AD = C + I + G + (X − M), and why are automatic stabilizers valued in recessions?', o: ['They are transfer payments with no current output exchange (boosting household C instead); automatic stabilizers cushion AD with zero legislative delay', 'They count as capital expenditure; automatic stabilizers require an emergency act of parliament', 'They are paid by the central bank; automatic stabilizers eliminate national debt permanently', 'They only affect net exports; automatic stabilizers prevent cost-push inflation completely'], a: 0, e: 'Transfers involve no exchange of current goods or services, so they enter AD via household consumption C. Progressive taxes and jobless benefits act instantaneously with zero legislative lag.' }
      ]
    },
    mult: {
      title: '3.6 Multiplier & crowding out [HL]',
      words: [
        ['Marginal propensities identity', 'MPC + MPS + MPT + MPM = 1 for every extra income dollar'],
        ['S–T–M leakages (MPW)', 'MPS + MPT + MPM = 1 − MPC withdrawing income each round'],
        ['Closing output gap', 'required initial injection equals Output Gap divided by multiplier (ΔG = Gap ÷ k)'],
        ['Crowding-out effect', 'deficit borrowing raises real interest rates, displacing private investment and borrowing'],
        ['Crowding in', 'recession stimulus reviving confidence and idle savings to stimulate private investment'],
        ['Price-level erosion', 'upward-sloping AS absorbs part of nominal AD growth, shrinking real multiplier gains']
      ],
      qs: [
        { q: '[HL] Country W is in recession with actual Real GDP of $480bn, full-employment GDP of $560bn, and MPC = 0.75. What initial government spending increase (ΔG) closes the deflationary gap without overshooting?', o: ['$80 billion', '$60 billion', '$20 billion', '$16 billion'], a: 2, e: 'Deflationary gap = $560bn − $480bn = $80bn. Multiplier k = 1 ÷ (1 − 0.75) = 1 ÷ 0.25 = 4. Required ΔG = $80bn ÷ 4 = $20bn (spending $80bn would overshoot by $240bn).' },
        { q: '[HL] How do Monetarists and Keynesians differ on the severity of fiscal crowding out?', o: ['Both agree crowding out is always zero regardless of spare capacity', 'Monetarists see severe crowding out near full employment as deficit borrowing spikes interest rates; Keynesians see minimal crowding out (or crowding in) in a deep slump', 'Keynesians see severe crowding out in recessions; Monetarists argue deficit spending crowds in private investment at full employment', 'Crowding out only occurs when a government runs a budget surplus'], a: 1, e: 'Near full employment, savings are scarce so deficit borrowing spikes real interest rates (i↑ → I↓, AD₁→AD₂→AD₃). In a deep slump with idle savings, rates barely rise and revived sales can crowd in private investment.' }
      ]
    },
    supply: {
      title: '3.7 Supply-side policies (SL)',
      words: [
        ['Supply-side policies', 'long-term measures expanding factor quantity, quality, and efficiency to shift LRAS right'],
        ['Market-based supply-side', 'deregulation, privatisation, trade liberalisation, labour flexibility, and direct tax cuts'],
        ['Interventionist supply-side', 'active state spending on human capital, R&D tech, infrastructure, and SMEs (H–T–I–I)'],
        ['Natural Rate of Unemployment', 'structural plus frictional unemployment lowered directly by skills training and labour reforms'],
        ['Privatised natural monopoly', 'selling utilities like water grids without regulation creates private monopoly abuse'],
        ['Dual AD–LRAS shift', 'infrastructure spending and tax cuts boost AD immediately before shifting LRAS long-run']
      ],
      qs: [
        { q: 'Which pair correctly classifies an interventionist supply-side policy and a market-based supply-side policy?', o: ['Airline privatisation (interventionist) and clean-energy R&D grants (market-based)', 'STEM vocational training like Singapore SkillsFuture (interventionist) and cutting corporate profit tax from 25% to 18% (market-based)', 'Lowering minimum wages (interventionist) and building Tuas Mega Port (market-based)', 'Deregulating telecom licensing (interventionist) and public healthcare investment (market-based)'], a: 1, e: 'Interventionist policies use active public investment (H–T–I–I: human capital, R&D, infrastructure, industrial support); market-based policies reduce state intervention via competition, labour flexibility, and tax cuts.' },
        { q: 'Ten years of port and STEM reform lift potential Real GDP (Y_p) from $500bn to $540bn. What is the percentage increase in potential output, and why might inflation rise temporarily during construction?', o: ['8% growth; construction raises G and shifts AD right before new LRAS capacity comes online', '4% growth; LRAS shifts left during construction before rebounding', '8% growth; supply-side spending only shifts LRAS and never affects AD', '40% growth; lower taxes reduce aggregate demand immediately'], a: 0, e: 'Percentage increase = [(540 − 500) ÷ 500] × 100% = 8%. During construction, public capital spending raises G (shifting AD right near Y_p1), causing temporary demand-pull pressure before LRAS shifts right.' }
      ]
    },
    eval: {
      title: 'Policy evaluation & Paper 1 synthesis',
      words: [
        ['Four supply-side clashes', 'fiscal cost, 5–15 year lags, Gini equity, and market versus government failure'],
        ['Government failure', 'policymakers misallocating subsidies or picking losers due to imperfect information or lobbying'],
        ['Stagflation dilemma', 'cost-push shock where tightening AD cuts inflation only by deepening cyclical unemployment'],
        ['Business-cycle match', 'pair fiscal and QE in deep ZLB slumps; use fast monetary hikes in booms'],
        ['Denmark flexicurity', 'hybrid pairing easy market-based hiring with generous benefits and state retraining']
      ],
      qs: [
        { q: 'Why do demand-side policies struggle against cost-push inflation (stagflation), and what policy best addresses it structurally?', o: ['Tightening AD cures inflation only by deepening recession and unemployment; supply-side reforms structurally lower production costs', 'Expansionary monetary policy lowers both inflation and unemployment simultaneously', 'Automatic stabilizers eliminate energy-price shocks overnight', 'Raising income taxes shifts SRAS right immediately'], a: 0, e: 'When SRAS shifts left (rising PL and falling Real GDP), contractionary demand-side policy curbs inflation only at the harsh cost of higher cyclical unemployment; supply-side policies lower costs structurally.' },
        { q: 'During a deep Keynesian recession at the zero lower bound (ZLB), why is pure market-based supply-side reform ineffective on its own?', o: ['Because it causes instant hyperinflation along the flat Keynesian AS section', 'Because shifting LRAS right when AD sits on the horizontal spare-capacity section does not raise actual Real GDP today', 'Because market-based reforms always require massive deficit borrowing', 'Because central banks legally prohibit deregulation during recessions'], a: 1, e: 'With abundant spare capacity along horizontal Keynesian AS, actual output is demand-constrained; pairing discretionary fiscal spending (G↑), automatic stabilizers, and QE is required to lift AD.' }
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
