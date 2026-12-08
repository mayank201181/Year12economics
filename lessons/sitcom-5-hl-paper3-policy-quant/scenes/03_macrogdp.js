/* Scene 3: Macro I — Real GDP Deflator Chain, Weighted CPI, Labour Market & Solaris Progressive Tax.
   Showpieces: (1) Country A Real GDP Per Capita Deflation Pipeline (+8% -> +2.86% -> +0.84%);
   (2) Weighted CPI Basket Calculator (110.6 = 10.6%); (3) Solaris Progressive Tax Bracket Slicer
   ($80k -> $12k tax, ATR 15% < MTR 25%, plus 10% sales tax = $5k = 6.25% regressive burden). */
scene('macrogdp', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('stage', ibeconStageBg(d.bg));
  d.add('room', ibeconRoom(d.bg));
  d.who('curve'); d.who('elast'); d.who('ms_menon'); d.who('macro'); d.who('devon');

  // 1. Real GDP & Deflator Chain ('gdpchain')
  const gdpSteps = ibeconSteps(d.fg, 'REAL GDP & PER CAPITA GROWTH CHAIN', [
    ['REAL GDP', '**(Nominal GDP / Deflator) × 100**'],
    ['DEFLATOR', '**(Nominal GDP / Real GDP) × 100**'],
    ['PER CAPITA', 'Divide **Real GDP / Population** each year'],
    ['% GROWTH', 'Take **%Δ** ONLY AFTER per-capita step!'],
  ], { w: 710, stroke: IBECON.accent });

  // 2. SHOWPIECE 1: Country A Animated Deflation Pipeline ('countrya')
  const caG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, caG);
  const caBdg = chip(caG, 'STRIP OUT INFLATION + POPULATION', { size: 15.5, fill: '#0284C7', stroke: '#7DD3FC', sw: 2.5, color: '#FFFFFF' });
  tr(caBdg, -182, -222, 1, -1.2);
  T(caG, 0, -172, 'COUNTRY A: IS THE AVERAGE RESIDENT 8% RICHER?', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 horizontal animated bar rows (baseline 0..10% mapped across 420px)
  const bars = [
    [-112, '1. Nominal GDP Growth', '+8.0%', 400, '#F59E0B', 'Index: 100 → 108  (Politician claim!)'],
    [-14, '2. Strip Inflation (Deflator 105)', '+2.86%', 143, '#38BDF8', '(108 / 105) × 100 = 102.86'],
    [84, '3. Strip Population (+2% → 102)', '+0.84%', 42, '#34D399', '(102.86 / 102) × 100 = 100.84 (TRUE!)'],
  ];
  const barEls = bars.map(([y, lbl, pct, maxW, col, sub]) => {
    T(caG, -320, y - 8, lbl, { size: 16.5, weight: 800, fill: '#F8FAFC' });
    T(caG, 320, y - 8, pct, { size: 20, weight: 800, anchor: 'end', fill: col });
    E('rect', { x: -320, y: y + 4, width: 640, height: 28, rx: 8, fill: '#0F172A', stroke: '#334155', 'stroke-width': 1.5 }, caG);
    const fill = E('rect', { x: -318, y: y + 6, width: 0, height: 24, rx: 6, fill: col }, caG);
    T(caG, -312, y + 52, sub, { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
    return { fill, maxW };
  });
  T(caG, 0, 184, 'Rule of thumb check: **8% − 5% inflation − 2% population ≈ +1%** (exact: **+0.84%**)!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 3. Weighted CPI Basket Dashboard ('cpiwork')
  const cpiG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, cpiG);
  T(cpiG, 0, -172, 'WEIGHTED CPI BASKET & INFLATION CALCULATION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -140, width: 648, height: 38, rx: 8, fill: '#1E293B' }, cpiG);
  T(cpiG, -220, -115, 'Category', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cpiG, -68, -115, 'Weight (w)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cpiG, 74, -115, 'Year 2 Index', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cpiG, 232, -115, 'w × Index', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cRows = [
    ['Food', '0.30', '112', '33.6'],
    ['Housing', '0.50', '108', '54.0'],
    ['Transport', '0.20', '115', '23.0'],
  ];
  const cRowEls = cRows.map(([cat, w, idx, prod], i) => {
    const rg = G(cpiG), y = -74 + i * 48;
    E('rect', { x: -324, y: y - 24, width: 648, height: 40, rx: 8, fill: 'rgba(15,23,42,0.88)', stroke: '#334155', 'stroke-width': 1.5 }, rg);
    T(rg, -220, y + 2, cat, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(rg, -68, y + 2, w, { size: 16.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
    T(rg, 74, y + 2, idx, { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(rg, 232, y + 2, prod, { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
    return rg;
  });

  const cTot = G(cpiG);
  E('rect', { x: -324, y: 66, width: 648, height: 76, rx: 12, fill: 'rgba(52,211,153,0.16)', stroke: '#34D399', 'stroke-width': 2.5 }, cTot);
  T(cTot, 0, 96, 'Year 2 Weighted CPI = 33.6 + 54.0 + 23.0 = **110.6**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(cTot, 0, 126, 'Annual Inflation (from Base 100) = ((110.6 − 100) / 100) × 100 = **10.6%**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(cpiG, 0, 184, 'OECD 2022 reality: **7–10%** CPI vs **5%** nominal wage rises cut real wages **~2–4%**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 4. Non-Base CPI Trap ('cpitrap')
  const cpiTrap = ibeconCompare(d.fg,
    { title: 'WRONG: SUBTRACT POINTS', col: '#FF6B6B', body: 'CPI rises **110 → 115.5**:\n115.5 − 110 = **5.5%** ✗\nCPI rises **120 → 126**:\n126 − 120 = **6.0%** ✗' },
    { title: 'RIGHT: DIVIDE BY CPI₁!', col: '#56D69B', body: '**[(115.5 − 110) / 110] × 100 = 5.0%** ✓\n**[(126 − 120) / 120] × 100 = 5.0%** ✓\nAlways divide by **starting CPI₁**!' },
    { w: 720 });

  // 5. Labour Market Metrics Card ('labour')
  const labCard = ibeconCard(d.fg,
    '**LABOUR-MARKET PAPER 3 FORMULAS:**\n• **Labour Force** = Employed + Unemployed actively seeking work\n• **Excludes:** full-time students, retirees, carers & **discouraged workers**\n• **Unemployment Rate** = (**Unemployed / Labour Force**) × 100%\n• **LFPR** = (**Labour Force / Working-Age Population**) × 100%',
    { w: 710, size: 21, tab: 'LABOUR FORCE TRAP', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#FFE45C' });

  // 6. SHOWPIECE 2: Solaris Progressive Tax Bracket Slicer ('taxband' & 'taxrates')
  const txG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, txG);
  const txBdg = chip(txG, 'SOLARIS TAX SLICER · $80,000 GROSS', { size: 15.5, fill: '#B45309', stroke: '#FDE68A', sw: 2.5, color: '#FFFFFF' });
  tr(txBdg, -172, -228, 1, -1.2);
  T(txG, 0, -178, 'SLICE PROGRESSIVE INCOME TAX BAND BY BAND', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bands = [
    ['Band 1: $0 – $20,000', '$20,000', '× 0%', '$0', '#64748B'],
    ['Band 2: $20,001 – $50,000', '$30,000', '× 15%', '$4,500', '#38BDF8'],
    ['Band 3: $50,001 – $80,000', '$30,000', '× 25%', '$7,500', '#F59E0B'],
    ['Band 4: > $90,000 (35%)', 'Not reached', '—', '$0', '#475569'],
  ];
  const bRows = bands.map(([rngTxt, widthTxt, rateTxt, taxTxt, col], i) => {
    const rg = G(txG), y = -134 + i * 50;
    E('rect', { x: -328, y, width: 656, height: 40, rx: 9, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -310, y + 26, rngTxt, { size: 15, weight: 800, fill: '#F8FAFC', font: FB });
    T(rg, 18, y + 26, widthTxt, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(rg, 134, y + 26, rateTxt, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(rg, 306, y + 26, taxTxt, { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });
    return rg;
  });

  // Total income tax + ATR vs MTR + Indirect tax bottom row (lit up on 'taxrates')
  const totBar = G(txG);
  E('rect', { x: -328, y: 74, width: 656, height: 42, rx: 10, fill: 'rgba(52,211,153,0.18)', stroke: '#34D399', 'stroke-width': 2.5 }, totBar);
  T(totBar, 0, 102, 'Total Income Tax = $0 + $4,500 + $7,500 = **$12,000**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  const ratePanel = G(txG);
  E('rect', { x: -328, y: 128, width: 318, height: 82, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ratePanel);
  T(ratePanel, -169, 154, 'MTR = **25%**  ·  ATR = **15%**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC' });
  T(ratePanel, -169, 178, '($12,000 / $80,000) × 100 = 15%', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ratePanel, -169, 199, 'ATR < MTR confirms **progressive**!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 10, y: 128, width: 318, height: 82, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#F97316', 'stroke-width': 2.5 }, ratePanel);
  T(ratePanel, 169, 154, 'INDIRECT TAX (10% on $50k)', { size: 15, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(ratePanel, 169, 178, 'Paid = **$5,000** → **6.25%** of $80k', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ratePanel, 169, 199, 'Higher APC on poor → **Regressive!**', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  d.shot(0, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('countrya') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('cpiwork') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('cpitrap') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('labour') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 0.98, mood: 'happy' } } })
    .shot(at('taxband') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('taxrates') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 490, s: 0.95, mood: 'neutral' } } });

  d.pop(gdpSteps, at('gdpchain') + 0.06, end('gdpchain') + 0.2, 780, 375);
  d.pop(caG, at('countrya') + 0.06, end('countrya') + 0.2, 780, 375);
  d.pop(cpiG, at('cpiwork') + 0.06, end('cpiwork') + 0.2, 780, 375);
  d.pop(cpiTrap, at('cpitrap') + 0.06, end('cpitrap') + 0.2, 780, 375);
  d.pop(labCard, at('labour') + 0.06, end('labour') + 0.2, 780, 375);
  d.pop(txG, at('taxband') + 0.06, end('taxrates') + 0.3, 780, 382);

  return t => {
    d.upd(t);
    if (t >= at('gdpchain') && t <= end('gdpchain') + 0.3) {
      gdpSteps.step(1 + 3 * P(t, at('gdpchain') + 0.2, Math.max(2, end('gdpchain') - at('gdpchain') - 1.0), linear));
    }
    if (t >= at('countrya') && t <= end('countrya') + 0.3) {
      barEls.forEach(({ fill, maxW }, i) => {
        const p = P(t, at('countrya') + 0.25 + i * 1.15, 0.9, easeOut);
        attr(fill, 'width', maxW * p);
      });
    }
    if (t >= at('cpiwork') && t <= end('cpiwork') + 0.3) {
      cRowEls.forEach((rg, i) => op(rg, P(t, at('cpiwork') + 0.2 + i * 0.7, 0.45, pop)));
      op(cTot, P(t, mid('cpiwork', 0.52), 0.5, pop));
    }
    if (t >= at('taxband') && t <= end('taxrates') + 0.3) {
      bRows.forEach((rg, i) => op(rg, P(t, at('taxband') + 0.15 + i * 0.65, 0.45, pop)));
      op(totBar, P(t, mid('taxband', 0.62), 0.5, pop));
      op(ratePanel, t >= at('taxrates') - 0.05 ? P(t, at('taxrates') + 0.12, 0.55, pop) : 0.15);
    }
  };
});
