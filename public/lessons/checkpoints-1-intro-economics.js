/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'No Free Lunch',
      words: [
        ['Economic good', 'scarce good consuming limited resources and carrying a real opportunity cost'],
        ['Physical capital', 'human-made productive assets like machinery and ports, not financial money'],
        ['Actual growth', 'moving from inside a PPC toward the boundary using idle resources'],
        ['Potential growth', 'outward shift of the entire PPC expanding long-run productive capacity']
      ],
      qs: [
        { q: 'Why are zero-priced state schools and public healthcare still classified as economic goods?', o: ['Citizens pay hidden retail fees at the entrance', 'Producing them consumes scarce teachers, doctors, buildings and tax revenue', 'They are infinitely abundant with zero opportunity cost', 'Only private-sector goods can be scarce'], a: 1, e: 'Free at the point of use does not mean zero opportunity cost; scarce resources used in state services cannot be deployed elsewhere.' },
        { q: 'On a Production Possibilities Curve, what does a movement from an interior point toward the boundary represent?', o: ['Potential economic growth from new technology', 'An inward loss of productive capacity', 'Actual economic growth by employing previously idle resources', 'A rise in constant opportunity cost'], a: 2, e: 'Moving from inside the PPC toward the frontier reduces unemployment (actual growth), whereas potential growth shifts the entire PPC outward.' }
      ]
    },
    scarcity: {
      title: '1.1 Scarcity, opportunity cost & factors',
      words: [
        ['Scarcity', 'finite productive resources relative to infinite human needs and wants'],
        ['Opportunity cost', 'value of the single next best alternative foregone in a choice'],
        ['Free good', 'abundant resource with zero opportunity cost, such as sunlight'],
        ['Factors of production', 'Land (Rent), Labour (Wages), Capital (Interest) and Entrepreneurship (Profit)'],
        ['Human capital', 'productivity of labour enhanced through education, skills and training'],
        ['9 IB Key Concepts', 'Scarcity, Sustainability, Choice, Change, Efficiency, Equity, Economic well-being, Interdependence, Intervention']
      ],
      qs: [
        { q: 'Singapore allocates a state-owned reclaimed coastal plot to build a port instead of BTO housing (#2 choice) or an eco-park (#3 choice). What is the opportunity cost?', o: ['Zero, because the state already owned the land with no cash price', 'Both the BTO housing and the eco-park combined', 'Only the BTO housing — the single next best alternative foregone', 'The construction wages paid to port engineers only'], a: 2, e: 'Opportunity cost is strictly the single next best alternative foregone (#2), even when no cash purchase price changes hands.' },
        { q: 'Which pairing correctly matches all four factors of production with their factor incomes (rewards)?', o: ['Land→Profit, Labour→Rent, Capital→Wages, Entrepreneurship→Interest', 'Land→Rent, Labour→Wages, Capital→Interest, Entrepreneurship→Profit', 'Land→Interest, Labour→Wages, Capital→Profit, Entrepreneurship→Rent', 'Land→Rent, Labour→Interest, Capital→Wages, Entrepreneurship→Profit'], a: 1, e: 'Use CELL → R-W-I-P: Land earns Rent, Labour earns Wages, Capital earns Interest, and Entrepreneurship earns Profit.' }
      ]
    },
    ppc: {
      title: '1.1 The PPC & opportunity cost math',
      words: [
        ['PPC / PPF', 'maximum two-good combinations when resources are fully and efficiently employed'],
        ['Productive efficiency', 'operating on the PPC boundary with full employment and minimum waste'],
        ['Concave PPC', 'bowed-out curve showing increasing opportunity cost from specialised factors'],
        ['Linear PPC', 'straight-line curve showing constant opportunity cost from perfectly adaptable factors'],
        ['Intertemporal trade-off', 'investing in capital goods today to shift future PPC further outward'],
        ['Pivotal shift', 'one-axis PPC expansion from sector-specific technology freeing resources for both goods']
      ],
      qs: [
        { q: 'On a bowed-out PPC, moving from A (0 consumer, 100 capital) to B (20 consumer, 90 capital) and then C (40, 70) to D (60, 40) changes per-unit opportunity cost from:', o: ['0.5 to 1.5 capital goods per consumer good', '2.0 to 0.67 capital goods per consumer good', '10 to 30 capital goods per consumer good', '0.5 to 0.5 (constant) capital goods per consumer good'], a: 0, e: 'A→B sacrifices 10 for 20 (10 ÷ 20 = 0.5); C→D sacrifices 30 for 20 (30 ÷ 20 = 1.5) — increasing opportunity cost.' },
        { q: 'A linear PPC has maximum daily capacity of 80 laptops or 200 smartphones. What is the constant opportunity cost of 1 additional laptop?', o: ['0.4 smartphones', '2.0 smartphones', '2.5 smartphones', '120 smartphones'], a: 2, e: 'Giving up 200 smartphones to gain 80 laptops yields a constant per-unit opportunity cost of 200 ÷ 80 = 2.5 smartphones per laptop.' }
      ]
    },
    flow: {
      title: '1.1 Circular flow & economic systems',
      words: [
        ['Two-sector identity', 'National Output identically equals National Income (Y) and National Expenditure'],
        ['Leakages (W)', 'Savings (S), Taxation (T) and Imports (M) leaving the domestic loop'],
        ['Injections (J)', 'Investment (I), Government spending (G) and Exports (X) entering domestic spending'],
        ['Circular-flow equilibrium', 'aggregate balance where total I + G + X equals total S + T + M'],
        ['Mixed economy', 'combines market price mechanism with targeted state intervention'],
        ['Government failure', 'inefficiency or distortions caused by poorly designed state intervention']
      ],
      qs: [
        { q: 'An economy records S = $45 bn, T = $60 bn, M = $35 bn, I = $50 bn, G = $55 bn and X = $50 bn. What happens to national income?', o: ['Contracts by $15 bn because the government runs a budget surplus', 'Remains in equilibrium because T > G cancels X > M', 'Expands with a net injection of +$15 bn (J = $155 bn > W = $140 bn)', 'Contracts by $5 bn because savings exceed exports'], a: 2, e: 'Total injections J = 50 + 55 + 50 = $155 bn exceed total leakages W = 45 + 60 + 35 = $140 bn by +$15 bn, so national income expands.' },
        { q: 'In a two-sector circular flow diagram, how do real flows and money flows move around the inner loop?', o: ['In the same clockwise direction between firms and banks', 'In opposite directions between households and firms', 'Only from households to firms without returning', 'Only through taxation and government transfers'], a: 1, e: 'Households supply factors (real) to firms while receiving factor incomes (money) back; firms supply goods (real) while receiving spending C (money).' }
      ]
    },
    method: {
      title: '1.2 Positive, normative & ceteris paribus',
      words: [
        ['Ceteris paribus', 'Latin for all other things being equal, holding confounding variables constant'],
        ['Positive statement', 'objective, empirically testable and refutable claim about what is or will be'],
        ['Normative statement', 'untestable subjective value judgement about what ought to be'],
        ['Equality', 'positive, statistically measurable sameness of outcomes such as flat taxes'],
        ['Equity', 'normative fairness or justice, often achieved through unequal progressive policies']
      ],
      qs: [
        { q: 'Why is the false claim "Unemployment in Japan is 50%" still classified as a positive statement?', o: ['Because it describes a desirable future economic target', 'Because positive means empirically testable and refutable, not necessarily true', 'Because every numerical statement about unemployment is automatically true', 'Because it uses the normative concept of fairness'], a: 1, e: 'Positive statements are refutable against empirical data — even a blatantly false factual claim is positive because evidence can disprove it.' },
        { q: 'Which policy best illustrates pursuing normative equity rather than strict equality?', o: ['Charging every household an identical flat $1,000 poll tax', 'Paying every worker the exact same hourly wage regardless of job', 'Levying progressive income taxes and offering means-tested bursaries', 'Holding all prices fixed by central decree'], a: 2, e: 'Progressive taxes and means-tested bursaries treat households unequally to reflect ability to pay — a normative vision of equity (fairness).' }
      ]
    },
    thought: {
      title: '1.2 Evolution of economic thought',
      words: [
        ['Invisible Hand (1776)', 'Adam Smith’s competitive price mechanism guiding self-interest toward social welfare'],
        ['Say’s Law', '19th-century classical claim that supply creates its own demand at full employment'],
        ['Keynesian economics (1936)', 'aggregate demand drives output; sticky downward wages justify active fiscal stimulus'],
        ['Monetarism (1970s)', 'Friedman’s stagflation critique emphasizing monetary control, deregulation and market self-correction'],
        ['Behavioural economics', 'bounded rationality, cognitive biases and choice-architecture nudges (Kahneman, Tversky, Thaler)'],
        ['Doughnut Economics (2017)', 'Kate Raworth’s safe and just space between social foundation and ecological ceiling']
      ],
      qs: [
        { q: 'Which real-world crisis undermined simple Keynesian demand management in the 1970s and revived Monetarist / New Classical ideas?', o: ['The 1776 mercantilist tariff dispute', 'Simultaneous high inflation and high unemployment (stagflation) after oil shocks', 'The 2012 UK automatic pension enrolment reform', 'Victorian factory overproduction in the 1860s'], a: 1, e: '1970s stagflation challenged simple Keynesian trade-offs, opening the door to Friedman, Hayek and New Classical monetary/supply-side reforms.' },
        { q: 'How did the UK’s 2012 workplace pension reform apply 21st-century Behavioural Economics?', o: ['By banning workers from spending wages on consumer goods', 'By switching from opt-in to automatic opt-out enrolment, raising participation from ~55% to ~88%', 'By eliminating all private pension funds under central planning', 'By assuming workers act as perfectly rational Homo economicus'], a: 1, e: 'Automatic opt-out choice architecture nudged participation from ~55% to ~88% without bans, countering bounded self-control and status-quo bias.' }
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
