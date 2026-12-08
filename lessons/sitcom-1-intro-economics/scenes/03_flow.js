/* Scene 3: 1.1 Circular flow of income & economic systems.
   Showpiece animated Five-Sector Circular Flow SVG with counter-moving Real & Money dots,
   red Leakage pipes (S, T, M) and green Injection pipes (I, G, X), equilibrium balance check,
   Worked Example (W=$140bn vs J=$155bn -> +$15bn Expansion), 2020 COVID-19 shock, and
   Free-Market vs Centrally Planned vs Mixed Economy (Singapore HDB/CPF/Temasek). */
scene('flow', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('curve'); d.who('macro'); d.who('ms_menon'); d.who('elast'); d.who('devon');

  // 1. Showpiece: Animated Two-Sector -> Five-Sector Circular Flow ('twosec', 'fivesec', 'balance')
  const cfG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, cfG);
  const cfTitle = T(cfG, 0, -190, 'TWO-SECTOR CIRCULAR FLOW (CLOSED ECONOMY)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Households & Firms boxes
  E('rect', { x: -315, y: -90, width: 162, height: 78, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 3 }, cfG);
  T(cfG, -234, -56, 'HOUSEHOLDS', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cfG, -234, -30, 'Own factors · Buy C', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  E('rect', { x: 153, y: -90, width: 162, height: 78, rx: 14, fill: 'rgba(20,184,166,0.18)', stroke: '#14B8A6', 'stroke-width': 3 }, cfG);
  T(cfG, 234, -56, 'FIRMS', { size: 19, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(cfG, 234, -30, 'Produce · Pay Y', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  // Top loop (Firms -> Households money: Factor Incomes; Households -> Firms real: Factors)
  E('path', { d: 'M153,-74 Q0,-152 -153,-74', fill: 'none', stroke: '#34D399', 'stroke-width': 4 }, cfG);
  T(cfG, 0, -142, '← Factor Incomes (Rent, Wages, Interest, Profit)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(cfG, 0, -120, 'Factors of Production (Real Flow) →', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Bottom inner loop (Households -> Firms money: Consumer Expenditure C; Firms -> Households real: Goods)
  E('path', { d: 'M-153,-26 Q0,48 153,-26', fill: 'none', stroke: '#F5B731', 'stroke-width': 4 }, cfG);
  T(cfG, 0, 26, 'Consumer Expenditure (C) →', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cfG, 0, 48, '← Goods & Services (Real Flow)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Animated opposite-direction dots on inner loop
  const mDot1 = E('circle', { r: 7, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, cfG);
  const mDot2 = E('circle', { r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, cfG);
  const rDot1 = E('circle', { r: 6, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 1.5 }, cfG);

  // Two-sector identity banner (shown on 'twosec')
  const id2Banner = G(cfG);
  E('rect', { x: -310, y: 92, width: 620, height: 100, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, id2Banner);
  T(id2Banner, 0, 134, '**National Output  ≡  National Income (Y)  ≡  National Expenditure**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(id2Banner, 0, 168, 'Real flows & money flows always travel in **OPPOSITE** directions!', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  // Five-sector external pipes & sectors (revealed on 'fivesec' & 'balance')
  const extG = G(cfG);
  // Three central external boxes
  [['Banks / Financial', 94], ['Government', 136], ['Foreign Sector', 178]].forEach(([lbl, yy]) => {
    E('rect', { x: -94, y: yy - 16, width: 188, height: 32, rx: 8, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 2 }, extG);
    T(extG, 0, yy + 6, lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  });
  // Red Leakage pipes (Left: Households -> External)
  const leakP1 = E('path', { d: 'M-212,-12 L-212,94 L-94,94', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-dasharray': '9 6' }, extG);
  const leakP2 = E('path', { d: 'M-246,-12 L-246,136 L-94,136', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-dasharray': '9 6' }, extG);
  const leakP3 = E('path', { d: 'M-280,-12 L-280,178 L-94,178', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-dasharray': '9 6' }, extG);
  T(extG, -152, 86, 'Savings (S)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(extG, -152, 128, 'Taxation (T)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(extG, -152, 170, 'Imports (M)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const wLbl = G(extG); tr(wLbl, -322, 118, 1, -90);
  T(wLbl, 0, 0, 'LEAKAGES (W = S+T+M)', { size: 14, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Green Injection pipes (Right: External -> Firms)
  const injP1 = E('path', { d: 'M94,94 L212,94 L212,-12', fill: 'none', stroke: '#34D399', 'stroke-width': 3.5, 'stroke-dasharray': '9 6' }, extG);
  const injP2 = E('path', { d: 'M94,136 L246,136 L246,-12', fill: 'none', stroke: '#34D399', 'stroke-width': 3.5, 'stroke-dasharray': '9 6' }, extG);
  const injP3 = E('path', { d: 'M94,178 L280,178 L280,-12', fill: 'none', stroke: '#34D399', 'stroke-width': 3.5, 'stroke-dasharray': '9 6' }, extG);
  T(extG, 152, 86, 'Investment (I)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#6EE7B7' });
  T(extG, 152, 128, 'Govt Spend (G)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#6EE7B7' });
  T(extG, 152, 170, 'Exports (X)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#6EE7B7' });
  const jLbl = G(extG); tr(jLbl, 322, 118, 1, 90);
  T(jLbl, 0, 0, 'INJECTIONS (J = I+G+X)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Equilibrium rule badge (overlay top of extG during 'balance')
  const balChip = chip(cfG, 'Equilibrium: Total I+G+X = S+T+M  (J > W expands · J < W contracts!)', { size: 17.5, fill: '#0F172A', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(balChip, 0, 212);

  // 2. Worked Example Ledger ('workex')
  const wxG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, wxG);
  T(wxG, 0, -178, 'WORKED EXAMPLE: EXPANSION OR CONTRACTION?', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Leakages W
  E('rect', { x: -326, y: -140, width: 300, height: 196, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 3 }, wxG);
  T(wxG, -176, -104, 'LEAKAGES (W = S + T + M)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wxG, -176, -66, 'S = $45bn · T = $60bn · M = $35bn', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(wxG, -176, -16, '45 + 60 + 35 =', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(wxG, -176, 30, '$140 billion', { size: 32, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Right: Injections J
  E('rect', { x: 26, y: -140, width: 300, height: 196, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, wxG);
  T(wxG, 176, -104, 'INJECTIONS (J = I + G + X)', { size: 19, weight: 800, anchor: 'middle', fill: '#6EE7B7' });
  T(wxG, 176, -66, 'I = $50bn · G = $55bn · X = $50bn', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(wxG, 176, -16, '50 + 55 + 50 =', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(wxG, 176, 30, '$155 billion', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom result box
  const wxRes = G(wxG);
  E('rect', { x: -326, y: 78, width: 652, height: 116, rx: 16, fill: 'rgba(52,211,153,0.16)', stroke: '#34D399', 'stroke-width': 3.5 }, wxRes);
  T(wxRes, 0, 120, 'Net Flow = J − W = 155 − 140 = **+$15 bn  →  EXPANSION!**', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(wxRes, 0, 162, 'Expands even though government ran a budget surplus (**T = $60 bn > G = $55 bn**)!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 3. 2020 COVID-19 Lockdowns Real-World Panel ('covid')
  const covG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, covG);
  T(covG, 0, -168, 'REAL WORLD: 2020 COVID-19 CIRCULAR FLOW SHOCK', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mS = meter(covG, { w: 260, h: 28, color: '#FF6B6B', label: 'Precautionary Savings (S) SPIKED ↑', labelSize: 17 }); tr(mS, -305, -80);
  const mXI = meter(covG, { w: 260, h: 28, color: '#F59E0B', label: 'Exports (X) & Investment (I) PLUNGED ↓', labelSize: 17 }); tr(mXI, -305, 8);
  const mG = meter(covG, { w: 260, h: 28, color: '#34D399', label: 'Fiscal Injection (G) SURGED ↑', labelSize: 17 }); tr(mG, -305, 96);

  E('rect', { x: 20, y: -116, width: 306, height: 262, rx: 16, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 3 }, covG);
  T(covG, 173, -76, 'SINGAPORE RESPONSE', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(covG, 173, -34, 'Five Resilience & Fortitude', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(covG, 173, -6, 'fiscal packages injected G ↑', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(covG, 173, 40, 'Offset soaring leakages (S ↑)', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(covG, 173, 68, '& collapsed private X, I', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(covG, 173, 114, 'Prevented deep contraction!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 4. Economic Systems Comparison ('systems')
  const sysG = ibeconCompare(d.fg,
    { title: 'FREE-MARKET SYSTEM', col: '#38BDF8',
      body: '• **Private** property & **price mechanism**\n• **Pros:** consumer choice, innovation, productive efficiency\n• **Cons:** pollution, monopolies, wide inequality' },
    { title: 'CENTRALLY PLANNED', col: '#A78BFA',
      body: '• **State** ownership & **central quotas**\n• **Pros:** basic needs (housing, literacy), lower inequality\n• **Cons:** shortages/surpluses, bureaucracy, weak incentives' },
    { w: 720 });

  // 5. Mixed Economy Spectrum & Singapore ('mixed')
  const mixG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, mixG);
  T(mixG, 0, -178, 'EVERY MODERN ECONOMY IS A MIXED ECONOMY', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Spectrum gradient bar
  E('rect', { x: -310, y: -124, width: 620, height: 28, rx: 14, fill: linGrad('#A78BFA', '#38BDF8', false), stroke: '#FFFFFF', 'stroke-width': 2 }, mixG);
  T(mixG, -310, -134, 'More State Planning', { size: 15.5, weight: 800, fill: '#C4B5FD' });
  T(mixG, 310, -134, 'More Free Market', { size: 15.5, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  [[-165, 'China / Vietnam'], [0, 'Sweden / Germany'], [195, 'Singapore / USA']].forEach(([xx, lb]) => {
    E('circle', { cx: xx, cy: -110, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, mixG);
    T(mixG, xx, -74, lb, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });

  // Singapore mixed case box
  E('rect', { x: -322, y: -42, width: 644, height: 178, rx: 16, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 3 }, mixG);
  T(mixG, 0, -8, 'SINGAPORE: DELIBERATE MIXED-ECONOMY DESIGN', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mixG, 0, 28, '• **Market engine:** low corporate taxes, open free trade', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mixG, 0, 62, '• **State intervention:** **HDB** (>75% resident households), state land,', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(mixG, 0, 92, 'compulsory **CPF** retirement savings & **Temasek / GIC**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(mixG, 0, 178, 'Risk to evaluate: **government failure** (bureaucracy, capture, distortionary taxes)!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('fivesec') - 0.05, { set: 'stage', cast: { macro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('balance') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('workex') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('covid') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('systems') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('mixed') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(cfG, at('twosec') + 0.06, end('balance') + 0.2, 780, 385);
  d.pop(wxG, at('workex') + 0.06, end('workex') + 0.2, 780, 385);
  d.pop(covG, at('covid') + 0.06, end('covid') + 0.2, 780, 385);
  d.pop(sysG, at('systems') + 0.06, end('systems') + 0.2, 780, 385);
  d.pop(mixG, at('mixed') + 0.06, end('mixed') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('twosec') && t <= end('balance') + 0.3) {
      const p1 = (t * 0.35) % 1;
      // Top money arc: Firms(153,-74) -> ctrl(0,-152) -> Households(-153,-74)
      const qx = (a, b, c, u) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * b + u * u * c;
      attr(mDot1, 'cx', qx(153, 0, -153, p1)); attr(mDot1, 'cy', qx(-74, -152, -74, p1));
      // Bottom money arc: Households(-153,-26) -> ctrl(0,48) -> Firms(153,-26)
      attr(mDot2, 'cx', qx(-153, 0, 153, p1)); attr(mDot2, 'cy', qx(-26, 48, -26, p1));
      // Real dot going OPPOSITE on top arc
      const pr = 1 - p1;
      attr(rDot1, 'cx', qx(153, 0, -153, pr)); attr(rDot1, 'cy', qx(-74, -152, -74, pr));

      const isFive = t >= at('fivesec') - 0.05;
      const isBal = t >= at('balance') - 0.05;
      setText(cfTitle, isBal ? 'CIRCULAR FLOW EQUILIBRIUM: J vs W' : (isFive ? 'FIVE-SECTOR OPEN ECONOMY: LEAKAGES vs INJECTIONS' : 'TWO-SECTOR CIRCULAR FLOW (CLOSED ECONOMY)'));
      op(id2Banner, isFive ? 0 : 1);
      op(extG, isFive ? P(t, at('fivesec'), 0.5, easeOut) : 0);
      op(balChip, isBal ? P(t, at('balance') + 0.1, 0.4, pop) : 0);
      if (isFive) {
        const dOff = (-t * 24).toFixed(1);
        [leakP1, leakP2, leakP3, injP1, injP2, injP3].forEach(p => p.setAttribute('stroke-dashoffset', dOff));
      }
    }
    if (t >= at('workex') && t <= end('workex') + 0.3) {
      op(wxRes, P(t, mid('workex', 0.45), 0.45, pop));
    }
    if (t >= at('covid') && t <= end('covid') + 0.3) {
      const p = P(t, at('covid') + 0.25, 1.1, easeOut);
      mS.set(0.88 * p);
      mXI.set(0.24 * p);
      mG.set(0.92 * p);
    }
  };
});
