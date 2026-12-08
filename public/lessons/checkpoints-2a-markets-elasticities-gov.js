/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Shift Happens',
      words: [
        ['Movement along demand', 'change in quantity demanded caused strictly by a change in own price'],
        ['Shift of demand', 'entire curve moves due to a non-price determinant like income or tastes'],
        ['Linear PED', 'falls continuously along a straight demand line from infinity through one to zero'],
        ['Binding price ceiling', 'legal maximum price set below market equilibrium, creating a persistent shortage']
      ],
      qs: [
        { q: 'The own price of coffee falls from $5 to $4, ceteris paribus. What happens on the demand diagram?', o: ['The entire demand curve shifts right from D1 to D2', 'There is a downward movement along the existing demand curve (an extension)', 'The demand curve pivots clockwise around its midpoint', 'The supply curve shifts left automatically'], a: 1, e: 'A change in the good’s own price NEVER shifts the demand curve; it causes a movement along D (an extension when price falls).' },
        { q: 'Which statement accurately describes PED along a straight-line downward-sloping demand curve?', o: ['PED is constant because the slope is constant', 'PED rises from zero at the top to infinity at the bottom', 'Slope is constant, yet PED falls continuously from infinity through 1 to 0', 'PED equals 1 at every point along the line'], a: 2, e: 'Slope is constant, NOT elasticity: PED is elastic (>1) on the upper half, unitary (1) at the midpoint, and inelastic (<1) on the lower half.' }
      ]
    },
    markets: {
      title: '2.1–2.3 Demand, supply & equilibrium',
      words: [
        ['Law of Demand', 'inverse relationship between price and quantity demanded, holding other factors constant'],
        ['Non-price determinants', 'factors like income, substitutes, complements, tastes or costs shifting an entire curve'],
        ['Price mechanism', 'signalling, incentive and rationing functions allocating scarce resources through price changes'],
        ['Market equilibrium', 'market-clearing price and quantity where quantity demanded equals quantity supplied'],
        ['Diminishing marginal utility [HL]', 'falling extra satisfaction per additional unit, explaining downward-sloping demand (D = MB)'],
        ['Diminishing marginal returns [HL]', 'falling extra output per extra worker on fixed capital, raising marginal cost (S = MC)']
      ],
      qs: [
        { q: 'West African droughts reduce cocoa supply at the same time rising Asian incomes boost dark chocolate demand. What happens to equilibrium price and quantity?', o: ['Equilibrium price unambiguously rises, while equilibrium quantity is indeterminate', 'Both equilibrium price and equilibrium quantity unambiguously fall', 'Equilibrium quantity unambiguously rises, while equilibrium price is indeterminate', 'Both equilibrium price and equilibrium quantity stay unchanged'], a: 0, e: 'Leftward supply and rightward demand both push P_e upwards, but pull Q_e in opposite directions — making net Q_e ambiguous without shift magnitudes.' },
        { q: 'Why did Singapore Category A COE auction prices surge past S$100,000 in 2023 when LTA shrank the fixed quota as demand rebounded?', o: ['Car dealerships formed a cartel to hold unsold cars empty', 'Excess supply forced the government to subsidise car buyers', 'Supply shifted right because COE quotas are perfectly elastic', 'Excess demand at S$35,000 led buyers to bid prices up to ration the fixed PES = 0 quota'], a: 3, e: 'At S$35,000, quantity demanded far exceeded the smaller fixed quota; rising auction bids rationed scarce permits and signalled scarcity.' }
      ]
    },
    surplus: {
      title: '2.3 Social surplus & HL linear math',
      words: [
        ['Consumer Surplus (CS)', 'highest price buyers will pay minus actual market price paid across units bought'],
        ['Producer Surplus (PS)', 'actual market price received minus minimum acceptable supply price across units sold'],
        ['Allocative efficiency', 'output where marginal benefit equals marginal cost (MB = MC), maximising CS + PS'],
        ['Efficiency vs equity', 'maximum dollar surplus does not guarantee fair access for low-income households'],
        ['Vertical price intercept [HL]', 'price where Q = 0 (a/b for demand), required for surplus triangle height']
      ],
      qs: [
        { q: '[HL] A coffee-bean market has Q_d = 120 − 4P and Q_s = −30 + 6P (thousand bags/week). Find P_e, Q_e, and Consumer Surplus.', o: ['P_e = $15, Q_e = 60 thousand, CS = $3,150 thousand', 'P_e = $15, Q_e = 60 thousand, CS = $450 thousand', 'P_e = $12, Q_e = 72 thousand, CS = $300 thousand', 'P_e = $30, Q_e = 60 thousand, CS = $750 thousand'], a: 1, e: '120 − 4P = −30 + 6P → P_e = $15, Q_e = 60. Set Q_d = 0 → P_max = 120/4 = $30 (not 120!). CS = ½ × 60 × (30 − 15) = $450 thousand.' },
        { q: 'Why is competitive market equilibrium (with no externalities) allocatively efficient?', o: ['Every household receives an equal share of the good', 'Producers earn maximum monopoly profit above marginal cost', 'MB = MC at Q_e, exhausting all surplus-creating trades and avoiding surplus-destroying units', 'Government tax revenue is maximised at Q_e'], a: 2, e: 'Below Q_e, MB > MC leaves net welfare uncaptured; above Q_e, MC > MB destroys welfare. Only at MB = MC is Total Social Surplus (CS + PS) maximised.' }
      ]
    },
    behav: {
      title: '2.4 Behavioural economics [HL]',
      words: [
        ['Bounded rationality [HL]', 'limited time, information and cognitive bandwidth leading to heuristics and satisficing'],
        ['Bounded self-control [HL]', 'present bias causing under-saving, smoking or impulse buying despite long-term harm'],
        ['Loss aversion [HL]', 'losing $100 hurts roughly twice as intensely as gaining $100 feels good'],
        ['Choice architecture [HL]', 'designing decision environments using defaults, restricted choice, mandated choice and nudges'],
        ['Nudge [HL]', 'low-cost behavioural prompt steering decisions predictably without bans or heavy financial penalties'],
        ['Principal–agent problem [HL]', 'salaried managers pursuing satisficing, market share or CSR rather than strict profit maximization']
      ],
      qs: [
        { q: '[HL] Why does Austria achieve >99% organ-donor consent compared to ~12% in neighbouring Germany?', o: ['Austria uses an opt-out default while Germany uses an opt-in default, harnessing status quo inertia', 'Austrian citizens receive large cash bonuses for signing up', 'Germany bans citizens from registering as organ donors', 'Austrian voters behave strictly as cold, rational Homo economicus'], a: 0, e: 'Because real humans exhibit bounded rationality and status quo bias, most people stick with whichever administrative default is pre-selected.' },
        { q: '[HL] Which policy is NOT classified as a Thaler–Sunstein nudge?', o: ['Automatic opt-out enrolment into UK 2012 workplace pensions', 'Placing healthy fruit at eye level in school canteens', 'Colour-coded Nutri-Grade (A–D) labels on Singapore beverages', 'Levying a heavy carbon tax or imposing an outright legal ban on sugary drinks'], a: 3, e: 'Taxes sharply alter financial incentives and bans remove choice; true nudges steer behaviour at low cost while preserving freedom to choose.' }
      ]
    },
    elastic: {
      title: '2.5–2.6 Elasticities: PED, YED & PES',
      words: [
        ['PED', 'responsiveness of quantity demanded to own price, reported as a positive magnitude'],
        ['Total Revenue test', 'raising price lifts TR when demand is inelastic and cuts TR when elastic'],
        ['YED', 'responsiveness of demand to income; keep sign to separate inferior from normal goods'],
        ['Engel’s Law', 'rising real incomes shrink primary-sector GDP share while expanding manufacturing and services'],
        ['PES', 'responsiveness of quantity supplied to own price, determined by T·S·S·M·C'],
        ['Commodity volatility [HL]', 'primary commodities have low PED and low PES, causing dramatic price swings']
      ],
      qs: [
        { q: 'A cafe raises iced latte prices from $4.00 to $5.00 and daily cups fall from 200 to 180. What are the PED and change in daily Total Revenue?', o: ['PED = 2.50 (elastic); TR falls by $100', 'PED = 0.40 (inelastic); TR falls by $100', 'PED = 0.40 (inelastic); TR rises by +$100 (from $800 to $900)', 'PED = 1.00 (unitary); TR stays unchanged at $800'], a: 2, e: '%ΔP = +25%, %ΔQ_d = −10%, so PED = |−10%/+25%| = 0.40 (inelastic). TR rises from $4×200 = $800 to $5×180 = $900 (+$100).' },
        { q: 'Why must you NEVER drop the minus sign when reporting Income Elasticity of Demand (YED)?', o: ['Because YED is always negative for every good', 'Because negative YED identifies an inferior good while positive YED identifies a normal good', 'Because IB examiners only accept absolute values for YED', 'Because dropping the minus sign changes the percentage change in price'], a: 1, e: 'Unlike PED (magnitude only), YED’s sign classifies the good: YED < 0 is inferior, 0 < YED < 1 is a normal necessity, and YED > 1 is a normal luxury.' }
      ]
    },
    controls: {
      title: '2.7 Price ceilings & price floors',
      words: [
        ['Price ceiling', 'legally enforced maximum price, binding only when set below equilibrium P_e'],
        ['Price floor', 'legally enforced minimum price, binding only when set above equilibrium P_e'],
        ['Parallel market', 'illegal underground trading above a binding ceiling, such as Berlin furniture fees'],
        ['Minimum wage', 'labour-market price floor set above W_e to raise low-skilled workers’ equity'],
        ['Deadweight Welfare Loss', 'permanent social surplus lost whenever output deviates from allocative efficiency (MB ≠ MC)']
      ],
      qs: [
        { q: 'What were the main real-world effects of Berlin’s 2020–2021 binding rent ceiling (Mietendeckel)?', o: ['Sitting rents fell ~7–11%, yet newly listed flats dropped >40% alongside illegal furniture fees', 'New rental apartment supply doubled within six months with zero shortage', 'It had zero market effect because it was set above equilibrium rent', 'Landlords upgraded maintenance quality across every building'], a: 0, e: 'A binding ceiling below P_e lowers prices for lucky sitting tenants while shrinking Q_s, creating persistent shortages, quality decline, and parallel markets.' },
        { q: 'In IB evaluation of a National Minimum Wage, which factor can keep employment losses minimal?', o: ['Setting the minimum wage far below the equilibrium wage while demand is perfectly elastic', 'Replacing all workers with imported rice stockpiles', 'Removing consumer surplus from the housing market', 'Inelastic labour demand, higher worker productivity, or monopsony employer power'], a: 3, e: 'Top-band evaluation qualifies competitive unemployment models by assessing labour-demand elasticity, productivity gains, and monopsony employers.' }
      ]
    },
    taxsub: {
      title: '2.7 Indirect taxes, subsidies & HL math',
      words: [
        ['Specific indirect tax', 'fixed per-unit tax shifting supply vertically upwards by $t (S₁ → S₁ + t)'],
        ['Ad valorem tax', 'percentage tax like GST or VAT that pivots the supply curve upwards'],
        ['Tax incidence rule', 'the more price-inelastic side of the market bears the heavier economic tax burden'],
        ['Per-unit subsidy', 'government payment shifting supply vertically downwards by $s, costing s × Q_sub'],
        ['Post-tax linear supply [HL]', 'substitute (P − t) for P in Q_s = c + dP, never alter c alone'],
        ['Subsidy DWL', 'overproduction welfare loss where marginal cost exceeds marginal benefit (MC > MB)']
      ],
      qs: [
        { q: 'A $2.00/L specific tax on sugary drinks raises shelf prices by $1.40 while producers net $0.60 less. Why did shoppers absorb 70% of the tax?', o: ['Because the law billed consumers directly at the checkout counter', 'Because demand is more price inelastic than supply (PED < PES)', 'Because supply is perfectly inelastic (PES = 0)', 'Because subsidies shifted demand rightwards simultaneously'], a: 1, e: 'Legal incidence does not determine economic incidence: whenever PED < PES, consumers cannot easily switch away and bear most of the tax burden.' },
        { q: '[HL] Market Q_d = 100 − 2P and Q_s = −20 + 2P faces a $10 specific tax on producers. What are post-tax P_c, Q_t, Government Revenue, and DWL?', o: ['P_c = $40, Q_t = 20, Govt Revenue = $200, DWL = $100', 'P_c = $35, Q_t = 30, Govt Revenue = $150, DWL = $100', 'P_c = $35, Q_t = 30, Govt Revenue = $300, DWL = $50', 'P_c = $32.50, Q_t = 35, Govt Revenue = $350, DWL = $25'], a: 2, e: 'Pre-tax: P_e = $30, Q_e = 40. Replace P with (P − 10): Q_s’ = −40 + 2P → P_c = $35, P_p = $25, Q_t = 30. Rev = $10×30 = $300; DWL = ½×10×(40−30) = $50.' }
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
