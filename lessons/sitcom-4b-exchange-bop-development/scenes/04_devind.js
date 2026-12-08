/* Scene 4: 4.7–4.8 Sustainable Development & Measuring Development (HDI, IHDI, GII, MPI, HPI).
   Showpieces: Animated HDI 3-Pillar Dashboard (Health, Education, Standard of Living meters),
   Composite Index Direction Matrix (H-I-H Up vs G-M-G Down), and Country A vs B IHDI Loss Bars (28% vs 10%)! */
scene('devind', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('devon'); d.who('macro');

  // 1. Equatorial Guinea vs Costa Rica: Growth vs Development ('contrast')
  const ctG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, ctG);
  T(ctG, 0, -178, '4.7 GROWTH vs MULTIDIMENSIONAL ECONOMIC DEVELOPMENT', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const eqBox = G(ctG); tr(eqBox, -168, -28);
  E('rect', { x: -158, y: -116, width: 316, height: 222, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, eqBox);
  T(eqBox, 0, -82, 'EQUATORIAL GUINEA', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(eqBox, 0, -48, 'GNI/cap (PPP): > $18,000', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(eqBox, 0, -16, '• Driven by offshore oil wealth', { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(eqBox, 0, 14, '• Life expectancy: ~60 years', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(eqBox, 0, 44, '• Large gaps in clean water', { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(eqBox, 0, 82, 'High GDP ≠ Human Well-Being!', { size: 13.8, weight: 800, anchor: 'middle', fill: '#FECACA', font: FB });

  const crBox = G(ctG); tr(crBox, 168, -28);
  E('rect', { x: -158, y: -116, width: 316, height: 222, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, crBox);
  T(crBox, 0, -82, 'COSTA RICA', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(crBox, 0, -48, 'Similar GNI/cap (PPP)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(crBox, 0, -16, '• Life expectancy: > 80 years', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(crBox, 0, 14, '• Near-universal adult literacy', { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(crBox, 0, 44, '• ~100% renewable electricity', { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(crBox, 0, 82, 'Broad Multidimensional Progress!', { size: 13.8, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });

  E('rect', { x: -326, y: 100, width: 652, height: 96, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.2 }, ctG);
  T(ctG, 0, 130, '**Growth:** Rising Real GDP (1D)  vs  **Development:** Living standards, health, equity & ecology', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ctG, 0, 160, 'Amartya Sen **Capabilities Approach**  ·  **17 UN Sustainable Development Goals (SDGs, 2030)**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', boldFill: '#56D69B', font: FB });

  // 2. Single Indicators: GDP vs GNI & PPP ('single')
  const sgG = ibeconCompare(d.fg,
    { title: 'GDP vs GNI PER CAPITA', col: '#38BDF8',
      body: '**GNI = GDP + Net Factor Income**\n• Foreign MNC profit outflows → **GNI < GDP** (Ireland, oil enclaves)\n• Large migrant remittances → **GNI > GDP**\n• GNI better reflects residents’ income!' },
    { title: 'PURCHASING POWER PARITY', col: '#34D399',
      body: '• Converts income using a standardised **local basket**\n• Non-traded goods (**haircuts, rent, local food**) cost less in poorer nations\n• **PPP** prevents understating real living standards!' },
    { w: 710 });

  // 3. SHOWPIECE: Animated HDI 3-Pillar Dashboard ('hdi')
  const hdG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, hdG);
  T(hdG, 0, -178, 'HUMAN DEVELOPMENT INDEX (HDI): 3 EQUAL PILLARS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hdG, 0, -148, 'Scored **0 to 1** (**HIGHER = better**) — geometric mean of Health, Education & Living Standard', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  const hPillars = [
    ['1. HEALTH', 'Life expectancy at birth (years)', '#34D399', 0.84],
    ['2. EDUCATION', 'Mean years & expected years of schooling', '#38BDF8', 0.78],
    ['3. LIVING STANDARD', 'GNI per capita adjusted for PPP ($)', '#F5B731', 0.76],
  ].map(([hd, sub, col, val], i) => {
    const r = G(hdG); tr(r, 0, -86 + i * 76);
    E('rect', { x: -326, y: -30, width: 652, height: 64, rx: 13, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.4 }, r);
    T(r, -308, -4, hd, { size: 16.5, weight: 800, fill: col });
    T(r, -308, 20, sub, { size: 13.8, weight: 700, fill: '#F8FAFC', font: FB });
    const m = meter(r, { w: 220, h: 22, color: col, track: '#1E293B' });
    tr(m, 86, -11);
    return { r, m, val };
  });

  E('rect', { x: -326, y: 126, width: 652, height: 74, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.2 }, hdG);
  T(hdG, 0, 154, 'KEY LIMITATION OF RAW HDI:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(hdG, 0, 182, 'Ignores **income inequality, gender gaps, political freedom & environmental damage!**', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. Composite Index Direction Matrix: H-I-H Up vs G-M-G Down ('comp')
  const cpG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, cpG);
  T(cpG, 0, -182, 'COMPOSITE INDICATORS: CHECK THE DIRECTION!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left green UP column
  E('rect', { x: -332, y: -146, width: 320, height: 342, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.6 }, cpG);
  T(cpG, -172, -114, 'H-I-H UP  (HIGHER = BETTER)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const upItems = [
    ['HDI (0–1)', 'Health · Schooling · GNI/cap PPP'],
    ['IHDI (0–1, ≤ HDI)', 'Discounts HDI for inequality\nLoss = ((HDI − IHDI) ÷ HDI) × 100'],
    ['Happy Planet (HPI)', '(Well-being × Life Exp × Equity)\n÷ Ecological Footprint (green!)'],
  ].map(([hd, bd], i) => {
    const r = G(cpG); tr(r, -172, -56 + i * 94);
    E('rect', { x: -144, y: -36, width: 288, height: 78, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 1.8 }, r);
    T(r, 0, -12, hd, { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
    bd.split('\n').forEach((ln, k) => T(r, 0, 10 + k * 20, ln, { size: 12.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return r;
  });

  // Right coral DOWN column
  E('rect', { x: 12, y: -146, width: 320, height: 342, rx: 14, fill: 'rgba(249,115,22,0.10)', stroke: '#FB923C', 'stroke-width': 2.6 }, cpG);
  T(cpG, 172, -114, 'G-M-G DOWN  (LOWER = BETTER!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FB923C' });
  const dnItems = [
    ['GII (0–1 → 0 best)', 'Reproductive health · Empowerment\nLabour-force participation'],
    ['MPI (0–1 → 0 best)', 'Overlapping household deprivations\nHealth · Schooling · Living stds'],
    ['Gini (0–1 → 0 best)', 'Single indicator measuring\nincome inequality'],
  ].map(([hd, bd], i) => {
    const r = G(cpG); tr(r, 172, -56 + i * 94);
    E('rect', { x: -144, y: -36, width: 288, height: 78, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#FB923C', 'stroke-width': 1.8 }, r);
    T(r, 0, -12, hd, { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    bd.split('\n').forEach((ln, k) => T(r, 0, 10 + k * 20, ln, { size: 12.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return r;
  });

  // 5. Worked Example [SL]: Country A vs Country B ('workedab')
  const abG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, abG);
  T(abG, 0, -180, '[SL] UNDP TABLE: COUNTRY A vs COUNTRY B', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Compact UNDP comparison table
  E('rect', { x: -328, y: -152, width: 656, height: 34, rx: 8, fill: 'rgba(30,41,59,0.95)' }, abG);
  T(abG, -220, -130, 'INDICATOR', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(abG, 20, -130, 'COUNTRY A', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(abG, 218, -130, 'COUNTRY B', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });

  [
    ['GDP / GNI (PPP)', '$15.2k / $12.1k (−$3.1k)', '$14.0k / $14.6k (+$0.6k)'],
    ['Raw HDI → IHDI', '0.750 → 0.540', '0.740 → 0.666'],
    ['IHDI Loss (%)', '0.210 ÷ 0.750 = 28%', '0.074 ÷ 0.740 = 10%'],
    ['GII (lower best)', '0.490 (wide gap)', '0.210 (far more equal!)'],
  ].forEach(([ind, a, b], i) => {
    const y = -94 + i * 44;
    E('rect', { x: -328, y: y - 16, width: 656, height: 38, rx: 8, fill: i % 2 ? 'rgba(15,23,42,0.85)' : 'rgba(15,23,42,0.6)', stroke: '#334155', 'stroke-width': 1.2 }, abG);
    T(abG, -220, y + 6, ind, { size: 13.2, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(abG, 20, y + 6, a, { size: 13, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
    T(abG, 218, y + 6, b, { size: 13, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  });

  // Animated IHDI loss comparison bars
  T(abG, -320, 102, 'Country A loss (28%):', { size: 14, weight: 800, fill: '#FCA5A5', font: FB });
  E('rect', { x: -136, y: 86, width: 456, height: 22, rx: 8, fill: '#0F172A' }, abG);
  const lossA = E('rect', { x: -136, y: 86, width: 0, height: 22, rx: 8, fill: '#EF4444' }, abG);

  T(abG, -320, 136, 'Country B loss (10%):', { size: 14, weight: 800, fill: '#56D69B', font: FB });
  E('rect', { x: -136, y: 120, width: 456, height: 22, rx: 8, fill: '#0F172A' }, abG);
  const lossB = E('rect', { x: -136, y: 120, width: 0, height: 22, rx: 8, fill: '#22C55E' }, abG);

  T(abG, 0, 186, 'Verdict: **Country B** achieves far stronger **inclusive development** despite lower raw HDI!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 6. Growth-Development Link ('link')
  const lkG = ibeconCard(d.fg,
    '**THE GROWTH–DEVELOPMENT LINK (IB EVALUATION)**\n• **Growth WITHOUT development?** Yes — unequal resource/oil enclaves concentrate income while leaving life expectancy and water access weak.\n• **Sustained development WITHOUT growth?** Almost never! Financing universal healthcare, clean water, and secondary schools requires an **expanding tax base**!',
    { w: 700, size: 22, tab: 'PAPER 1 SYNTHESIS', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('single') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('hdi') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('comp') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('workedab') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('link') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(ctG, at('contrast') + 0.06, end('contrast') + 0.2, 780, 385);
  d.pop(sgG, at('single') + 0.06, end('single') + 0.2, 780, 380);
  d.pop(hdG, at('hdi') + 0.06, end('hdi') + 0.2, 780, 385);
  d.pop(cpG, at('comp') + 0.06, end('comp') + 0.2, 780, 385);
  d.pop(abG, at('workedab') + 0.06, end('workedab') + 0.2, 780, 385);
  d.pop(lkG, at('link') + 0.06, end('link') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('contrast') && t <= end('contrast') + 0.3) {
      op(eqBox, P(t, at('contrast') + 0.25, 0.45, pop));
      op(crBox, P(t, mid('contrast', 0.38), 0.45, pop));
    }
    if (t >= at('hdi') && t <= end('hdi') + 0.3) {
      hPillars.forEach(({ r, m, val }, i) => {
        const p = P(t, at('hdi') + 0.25 + i * 0.55, 0.75, easeOut);
        op(r, clamp(p * 2));
        m.set(val * p);
      });
    }
    if (t >= at('comp') && t <= end('comp') + 0.3) {
      upItems.forEach((r, i) => op(r, P(t, at('comp') + 0.2 + i * 0.45, 0.4, easeOut)));
      dnItems.forEach((r, i) => op(r, P(t, mid('comp', 0.48) + i * 0.45, 0.4, easeOut)));
    }
    if (t >= at('workedab') && t <= end('workedab') + 0.3) {
      const pA = P(t, mid('workedab', 0.32), 0.75, easeOut);
      attr(lossA, 'width', (456 * 0.72 * pA).toFixed(1)); // 28% visual width
      const pB = P(t, mid('workedab', 0.62), 0.75, easeOut);
      attr(lossB, 'width', (456 * 0.26 * pB).toFixed(1)); // 10% proportional width
    }
  };
});
