/* Scene 5: 3.4 Inequality, Lorenz Curve, Gini Coefficient & Poverty.
   Showpiece: Animated Lorenz Curve SVG with shaded Area A & Area B (Country A vs Country B),
   Gini = 0.18 / 0.50 = 0.36 + Nordic vs South Africa spectrum, and Absolute/Relative/MIS/MPI dashboard! */
scene('ineq', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro'); d.who('devon');

  // 1. Equality vs Equity & Income vs Wealth ('eqvs')
  const eqG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, eqG);
  T(eqG, 0, -176, '3.4 EQUALITY vs EQUITY  &  INCOME vs WEALTH', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const eqTiles = [
    [-168, -62, 'EQUALITY (POSITIVE)', 'Identical income shares or\noutcomes — measurable fact.', '#38BDF8'],
    [168, -62, 'EQUITY (NORMATIVE)', 'Fairness & social justice —\ndepends on value judgements!', '#34D399'],
    [-168, 92, 'INCOME (FLOW)', 'Stream of earnings over time\n(wages, rent, interest, profit).', '#F5B731'],
    [168, 92, 'WEALTH (STOCK)', 'Net assets minus debts at a point\nin time — FAR more unequal!', '#A78BFA'],
  ].map(([qx, qy, hd, bd, col]) => {
    const r = G(eqG); tr(r, qx, qy);
    E('rect', { x: -158, y: -66, width: 316, height: 132, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, 0, -30, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(r, 0, 8 + k * 26, ln, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return r;
  });
  T(eqG, 0, 192, 'Why is wealth more unequal? Higher savings, compounding returns & inheritance!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. SHOWPIECE: Animated Lorenz Curve & Shaded Gini Areas A & B ('lorenz')
  const lorG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, lorG);
  T(lorG, 0, -184, 'THE LORENZ CURVE & GINI COEFFICIENT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Square plot: x from -270 to -30 (width 240), y from 116 down to -124 (height 240)
  E('rect', { x: -270, y: -124, width: 240, height: 240, fill: 'rgba(15,23,42,0.88)', stroke: '#475569', 'stroke-width': 1.5 }, lorG);
  for (let i = 1; i <= 4; i++) {
    E('line', { x1: -270 + i * 48, y1: -124, x2: -270 + i * 48, y2: 116, stroke: 'rgba(255,255,255,0.08)', 'stroke-width': 1 }, lorG);
    E('line', { x1: -270, y1: 116 - i * 48, x2: -30, y2: 116 - i * 48, stroke: 'rgba(255,255,255,0.08)', 'stroke-width': 1 }, lorG);
  }

  // Shaded Area A & Area B for Country B quintiles: (0,0),(20,4),(40,12),(60,25),(80,46),(100,100)
  // Coordinates: (-270,116), (-222,106.4), (-174,87.2), (-126,56), (-78,5.6), (-30,-124)
  const areaA = E('path', { d: 'M -270 116 L -30 -124 L -78 5.6 L -126 56 L -174 87.2 L -222 106.4 Z', fill: 'rgba(245,183,49,0.34)' }, lorG);
  const areaB = E('path', { d: 'M -270 116 L -222 106.4 L -174 87.2 L -126 56 L -78 5.6 L -30 -124 L -30 116 Z', fill: 'rgba(20,184,166,0.28)' }, lorG);

  // Axes
  E('line', { x1: -270, y1: 116, x2: -26, y2: 116, stroke: '#F8FAFC', 'stroke-width': 3 }, lorG);
  E('line', { x1: -270, y1: 116, x2: -270, y2: -128, stroke: '#F8FAFC', 'stroke-width': 3 }, lorG);
  T(lorG, -150, 152, 'Cumulative % Population', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const yAxL = T(lorG, -314, -4, 'Cumulative % Income', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  yAxL.setAttribute('transform', 'rotate(-90 -314 -4)');
  [0, 20, 40, 60, 80, 100].forEach((v, i) => {
    T(lorG, -270 + i * 48, 134, String(v), { size: 11.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(lorG, -278, 120 - i * 48, String(v), { size: 11.5, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });

  // 45-degree Line of Perfect Equality
  E('line', { x1: -270, y1: 116, x2: -30, y2: -124, stroke: '#E2E8F0', 'stroke-width': 2.6, 'stroke-dasharray': '7 5' }, lorG);
  const eq45 = T(lorG, -176, -28, 'Perfect Equality (45°)', { size: 12.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  eq45.setAttribute('transform', 'rotate(-45 -176 -28)');

  // Country A (more equal) & Country B (less equal)
  const lorA = E('path', { d: 'M -270 116 Q -150 72 -30 -124', fill: 'none', stroke: '#34D399', 'stroke-width': 3.2, 'stroke-dasharray': '6 4' }, lorG);
  const lorB = E('path', { d: 'M -270 116 L -222 106.4 L -174 87.2 L -126 56 L -78 5.6 L -30 -124', fill: 'none', stroke: '#F5B731', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, lorG);
  const lblA = T(lorG, -140, 34, 'A', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lblB = T(lorG, -76, 86, 'B', { size: 22, weight: 800, anchor: 'middle', fill: '#5EEAD4' });

  // Right legend & formula card
  E('rect', { x: 4, y: -128, width: 328, height: 274, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F5B731', 'stroke-width': 2.5 }, lorG);
  T(lorG, 168, -96, 'GINI FORMULA & SCALE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 24, y1: -66, x2: 64, y2: -66, stroke: '#34D399', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, lorG);
  T(lorG, 74, -61, 'Country A (more equal)', { size: 14.5, weight: 800, fill: '#56D69B', font: FB });
  E('line', { x1: 24, y1: -40, x2: 64, y2: -40, stroke: '#F5B731', 'stroke-width': 4 }, lorG);
  T(lorG, 74, -35, 'Country B (less equal)', { size: 14.5, weight: 800, fill: '#FFE45C', font: FB });

  E('rect', { x: 24, y: -12, width: 288, height: 52, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2 }, lorG);
  T(lorG, 168, 20, 'Gini = A ÷ (A + B) = 2A', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(lorG, 168, 70, '• Gini = 0: perfect equality', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(lorG, 168, 96, '• Gini = 1: max inequality', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(lorG, 168, 126, 'Further bow outward → larger A!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lorG, 0, 194, 'Since triangle area beneath 45° line is **A + B = 0.5**, **Gini = 2A**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Worked Gini Calculation & Real-World Spectrum ('ginicalc')
  const gcG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, gcG);
  T(gcG, 0, -176, '[SL/HL] GINI CALCULATION & REAL-WORLD SPECTRUM', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -144, width: 652, height: 104, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gcG);
  T(gcG, 0, -110, 'Country L:  Area A = 0.18   ·   Area B = 0.32', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(gcG, 0, -70, 'Gini = 0.18 ÷ (0.18 + 0.32) = 0.18 ÷ 0.50 = **0.36**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Gini spectrum bar (0.0 to 1.0 across x=-280..280, width=560)
  T(gcG, 0, -4, 'POST-TAX GINI REAL-WORLD ANCHORS', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -280, y: 18, width: 560, height: 22, rx: 11, fill: linGrad('#10B981', '#EF4444', false) }, gcG);
  T(gcG, -280, 58, '0.0', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(gcG, 0, 58, '0.5', { size: 13.5, weight: 800, anchor: 'middle', fill: '#F5B731', font: FB });
  T(gcG, 280, 58, '1.0', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  // Markers: Nordic (~0.27 -> -280 + 0.27*560 = -128.8), South Africa (>0.60 -> -280 + 0.62*560 = +67.2)
  const mkNord = G(gcG);
  E('circle', { cx: -129, cy: 29, r: 9, fill: '#FFFFFF', stroke: '#10B981', 'stroke-width': 3.5 }, mkNord);
  T(mkNord, -129, 86, 'Denmark & Norway', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mkNord, -129, 106, '~0.26 – 0.28', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const mkSA = G(gcG);
  E('circle', { cx: 67, cy: 29, r: 9, fill: '#FFFFFF', stroke: '#EF4444', 'stroke-width': 3.5 }, mkSA);
  T(mkSA, 67, 86, 'South Africa', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mkSA, 67, 106, '> 0.60', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -326, y: 128, width: 652, height: 64, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.2 }, gcG);
  T(gcG, 0, 155, 'EXAM TRAP: A lower Gini does NOT guarantee less absolute poverty!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(gcG, 0, 178, 'A very poor economy can share poverty equally (low Gini) yet suffer severe deprivation.', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 4. Absolute, Relative, MIS & MPI Poverty Dashboard ('poverty')
  const povG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, povG);
  T(povG, 0, -178, 'MEASURING POVERTY: SINGLE & COMPOSITE INDICATORS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const povCards = [
    [-168, -62, 'ABSOLUTE POVERTY', 'Cannot afford survival basics\nWorld Bank: $3.00/day (2021 PPP)\n(raised from $2.15 in June 2025)', '#FF6B6B'],
    [168, -62, 'RELATIVE POVERTY', 'Income below 50%–60% of\nnational median income —\ntracks social exclusion', '#F5B731'],
    [-168, 102, 'MINIMUM INCOME (MIS)', 'Minimum budget needed for a\nsocially acceptable standard\nof living in a given society', '#38BDF8'],
    [168, 102, 'MULTIDIMENSIONAL (MPI)', 'Composite: 3 dimensions\n(Health · Education · Living)\nacross 10 non-income metrics!', '#34D399'],
  ].map(([qx, qy, hd, bd, col]) => {
    const r = G(povG); tr(r, qx, qy);
    E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, r);
    T(r, 0, -44, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(r, 0, -10 + k * 24, ln, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return r;
  });

  // 5. Causes & Consequences of Inequality ('causes')
  const csG = ibeconCompare(d.fg,
    {
      title: 'CAUSES OF INEQUALITY',
      col: '#F59E0B',
      body: '• Unequal education & health (human capital)\n• Unequal wealth, capital & inheritance\n• Skill-biased technology & globalization\n• Structural unemployment, discrimination & regressive taxes',
    },
    {
      title: 'CONSEQUENCES & BALANCE',
      col: '#38BDF8',
      body: '• Poorer health & trapped social mobility\n• **Lower aggregate consumption** (poorer households have higher **MPC**!)\n• Crime & social instability\n• Balanced vs work & investment incentives',
    },
    { w: 710 });

  d.shot(0, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('lorenz') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('ginicalc') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('poverty') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'neutral' } } })
    .shot(at('causes') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(eqG, at('eqvs') + 0.06, end('eqvs') + 0.2, 785, 385);
  d.pop(lorG, at('lorenz') + 0.06, end('lorenz') + 0.2, 780, 385);
  d.pop(gcG, at('ginicalc') + 0.06, end('ginicalc') + 0.2, 780, 385);
  d.pop(povG, at('poverty') + 0.06, end('poverty') + 0.2, 785, 385);
  d.pop(csG, at('causes') + 0.06, end('causes') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('eqvs') && t <= end('eqvs') + 0.3) {
      eqTiles.forEach((r, i) => op(r, P(t, at('eqvs') + 0.2 + i * 0.6, 0.4, pop)));
    }
    if (t >= at('lorenz') && t <= end('lorenz') + 0.3) {
      op(lorA, P(t, at('lorenz') + 0.2, 0.6, easeOut));
      attr(lorB, 'stroke-dashoffset', (1 - P(t, at('lorenz') + 0.55, 1.4, easeOut)).toFixed(4));
      const pSh = P(t, mid('lorenz', 0.45), 0.7, easeOut);
      op(areaA, pSh); op(areaB, pSh); op(lblA, pSh); op(lblB, pSh);
    }
    if (t >= at('ginicalc') && t <= end('ginicalc') + 0.3) {
      op(mkNord, P(t, mid('ginicalc', 0.35), 0.45, pop));
      op(mkSA, P(t, mid('ginicalc', 0.55), 0.45, pop));
    }
    if (t >= at('poverty') && t <= end('poverty') + 0.3) {
      povCards.forEach((r, i) => op(r, P(t, at('poverty') + 0.2 + i * 0.65, 0.4, pop)));
    }
  };
});
