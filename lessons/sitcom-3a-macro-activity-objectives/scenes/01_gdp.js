/* Scene 1: 3.1 Measuring Economic Activity — GDP, GNI, Deflator, PPP, Business Cycle & Well-Being.
   Showpiece: Country X inflation illusion, National Accounts ledger crossing out $40bn pensions,
   Deflator 5.0% real growth proof, and animated Business Cycle wave around potential output trend! */
scene('gdp', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro'); d.who('devon');

  // 1. Discovery Hook: Country X Nominal vs Real GDP per capita ('countryx')
  const cxG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, cxG);
  T(cxG, 0, -176, 'DISCOVERY: COUNTRY X NOMINAL vs REAL LIVING STANDARDS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cxRows = [
    ['Nominal GDP', '$500 bn → $550 bn (+10%)', '#38BDF8', 0.92],
    ['Price Level (Inflation)', 'Rose +10% (pure price rise!)', '#F59E0B', 0.72],
    ['Real GDP (Deflated)', '$550 ÷ 1.10 = $500 bn (0% growth!)', '#34D399', 0.84],
    ['Population +5%', 'Real GDP per capita FELL ~4.8%!', '#FF6B6B', 0.68],
  ];
  const cxBars = cxRows.map(([lbl, val, col, frac], i) => {
    const r = G(cxG); tr(r, 0, -110 + i * 74);
    E('rect', { x: -326, y: -26, width: 652, height: 58, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -2, lbl, { size: 17, weight: 800, fill: col });
    T(r, 304, -2, val, { size: 16.5, weight: 800, anchor: 'end', fill: '#FFFFFF', font: FB });
    E('rect', { x: -304, y: 12, width: 608, height: 10, rx: 5, fill: 'rgba(255,255,255,0.1)' }, r);
    const fillB = E('rect', { x: -304, y: 12, width: 0, height: 10, rx: 5, fill: col }, r);
    r.fillB = fillB; r.tw = 608 * frac;
    return r;
  });
  T(cxG, 0, 190, 'Always **deflate nominal figures** and **divide by population** before judging welfare!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Three Equivalent Approaches to GDP ('threeways')
  const twG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, twG);
  T(twG, 0, -178, '3.1 THREE EQUIVALENT APPROACHES TO GDP', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(twG, 0, -144, 'Total value of all **final** goods & services produced **within borders** (1 year)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  const meths = [
    ['1. EXPENDITURE', 'GDP = C + I + G + (X − M)  (spending tap; subtract imports M!)', '#38BDF8'],
    ['2. INCOME', 'Wages (labour) + Rent (land) + Interest (capital) + Profit', '#34D399'],
    ['3. OUTPUT', 'Sum Gross Value Added at each stage — stops double counting!', '#F5B731'],
  ].map(([hd, bd, col], i) => {
    const r = G(twG); tr(r, 0, -82 + i * 76);
    E('rect', { x: -326, y: -28, width: 652, height: 60, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -3, hd, { size: 17, weight: 800, fill: col });
    T(r, -304, 21, bd, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  E('rect', { x: -326, y: 124, width: 652, height: 74, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, twG);
  T(twG, 0, 152, 'EXCLUDE FROM GDP (ZERO CURRENT FINAL OUTPUT):', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(twG, 0, 180, 'Transfer payments (pensions/benefits) · Intermediate goods · Second-hand · Shares', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Worked Example [SL]: GDP & GNI Calculation ('workedgdp')
  const wgG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, wgG);
  T(wgG, 0, -180, '[SL] WORKED EXAMPLE: CALCULATING GDP & GNI', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left ledger table
  E('rect', { x: -330, y: -146, width: 312, height: 320, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, wgG);
  T(wgG, -174, -114, 'NATIONAL ACCOUNTS ($ bn)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const acct = [
    ['Consumption (C)', '$310 bn', '#F8FAFC'],
    ['Investment (I)', '$95 bn', '#F8FAFC'],
    ['Govt Purchases (G)', '$110 bn', '#F8FAFC'],
    ['State Pensions', '$40 bn', '#FCA5A5'],
    ['Exports (X)', '$85 bn', '#56D69B'],
    ['Imports (M)', '$100 bn', '#F5B731'],
    ['Net Prop. Income Abroad', '−$18 bn', '#C4B5FD'],
  ];
  acct.forEach(([k, v, col], i) => {
    const yy = -76 + i * 36;
    T(wgG, -312, yy, k, { size: 15, weight: 700, fill: col, font: FB });
    T(wgG, -34, yy, v, { size: 15.5, weight: 800, anchor: 'end', fill: col, font: FB });
  });
  const penStrike = strike(wgG, -314, 27, -32, '#EF4444');
  const penTag = chip(wgG, 'TRANSFER: EXCLUDE!', { size: 13.5, fill: '#991B1B', stroke: '#FCA5A5', sw: 2, color: '#FFFFFF' });
  tr(penTag, -174, 27);

  // Right working steps
  E('rect', { x: 0, y: -146, width: 330, height: 320, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.5 }, wgG);
  T(wgG, 165, -114, 'STEP-BY-STEP WORKING', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const wSteps = [
    ['1. Cut transfers:', 'Ignore $40 bn pensions!', '#FCA5A5'],
    ['2. Net Exports:', 'X − M = 85 − 100 = −$15 bn', '#F5B731'],
    ['3. Expenditure GDP:', '310 + 95 + 110 + (−15)', '#7DD3FC'],
    ['   → GDP =', '515 − 15 = $500 billion', '#56D69B'],
    ['4. Ownership GNI:', '500 + (−18) = $482 billion', '#FFE45C'],
  ].map(([k, v, col], i) => {
    const r = G(wgG); tr(r, 165, -82 + i * 48);
    T(r, -148, 0, k, { size: 14.5, weight: 800, fill: col });
    T(r, -148, 20, v, { size: 15, weight: 800, fill: '#FFFFFF', font: FB });
    return r;
  });
  T(wgG, 0, 200, 'Answer: **GDP = $500 billion**  ·  **GNI = $482 billion**', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. GDP vs GNI Real-World Anchors ('gdpgni')
  const ggG = ibeconCompare(d.fg,
    {
      title: 'GDP (LOCATION / BORDERS)',
      col: '#38BDF8',
      body: 'Output produced **inside borders** regardless of owner.\n\n**Ireland (2015):** Foreign multinationals spiked GDP **>25%** ("Leprechaun Economics") → **GNI < GDP** (prompted **Modified GNI**).',
    },
    {
      title: 'GNI (OWNERSHIP / RESIDENTS)',
      col: '#34D399',
      body: '**GNI = GDP + Net Property Income from Abroad**.\n\n**Philippines:** Large overseas workers and diaspora remittances bring factor income home → **GNI > GDP**!',
    },
    { w: 710 });

  // 5. Worked Example [SL]: GDP Deflator & Real Growth ('deflator')
  const defG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, defG);
  T(defG, 0, -178, '[SL] DEFLATING NOMINAL GDP TO REAL GROWTH', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -148, width: 648, height: 54, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, defG);
  T(defG, 0, -114, 'Real GDP = (Nominal GDP ÷ GDP Deflator) × 100', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const defSteps = [
    ['2024 REAL GDP', 'Nominal $420 bn, Deflator 105  →  (420 ÷ 105) × 100 = **$400 bn**', '#38BDF8'],
    ['2025 REAL GDP', 'Nominal $483 bn, Deflator 115  →  (483 ÷ 115) × 100 = **$420 bn**', '#34D399'],
    ['REAL GROWTH RATE', '((420 − 400) ÷ 400) × 100 = (20 ÷ 400) × 100 = **5.0%**', '#FFE45C'],
  ].map(([hd, bd, col], i) => {
    const r = G(defG); tr(r, 0, -48 + i * 78);
    E('rect', { x: -324, y: -28, width: 648, height: 62, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -300, -3, hd, { size: 16.5, weight: 800, fill: col });
    T(r, -300, 22, bd, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB });
    return r;
  });
  T(defG, 0, 186, 'Nominal GDP jumped **15%**, yet ~9.5% was inflation — true real growth = **5.0%**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 6. R-P-P Living Standards Sequence ('ppp')
  const pppG = G(d.fg);
  E('rect', { x: -355, y: -214, width: 710, height: 428, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, pppG);
  T(pppG, 0, -166, 'CROSS-COUNTRY LIVING STANDARDS: R → P → P', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rppCards = [
    ['1. REAL', 'Deflate Nominal GDP using the GDP Deflator to strip out pure inflation.', '#38BDF8'],
    ['2. PER CAPITA', 'Divide Real GDP (or GNI) by total population for average output per person.', '#34D399'],
    ['3. PPP (PURCHASING POWER PARITY)', 'Adjust exchange rates for local cost of living — non-tradables (haircuts, street food) cost less in lower-income nations!', '#F5B731'],
  ].map(([hd, bd, col], i) => {
    const r = G(pppG); tr(r, 0, -88 + i * 102);
    E('rect', { x: -324, y: -40, width: 648, height: 86, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -300, -10, hd, { size: 18, weight: 800, fill: col });
    const lns = ibeconWrap(bd, 15.5, 600, FB, 700);
    lns.forEach((ln, k) => T(r, -300, 16 + k * 21, ln, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB }));
    return r;
  });

  // 7. Showpiece: Animated Business Cycle SVG ('cycle')
  const bcG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, bcG);
  T(bcG, 0, -182, 'THE BUSINESS CYCLE & OUTPUT GAPS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: origin (-288, 134)
  E('line', { x1: -288, y1: 134, x2: 312, y2: 134, stroke: '#F8FAFC', 'stroke-width': 3.5 }, bcG);
  E('line', { x1: -288, y1: 134, x2: -288, y2: -140, stroke: '#F8FAFC', 'stroke-width': 3.5 }, bcG);
  T(bcG, -298, -126, 'Real', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(bcG, -298, -108, 'GDP', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(bcG, 314, 158, 'Time', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Long-term potential output trend line
  E('line', { x1: -270, y1: 96, x2: 296, y2: -76, stroke: '#14B8A6', 'stroke-width': 3.2, 'stroke-dasharray': '9 6' }, bcG);
  T(bcG, 304, -36, 'Potential output trend', { size: 14, weight: 800, anchor: 'end', fill: '#5EEAD4' });

  // Actual Real GDP animated wave
  const waveD = 'M -270 112 C -210 82, -176 -58, -118 -58 C -56 -58, 12 72, 82 72 C 154 72, 206 -112, 266 -120 C 284 -122, 294 -110, 302 -98';
  const bcWave = E('path', { d: waveD, fill: 'none', stroke: '#F5B731', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, bcG);
  T(bcG, 266, -134, 'Actual Real GDP', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Peak + Positive Output Gap (-118, -58) down to trend (-118, 50)
  const pkG = G(bcG);
  E('line', { x1: -118, y1: -58, x2: -118, y2: 50, stroke: '#FF6B6B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, pkG);
  E('circle', { cx: -118, cy: -58, r: 7, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, pkG);
  T(pkG, -118, -74, 'PEAK', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -268, y: -38, width: 140, height: 48, rx: 8, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 1.8 }, pkG);
  T(pkG, -198, -17, 'Positive gap', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(pkG, -198, 1, '(inflationary)', { size: 13, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Contraction / Recession label
  const recG = G(bcG);
  T(recG, -34, 24, 'CONTRACTION', { size: 14, weight: 800, anchor: 'middle', fill: '#F59E0B' });
  T(recG, -34, 42, '(2 Qtrs < 0%)', { size: 13, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Trough + Negative Output Gap (82, 72) up to trend (82, -11)
  const trG = G(bcG);
  E('line', { x1: 82, y1: -11, x2: 82, y2: 72, stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, trG);
  E('circle', { cx: 82, cy: 72, r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, trG);
  T(trG, 82, 98, 'TROUGH', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: 96, y: 12, width: 146, height: 48, rx: 8, fill: 'rgba(56,189,248,0.20)', stroke: '#38BDF8', 'stroke-width': 1.8 }, trG);
  T(trG, 169, 33, 'Negative gap', { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(trG, 169, 51, '(deflationary)', { size: 13, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(bcG, -212, 68, 'Expansion', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bcG, 194, -46, 'Expansion', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bcG, 0, 192, 'Recession = **two consecutive quarters of negative real GDP growth**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 8. GDP Limitations & Alternative Indicators ('limits')
  const limG = ibeconCompare(d.fg,
    {
      title: 'GDP BLIND SPOTS',
      col: '#FF6B6B',
      body: '• Unpaid housework, childcare & volunteering\n• Informal / parallel cash markets\n• Pollution & depletion (**oil-spill cleanup raises GDP!**)\n• Inequality, lost leisure & quality gains',
    },
    {
      title: 'WELL-BEING ALTERNATIVES',
      col: '#56D69B',
      body: '• **Green GDP** = GDP − Environmental Costs\n• **OECD Better Life Index** (11 dimensions)\n• **World Happiness Index**\n• **NZ Wellbeing Budget** & **Bhutan GNH**',
    },
    { w: 710 });

  d.shot(0, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('threeways') - 0.05, { set: 'room', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('workedgdp') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('gdpgni') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('deflator') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('ppp') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cycle') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('limits') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'neutral' } } });

  d.pop(cxG, at('countryx') + 0.06, end('countryx') + 0.2, 780, 385);
  d.pop(twG, at('threeways') + 0.06, end('threeways') + 0.2, 780, 385);
  d.pop(wgG, at('workedgdp') + 0.06, end('workedgdp') + 0.2, 780, 385);
  d.pop(ggG, at('gdpgni') + 0.06, end('gdpgni') + 0.2, 785, 380);
  d.pop(defG, at('deflator') + 0.06, end('deflator') + 0.2, 780, 385);
  d.pop(pppG, at('ppp') + 0.06, end('ppp') + 0.2, 780, 380);
  d.pop(bcG, at('cycle') + 0.06, end('cycle') + 0.2, 780, 385);
  d.pop(limG, at('limits') + 0.06, end('limits') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('countryx') && t <= end('countryx') + 0.3) {
      cxBars.forEach((r, i) => {
        const p = P(t, at('countryx') + 0.2 + i * 0.85, 0.55, easeOut);
        op(r, p);
        attr(r.fillB, 'width', r.tw * p);
      });
    }
    if (t >= at('threeways') && t <= end('threeways') + 0.3) {
      meths.forEach((r, i) => op(r, P(t, at('threeways') + 0.2 + i * 0.75, 0.4, easeOut)));
    }
    if (t >= at('workedgdp') && t <= end('workedgdp') + 0.3) {
      const pSt = P(t, mid('workedgdp', 0.18), 0.45, easeOut);
      penStrike.set(pSt); op(penTag, pSt);
      wSteps.forEach((r, i) => op(r, P(t, at('workedgdp') + 0.35 + i * 0.75, 0.4, easeOut)));
    }
    if (t >= at('deflator') && t <= end('deflator') + 0.3) {
      defSteps.forEach((r, i) => op(r, P(t, at('deflator') + 0.25 + i * 1.1, 0.45, easeOut)));
    }
    if (t >= at('ppp') && t <= end('ppp') + 0.3) {
      rppCards.forEach((r, i) => op(r, P(t, at('ppp') + 0.2 + i * 0.85, 0.4, easeOut)));
    }
    if (t >= at('cycle') && t <= end('cycle') + 0.3) {
      const pW = P(t, at('cycle') + 0.25, 2.6, easeOut);
      attr(bcWave, 'stroke-dashoffset', (1 - pW).toFixed(4));
      op(pkG, P(t, mid('cycle', 0.26), 0.45, pop));
      op(recG, P(t, mid('cycle', 0.50), 0.45, pop));
      op(trG, P(t, mid('cycle', 0.72), 0.45, pop));
    }
  };
});
