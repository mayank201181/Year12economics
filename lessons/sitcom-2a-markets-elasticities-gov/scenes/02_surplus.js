/* Scene 2: 2.3 Social surplus & HL linear math.
   Showpiece: Animated Consumer Surplus (CS) & Producer Surplus (PS) triangles around MB=MC,
   Allocative Efficiency vs Equity ($5,000 drug), and [HL] Coffee Beans Linear Market
   (Q_d = 120 - 4P, Q_s = -30 + 6P -> P_e=$15, Q_e=60k, CS=$450k, PS=$300k, Total=$750k) + intercept trap! */
scene('surplus', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('stage', ibeconStageBg(d.bg));
  d.add('room', ibeconRoom(d.bg));
  d.who('curve'); d.who('ms_menon'); d.who('macro'); d.who('elast'); d.who('devon');

  // 1. Consumer Surplus + Producer Surplus & Allocative Efficiency ('csps' & 'alloc')
  const surpG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, surpG);
  const sTitle = T(surpG, 0, -180, 'CONSUMER SURPLUS (CS) & PRODUCER SURPLUS (PS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plot left side: origin (-268, 128), E at (-100, 6)
  // D = MB: (-268, -110) to (40, 102); S = MC: (-268, 92) to (40, -66)
  const csPoly = E('polygon', { points: '-268,-110 -268,6 -100,6', fill: '#14B8A6', 'fill-opacity': 0.32 }, surpG);
  const psPoly = E('polygon', { points: '-268,6 -268,92 -100,6', fill: '#F59E0B', 'fill-opacity': 0.30 }, surpG);
  const csLbl = T(surpG, -206, -24, 'CS', { size: 22, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  const psLbl = T(surpG, -206, 46, 'PS', { size: 22, weight: 800, anchor: 'middle', fill: '#FCD34D' });

  // Under/overproduction wedges (shown in 'alloc')
  const allocWedge = G(surpG);
  E('polygon', { points: '-172,-44 -172,43 -100,6', fill: '#38BDF8', 'fill-opacity': 0.25, stroke: '#38BDF8', 'stroke-width': 2 }, allocWedge);
  T(allocWedge, -184, 108, 'Q<Q_e: MB>MC', { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('polygon', { points: '-100,6 -36,-27 -36,50', fill: '#FF6B6B', 'fill-opacity': 0.28, stroke: '#FF6B6B', 'stroke-width': 2 }, allocWedge);
  T(allocWedge, -20, 108, 'Q>Q_e: MC>MB', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Axes & curves
  E('line', { x1: -268, y1: 128, x2: 72, y2: 128, stroke: '#F8FAFC', 'stroke-width': 3.5 }, surpG);
  E('line', { x1: -268, y1: 128, x2: -268, y2: -130, stroke: '#F8FAFC', 'stroke-width': 3.5 }, surpG);
  T(surpG, -278, -118, 'P ($)', { size: 15.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(surpG, 72, 152, 'Quantity', { size: 15.5, weight: 800, anchor: 'end', fill: '#CBD5E1', font: FB });
  E('line', { x1: -268, y1: -110, x2: 40, y2: 102, stroke: '#14B8A6', 'stroke-width': 4.5 }, surpG);
  T(surpG, 44, 108, 'D = MB', { size: 15.5, weight: 800, fill: '#5EEAD4' });
  E('line', { x1: -268, y1: 92, x2: 40, y2: -66, stroke: '#F59E0B', 'stroke-width': 4.5 }, surpG);
  T(surpG, 42, -62, 'S = MC', { size: 15.5, weight: 800, fill: '#FCD34D' });
  E('line', { x1: -268, y1: 6, x2: -100, y2: 6, stroke: '#E2E8F0', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, surpG);
  E('line', { x1: -100, y1: 6, x2: -100, y2: 128, stroke: '#E2E8F0', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, surpG);
  E('circle', { cx: -100, cy: 6, r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, surpG);
  T(surpG, -278, 11, 'P_e', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(surpG, -100, 150, 'Q_e', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right info cards switching between 'csps' and 'alloc'
  const infoCS = G(surpG);
  E('rect', { x: 102, y: -124, width: 230, height: 266, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#14B8A6', 'stroke-width': 2.5 }, infoCS);
  T(infoCS, 217, -92, 'SOCIAL SURPLUS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(infoCS, 217, -56, 'Consumer Surplus:', { size: 16, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(infoCS, 217, -34, 'Willingness to pay − P_e', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(infoCS, 217, -14, '(below D, above P_e)', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  E('line', { x1: 122, y1: 8, x2: 312, y2: 8, stroke: '#334155', 'stroke-width': 2 }, infoCS);
  T(infoCS, 217, 38, 'Producer Surplus:', { size: 16, weight: 800, anchor: 'middle', fill: '#FCD34D' });
  T(infoCS, 217, 60, 'P_e − min acceptable P', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(infoCS, 217, 80, '(above S, below P_e)', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(infoCS, 217, 118, 'Total = CS + PS', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const infoAlloc = G(surpG);
  E('rect', { x: 102, y: -124, width: 230, height: 266, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#FFE45C', 'stroke-width': 2.5 }, infoAlloc);
  T(infoAlloc, 217, -92, 'ALLOCATIVE EFFICIENCY', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(infoAlloc, 217, -54, 'At E: MB = MC', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(infoAlloc, 217, -24, 'CS + PS is MAXIMISED!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(infoAlloc, 217, 16, 'Below Q_e (MB > MC):', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(infoAlloc, 217, 38, 'Extra units add surplus', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(infoAlloc, 217, 74, 'Above Q_e (MC > MB):', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(infoAlloc, 217, 96, 'Extra units destroy surplus', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  T(surpG, 0, 186, 'Assumes competitive market with **zero externalities** (tested in Unit 2B!)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 2. Efficiency vs Equity ('equity')
  const eqCard = ibeconCard(d.fg,
    '**ALLOCATIVE EFFICIENCY ≠ EQUITY (FAIRNESS)!**\n• A **$5,000** life-saving drug clears where **MB = MC** (max total dollar surplus)\n• Yet low-income households with zero ability to pay are priced out\n• That **Efficiency vs Equity** tension drives Section 2.7 intervention!',
    { w: 710, size: 23, tab: 'EVALUATION · KEY CONCEPTS', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#FFE45C' });

  // 3. Showpiece [HL]: Coffee Beans Linear Market ('lineq', 'lincs', 'linps')
  const hlG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, hlG);
  const hlBdg = chip(hlG, 'HL WORKED EXAMPLE', { size: 16.5, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(hlBdg, -220, -228, 1, -1.5);
  T(hlG, 0, -178, 'COFFEE BEANS: LINEAR EQUILIBRIUM & SURPLUS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinate system: Q in [0..120] -> x in [-266..-26] (scale 2.0 px/unit); P in [0..30] -> y in [124..-101] (scale 7.5 px/$)
  const gx = q => -266 + q * 2.0, gy = p => 124 - p * 7.5;
  // Exact CS triangle: (0,30), (0,15), (60,15) -> (-266,-101), (-266,11.5), (-146,11.5)
  const hlCS = E('polygon', { points: `${gx(0)},${gy(30)} ${gx(0)},${gy(15)} ${gx(60)},${gy(15)}`, fill: '#14B8A6', 'fill-opacity': 0.34 }, hlG);
  const hlCSL = T(hlG, gx(21), gy(20.5), 'CS=$450k', { size: 15, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  // Exact PS triangle: (0,15), (0,5), (60,15) -> (-266,11.5), (-266,86.5), (-146,11.5)
  const hlPS = E('polygon', { points: `${gx(0)},${gy(15)} ${gx(0)},${gy(5)} ${gx(60)},${gy(15)}`, fill: '#F59E0B', 'fill-opacity': 0.32 }, hlG);
  const hlPSL = T(hlG, gx(21), gy(11.5), 'PS=$300k', { size: 15, weight: 800, anchor: 'middle', fill: '#FCD34D' });

  // Axes
  E('line', { x1: gx(0), y1: gy(0), x2: gx(126), y2: gy(0), stroke: '#F8FAFC', 'stroke-width': 3 }, hlG);
  E('line', { x1: gx(0), y1: gy(0), x2: gx(0), y2: gy(33), stroke: '#F8FAFC', 'stroke-width': 3 }, hlG);
  T(hlG, gx(0) - 8, gy(32), 'P ($)', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(hlG, gx(124), gy(0) + 22, 'Q (000 bags)', { size: 14, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });

  // Curves: D: (0,30)->(120,0); S: (0,5)->(120,25)
  E('line', { x1: gx(0), y1: gy(30), x2: gx(120), y2: gy(0), stroke: '#14B8A6', 'stroke-width': 4 }, hlG);
  T(hlG, gx(106), gy(4.5), 'D', { size: 16, weight: 800, fill: '#5EEAD4' });
  E('line', { x1: gx(0), y1: gy(5), x2: gx(120), y2: gy(25), stroke: '#F59E0B', 'stroke-width': 4 }, hlG);
  T(hlG, gx(114), gy(27), 'S', { size: 16, weight: 800, fill: '#FCD34D' });

  // Key intercepts & equilibrium ticks
  E('line', { x1: gx(0), y1: gy(15), x2: gx(60), y2: gy(15), stroke: '#E2E8F0', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, hlG);
  E('line', { x1: gx(60), y1: gy(15), x2: gx(60), y2: gy(0), stroke: '#E2E8F0', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, hlG);
  E('circle', { cx: gx(60), cy: gy(15), r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, hlG);
  T(hlG, gx(0) - 8, gy(30) + 5, '$30', { size: 15, weight: 800, anchor: 'end', fill: '#5EEAD4' });
  T(hlG, gx(0) - 8, gy(15) + 5, '$15', { size: 15.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(hlG, gx(0) - 8, gy(5) + 5, '$5', { size: 15, weight: 800, anchor: 'end', fill: '#FCD34D' });
  T(hlG, gx(60), gy(0) + 20, '60', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hlG, gx(120), gy(0) + 20, '120', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8' });

  // Right side: 3 stepped calculation cards
  const st1 = G(hlG);
  E('rect', { x: 18, y: -146, width: 314, height: 84, rx: 12, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, st1);
  T(st1, 175, -118, '1. EQUILIBRIUM (Q_d = Q_s)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(st1, 175, -94, '120 − 4P = −30 + 6P → 150 = 10P', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(st1, 175, -72, '**P_e = $15**  ·  **Q_e = 60** thousand bags', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const st2 = G(hlG);
  E('rect', { x: 18, y: -50, width: 314, height: 86, rx: 12, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.5 }, st2);
  T(st2, 175, -22, '2. CONSUMER SURPLUS (Q_d = 0)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(st2, 175, 2, '0 = 120 − 4P → P_max = $30', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(st2, 175, 26, 'CS = ½ × 60 × (30−15) = **$450k**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  const st3 = G(hlG);
  E('rect', { x: 18, y: 48, width: 314, height: 96, rx: 12, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 2.5 }, st3);
  T(st3, 175, 76, '3. PRODUCER SURPLUS (Q_s = 0)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCD34D' });
  T(st3, 175, 98, '0 = −30 + 6P → P_min = $5', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(st3, 175, 120, 'PS = ½ × 60 × (15−5) = **$300k**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCD34D', font: FB });
  T(st3, 175, 139, 'Total Social Surplus = **$750k / wk**', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  T(hlG, 0, 192, 'Verify Q_e in supply too: −30 + 6(15) = **60** thousand bags ✓', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 4. [HL] Paper 3 Intercept Trap Compare ('trapint')
  const trapCmp = ibeconCompare(d.fg,
    { title: '✗  CLASSIC HL PAPER 3 TRAP', body: 'Using horizontal **Q-intercept a = 120** as triangle height:\n½ × 60 × (120 − 15) = WRONG!\nCosts every welfare mark.' },
    { title: '✓  SOLVE Q = 0 FIRST!', body: 'Triangle height sits on the **vertical P-axis**:\n**P_max = a / b** = 120 / 4 = **$30**\n**P_min = −c / d** = 30 / 6 = **$5**' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('alloc') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('equity') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('lineq') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('lincs') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('linps') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('trapint') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(surpG, at('csps') + 0.06, end('alloc') + 0.2, 780, 385);
  d.pop(eqCard, at('equity') + 0.06, end('equity') + 0.2, 785, 370);
  d.pop(hlG, at('lineq') + 0.06, end('linps') + 0.2, 780, 385);
  d.pop(trapCmp, at('trapint') + 0.06, end('trapint') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('csps') && t <= end('alloc') + 0.3) {
      const inAlloc = t >= at('alloc') - 0.05;
      setText(sTitle, inAlloc ? 'ALLOCATIVE EFFICIENCY: MB = MC MAXIMISES CS + PS' : 'CONSUMER SURPLUS (CS) & PRODUCER SURPLUS (PS)');
      op(csPoly, P(t, at('csps') + 0.25, 0.6, easeOut));
      op(csLbl, P(t, at('csps') + 0.35, 0.5, easeOut));
      op(psPoly, P(t, mid('csps', 0.48), 0.6, easeOut));
      op(psLbl, P(t, mid('csps', 0.55), 0.5, easeOut));
      op(infoCS, inAlloc ? 0 : 1);
      op(infoAlloc, inAlloc ? 1 : 0);
      op(allocWedge, inAlloc ? P(t, at('alloc') + 0.15, 0.7, easeOut) : 0);
    }
    if (t >= at('lineq') && t <= end('linps') + 0.3) {
      op(st1, P(t, at('lineq') + 0.2, 0.5, pop));
      const pCS = P(t, at('lincs') + 0.15, 0.6, easeOut);
      op(hlCS, pCS); op(hlCSL, pCS); op(st2, pCS);
      const pPS = P(t, at('linps') + 0.15, 0.6, easeOut);
      op(hlPS, pPS); op(hlPSL, pPS); op(st3, pPS);
    }
  };
});
