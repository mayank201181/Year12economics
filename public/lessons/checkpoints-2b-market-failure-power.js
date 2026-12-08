/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Who Pays for the Smog?',
      words: [
        ['Merit good', 'desirable good with positive consumption externalities that free markets underallocate'],
        ['Pure public good', 'non-rivalrous and non-excludable good causing free-riding and a missing market'],
        ['Welfare loss triangle', 'deadweight loss whose flat base sits at Qₘ and tip points to Q*'],
        ['Monopoly price rule', 'find Qₘ at MC = MR, then travel up to D = AR for Pₘ']
      ],
      qs: [
        { q: 'Why are state hospitals and public schools classified as merit goods rather than pure public goods?', o: ['Because governments fund them from general taxation', 'Because hospital beds and classroom seats are rivalrous and excludable', 'Because they generate negative consumption externalities', 'Because their marginal cost of serving an extra user is always zero'], a: 1, e: 'Pure public goods must be both non-rivalrous and non-excludable; hospital beds and school places are rivalrous and excludable merit goods.' },
        { q: 'On a profit-maximising monopoly diagram [HL], how do you locate the monopoly price Pₘ?', o: ['Read price directly off the MC = MR intersection', 'Read price at the minimum point of the AC curve', 'Travel straight up from MC = MR quantity Qₘ to the demand curve D = AR', 'Find where the MR curve crosses the horizontal quantity axis'], a: 2, e: 'MC = MR determines only output Qₘ; you must follow a vertical line up to D = AR to read monopoly price Pₘ.' }
      ]
    },
    extern: {
      title: '2.8 Externalities & welfare loss (SL)',
      words: [
        ['Market failure', 'free market fails allocative efficiency by missing MSB = MSC'],
        ['Externality', 'uncompensated spillover cost or benefit imposed on a third party'],
        ['Demerit good', 'undesirable good with negative consumption externalities overallocated by markets'],
        ['Pigouvian tax', 'per-unit indirect tax set equal to MEC to internalise external costs'],
        ['Cap-and-trade', 'tradable pollution permits capping total emissions at minimum abatement cost'],
        ['Carbon leakage', 'polluting firms relocating to loosely regulated countries to dodge carbon pricing']
      ],
      qs: [
        { q: 'With MSB = MPB = 100 − Q, MPC = 20 + Q, and a $20/MWh external pollution cost (MSC = 40 + Q), what are Qₘ, Q*, and deadweight welfare loss?', o: ['Qₘ = 40, Q* = 30, DWL = $100 (pointing left to Q*)', 'Qₘ = 30, Q* = 40, DWL = $100 (pointing right to Q*)', 'Qₘ = 40, Q* = 30, DWL = $200 (pointing left to Q*)', 'Qₘ = 40, Q* = 20, DWL = $200 (pointing right to Qₘ)'], a: 0, e: 'MPC = MPB gives Qₘ = 40 ($60); MSC = MSB gives Q* = 30 ($70). DWL = ½ × (40 − 30) × $20 = $100, pointing left toward Q*.' },
        { q: 'For flu vaccinations (Qₘ = 40,000, Q* = 60,000, constant external benefit = $20/dose), what is the welfare loss and triangle direction?', o: ['$400,000 pointing left toward Qₘ', '$100,000 pointing right toward Q*', '$200,000 pointing left toward Q*', '$200,000 pointing right toward Q*'], a: 3, e: 'Underallocation is 20,000 doses, so DWL = ½ × 20,000 × $20 = $200,000, with its base at Qₘ and arrowhead pointing right toward Q*.' }
      ]
    },
    goods: {
      title: '2.8–2.10 CPRs, public goods & info',
      words: [
        ['Common pool resource', 'rivalrous and non-excludable resource prone to overexploitation'],
        ['Tragedy of the Commons', 'rational self-interest depleting shared common pool resources, threatening sustainability'],
        ['Collective self-governance', 'Elinor Ostrom’s local community rules, monitoring and graduated sanctions'],
        ['Free-rider problem', 'enjoying a non-excludable public good without paying, causing a missing market'],
        ['Adverse selection [HL]', 'hidden information before a deal driving good sellers or low-risk buyers out'],
        ['Moral hazard [HL]', 'hidden action after a deal where a protected party takes excessive risk']
      ],
      qs: [
        { q: 'Districts A and B value a non-rivalrous storm siren at $180,000 and $140,000, while construction costs $250,000. Why does the free market supply zero?', o: ['Social cost exceeds total social benefit by $70,000', 'The siren is rivalrous so only one district can hear it', 'Total MSB ($320,000) beats cost by $70,000, yet non-excludability causes free-riding', 'Both districts have a private benefit above $250,000'], a: 2, e: 'Non-rivalrous benefits sum vertically ($180k + $140k = $320k > $250k), yielding +$70k net social gain, but neither pays alone due to free-riding.' },
        { q: '[HL] In Akerlof’s used-car market (50% peaches worth $14,000 with $12,000 seller min; 50% lemons worth $6,000), what happens when uninformed buyers offer expected value?', o: ['Buyers offer $12,000 and all peaches and lemons trade efficiently', 'Buyers offer $10,000 (< $12,000), driving peach sellers out so only lemons trade', 'Buyers offer $14,000 and lemon sellers exit the market', 'Moral hazard makes peach drivers crash after purchase'], a: 1, e: 'E(V) = 0.5($14,000) + 0.5($6,000) = $10,000, which falls below peach owners’ $12,000 minimum, causing peaches to withdraw (adverse selection).' }
      ]
    },
    costs: {
      title: '2.11 Costs, revenues & shut-down [HL]',
      words: [
        ['Diminishing marginal returns', 'adding variable labour to fixed capital lowers MP and raises short-run MC'],
        ['MC intersection rule', 'marginal cost always cuts AVC and AC strictly at their minimum points'],
        ['Minimum Efficient Scale', 'smallest output reaching minimum Long-Run Average Cost'],
        ['Normal profit', 'zero economic profit (P = AC) covering all explicit and implicit opportunity costs'],
        ['Short-run shut-down rule', 'shut down immediately if P < AVC; stay open if AVC ≤ P < AC'],
        ['Satisficing', 'Herbert Simon’s goal of satisfactory rather than maximum profit']
      ],
      qs: [
        { q: '[HL] A competitive wheat farm produces Q = 200 where P = MC = MR = $18, with TFC = $1,400 and TVC = $3,000. What is its optimal short-run decision?', o: ['Continue operating for a $800 loss, beating shutting down ($1,400 loss) by $600', 'Shut down immediately because P ($18) is below AC ($22)', 'Continue operating because it earns $600 of abnormal profit', 'Shut down immediately because AVC ($22) exceeds price ($18)'], a: 0, e: 'AVC = $3,000 ÷ 200 = $15 and AC = $4,400 ÷ 200 = $22. Since P ($18) > AVC ($15), operating loses $800 vs $1,400 if shut down, saving $600.' },
        { q: '[HL] For a price maker facing linear demand P = a − bQ, how does Marginal Revenue (MR) relate to Average Revenue (AR)?', o: ['MR is identical to AR at every quantity', 'MR has half the slope of AR and a higher intercept', 'MR has the exact same vertical intercept and twice the downward slope (a − 2bQ)', 'MR always remains positive whenever price is positive'], a: 2, e: 'Cutting price to sell an extra unit lowers price on all previous units too, so MR = a − 2bQ lies below AR with twice the slope.' }
      ]
    },
    monopoly: {
      title: '2.11 Perfect comp. vs monopoly [HL]',
      words: [
        ['Allocative efficiency', 'producing where P = MC so community surplus is maximised'],
        ['Productive efficiency', 'producing at minimum average cost (min AC) with no wasted resources'],
        ['Barriers to entry', 'scale economies, patents, franchises or input control protecting monopoly profit'],
        ['X-inefficiency', 'slack cost control inside monopolies shielded from competitive pressure'],
        ['Natural monopoly', 'falling LRAC across entire market demand making one grid cheapest'],
        ['Dynamic efficiency', 'Schumpeter’s idea that abnormal profits fund long-run R&D and innovation']
      ],
      qs: [
        { q: '[HL] A biotech monopolist faces P = 120 − 2Q (MR = 120 − 4Q), constant MC = $20, and TFC = $400. What are its maximum abnormal profit and deadweight loss?', o: ['Abnormal profit = $1,750; DWL = $500', 'Abnormal profit = $850; DWL = $625', 'Abnormal profit = $850; DWL = $1,250', 'Abnormal profit = $625; DWL = $850'], a: 1, e: 'MC = MR gives Qₘ = 25, Pₘ = $70, TR = $1,750, TC = $900 → profit = $850. Competitive Qₚc = 50 → DWL = ½ × ($70 − $20) × (50 − 25) = $625.' },
        { q: '[HL] Why does imposing allocatively efficient pricing (P = MC) on a natural monopoly create a regulatory dilemma?', o: ['The utility earns excessive abnormal profits at P = MC', 'Falling LRAC places MC below AC, forcing permanent losses that need a tax subsidy', 'Natural monopolies always face rising LRAC and diseconomies of scale', 'Consumers refuse to buy electricity when price equals marginal cost'], a: 1, e: 'Because falling LRAC implies MC < AC everywhere, P = MC yields negative profit, forcing regulators to subsidise it or compromise on fair-return P = AC.' }
      ]
    },
    oligop: {
      title: '2.11 Monopolistic & oligopoly [HL]',
      words: [
        ['Monopolistic competition', 'many firms, low barriers and differentiated products earning LR normal profit'],
        ['Excess capacity', 'long-run monopolistic output sitting left of minimum AC (Qₘc < Qₘᵢₙ AC)'],
        ['Concentration ratio', 'combined percentage market share of the top n firms (CRₙ)'],
        ['Cartel / overt collusion', 'explicit rival agreement fixing prices or output quotas, like OPEC+'],
        ['Dominant strategy', 'strategy yielding a higher payoff regardless of what the rival chooses'],
        ['Nash equilibrium', 'strategy pair where neither player can gain by unilaterally deviating']
      ],
      qs: [
        { q: '[HL] In a $20 bn supermarket industry where the top five chains earn $6.0, $4.4, $3.2, $2.4, and $1.4 bn, how does CR₄ change if Firms 4 and 5 merge?', o: ['Stays constant at 80% because total industry sales do not change', 'Rises from 70% to 80%', 'Rises from 80% to 87%, raising horizontal merger concerns', 'Falls from 87% to 80% as one firm disappears'], a: 2, e: 'Shares are 30%, 22%, 16%, 12%, 7%. Pre-merger CR₄ = 80%. Merging Firms 4 & 5 creates a 19% chain, lifting post-merger CR₄ to 30+22+19+16 = 87%.' },
        { q: '[HL] In the SkyJet vs PacificAir Prisoner’s Dilemma — (High,High)=(90,90), (High,Disc)=(40,115), (Disc,High)=(115,40), (Disc,Disc)=(55,55) — what is the Nash equilibrium?', o: ['(Discount, Discount) yielding ($55m, $55m), since Discount is strictly dominant for both', '(High, High) yielding ($90m, $90m), because it maximises joint profit', '(Discount, High) yielding ($115m, $40m), because SkyJet earns the most', 'There is no Nash equilibrium without a binding legal contract'], a: 0, e: 'Since 115 > 90 and 55 > 40 for both airlines, Discount is strictly dominant, locking the unique Nash equilibrium at ($55m, $55m) despite lower joint profit.' }
      ]
    },
    equity: {
      title: '2.12 Markets & equity [HL]',
      words: [
        ['Equality', 'positive, statistically measurable sameness of income or wealth shares'],
        ['Equity', 'normative concept of fairness, ensuring basic needs and fair opportunity'],
        ['Factor endowments', 'initial wealth, land, inheritance and human capital owned by households'],
        ['Effective demand', 'willingness backed by ability to pay (“dollar votes”) in free markets'],
        ['Equity–efficiency trade-off', 'balancing redistribution fairness against work, investment and budget incentive costs']
      ],
      qs: [
        { q: '[HL] Why does even a perfectly competitive, allocatively efficient free market still fail to guarantee equity?', o: ['Because perfect competition always creates deadweight welfare loss', 'Because unequal initial factor endowments and effective demand (“dollar votes”) exclude low-income households', 'Because equality and equity are identical positive concepts', 'Because competitive firms always charge P > MC to earn abnormal profit'], a: 1, e: 'Free markets reward unequal initial factor ownership and respond only to effective demand (willingness plus ability to pay), excluding poorer families from vital merit goods.' },
        { q: '[HL] How does unchecked monopoly or oligopoly market power worsen economic inequity?', o: ['It lowers prices below marginal cost, bankrupting shareholders', 'It eliminates initial wealth differences across generations', 'It increases consumer surplus for low-income buyers', 'Charging P > MC transfers consumer surplus regressively from ordinary buyers to wealthier shareholders'], a: 3, e: 'Market power raises prices above MC, transferring surplus upward from ordinary consumers (hitting poorer households regressively) into abnormal shareholder profits.' }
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
