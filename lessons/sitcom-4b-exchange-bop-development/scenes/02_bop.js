/* Scene 2: 4.6 Balance of Payments & Persistent Deficits.
   Showpiece: Animated BoP Zero-Sum Balance Scale (CA deficit balanced identically by KA + FA surplus
   locking the beam at CA + KA + FA + E&O = 0) + Country K full BoP ledger (-$38b CA, +$35b FA, -$6b Reserves)! */
scene('bop', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro'); d.who('devon');

  // 1. BoP 3-Account Architecture ('accounts')
  const acG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, acG);
  T(acG, 0, -180, '4.6 THE BALANCE OF PAYMENTS: THREE ACCOUNTS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(acG, 0, -150, '**Credit (+):** Money IN (exports, inward FDI)   ·   **Debit (−):** Money OUT (imports, outflows)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  const cols = [
    [-224, '1. CURRENT (G-S-P-S)', '#38BDF8', ['• Goods (visible trade)', '• Services (tourism, finance)', '• Primary: wages, interest,', '  repatriated MNC profits', '• Secondary: REMITTANCES', '  & current aid grants']],
    [0, '2. CAPITAL (KA)', '#F5B731', ['• Usually small share', '• Debt forgiveness', '• Capital grants for', '  infrastructure', '• Patents, copyrights,', '  embassy land sales']],
    [224, '3. FINANCIAL (FA)', '#A78BFA', ['• FDI (≥10% stake,', '  factories, long-term)', '• Portfolio (shares,', '  bonds — volatile!)', '• Reserve assets (FX,', '  gold, IMF SDRs)']],
  ].map(([cx, hd, col, items]) => {
    const r = G(acG); tr(r, cx, 24);
    E('rect', { x: -106, y: -152, width: 212, height: 304, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, 0, -118, hd, { size: 15, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: -88, y1: -102, x2: 88, y2: -102, stroke: '#334155', 'stroke-width': 1.8 }, r);
    items.forEach((ln, k) => T(r, -92, -68 + k * 34, ln, { size: 13.5, weight: ln.includes('REMITTANCES') ? 800 : 700, fill: ln.includes('REMITTANCES') ? '#FFE45C' : '#F8FAFC', font: FB }));
    return r;
  });
  T(acG, 0, 198, 'NEVER mix **Primary** (factor income) with **Secondary** (remittances) or **FDI** (Financial)!', { size: 14.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. SHOWPIECE: Animated BoP Zero-Sum Balance Scale ('zero')
  const zrG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, zrG);
  T(zrG, 0, -178, 'WHY THE BALANCE OF PAYMENTS ALWAYS SUMS TO ZERO', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -316, y: -146, width: 632, height: 46, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.2 }, zrG);
  T(zrG, 0, -117, 'CA  +  KA  +  FA  +  Net Errors & Omissions  =  0', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Fulcrum base
  E('polygon', { points: '-38,108 38,108 0,32', fill: '#334155', stroke: '#FFE45C', 'stroke-width': 3 }, zrG);
  E('circle', { cx: 0, cy: 32, r: 10, fill: '#FFE45C' }, zrG);
  T(zrG, 0, 96, '= 0', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Rotating balance beam
  const beam = G(zrG); tr(beam, 0, 32);
  E('line', { x1: -220, y1: 0, x2: 220, y2: 0, stroke: '#F8FAFC', 'stroke-width': 8, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: -220, cy: 0, r: 8, fill: '#FF6B6B' }, beam);
  E('circle', { cx: 220, cy: 0, r: 8, fill: '#56D69B' }, beam);

  // Left pan (CA Deficit) & Right pan (KA + FA Surplus)
  const panL = G(zrG);
  E('rect', { x: -124, y: -56, width: 248, height: 108, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 3 }, panL);
  T(panL, 0, -24, 'CURRENT ACCOUNT', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(panL, 0, 6, 'US Deficit: −$700 bn+', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(panL, 0, 34, '(Net outflow on goods)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  const panR = G(zrG);
  E('rect', { x: -124, y: -56, width: 248, height: 108, rx: 14, fill: 'rgba(52,211,153,0.18)', stroke: '#34D399', 'stroke-width': 3 }, panR);
  T(panR, 0, -24, 'CAPITAL + FINANCIAL', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(panR, 0, 6, 'Surplus: +$700 bn+', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(panR, 0, 34, '(Foreigners buy bonds/FDI)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  T(zrG, 0, 152, 'Double-entry accounting: **CA deficit MUST be financed by equal KA + FA surplus!**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(zrG, 0, 182, 'Reverse: Singapore & Germany run **CA surpluses** matched by **FA outflows**!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', boldFill: '#56D69B', font: FB });

  // 3. Worked Example [SL]: Country K Full BoP Ledger ('worked')
  const wkG = ibeconSteps(d.fg, '[SL] COUNTRY K BALANCE OF PAYMENTS LEDGER ($bn)', [
    ['TRADE', 'Goods **−$55b** · Services **+$23b**'],
    ['CURRENT', '−55 + 23 − 18 + 12 = **−$38 bn**'],
    ['FINANCIAL', '−38 + 3 KA + FA = 0 → **+$35 bn**'],
    ['RESERVES', '35 − (22 + 19) = **−$6 bn** (debit!)'],
  ], { w: 710, stroke: IBECON.gold });

  // 4. Persistent Deficits vs Surpluses ('imbal')
  const imG = ibeconCompare(d.fg,
    { title: 'PERSISTENT CA DEFICIT', col: '#FF6B6B',
      body: '• Rising **foreign debt** & interest drain\n• Loss of domestic asset ownership\n• Volatile **hot-money sudden stop**\n• Imported inflation if currency falls\n• **Nuance:** Safer if modest & funded by productive **FDI**!' },
    { title: 'PERSISTENT CA SURPLUS', col: '#F5B731',
      body: '• Lower current domestic consumption\n• Upward **appreciation** erodes exports\n• Demand-pull inflation pressure\n• Risk of **protectionist retaliation** by deficit partners!' },
    { w: 710 });

  // 5. Expenditure-Switching Policies ('switch')
  const swG = ibeconCard(d.fg,
    '**1. EXPENDITURE-SWITCHING POLICIES**\n• Redirect demand away from imports toward domestic output\n• Tools: **Currency depreciation / devaluation** or **tariffs, quotas & subsidies**\n• **Trade-offs:** Depreciation triggers **imported cost-push inflation** & depends on **Marshall–Lerner**; protectionism violates **WTO rules** & sparks **retaliation**!',
    { w: 700, size: 22.5, tab: 'CA DEFICIT CURE #1', tabCol: '#0284C7', stroke: IBECON.sky, boldFill: '#FFE45C' });

  // 6. Expenditure-Reducing Policies ('reduce')
  const rdG = ibeconCard(d.fg,
    '**2. EXPENDITURE-REDUCING POLICIES**\n• **Contractionary fiscal** (tax ↑, G ↓) or **monetary** (interest rates ↑)\n• Cuts **AD & national income (Y)** → slashes imports fast when **MPM** is high\n• **Trade-offs:** Triggers **recession & cyclical unemployment** — plus higher rates pull **hot money**, appreciating the currency and undermining exports!',
    { w: 700, size: 22.5, tab: 'CA DEFICIT CURE #2', tabCol: '#B91C1C', stroke: '#FF6B6B', boldFill: '#FFE45C' });

  // 7. Supply-Side Policies ('supply')
  const spG = ibeconCard(d.fg,
    '**3. SUPPLY-SIDE POLICIES (LONG-RUN CURE)**\n• Invest in **education, training, infrastructure, R&D & deregulation**\n• Lowers domestic unit costs, lifts non-price quality & shifts **LRAS right**\n• **Evaluation:** Sustainable improvement **without recession or WTO retaliation** — yet slowed by **long time lags**, high **fiscal cost** & uncertain payoff!',
    { w: 700, size: 22.5, tab: 'CA DEFICIT CURE #3', tabCol: '#047857', stroke: IBECON.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('zero') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('imbal') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'neutral' } } })
    .shot(at('switch') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('reduce') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('supply') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(acG, at('accounts') + 0.06, end('accounts') + 0.2, 780, 385);
  d.pop(zrG, at('zero') + 0.06, end('zero') + 0.2, 780, 385);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.2, 780, 385);
  d.pop(imG, at('imbal') + 0.06, end('imbal') + 0.2, 785, 385);
  d.pop(swG, at('switch') + 0.06, end('switch') + 0.2, 780, 380);
  d.pop(rdG, at('reduce') + 0.06, end('reduce') + 0.2, 785, 380);
  d.pop(spG, at('supply') + 0.06, end('supply') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('accounts') && t <= end('accounts') + 0.3) {
      cols.forEach((c, i) => op(c, P(t, at('accounts') + 0.2 + i * 0.85, 0.45, pop)));
    }
    if (t >= at('zero') && t <= end('zero') + 0.3) {
      // Beam dips left briefly then levels to exact 0 as FA balances CA!
      const p1 = P(t, at('zero') + 0.2, 0.9, easeOut);
      const p2 = P(t, mid('zero', 0.42), 1.0, ease);
      const ang = lerp(-12 * p1, 0, p2);
      tr(beam, 0, 32, 1, ang);
      const rad = ang * Math.PI / 180;
      tr(panL, -210, 32 - Math.sin(rad) * 210 - 62);
      tr(panR, 210, 32 + Math.sin(rad) * 210 - 62);
    }
    if (t >= at('worked') && t <= end('worked') + 0.3) {
      wkG.step(1 + 3.4 * P(t, at('worked') + 0.2, Math.max(2, end('worked') - at('worked') - 0.8), linear));
    }
  };
});
