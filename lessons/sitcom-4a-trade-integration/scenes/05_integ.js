/* Scene 5: 4.4 Stages of Economic Integration (Cumulative 5-Step Ladder) & Monetary Unions.
   Showpiece: Animated 5-Stage Integration Ladder (PTA -> FTA -> Customs Union -> Common Market ->
   Monetary Union) with cumulative feature checkmarks, Eurozone Asymmetric Shock visualizer, and
   Sovereignty vs Scale Matrix! */
scene('integ', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('curve'); d.who('macro'); d.who('elast'); d.who('ms_menon'); d.who('devon');

  // 1 & 2. SHOWPIECE: Animated 5-Stage Economic Integration Ladder ('ladder1' .. 'ladder2')
  const ladG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, ladG);
  const ladTitle = T(ladG, 0, -184, '4.4 FIVE STAGES OF ECONOMIC INTEGRATION (P-F-C-C-M)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 5 ascending step bars across x = -332..+332 (width 124 each, gap 10)
  // Base y = 148
  const stages = [
    [-268, 122, '1. PTA', 'Lower tariffs\non selected\ngoods', 'Early ASEAN', '#F59E0B', 'rgba(245,158,11,0.22)'],
    [-134, 168, '2. FTA', 'Zero internal\nown external\n+ Rules Origin', 'USMCA · RCEP', '#FB923C', 'rgba(251,146,60,0.22)'],
    [0, 214, '3. Customs\nUnion', 'FTA +\nCommon Ext.\nTariff (CET)', 'Mercosur\nSACU', '#38BDF8', 'rgba(56,189,248,0.22)'],
    [134, 260, '4. Common\nMarket', 'CU + Free\nLabour &\nCapital', 'EU Single\nMarket', '#34D399', 'rgba(52,211,153,0.22)'],
    [268, 306, '5. Monetary\nUnion', 'CM + Single\nCurrency &\nCentral Bank', 'Eurozone\n(ECB, €)', '#A78BFA', 'rgba(167,139,250,0.24)'],
  ].map(([cx, h, hd, bd, ex, col, bg]) => {
    const r = G(ladG);
    const topY = 148 - h;
    E('rect', { x: cx - 61, y: topY, width: 122, height: h, rx: 12, fill: bg, stroke: col, 'stroke-width': 2.5 }, r);
    const hLines = hd.split('\n');
    hLines.forEach((ln, k) => T(r, cx, topY + 22 + k * 17, ln, { size: 14, weight: 800, anchor: 'middle', fill: col }));
    const bodyStart = topY + 26 + hLines.length * 17;
    bd.split('\n').forEach((ln, k) => T(r, cx, bodyStart + k * 16, ln, { size: 12.2, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    const exLines = ex.split('\n');
    exLines.forEach((ln, k) => T(r, cx, 138 - (exLines.length - 1 - k) * 15, ln, { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB }));
    return r;
  });

  const ladFoot = T(ladG, 0, 194, 'Cumulative ladder: **PTA → FTA → Customs Union (+CET)** · FTAs require **Rules of Origin**!', { size: 14.8, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 3. Monetary Union Advantages ('mupros')
  const mpG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#34D399', 'stroke-width': 4 }, mpG);
  T(mpG, 0, -176, 'MONETARY UNION ADVANTAGES (e.g. THE EUROZONE €)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const mpCards = [
    ['Zero Exchange-Rate Risk', 'Eliminates currency volatility & conversion fees — boosting cross-border trade and Foreign Direct Investment (FDI)!', '#34D399'],
    ['Price Transparency', 'Identical currency (€) lets shoppers & firms compare prices instantly across borders, sharpening competition.', '#38BDF8'],
    ['Credible Central Bank (ECB)', 'Shared monetary anchor lowers inflation expectations and government borrowing costs for historically high-inflation members.', '#FFE45C'],
  ].map(([hd, bd, col], i) => {
    const r = G(mpG); tr(r, 0, -96 + i * 112);
    E('rect', { x: -328, y: -42, width: 656, height: 92, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -308, -12, hd, { size: 17, weight: 800, fill: col });
    ibeconWrap(bd, 15, 616, FB, 700).forEach((ln, k) => {
      T(r, -308, 16 + k * 24, ln, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
    });
    return r;
  });

  // 4. Monetary Union Disadvantages & Eurozone 2010-2015 Asymmetric Shocks ('mucons')
  const mcG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, mcG);
  T(mcG, 0, -178, 'MONETARY UNION RISKS: ASYMMETRIC SHOCKS (2010–2015)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Top surrendered levers banner
  E('rect', { x: -330, y: -146, width: 660, height: 64, rx: 12, fill: 'rgba(127,29,29,0.40)', stroke: '#FF6B6B', 'stroke-width': 2.2 }, mcG);
  T(mcG, 0, -118, 'MEMBERS SURRENDER TWO NATIONAL MACRO LEVERS:', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mcG, 0, -94, '✗ No independent interest-rate cuts   ·   ✗ No national currency depreciation', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Split comparison: Germany booming vs Greece & Spain crisis
  E('rect', { x: -330, y: -62, width: 318, height: 186, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.4 }, mcG);
  T(mcG, -171, -30, 'GERMANY (BOOMING)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mcG, -171, 6, 'Strong export growth\nLow unemployment\nNeeds steady/higher rates', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(mcG, -171, 96, 'ECB "One-Size-Fits-All" Rate →', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const mcCrisis = G(mcG);
  E('rect', { x: 12, y: -62, width: 318, height: 186, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FF6B6B', 'stroke-width': 2.4 }, mcCrisis);
  T(mcCrisis, 171, -30, 'GREECE & SPAIN (SLUMP)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(mcCrisis, 171, 6, 'Deep deflationary gap\n25%+ unemployment!\nCannot cut rates or devalue €', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(mcCrisis, 171, 96, 'Forced painful fiscal austerity!', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -330, y: 142, width: 660, height: 56, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, mcG);
  T(mcG, 0, 176, 'Without a unified **Fiscal Union** (automatic transfers), adjustment hits wages & jobs hard!', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Cumulative Feature & Sovereignty Matrix ('sovereignty')
  const matG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, matG);
  T(matG, 0, -178, 'CUMULATIVE FEATURES vs NATIONAL SOVEREIGNTY', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Table headers
  const cols = [-225, -62, 54, 172, 276];
  E('rect', { x: -332, y: -146, width: 664, height: 40, rx: 10, fill: 'rgba(167,139,250,0.22)' }, matG);
  ['Stage', '0% Internal', 'CET', 'Labour/Cap', 'Currency'].forEach((h, i) => {
    T(matG, cols[i], -120, h, { size: 14, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  });

  const mRows = [
    ['1. PTA', 'Partial', '✗', '✗', '✗', '#F59E0B'],
    ['2. FTA', '✓', '✗ (Rules Orig.)', '✗', '✗', '#FB923C'],
    ['3. Customs Union', '✓', '✓ CET', '✗', '✗', '#38BDF8'],
    ['4. Common Market', '✓', '✓ CET', '✓ Free FOP', '✗', '#34D399'],
    ['5. Monetary Union', '✓', '✓ CET', '✓ Free FOP', '✓ € + ECB', '#A78BFA'],
  ].map(([nm, c1, c2, c3, c4, col], i) => {
    const r = G(matG); tr(r, 0, -78 + i * 52);
    E('rect', { x: -332, y: -20, width: 664, height: 44, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 1.8 }, r);
    T(r, -316, 6, nm, { size: 14.5, weight: 800, fill: col });
    [c1, c2, c3, c4].forEach((val, j) => {
      const ok = val.startsWith('✓');
      T(r, cols[j + 1], 6, val, { size: 13.5, weight: 800, anchor: 'middle', fill: ok ? '#56D69B' : (val === 'Partial' ? '#FFE45C' : '#94A3B8'), font: FB });
    });
    return r;
  });
  T(matG, 0, 194, 'Deeper rung → **Larger market scale**  |  **Less national policy sovereignty**!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 6. Examiner Check: FTA vs Customs Union ('ftacutrap')
  const ftaCard = ibeconCard(d.fg,
    '**EXAMINER PRECISION CHECK · FTA vs CUSTOMS UNION:**\n• **Exact dividing line:** A **Customs Union** adopts a **Common External Tariff (CET)** — a **Free Trade Area** does NOT!\n• **Bonus mark term:** Mention **Rules of Origin** explaining why FTAs (**USMCA, ASEAN, post-Brexit UK–EU**) still face customs border checks to prevent **trade deflection**!',
    { w: 710, size: 21, tab: 'EXAMINER CHECKPOINT', tabCol: '#0369A1', stroke: IBECON.sky, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('ladder2') - 0.05, { set: 'stage', cast: { macro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('mupros') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('mucons') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('sovereignty') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ftacutrap') - 0.05, { conf: 'curve', cast: { curve: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(ladG, at('ladder1') + 0.06, end('ladder2') + 0.2, 785, 385);
  d.pop(mpG, at('mupros') + 0.06, end('mupros') + 0.2, 780, 385);
  d.pop(mcG, at('mucons') + 0.06, end('mucons') + 0.2, 780, 385);
  d.pop(matG, at('sovereignty') + 0.06, end('sovereignty') + 0.2, 785, 385);
  d.pop(ftaCard, at('ftacutrap') + 0.06, end('ftacutrap') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('ladder1') && t <= end('ladder2') + 0.3) {
      const inL2 = t >= at('ladder2') - 0.05;
      op(stages[0], P(t, at('ladder1') + 0.15, 0.4, pop));
      op(stages[1], P(t, mid('ladder1', 0.32), 0.4, pop));
      op(stages[2], P(t, mid('ladder1', 0.65), 0.4, pop));
      op(stages[3], inL2 ? P(t, at('ladder2') + 0.12, 0.45, pop) : 0);
      op(stages[4], inL2 ? P(t, mid('ladder2', 0.55), 0.45, pop) : 0);
      setText(ladFoot, inL2 ? '4. Common Market (+Labour & Capital; Brexit left!) → 5. Monetary Union (+€ & ECB)!' : 'Cumulative ladder: PTA → FTA (+Rules of Origin) → Customs Union (+CET)!');
    }
    if (t >= at('mupros') && t <= end('mupros') + 0.3) {
      mpCards.forEach((r, i) => op(r, P(t, at('mupros') + 0.15 + i * 0.6, 0.35, easeOut)));
    }
    if (t >= at('mucons') && t <= end('mucons') + 0.3) {
      op(mcCrisis, P(t, mid('mucons', 0.32), 0.45, pop));
    }
    if (t >= at('sovereignty') && t <= end('sovereignty') + 0.3) {
      mRows.forEach((r, i) => op(r, P(t, at('sovereignty') + 0.12 + i * 0.4, 0.35, easeOut)));
    }
  };
});
