/* Scene 3: 2.4 Behavioural economics [HL].
   Showpiece: Animated Austria (>99% opt-out) vs Germany (~12% opt-in) consent bars,
   3 B's + I grid, $100 Ultimatum Game, Cognitive Biases (Anchoring, Framing, Availability),
   Animated Kahneman & Tversky Prospect Theory Loss Aversion value curve (~2x pain),
   Thaler & Sunstein Choice Architecture & Nudges, Nudge Evaluation, and Firm Objectives (CSR/Satisficing). */
scene('behav', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('stage', ibeconStageBg(d.bg));
  d.add('room', ibeconRoom(d.bg));
  d.who('macro'); d.who('ms_menon'); d.who('devon'); d.who('elast'); d.who('curve');

  // 1. Organ Donor Default Gap: Austria (>99%) vs Germany (~12%) ('organ')
  const orgG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, orgG);
  const hl1 = chip(orgG, 'HL ONLY · 2.4', { size: 16.5, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(hl1, -236, -222, 1, -1.5);
  T(orgG, 0, -172, 'ORGAN DONOR CONSENT: POWER OF A DEFAULT', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bar tracks
  T(orgG, -310, -96, 'AUSTRIA (Opt-Out Default)', { size: 19, weight: 800, fill: '#56D69B' });
  E('rect', { x: -310, y: -78, width: 520, height: 48, rx: 12, fill: 'rgba(255,255,255,0.08)', stroke: '#334155', 'stroke-width': 2 }, orgG);
  const barAut = E('rect', { x: -310, y: -78, width: 0, height: 48, rx: 12, fill: '#10B981' }, orgG);
  const txtAut = T(orgG, 224, -46, '> 99%', { size: 26, weight: 800, fill: '#56D69B' });

  T(orgG, -310, 14, 'GERMANY (Opt-In Default)', { size: 19, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -310, y: 32, width: 520, height: 48, rx: 12, fill: 'rgba(255,255,255,0.08)', stroke: '#334155', 'stroke-width': 2 }, orgG);
  const barGer = E('rect', { x: -310, y: 32, width: 0, height: 48, rx: 12, fill: '#EF4444' }, orgG);
  const txtGer = T(orgG, 224, 64, '~ 12%', { size: 26, weight: 800, fill: '#FCA5A5' });

  E('rect', { x: -310, y: 108, width: 620, height: 80, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, orgG);
  T(orgG, 0, 142, '**87-percentage-point gulf** from one pre-ticked box!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(orgG, 0, 170, 'Rational **Homo economicus** predicts identical rates — real humans stick with defaults.', { size: 14.8, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#C4B5FD', font: FB });

  // 2. Four Departures from Rationality: 3 B's + I ('threeb')
  const tbG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, tbG);
  T(tbG, 0, -176, '[HL] CRITIQUING HOMO ECONOMICUS: 3 B\'s + I', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const quads = [
    [-168, -68, '1. BOUNDED RATIONALITY', 'Herbert Simon: limited time & bandwidth → **heuristics** (shortcuts) & **satisficing**', '#38BDF8'],
    [168, -68, '2. BOUNDED SELF-CONTROL', '**Present bias:** immediate pleasure beats long-run saving or health', '#F59E0B'],
    [-168, 92, '3. BOUNDED SELFISHNESS', 'Altruism, fairness & reciprocity override pure self-interest', '#34D399'],
    [168, 92, '4. IMPERFECT INFORMATION', 'Buyers miss hidden quality, contract terms & future health risks', '#F06A8A'],
  ];
  const qTiles = quads.map(([cx, cy, hd, bd, col]) => {
    const q = G(tbG); tr(q, cx, cy);
    E('rect', { x: -158, y: -66, width: 316, height: 138, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.8 }, q);
    T(q, 0, -34, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    ibeconWrap(bd, 16, 282, FB, 700).forEach((ln, k) => {
      T(q, 0, -4 + k * 24, ln, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    });
    return q;
  });

  // 3. Ultimatum Game ($100 split) ('ultim')
  const ultG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, ultG);
  T(ultG, 0, -162, '[HL] ULTIMATUM GAME ($100 SPLIT): BOUNDED SELFISHNESS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Rational split row ($99 / $1) crossed out
  E('rect', { x: -316, y: -116, width: 632, height: 96, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, ultG);
  T(ultG, -292, -84, 'STRICT RATIONAL THEORY PREDICTS:', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -292, y: -68, width: 490, height: 32, rx: 8, fill: '#334155' }, ultG);
  T(ultG, -47, -46, 'Player 1 keeps $99', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  E('rect', { x: 204, y: -68, width: 88, height: 32, rx: 8, fill: '#EF4444' }, ultG);
  T(ultG, 248, -46, 'P2: $1 ✓?', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const ultStrike = strike(ultG, -296, -52, 296, '#EF4444');

  // Empirical reality row
  const ultReal = G(ultG);
  E('rect', { x: -316, y: 4, width: 632, height: 112, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.8 }, ultReal);
  T(ultReal, -292, 36, 'EMPIRICAL REALITY (BOUNDED SELFISHNESS):', { size: 16.5, weight: 800, fill: '#56D69B' });
  T(ultReal, -292, 68, 'Real Player 2 routinely **REJECTS offers below $25–$30** (both get $0!)', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ultReal, -292, 98, 'Humans sacrifice cash to **punish unfairness** and uphold social norms.', { size: 16.5, weight: 700, fill: '#CBD5E1', boldFill: '#56D69B', font: FB });
  T(ultG, 0, 168, 'Proves pure monetary utility maximization misses real human preferences!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Cognitive Biases: Anchoring, Framing, Availability ('biases')
  const biaG = G(d.fg);
  E('rect', { x: -355, y: -216, width: 710, height: 432, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, biaG);
  T(biaG, 0, -170, '[HL] COGNITIVE BIASES (KAHNEMAN & TVERSKY)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bCards = [
    ['ANCHORING BIAS', 'Over-relying on the first number shown:\nJacket "$280 → **Now $140**" feels cheap even if worth $110!', '#38BDF8'],
    ['FRAMING BIAS', 'Identical facts trigger different choices by wording:\n**"90% fat-free"** yoghurt outsells **"contains 10% fat"**!', '#34D399'],
    ['AVAILABILITY BIAS', 'Judging odds by vivid recent memories:\nHeadline plane crash or flash flood spikes insurance demand!', '#F06A8A'],
  ].map(([hd, bd, col], i) => {
    const r = G(biaG); tr(r, 0, -88 + i * 108);
    E('rect', { x: -324, y: -44, width: 648, height: 92, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -298, -14, hd, { size: 18.5, weight: 800, fill: col });
    bd.split('\n').forEach((ln, k) => T(r, -298, 12 + k * 24, ln, { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  // 5. Showpiece: Animated Prospect Theory Loss Aversion Curve ('lossav')
  const laG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#F97316', 'stroke-width': 4 }, laG);
  T(laG, 0, -182, '[HL] LOSS AVERSION (PROSPECT THEORY VALUE CURVE)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes centred at (-40, -12)
  const ox = -40, oy = -12;
  E('line', { x1: -305, y1: oy, x2: 225, y2: oy, stroke: '#94A3B8', 'stroke-width': 2.5 }, laG);
  E('line', { x1: ox, y1: -146, x2: ox, y2: 146, stroke: '#94A3B8', 'stroke-width': 2.5 }, laG);
  T(laG, ox + 10, -134, 'Value (+)', { size: 15, weight: 800, fill: '#56D69B' });
  T(laG, ox + 10, 144, 'Pain (−)', { size: 15, weight: 800, fill: '#FF6B6B' });
  T(laG, 224, oy - 10, 'Gains (+$)', { size: 15, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(laG, -305, oy - 10, 'Losses (−$)', { size: 15, weight: 800, fill: '#FF6B6B' });

  // Gains concave path & Losses steep convex path
  const gainPath = E('path', { d: `M${ox},${oy} Q${ox + 75},${oy - 72} ${ox + 230},${oy - 94}`, fill: 'none', stroke: '#34D399', 'stroke-width': 4.5 }, laG);
  const lossPath = E('path', { d: `M${ox},${oy} Q${ox - 68},${oy + 96} ${ox - 220},${oy + 146}`, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5 }, laG);
  E('circle', { cx: ox, cy: oy, r: 5.5, fill: '#FFE45C' }, laG);

  // +$100 -> +V at (ox+125, oy-64)
  const gPt = G(laG);
  E('line', { x1: ox + 125, y1: oy, x2: ox + 125, y2: oy - 64, stroke: '#34D399', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, gPt);
  E('line', { x1: ox, y1: oy - 64, x2: ox + 125, y2: oy - 64, stroke: '#34D399', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, gPt);
  E('circle', { cx: ox + 125, cy: oy - 64, r: 6.5, fill: '#34D399' }, gPt);
  T(gPt, ox + 125, oy + 18, '+$100', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gPt, ox - 8, oy - 60, '+V', { size: 15, weight: 800, anchor: 'end', fill: '#56D69B' });

  // -$100 -> ≈-2V at (ox-125, oy+118)
  const lPt = G(laG);
  E('line', { x1: ox - 125, y1: oy, x2: ox - 125, y2: oy + 118, stroke: '#FF6B6B', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, lPt);
  E('line', { x1: ox - 125, y1: oy + 118, x2: ox, y2: oy + 118, stroke: '#FF6B6B', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, lPt);
  E('circle', { cx: ox - 125, cy: oy + 118, r: 7, fill: '#FF6B6B' }, lPt);
  T(lPt, ox - 125, oy - 10, '−$100', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(lPt, ox + 10, oy + 122, '≈ −2V  (2× steeper!)', { size: 15.5, weight: 800, fill: '#FF6B6B' });

  // Right callout inside laG
  E('rect', { x: 185, y: 12, width: 152, height: 128, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#F97316', 'stroke-width': 2.2 }, laG);
  T(laG, 261, 40, 'DRIVES TWO', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(laG, 261, 58, 'KEY EFFECTS:', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(laG, 261, 86, '• Endowment effect', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(laG, 261, 108, '  (mug you own)', { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(laG, 261, 128, '• Status quo bias', { size: 13.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  T(laG, 0, 192, 'Losses hurt roughly **2× more** than equal-sized gains feel good!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });

  // 6. Choice Architecture & Nudges (Thaler & Sunstein) ('arch')
  const archG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, archG);
  T(archG, 0, -176, '[HL] CHOICE ARCHITECTURE (THALER & SUNSTEIN)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(archG, 0, -146, 'Libertarian paternalism: steer choices without bans or heavy taxes', { size: 16, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });
  const levers = [
    ['Default Choice', '**UK 2012 pensions** (~55% → ~88%) · Singapore **HOTA** opt-out', '#34D399'],
    ['Restricted Choice', 'Curate **5 funds** instead of 300 → beats choice overload', '#38BDF8'],
    ['Mandated Choice', 'Require active Yes/No donor box on driving licence', '#F5B731'],
    ['Nudges', 'Eye-level fruit · UK **"9/10"** tax letters · **Nutri-Grade A–D**', '#A78BFA'],
  ].map(([tag, desc, col], i) => {
    const r = G(archG); tr(r, 0, -86 + i * 74);
    E('rect', { x: -326, y: -28, width: 176, height: 54, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -238, 6, tag, { size: 16, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -138, y: -28, width: 464, height: 54, rx: 10, fill: 'rgba(255,255,255,0.05)', stroke: '#334155', 'stroke-width': 2 }, r);
    T(r, -122, 6, desc, { size: 14.2, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // 7. Evaluating Nudges ('evaln')
  const evCmp = ibeconCompare(d.fg,
    { title: '✓  STRENGTHS OF NUDGES', col: IBECON.good, body: '• **Very low fiscal cost**\n• Preserves **consumer sovereignty** (freedom to opt out)\n• Fast for inertia issues (pensions, organs, tax)' },
    { title: '✗  LIMITS & EXAM TRAP', col: IBECON.bad, body: '• Too weak alone on **addiction / carbon**\n• Risk of corporate **sludge** or low **5%** default anchor\n• **Taxes & bans are NOT nudges!**' },
    { w: 720 });

  // 8. Critique of Business Profit Maximization ('firms')
  const fmG = G(d.fg);
  E('rect', { x: -355, y: -214, width: 710, height: 428, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, fmG);
  T(fmG, 0, -166, '[HL] BEYOND SHORT-RUN PROFIT MAXIMIZATION (MC = MR)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fmG, 0, -134, 'Divorce of ownership from control (**Principal–Agent Problem**): managers ≠ shareholders', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });
  const fRows = [
    ['1. SATISFICING', 'Earn "good enough" profit for steady dividends, job security & lower stress.', '#38BDF8'],
    ['2. MARKET SHARE / GROWTH', 'Build brand dominance, deter rivals, unlock scale economies & executive bonuses.', '#F5B731'],
    ['3. CORPORATE SOCIAL RESPONSIBILITY', 'Carbon neutrality & fair-trade — genuine ethics or long-run brand protection.', '#34D399'],
  ].map(([hd, bd, col], i) => {
    const r = G(fmG); tr(r, 0, -68 + i * 94);
    E('rect', { x: -324, y: -36, width: 648, height: 78, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -298, -8, hd, { size: 17.5, weight: 800, fill: col });
    T(r, -298, 20, bd, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  d.shot(0, { set: 'stage', cast: { macro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('threeb') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ultim') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('biases') - 0.05, { conf: 'elast', cast: { elast: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('lossav') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'shock' } } })
    .shot(at('arch') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('evaln') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('firms') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(orgG, at('organ') + 0.06, end('organ') + 0.2, 780, 385);
  d.pop(tbG, at('threeb') + 0.06, end('threeb') + 0.2, 780, 385);
  d.pop(ultG, at('ultim') + 0.06, end('ultim') + 0.2, 780, 380);
  d.pop(biaG, at('biases') + 0.06, end('biases') + 0.2, 785, 380);
  d.pop(laG, at('lossav') + 0.06, end('lossav') + 0.2, 780, 385);
  d.pop(archG, at('arch') + 0.06, end('arch') + 0.2, 785, 385);
  d.pop(evCmp, at('evaln') + 0.06, end('evaln') + 0.2, 785, 380);
  d.pop(fmG, at('firms') + 0.06, end('firms') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('organ') && t <= end('organ') + 0.3) {
      const p1 = P(t, at('organ') + 0.25, 0.9, easeOut);
      attr(barAut, 'width', 515 * p1); op(txtAut, p1);
      const p2 = P(t, mid('organ', 0.42), 0.7, easeOut);
      attr(barGer, 'width', 64 * p2); op(txtGer, p2);
    }
    if (t >= at('threeb') && t <= end('threeb') + 0.3) {
      qTiles.forEach((q, i) => op(q, P(t, at('threeb') + 0.2 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('ultim') && t <= end('ultim') + 0.3) {
      ultStrike.set(P(t, mid('ultim', 0.45), 0.45, easeOut));
      op(ultReal, P(t, mid('ultim', 0.55), 0.45, pop));
    }
    if (t >= at('biases') && t <= end('biases') + 0.3) {
      bCards.forEach((r, i) => op(r, P(t, at('biases') + 0.2 + i * 0.85, 0.35, pop)));
    }
    if (t >= at('lossav') && t <= end('lossav') + 0.3) {
      op(gainPath, P(t, at('lossav') + 0.15, 0.6, easeOut));
      op(gPt, P(t, mid('lossav', 0.3), 0.45, pop));
      op(lossPath, P(t, mid('lossav', 0.25), 0.7, easeOut));
      op(lPt, P(t, mid('lossav', 0.52), 0.45, pop));
    }
    if (t >= at('arch') && t <= end('arch') + 0.3) {
      levers.forEach((r, i) => op(r, P(t, at('arch') + 0.2 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('firms') && t <= end('firms') + 0.4) {
      fRows.forEach((r, i) => op(r, P(t, at('firms') + 0.25 + i * 0.7, 0.35, pop)));
    }
  };
});
