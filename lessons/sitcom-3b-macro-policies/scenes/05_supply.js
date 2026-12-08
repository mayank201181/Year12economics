/* Scene 5: 3.7 Market-based & interventionist supply-side policies (SL).
   Showpiece 1: Animated LRAS Rightward Shift (LRAS1->LRAS2, Yp1->Yp2, PL1->PL2 non-inflationary growth) ->
   Market-Based Pillar 1 (Competition + Natural Monopoly warning) -> Pillars 2 & 3 (Labour + Tax cuts +
   Germany's Hartz 2003-05) -> Interventionist H-T-I-I Grid -> Singapore SkillsFuture & Tuas Mega Port ->
   4-Policy Classification Drill -> Showpiece 2: Dual Effect AD + LRAS -> Port/STEM +8% Worked Example. */
scene('supply', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('macro'); d.who('elast'); d.who('devon'); d.who('curve');

  // 1. SHOWPIECE 1: Animated LRAS Rightward Shift ('lras')
  const lrG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.emerald, 'stroke-width': 4 }, lrG);
  T(lrG, 0, -180, '3.7 SUPPLY-SIDE POLICIES: RIGHTWARD SHIFT OF LRAS (SL)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: origin (-260, 128), x to 95, y to -126
  E('line', { x1: -260, y1: 128, x2: 95, y2: 128, stroke: '#F8FAFC', 'stroke-width': 3.5 }, lrG);
  E('line', { x1: -260, y1: 128, x2: -260, y2: -126, stroke: '#F8FAFC', 'stroke-width': 3.5 }, lrG);
  T(lrG, -82, 184, 'Real GDP (Y)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const ylS = G(lrG); tr(ylS, -322, 2, 1, -90);
  T(ylS, 0, 0, 'Average Price Level (PL)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // AD line: (-230, -90) to (72, 102) -> slope = 192 / 302 = 0.6358
  // At x=-130 (LRAS1): y = -90 + 100*0.6358 = -26.4 -> -26
  // At x=-10 (LRAS2): y = -90 + 220*0.6358 = +49.9 -> +50
  E('line', { x1: -230, y1: -90, x2: 72, y2: 102, stroke: '#38BDF8', 'stroke-width': 4 }, lrG);
  T(lrG, 78, 106, 'AD', { size: 15.5, weight: 800, fill: '#38BDF8' });

  // LRAS1 at x=-130
  E('line', { x1: -130, y1: -112, x2: -130, y2: 128, stroke: '#94A3B8', 'stroke-width': 3.8 }, lrG);
  T(lrG, -130, -118, 'LRAS₁', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(lrG, -130, 148, 'Y_p1', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  E('line', { x1: -260, y1: -26, x2: -130, y2: -26, stroke: '#94A3B8', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, lrG);
  E('circle', { cx: -130, cy: -26, r: 6, fill: '#CBD5E1' }, lrG);
  T(lrG, -268, -22, 'PL₁', { size: 14, weight: 800, anchor: 'end', fill: '#CBD5E1' });

  // Animated LRAS2 at x=-10
  const lr2 = G(lrG);
  E('line', { x1: -10, y1: -112, x2: -10, y2: 128, stroke: '#34D399', 'stroke-width': 4.4 }, lr2);
  T(lr2, -10, -118, 'LRAS₂', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lr2, -10, 148, 'Y_p2', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -260, y1: 50, x2: -10, y2: 50, stroke: '#56D69B', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, lr2);
  E('circle', { cx: -10, cy: 50, r: 7, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, lr2);
  T(lr2, -268, 54, 'PL₂', { size: 14, weight: 800, anchor: 'end', fill: '#56D69B' });
  const lrArr = arrow(lr2, -120, -78, -20, -78, { color: '#56D69B', width: 4, head: 12 });
  const plDn = arrow(lr2, -294, -18, -294, 44, { color: '#56D69B', width: 3.2, head: 10 });

  // Right payoff card
  E('rect', { x: 106, y: -124, width: 234, height: 274, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.5 }, lrG);
  T(lrG, 223, -90, 'LONG-RUN GOALS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lrG, 223, -50, '✓ **Potential GDP ↑**', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(lrG, 223, -26, '(Y_p1 → Y_p2)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(lrG, 223, 10, '✓ **Lower Inflation**', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(lrG, 223, 34, '(PL₁ → PL₂)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(lrG, 223, 70, '✓ **Lower NRU**', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#7DD3FC', font: FB });
  T(lrG, 223, 94, '(Structural + Frictional ↓)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(lrG, 223, 128, '✓ **Export Competitive ↑**', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // 2. Market-Based Pillar 1: Competition ('mktcomp')
  const mcG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, mcG);
  T(mcG, 0, -168, 'MARKET-BASED PILLAR 1: ENCOURAGING COMPETITION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const compItems = [
    [-168, -74, 'DEREGULATION', 'Remove bureaucratic rules &\nlicensing red tape for new firms', '#38BDF8'],
    [168, -74, 'PRIVATISATION', 'Sell SOEs to private sector for\nprofit & cost-efficiency discipline', '#34D399'],
    [-168, 56, 'TRADE LIBERALISATION', 'Cut tariffs & quotas → global\ncompetition + cheaper inputs', '#F5B731'],
    [168, 56, 'ANTI-MONOPOLY RULES', 'Ban cartels & block anti-\ncompetitive mergers', '#A78BFA'],
  ];
  compItems.forEach(([x, y, hd, bd, col]) => {
    E('rect', { x: x - 156, y: y - 54, width: 312, height: 108, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, mcG);
    T(mcG, x, y - 22, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(mcG, x, y + 8 + k * 24, ln, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
  });
  E('rect', { x: -324, y: 126, width: 648, height: 64, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, mcG);
  T(mcG, 0, 154, 'EXAMINER CAUTION: Privatising a **NATURAL MONOPOLY** (water/power grids)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mcG, 0, 178, 'without strong competition regulation just creates a **private monopoly**!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FCA5A5', font: FB });

  // 3. Market-Based Pillars 2 & 3 + Germany Hartz ('mktlab')
  const mlG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, mlG);
  T(mlG, 0, -168, 'MARKET-BASED PILLARS 2 & 3: LABOUR & TAX INCENTIVES', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -134, width: 312, height: 178, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F59E0B', 'stroke-width': 2.6 }, mlG);
  T(mlG, -170, -100, '2. LABOUR MARKET REFORMS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mlG, -170, -64, '• Curb trade-union power', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mlG, -170, -34, '• Reduce unemployment benefits', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mlG, -170, -4, '• Lower / abolish minimum wage', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mlG, -170, 26, '→ Flexible wages & faster hiring', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 14, y: -134, width: 312, height: 178, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.6 }, mlG);
  T(mlG, 170, -100, '3. INCENTIVE TAX CUTS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(mlG, 170, -64, '• Lower **personal income tax**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mlG, 170, -36, '(higher take-home pay incentive)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(mlG, 170, -4, '• Lower **corporate & cap. gains**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(mlG, 170, 26, '(retained profits → I↑ & innovation)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -326, y: 66, width: 652, height: 120, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.6 }, mlG);
  T(mlG, 0, 102, 'REAL-WORLD CASE: GERMANY’S HARTZ REFORMS (2003–2005)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mlG, 0, 134, 'Shorter jobless benefits + modern job centres + flexible "mini-jobs"', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mlG, 0, 164, 'Unemployment fell **~11% (2005) → under 4% (2018)** — trade-off: **higher low-wage inequality**!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FCA5A5', font: FB });

  // 4. Interventionist H-T-I-I Grid ('htii')
  const htG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, htG);
  T(htG, 0, -168, 'INTERVENTIONIST SUPPLY-SIDE: REMEMBER H–T–I–I!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const htiis = [
    [-168, -68, 'H · HUMAN CAPITAL', 'Public **education**, STEM / vocational\ntraining (cuts structural joblessness)\n& public **healthcare**', '#34D399'],
    [168, -68, 'T · NEW TECHNOLOGY', '**R&D subsidies**, innovation tax\ncredits & university-industry\nresearch grants', '#38BDF8'],
    [-168, 92, 'I · INFRASTRUCTURE', 'High-speed rail, modern ports,\nclean electricity grids & broadband\n— cuts costs for EVERY firm!', '#F5B731'],
    [168, 92, 'I · INDUSTRIAL POLICY', 'Targeted credit, tax breaks &\nsupport for **SMEs** and strategic\nhigh-value industries', '#A78BFA'],
  ].map(([hx, hy, hd, bd, col]) => {
    const r = G(htG); tr(r, hx, hy);
    E('rect', { x: -158, y: -68, width: 316, height: 136, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, r);
    T(r, 0, -38, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(r, 0, -2 + k * 24, ln, { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  // 5. Singapore Case Study ('sgcase')
  const sgCard = ibeconCard(d.fg,
    '**SINGAPORE INTERVENTIONIST SUPPLY-SIDE IN ACTION:**\n• **SkillsFuture** retraining credits & polytechnic/STEM funding → directly cuts **structural unemployment**!\n• **Tuas Mega Port** & transport infrastructure → expands **LRAS right** to sustain non-inflationary productivity growth despite an ageing workforce!',
    { w: 710, size: 23, tab: 'REAL-WORLD CASE · SINGAPORE', tabCol: '#047857', stroke: IBECON.emerald, boldFill: '#FFE45C' });

  // 6. Classification Worked Example ('classify')
  const clsSteps = ibeconSteps(d.fg, 'WORKED EXAMPLE: MARKET-BASED vs INTERVENTIONIST', [
    ['1. STEM', '**Interventionist** (human capital — lags/cost)'],
    ['2. AIRLINE', '**Market-based** (privatisation; monopoly risk)'],
    ['3. TAX CUT', '**Market-based** (25%→18% — equity risk)'],
    ['4. R&D', '**Interventionist** (tech — "picking losers")'],
  ], { w: 720, stroke: IBECON.violet });

  // 7. SHOWPIECE 2: Dual Effect (AD now + LRAS later) ('dual')
  const duG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, duG);
  T(duG, 0, -180, 'THE CRUCIAL DUAL EFFECT: AD RIGHT NOW, LRAS RIGHT LATER!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: origin (-260, 128), x to 84, y to -126
  E('line', { x1: -260, y1: 128, x2: 84, y2: 128, stroke: '#F8FAFC', 'stroke-width': 3.5 }, duG);
  E('line', { x1: -260, y1: 128, x2: -260, y2: -126, stroke: '#F8FAFC', 'stroke-width': 3.5 }, duG);
  T(duG, -88, 180, 'Real GDP (Y)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const ylDu = G(duG); tr(ylDu, -322, 2, 1, -90);
  T(ylDu, 0, 0, 'Average Price Level (PL)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // LRAS1 & AD1
  E('line', { x1: -140, y1: -112, x2: -140, y2: 128, stroke: '#94A3B8', 'stroke-width': 3.5 }, duG);
  T(duG, -140, -118, 'LRAS₁', { size: 14, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  E('line', { x1: -238, y1: -76, x2: -24, y2: 100, stroke: '#38BDF8', 'stroke-width': 3.5 }, duG);
  T(duG, -18, 106, 'AD₁', { size: 14.5, weight: 800, fill: '#7DD3FC' });

  // Phase 1: AD1 -> AD2
  const duP1 = G(duG);
  E('line', { x1: -152, y1: -102, x2: 62, y2: 76, stroke: '#F5B731', 'stroke-width': 4 }, duP1);
  T(duP1, 66, 84, 'AD₂', { size: 15, weight: 800, fill: '#FFE45C' });
  const duA1 = arrow(duP1, -176, -36, -112, -36, { color: '#FFE45C', width: 3.8, head: 11 });

  // Phase 2: LRAS1 -> LRAS2
  const duP2 = G(duG);
  E('line', { x1: -20, y1: -112, x2: -20, y2: 128, stroke: '#34D399', 'stroke-width': 4.4 }, duP2);
  T(duP2, -20, -118, 'LRAS₂', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const duA2 = arrow(duP2, -128, -76, -32, -76, { color: '#34D399', width: 3.8, head: 11 });

  // Right callout
  E('rect', { x: 106, y: -124, width: 234, height: 274, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F5B731', 'stroke-width': 2.5 }, duG);
  T(duG, 223, -90, 'BOTH CURVES MOVE!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(duG, 223, -50, '**1. Short Run (AD right):**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(duG, 223, -24, 'Building ports/schools → G↑', { size: 13.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(duG, 223, -2, 'Tax cuts → C↑ & I↑ now!', { size: 13.8, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: 126, y1: 20, x2: 320, y2: 20, stroke: '#334155', 'stroke-width': 2 }, duG);
  T(duG, 223, 54, '**2. Long Run (LRAS right):**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(duG, 223, 80, 'Higher productivity & capacity', { size: 13.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(duG, 223, 102, '→ Non-inflationary growth!', { size: 13.8, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 8. Port & STEM +8% Worked Example ('portmath')
  const pmSteps = ibeconSteps(d.fg, 'WORKED EXAMPLE: PORT & STEM POTENTIAL GROWTH', [
    ['POTENTIAL', 'Y_p rises **$500bn → $540bn** (+$40bn)'],
    ['% GROWTH', '(40 ÷ 500) × 100% = **+8% potential GDP**'],
    ['SHORT RUN', 'Building lifts **G** → **AD right** (temp. PL↑)'],
    ['LONG RUN', 'Completion shifts **LRAS** right **+8%**, PL↓!'],
  ], { w: 720, stroke: IBECON.emerald });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mktcomp') - 0.05, { set: 'stage', cast: { macro: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('mktlab') - 0.05, { set: 'stage', cast: { elast: { x: 225, y: 455, s: 0.96, mood: 'smug' } } })
    .shot(at('htii') - 0.05, { set: 'room', cast: { ms_menon: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('sgcase') - 0.05, { conf: 'devon', cast: { devon: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('classify') - 0.05, { set: 'stage', cast: { macro: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('dual') - 0.05, { set: 'stage', cast: { curve: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('portmath') - 0.05, { set: 'stage', cast: { elast: { x: 225, y: 455, s: 0.96, mood: 'happy' } } });

  d.pop(lrG, at('lras') + 0.06, end('lras') + 0.2, 785, 375);
  d.pop(mcG, at('mktcomp') + 0.06, end('mktcomp') + 0.2, 785, 375);
  d.pop(mlG, at('mktlab') + 0.06, end('mktlab') + 0.2, 785, 375);
  d.pop(htG, at('htii') + 0.06, end('htii') + 0.2, 785, 375);
  d.pop(sgCard, at('sgcase') + 0.06, end('sgcase') + 0.2, 785, 375);
  d.pop(clsSteps, at('classify') + 0.06, end('classify') + 0.2, 785, 375);
  d.pop(duG, at('dual') + 0.06, end('dual') + 0.2, 785, 375);
  d.pop(pmSteps, at('portmath') + 0.06, end('portmath') + 0.2, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('lras') && t < at('mktcomp')) {
      const p = P(t, at('lras') + 0.45, 1.1, easeOut);
      op(lr2, p); lrArr.set(p); plDn.set(p);
    }
    if (t >= at('htii') && t < at('sgcase')) {
      htiis.forEach((r, i) => op(r, P(t, at('htii') + 0.25 + i * 1.2, 0.5, easeOut)));
    }
    if (t >= at('classify') && t < at('dual')) {
      clsSteps.step(1 + clamp((t - at('classify')) / 1.8, 0, 3.5));
    }
    if (t >= at('dual') && t < at('portmath')) {
      const p1 = P(t, at('dual') + 0.3, 0.9, easeOut);
      op(duP1, p1); duA1.set(p1);
      const p2 = P(t, mid('dual', 0.45), 0.9, easeOut);
      op(duP2, p2); duA2.set(p2);
    }
    if (t >= at('portmath')) {
      pmSteps.step(1 + clamp((t - at('portmath')) / 1.8, 0, 3.5));
    }
  };
});
