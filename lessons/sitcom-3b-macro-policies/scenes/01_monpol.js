/* Scene 1: 3.5 Monetary policy & transmission (SL).
   Central Bank role & 2% inflation targeting -> Real vs Nominal Interest Rate Worked Example
   (3.5% - 2.0% = +1.5% -> 3.5% - 5.5% = -2.0%) -> C-I-X Transmission -> Animated Keynesian AD/AS
   closing deflationary gap -> Contractionary Fed/BoE 2022-23 -> ZLB "Pushing on a String" -> Evaluation. */
scene('monpol', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('macro'); d.who('elast'); d.who('curve'); d.who('devon');

  // 1. Central Bank Definition ('cbrole')
  const cbG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, cbG);
  T(cbG, 0, -166, '3.5 MONETARY POLICY: THE CENTRAL BANK (SL)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -126, width: 640, height: 112, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.8 }, cbG);
  T(cbG, 0, -84, 'DEMAND-SIDE POLICY RUN BY THE CENTRAL BANK', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(cbG, 0, -44, 'Steers **Interest Rates (i)** and **Money Supply (M_s)** to manage **AD**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const banks = [
    [-236, 'US Federal Reserve', 'Base Fed Funds Rate', '#38BDF8'],
    [-79, 'Bank of England', 'UK Bank Rate', '#34D399'],
    [79, 'European Central Bank', 'Eurozone Policy Rate', '#F5B731'],
    [236, 'MAS (Singapore)', 'S$NEER FX Band', '#A78BFA'],
  ];
  banks.forEach(([bx, nm, sub, col]) => {
    E('rect', { x: bx - 72, y: 12, width: 144, height: 120, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.4 }, cbG);
    T(cbG, bx, 56, nm.split(' ').slice(0, 2).join(' '), { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    if (nm.split(' ').length > 2) T(cbG, bx, 76, nm.split(' ').slice(2).join(' '), { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    T(cbG, bx, 108, sub, { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  T(cbG, 0, 178, 'NOT the elected government or Treasury — monetary policy belongs to the Central Bank!', { size: 14.2, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. Central Bank Pillars & 2% Inflation Targeting ('indep')
  const indG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, indG);
  T(indG, 0, -168, 'CENTRAL BANK ROLES & INFLATION TARGETING', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const roles = [
    [-168, -68, 'BANKER TO GOVT & BANKS', 'Manages sovereign accounts & acts as\n**Lender of Last Resort** in panics', '#38BDF8'],
    [168, -68, 'CURRENCY & STABILITY', 'Sole issuer of legal tender &\nregulator of financial stability', '#34D399'],
    [-168, 92, 'OPERATIONAL INDEPENDENCE', 'Sets rates free from politicians\n— no election-year rate manipulation!', '#F5B731'],
    [168, 92, '2% CPI INFLATION TARGET', 'Explicit symmetric target (e.g. 2%)\nanchors wage & price expectations!', '#A78BFA'],
  ];
  roles.forEach(([rx, ry, hd, bd, col]) => {
    const r = G(indG); tr(r, rx, ry);
    E('rect', { x: -158, y: -66, width: 316, height: 132, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, r);
    T(r, 0, -32, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(r, 0, 6 + k * 28, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
  });

  // 3. Worked Example: Nominal vs Real Interest Rate ('realrate')
  const rrG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, rrG);
  T(rrG, 0, -174, 'WORKED EXAMPLE: REAL vs NOMINAL INTEREST RATE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -290, y: -146, width: 580, height: 50, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2.5 }, rrG);
  T(rrG, 0, -113, 'r_real  ≈  r_nominal  −  CPI inflation rate', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Before panel
  E('rect', { x: -326, y: -74, width: 304, height: 196, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.8 }, rrG);
  T(rrG, -174, -40, 'BEFORE (2.0% INFLATION)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(rrG, -174, -4, 'Nominal Rate:  3.5%', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rrG, -174, 26, 'CPI Inflation:  2.0%', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -296, y: 50, width: 244, height: 50, rx: 10, fill: 'rgba(52,211,153,0.18)', stroke: '#34D399', 'stroke-width': 2 }, rrG);
  T(rrG, -174, 83, 'r_real = +1.5%', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // After panel (animated reveal)
  const rrAfter = G(rrG);
  E('rect', { x: 22, y: -74, width: 304, height: 196, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#FF6B6B', 'stroke-width': 2.8 }, rrAfter);
  T(rrAfter, 174, -40, 'AFTER (5.5% INFLATION)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rrAfter, 174, -4, 'Nominal Rate:  3.5% (unchanged)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rrAfter, 174, 26, 'CPI Inflation:  5.5% (jumps!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: 52, y: 50, width: 244, height: 50, rx: 10, fill: 'rgba(239,68,68,0.2)', stroke: '#FF6B6B', 'stroke-width': 2 }, rrAfter);
  T(rrAfter, 174, 83, 'r_real = −2.0%', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rrArr = arrow(rrG, -14, 24, 14, 24, { color: '#FFE45C', width: 4, head: 11 });
  T(rrG, 0, 158, 'Real rate dropped **3.5 percentage points** into negative territory!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rrG, 0, 190, 'Policy became effectively **more expansionary** even without a nominal rate cut.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });

  // 4. C-I-X Transmission Mechanism ('cix')
  const cixG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, cixG);
  T(cixG, 0, -174, 'EXPANSIONARY TRANSMISSION: REMEMBER C–I–X!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cixPill = chip(cixG, 'Central Bank Cuts Base Interest Rate (i ↓)', { size: 19, fill: 'rgba(52,211,153,0.18)', stroke: '#34D399', sw: 2.5, color: '#56D69B' });
  tr(cixPill, 0, -124);

  const cixRows = [
    ['C · CONSUMPTION ↑', 'Cheaper mortgages & loans · Lower saving reward · Positive **wealth effect**', '#38BDF8'],
    ['I · INVESTMENT ↑', 'Lower borrowing costs → more capital projects beat the interest hurdle', '#34D399'],
    ['X − M · NET EXPORTS ↑', '**Hot-money outflows** depreciate currency → exports cheaper, imports pricier', '#F5B731'],
  ].map(([hd, bd, col], idx) => {
    const r = G(cixG); tr(r, 0, -48 + idx * 82);
    E('rect', { x: -326, y: -32, width: 652, height: 68, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -304, -4, hd, { size: 17.5, weight: 800, fill: col });
    T(r, -304, 22, bd, { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });
  T(cixG, 0, 186, 'All three channels boost **AD = C + I + G + (X − M)** rightwards!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. SHOWPIECE: Animated Keynesian AD/AS Closing a Deflationary Gap ('adshift')
  const adG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.emerald, 'stroke-width': 4 }, adG);
  T(adG, 0, -180, 'EXPANSIONARY MONETARY POLICY ON KEYNESIAN AD/AS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: origin (-265, 132), x to 95, y to -130
  E('line', { x1: -265, y1: 132, x2: 95, y2: 132, stroke: '#F8FAFC', 'stroke-width': 3.5 }, adG);
  E('line', { x1: -265, y1: 132, x2: -265, y2: -130, stroke: '#F8FAFC', 'stroke-width': 3.5 }, adG);
  T(adG, -85, 184, 'Real GDP (Y)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const ylAd = G(adG); tr(ylAd, -326, 2, 1, -90);
  T(ylAd, 0, 0, 'Average Price Level (PL)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Keynesian AS: flat y=74 from -252 to -118, curve through (-12, 46) up to vertical x=12, y=-114
  E('path', { d: 'M -252 74 L -118 74 Q -12 74 12 -18 L 12 -114', fill: 'none', stroke: '#F8FAFC', 'stroke-width': 4 }, adG);
  T(adG, 12, -122, 'Keynesian AS', { size: 13.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  E('line', { x1: 12, y1: -18, x2: 12, y2: 132, stroke: '#94A3B8', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, adG);
  T(adG, 12, 152, 'Y_fe', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // AD1 intersecting flat at (-142, 74)
  E('line', { x1: -236, y1: -36, x2: -108, y2: 112, stroke: '#FF6B6B', 'stroke-width': 3.8 }, adG);
  T(adG, -102, 118, 'AD₁', { size: 15, weight: 800, fill: '#FCA5A5' });
  E('line', { x1: -142, y1: 74, x2: -142, y2: 132, stroke: '#FF6B6B', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, adG);
  E('circle', { cx: -142, cy: 74, r: 6, fill: '#FF6B6B' }, adG);
  T(adG, -142, 152, 'Y₁', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(adG, -274, 78, 'PL₁', { size: 14, weight: 800, anchor: 'end', fill: '#FCA5A5' });

  // Animated AD2 intersecting intermediate curve near (-26, 48)
  const ad2Grp = G(adG);
  E('line', { x1: -136, y1: -80, x2: 10, y2: 88, stroke: '#34D399', 'stroke-width': 4.2 }, ad2Grp);
  T(ad2Grp, 18, 92, 'AD₂', { size: 15.5, weight: 800, fill: '#56D69B' });
  E('line', { x1: -265, y1: 48, x2: -26, y2: 48, stroke: '#56D69B', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, ad2Grp);
  E('line', { x1: -26, y1: 48, x2: -26, y2: 132, stroke: '#56D69B', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, ad2Grp);
  E('circle', { cx: -26, cy: 48, r: 7, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, ad2Grp);
  T(ad2Grp, -26, 152, 'Y₂', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ad2Grp, -274, 52, 'PL₂', { size: 14, weight: 800, anchor: 'end', fill: '#56D69B' });
  const shArr = arrow(ad2Grp, -180, -16, -108, -16, { color: '#56D69B', width: 4, head: 12 });

  // Right summary card
  E('rect', { x: 112, y: -124, width: 224, height: 274, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.5 }, adG);
  T(adG, 224, -90, 'MACRO IMPACT', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(adG, 224, -52, '• i ↓ → C↑, I↑, (X−M)↑', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(adG, 224, -20, '• AD₁ shifts right → AD₂', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(adG, 224, 12, '• Closes deflationary gap', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(adG, 224, 44, '• Real GDP Y₁ → Y₂', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(adG, 224, 76, '• Cyclical joblessness ↓', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(adG, 224, 114, 'Mild PL₁ → PL₂ near Y_fe', { size: 14, weight: 800, anchor: 'middle', fill: '#F5B731', font: FB });

  // 6. Contractionary Monetary Policy + Fed & BoE 2022-2023 ('tight')
  const tightG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, tightG);
  T(tightG, 0, -168, 'CONTRACTIONARY MONETARY POLICY & 2022–2023 HIKES', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -134, width: 652, height: 112, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.6 }, tightG);
  T(tightG, 0, -96, 'CLOSING AN INFLATIONARY GAP (TIGHT POLICY)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tightG, 0, -60, 'Base rate **i ↑**  →  **C ↓**, **I ↓**, hot-money inflows appreciate currency → **(X − M) ↓**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(tightG, 0, -34, '**AD shifts LEFT** → curbs demand-pull inflation (at cost of slower short-run GDP)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });

  E('rect', { x: -326, y: 2, width: 314, height: 176, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.6 }, tightG);
  T(tightG, -169, 38, 'US FEDERAL RESERVE', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tightG, -169, 76, 'CPI surged above **9%** (2022)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(tightG, -169, 112, 'Hiked **0% → 5.25–5.50%**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  T(tightG, -169, 148, 'Inflation cooled sharply by 2024', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 12, y: 2, width: 314, height: 176, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.6 }, tightG);
  T(tightG, 169, 38, 'BANK OF ENGLAND', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tightG, 169, 76, 'Hiked Bank Rate to **5.25%**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  T(tightG, 169, 114, '12–18 month lags + painful', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(tightG, 169, 140, 'mortgage-cost spikes for families', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 7. Zero Lower Bound & "Pushing on a String" ('zlb')
  const zlbG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, zlbG);
  T(zlbG, 0, -166, 'ZERO LOWER BOUND (ZLB) & "PUSHING ON A STRING"', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Interest rate floor bar
  E('rect', { x: -316, y: -126, width: 632, height: 112, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.8 }, zlbG);
  E('line', { x1: -280, y1: -36, x2: 280, y2: -36, stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, zlbG);
  T(zlbG, 0, -86, 'HARD FLOOR: NOMINAL INTEREST RATE ≈ 0% (ZLB)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(zlbG, 0, -54, 'People can always hold physical cash earning 0% — rates cannot fall far below zero!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  E('rect', { x: -316, y: 12, width: 304, height: 162, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.4 }, zlbG);
  T(zlbG, -164, 48, 'EUROZONE (2015–2019)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(zlbG, -164, 84, 'Zero / slightly negative rates', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(zlbG, -164, 112, 'barely sparked investment:', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(zlbG, -164, 144, '**Low confidence ("animal spirits")**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  E('rect', { x: 12, y: 12, width: 304, height: 162, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#A78BFA', 'stroke-width': 2.4 }, zlbG);
  T(zlbG, 164, 48, 'BANK OF JAPAN (2013–2024)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(zlbG, 164, 84, 'Near/below 0% + massive QE', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(zlbG, 164, 112, 'buying bonds & ETFs — yet', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(zlbG, 164, 144, 'weak demand kept inflation muted!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 8. Evaluation Compare ('moneval')
  const evalCmp = ibeconCompare(d.fg,
    { title: 'MONETARY LIMITS', col: IBECON.bad, body: '• **12–18 month** transmission lags\n• **Zero Lower Bound (ZLB)**\n• **Weak confidence** in slumps\n• Ineffective vs **stagflation**\n• QE can raise **wealth inequality**' },
    { title: 'MONETARY STRENGTHS', col: IBECON.good, body: '• **Fast decisions** (4–6 week cycles)\n• **Incremental & reversible** (25 bps)\n• **Political independence** builds anti-inflation credibility\n• **No direct fiscal debt burden**' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('indep') - 0.05, { set: 'stage', cast: { macro: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('realrate') - 0.05, { set: 'stage', cast: { elast: { x: 225, y: 455, s: 0.96, mood: 'smug' } } })
    .shot(at('cix') - 0.05, { set: 'stage', cast: { curve: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('adshift') - 0.05, { set: 'stage', cast: { curve: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('tight') - 0.05, { set: 'room', cast: { ms_menon: { x: 210, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('zlb') - 0.05, { conf: 'devon', cast: { devon: { x: 240, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('moneval') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(cbG, at('cbrole') + 0.06, end('cbrole') + 0.2, 785, 375);
  d.pop(indG, at('indep') + 0.06, end('indep') + 0.2, 785, 375);
  d.pop(rrG, at('realrate') + 0.06, end('realrate') + 0.2, 785, 375);
  d.pop(cixG, at('cix') + 0.06, end('cix') + 0.2, 785, 375);
  d.pop(adG, at('adshift') + 0.06, end('adshift') + 0.2, 785, 375);
  d.pop(tightG, at('tight') + 0.06, end('tight') + 0.2, 785, 375);
  d.pop(zlbG, at('zlb') + 0.06, end('zlb') + 0.2, 785, 375);
  d.pop(evalCmp, at('moneval') + 0.06, end('moneval') + 0.2, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('realrate') && t < at('cix')) {
      const p = P(t, mid('realrate', 0.35), 0.7, easeOut);
      op(rrAfter, p); rrArr.set(p);
    }
    if (t >= at('cix') && t < at('adshift')) {
      cixRows.forEach((r, idx) => op(r, P(t, at('cix') + 0.35 + idx * 1.4, 0.55, easeOut)));
    }
    if (t >= at('adshift') && t < at('tight')) {
      const p = P(t, at('adshift') + 0.45, 1.1, easeOut);
      op(ad2Grp, p); shArr.set(p);
    }
  };
});
