/* Scene 5: 2.7 Price ceilings & price floors.
   Showpiece: Animated Binding Price Ceiling below P_e (Shortage + DWL, Berlin Mietendeckel 2020-21),
   Animated Binding Price Floor above P_e (Surplus + taxpayer buyout + DWL, Thailand Rice Floor 2011-14),
   Animated Minimum Wage Labour Market (W_min > W_e unemployment wedge) + Top-Band Evaluation! */
scene('controls', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('stage', ibeconStageBg(d.bg));
  d.add('room', ibeconRoom(d.bg));
  d.who('macro'); d.who('curve'); d.who('ms_menon'); d.who('devon');

  // 1. Why Governments Intervene + 4-Stakeholder Lens ('whyint')
  const whyG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -174, '2.7 WHY GOVERNMENTS INTERVENE & 4 STAKEHOLDERS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const goals = [
    ['1. Government Revenue', 'Indirect taxes fund public services', '#38BDF8'],
    ['2. Equity / Affordability', 'Make essentials affordable for low-income buyers', '#34D399'],
    ['3. Producer / Worker Support', 'Protect farm incomes & living wages', '#F5B731'],
    ['4. Alter Consumption', 'Curb harmful goods or expand beneficial output', '#A78BFA'],
  ];
  goals.forEach(([hd, bd, col], i) => {
    const cx = i % 2 === 0 ? -168 : 168, cy = i < 2 ? -88 : 14;
    E('rect', { x: cx - 158, y: cy - 42, width: 316, height: 84, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, whyG);
    T(whyG, cx, cy - 10, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(whyG, cx, cy + 18, bd, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  E('rect', { x: -326, y: 82, width: 652, height: 106, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#FFE45C', 'stroke-width': 2.5 }, whyG);
  T(whyG, 0, 114, 'MANDATORY IB EVALUATION LENS — ALWAYS ASSESS ALL 4:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stks = ['Consumers', 'Producers', 'Workers', 'Govt Budget'];
  stks.forEach((s, i) => {
    const c = chip(whyG, s, { size: 17, fill: '#1E293B', stroke: '#56D69B', sw: 2, color: '#FFFFFF', w: 144 });
    tr(c, -236 + i * 157, 156);
  });

  // 2. Showpiece: Binding Price Ceiling Below P_e ('ceil')
  const ceilG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, ceilG);
  T(ceilG, 0, -180, 'BINDING PRICE CEILING (MAXIMUM PRICE: P_max < P_e)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes left: origin (-268, 128), E=(-108, 0)
  // D: (-258, -100) to (42, 100); S: (-258, 100) to (42, -100)
  // Ceiling at y = +48 (BELOW E!): intersects S at x = -180 (Q_s), D at x = -36 (Q_d), and D at x=-180 is y=-48
  const cDWL = E('polygon', { points: '-180,-48 -180,48 -108,0', fill: '#F97316', 'fill-opacity': 0.42, stroke: '#FB923C', 'stroke-width': 2 }, ceilG);
  const cDWLL = T(ceilG, -154, 4, 'DWL', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('line', { x1: -268, y1: 128, x2: 72, y2: 128, stroke: '#F8FAFC', 'stroke-width': 3.5 }, ceilG);
  E('line', { x1: -268, y1: 128, x2: -268, y2: -124, stroke: '#F8FAFC', 'stroke-width': 3.5 }, ceilG);
  T(ceilG, -278, -114, 'P', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(ceilG, 72, 152, 'Q', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('line', { x1: -258, y1: -100, x2: 42, y2: 100, stroke: '#34D399', 'stroke-width': 4 }, ceilG);
  T(ceilG, 48, 104, 'D', { size: 17, weight: 800, fill: '#34D399' });
  E('line', { x1: -258, y1: 100, x2: 42, y2: -100, stroke: '#F5B731', 'stroke-width': 4 }, ceilG);
  T(ceilG, 48, -96, 'S', { size: 17, weight: 800, fill: '#F5B731' });
  E('line', { x1: -268, y1: 0, x2: -108, y2: 0, stroke: '#94A3B8', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, ceilG);
  E('line', { x1: -108, y1: 0, x2: -108, y2: 128, stroke: '#94A3B8', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, ceilG);
  E('circle', { cx: -108, cy: 0, r: 6, fill: '#94A3B8' }, ceilG);
  T(ceilG, -278, 5, 'P_e', { size: 15.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(ceilG, -108, 150, 'Q_e', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Binding ceiling line + Shortage bracket
  const cLine = G(ceilG);
  E('line', { x1: -268, y1: 48, x2: 52, y2: 48, stroke: '#FF6B6B', 'stroke-width': 4.5 }, cLine);
  T(cLine, -276, 53, 'P_max', { size: 15, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  E('line', { x1: -180, y1: 48, x2: -180, y2: 128, stroke: '#FF6B6B', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, cLine);
  E('line', { x1: -36, y1: 48, x2: -36, y2: 128, stroke: '#FF6B6B', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, cLine);
  T(cLine, -180, 150, 'Q_s', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(cLine, -36, 150, 'Q_d', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('line', { x1: -180, y1: 96, x2: -36, y2: 96, stroke: '#FFE45C', 'stroke-width': 4 }, cLine);
  T(cLine, -108, 86, 'SHORTAGE', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right callout box
  E('rect', { x: 96, y: -124, width: 236, height: 266, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, ceilG);
  T(ceilG, 214, -92, 'CEILING BELOW!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ceilG, 214, -64, '(Hit your head!)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ceilG, 214, -28, '• Set above P_e =', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ceilG, 214, -8, '  NON-BINDING (0 effect!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(ceilG, 214, 30, '• Set below P_e:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(ceilG, 214, 52, '  Q_d > Q_s → Shortage', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(ceilG, 214, 86, '• Output shrinks Q_e → Q_s', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(ceilG, 214, 110, '  DWL where MB > MC!', { size: 15, weight: 800, anchor: 'middle', fill: '#FB923C', font: FB });
  T(ceilG, 0, 188, 'Cannot push price UP through a ceiling — only binds **below P_e**!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. Berlin Rent Freeze (Mietendeckel, 2020-2021) ('ceilfx')
  const berCard = ibeconCard(d.fg,
    '**BERLIN RENT FREEZE (MIETENDECKEL, 2020–2021):**\n• Sitting tenants gained **~7–11%** lower rents in the short run\n• Supply of newly listed rental flats plunged **over 40%**!\n• Sparked **queues**, **quality deterioration** & illegal **"furniture fees"** (parallel black market) before being struck down in 2021.',
    { w: 710, size: 22, tab: 'REAL-WORLD CASE · CEILING', tabCol: '#B91C1C', stroke: '#FF6B6B', boldFill: '#FFE45C' });

  // 4. Showpiece: Binding Price Floor Above P_e ('floor')
  const flrG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, flrG);
  T(flrG, 0, -180, 'BINDING PRICE FLOOR (MINIMUM PRICE: P_min > P_e)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Floor at y = -48 (ABOVE E=(-108,0)!): cuts D at x=-180 (Q_d), cuts S at x=-36 (Q_s)
  // Govt surplus buyout box: x=-180..-36, y=-48..128
  const buyBox = E('rect', { x: -180, y: -48, width: 144, height: 176, fill: '#38BDF8', 'fill-opacity': 0.22, stroke: '#38BDF8', 'stroke-width': 2 }, flrG);
  const buyLbl = T(flrG, -108, 66, 'Govt Buyout', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const fDWL = E('polygon', { points: '-180,-48 -180,48 -108,0', fill: '#F97316', 'fill-opacity': 0.42, stroke: '#FB923C', 'stroke-width': 2 }, flrG);
  const fDWLL = T(flrG, -154, 4, 'DWL', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('line', { x1: -268, y1: 128, x2: 72, y2: 128, stroke: '#F8FAFC', 'stroke-width': 3.5 }, flrG);
  E('line', { x1: -268, y1: 128, x2: -268, y2: -124, stroke: '#F8FAFC', 'stroke-width': 3.5 }, flrG);
  T(flrG, -278, -114, 'P', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(flrG, 72, 152, 'Q', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('line', { x1: -258, y1: -100, x2: 42, y2: 100, stroke: '#34D399', 'stroke-width': 4 }, flrG);
  T(flrG, 48, 104, 'D', { size: 17, weight: 800, fill: '#34D399' });
  E('line', { x1: -258, y1: 100, x2: 42, y2: -100, stroke: '#F5B731', 'stroke-width': 4 }, flrG);
  T(flrG, 48, -96, 'S', { size: 17, weight: 800, fill: '#F5B731' });
  E('circle', { cx: -108, cy: 0, r: 6, fill: '#94A3B8' }, flrG);
  T(flrG, -278, 5, 'P_e', { size: 15.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });

  const fLine = G(flrG);
  E('line', { x1: -268, y1: -48, x2: 52, y2: -48, stroke: '#FFE45C', 'stroke-width': 4.5 }, fLine);
  T(fLine, -276, -43, 'P_min', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('line', { x1: -180, y1: -48, x2: -180, y2: 128, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, fLine);
  E('line', { x1: -36, y1: -48, x2: -36, y2: 128, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, fLine);
  T(fLine, -180, 150, 'Q_d', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fLine, -36, 150, 'Q_s', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -180, y1: -72, x2: -36, y2: -72, stroke: '#56D69B', 'stroke-width': 4 }, fLine);
  T(fLine, -108, -82, 'SURPLUS (Q_s − Q_d)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: 96, y: -124, width: 236, height: 266, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, flrG);
  T(flrG, 214, -92, 'FLOOR ABOVE!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flrG, 214, -64, '(Stand on it!)', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(flrG, 214, -26, '• Q_s > Q_d → Surplus', { size: 15.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(flrG, 214, 8, '• Govt buyout cost:', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(flrG, 214, 32, '  P_min × (Q_s − Q_d)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(flrG, 214, 70, '• Storage costs, waste', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(flrG, 214, 92, '  or global dumping!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(flrG, 0, 188, 'Cannot drop price DOWN through a floor — only binds **above P_e**!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Thailand Rice-Pledging Floor (2011-2014) ('thai')
  const thaiCard = ibeconCard(d.fg,
    '**THAILAND RICE-PLEDGING FLOOR (2011–2014):**\n• Guaranteed farmers a minimum price **40–50% above** global market rates\n• Created an **18-million-tonne** surplus stockpile\n• Cost Thai taxpayers **over $15 billion** in fiscal losses & temporarily lost Thailand\'s top global rice-exporter rank!',
    { w: 710, size: 22, tab: 'REAL-WORLD CASE · FLOOR', tabCol: '#B45309', stroke: IBECON.gold, boldFill: '#FFE45C' });

  // 6. National Minimum Wage Labour Market ('minwage')
  const mwG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, mwG);
  T(mwG, 0, -176, 'NATIONAL MINIMUM WAGE (LABOUR-MARKET FLOOR)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -268, y1: 122, x2: 64, y2: 122, stroke: '#F8FAFC', 'stroke-width': 3.5 }, mwG);
  E('line', { x1: -268, y1: 122, x2: -268, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3.5 }, mwG);
  T(mwG, -276, -108, 'Wage', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(mwG, 64, 146, 'Qty of Labour', { size: 15, weight: 800, anchor: 'end', fill: '#CBD5E1', font: FB });
  E('line', { x1: -252, y1: -96, x2: 32, y2: 96, stroke: '#34D399', 'stroke-width': 4 }, mwG);
  T(mwG, 36, 100, 'D_L', { size: 16, weight: 800, fill: '#34D399' });
  E('line', { x1: -252, y1: 96, x2: 32, y2: -96, stroke: '#F5B731', 'stroke-width': 4 }, mwG);
  T(mwG, 36, -92, 'S_L', { size: 16, weight: 800, fill: '#F5B731' });
  E('circle', { cx: -110, cy: 0, r: 6, fill: '#94A3B8' }, mwG);
  T(mwG, -276, 5, 'W_e', { size: 15, weight: 800, anchor: 'end', fill: '#CBD5E1' });

  const mwLine = G(mwG);
  E('line', { x1: -268, y1: -44, x2: 46, y2: -44, stroke: '#38BDF8', 'stroke-width': 4.5 }, mwLine);
  T(mwLine, -276, -39, 'W_min', { size: 15, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  E('line', { x1: -175, y1: -44, x2: -175, y2: 122, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, mwLine);
  E('line', { x1: -45, y1: -44, x2: -45, y2: 122, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, mwLine);
  T(mwLine, -175, 144, 'Q_d', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(mwLine, -45, 144, 'Q_s', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -175, y1: -68, x2: -45, y2: -68, stroke: '#FF6B6B', 'stroke-width': 4 }, mwLine);
  T(mwLine, -110, -78, 'UNEMPLOYMENT', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: 88, y: -118, width: 244, height: 252, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, mwG);
  T(mwG, 210, -86, 'LABOUR MARKET TRADE-OFF', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mwG, 210, -48, '✓ Employed workers earn', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(mwG, 210, -26, '  higher pay → lower poverty', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(mwG, 210, 14, '✗ Competitive market:', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(mwG, 210, 36, '  Q_s > Q_d risks job losses', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(mwG, 210, 62, '  & higher firm labour costs', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(mwG, 210, 102, '(Must sit ABOVE W_e!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Minimum Wage Evaluation Nuances ('mweval')
  const mwEv = G(d.fg);
  E('rect', { x: -355, y: -178, width: 710, height: 356, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, mwEv);
  T(mwEv, 0, -130, 'TOP-BAND MINIMUM WAGE EVALUATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mwRows = [
    ['1. Inelastic D_L', 'If labour demand is inelastic, job losses stay very small', '#38BDF8'],
    ['2. Productivity', 'Higher pay lifts morale & cuts turnover, offsetting costs', '#34D399'],
    ['3. Monopsony', 'Against dominant employers, W_min can even RAISE hiring!', '#F5B731'],
  ].map(([tag, desc, col], i) => {
    const r = G(mwEv); tr(r, 0, -56 + i * 82);
    E('rect', { x: -326, y: -28, width: 162, height: 56, rx: 10, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -245, 7, tag, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -152, y: -28, width: 478, height: 56, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: '#334155', 'stroke-width': 2 }, r);
    T(r, -136, 7, desc, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });
  mwEv.step = n => mwRows.forEach((r, i) => op(r, clamp(n - i)));

  d.shot(0, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('ceil') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('ceilfx') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'neutral' } } })
    .shot(at('floor') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('thai') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('minwage') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mweval') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(whyG, at('whyint') + 0.06, end('whyint') + 0.2, 785, 385);
  d.pop(ceilG, at('ceil') + 0.06, end('ceil') + 0.2, 780, 385);
  d.pop(berCard, at('ceilfx') + 0.06, end('ceilfx') + 0.2, 785, 375);
  d.pop(flrG, at('floor') + 0.06, end('floor') + 0.2, 780, 385);
  d.pop(thaiCard, at('thai') + 0.06, end('thai') + 0.2, 785, 375);
  d.pop(mwG, at('minwage') + 0.06, end('minwage') + 0.2, 780, 385);
  d.pop(mwEv, at('mweval') + 0.06, end('mweval') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('ceil') && t <= end('ceil') + 0.3) {
      op(cLine, P(t, at('ceil') + 0.25, 0.55, easeOut));
      const pD = P(t, mid('ceil', 0.52), 0.55, easeOut);
      op(cDWL, pD); op(cDWLL, pD);
    }
    if (t >= at('floor') && t <= end('floor') + 0.3) {
      op(fLine, P(t, at('floor') + 0.25, 0.55, easeOut));
      const pB = P(t, mid('floor', 0.45), 0.55, easeOut);
      op(buyBox, pB); op(buyLbl, pB); op(fDWL, pB); op(fDWLL, pB);
    }
    if (t >= at('minwage') && t <= end('minwage') + 0.3) {
      op(mwLine, P(t, mid('minwage', 0.28), 0.55, easeOut));
    }
    if (t >= at('mweval') && t <= end('mweval') + 0.4) {
      mwEv.step(1 + 2.5 * clamp((t - at('mweval')) / Math.max(1, end('mweval') - at('mweval') - 0.5)));
    }
  };
});
