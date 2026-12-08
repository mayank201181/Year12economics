/* Scene 5: 4.9 Barriers to Economic Growth & Economic Development.
   Showpiece: Animated Poverty Cycle Feedback Loop (4 illuminated nodes + clockwise curved arrows +
   glowing emerald Breaking-the-Trap centre box) + Primary-Product Dependence & Terms of Trade! */
scene('barriers', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('curve'); d.who('elast'); d.who('ms_menon'); d.who('macro'); d.who('devon');

  // 1. SHOWPIECE: Animated Poverty Cycle Feedback Loop ('cycle')
  const pcG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#F59E0B', 'stroke-width': 4 }, pcG);
  T(pcG, 0, -182, '4.9 THE POVERTY CYCLE (SELF-REINFORCING TRAP)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top node
  const nTop = G(pcG); tr(nTop, 0, -118);
  E('rect', { x: -134, y: -32, width: 268, height: 64, rx: 12, fill: 'rgba(245,158,11,0.20)', stroke: '#F59E0B', 'stroke-width': 2.6 }, nTop);
  T(nTop, 0, -4, '1. Low Income per Capita', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nTop, 0, 18, '(bare subsistence consumption)', { size: 13, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  // Right node
  const nRight = G(pcG); tr(nRight, 214, 14);
  E('rect', { x: -116, y: -36, width: 232, height: 72, rx: 12, fill: 'rgba(234,88,12,0.20)', stroke: '#FB923C', 'stroke-width': 2.6 }, nRight);
  T(nRight, 0, -6, '2. Low Savings &', { size: 15, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(nRight, 0, 18, 'Low Tax Revenue', { size: 15, weight: 800, anchor: 'middle', fill: '#FDBA74' });

  // Bottom node
  const nBot = G(pcG); tr(nBot, 0, 148);
  E('rect', { x: -170, y: -34, width: 340, height: 68, rx: 12, fill: 'rgba(239,68,68,0.20)', stroke: '#FF6B6B', 'stroke-width': 2.6 }, nBot);
  T(nBot, 0, -6, '3. Low Investment in Physical,', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(nBot, 0, 18, 'Human & Natural Capital', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Left node
  const nLeft = G(pcG); tr(nLeft, -214, 14);
  E('rect', { x: -116, y: -36, width: 232, height: 72, rx: 12, fill: 'rgba(139,92,246,0.22)', stroke: '#A78BFA', 'stroke-width': 2.6 }, nLeft);
  T(nLeft, 0, -6, '4. Low Productivity &', { size: 15, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(nLeft, 0, 18, 'Weak Economic Growth', { size: 15, weight: 800, anchor: 'middle', fill: '#DDD6FE' });

  // 4 Clockwise Arrows
  const a1 = arrow(pcG, 138, -112, 214, -28, { color: '#F5B731', width: 4, head: 11, bend: -26 });
  const a2 = arrow(pcG, 214, 56, 174, 140, { color: '#FB923C', width: 4, head: 11, bend: -26 });
  const a3 = arrow(pcG, -174, 140, -214, 56, { color: '#FF6B6B', width: 4, head: 11, bend: -26 });
  const a4 = arrow(pcG, -214, -28, -138, -112, { color: '#A78BFA', width: 4, head: 11, bend: -26 });

  // Centre emerald break-the-cycle box
  const nBreak = G(pcG); tr(nBreak, 0, 14);
  E('rect', { x: -86, y: -42, width: 172, height: 84, rx: 12, fill: 'rgba(20,83,45,0.92)', stroke: '#34D399', 'stroke-width': 2.6, 'stroke-dasharray': '5 3' }, nBreak);
  T(nBreak, 0, -16, 'BREAK THE TRAP', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nBreak, 0, 6, 'Education, Health,', { size: 13, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });
  T(nBreak, 0, 26, 'Credit, Aid & FDI', { size: 13, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  // 2. Primary-Product Dependence & Terms of Trade ('primary')
  const prG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, prG);
  T(prG, 0, -176, 'PRIMARY-PRODUCT DEPENDENCE (COPPER, COCOA, OIL)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const prL = G(prG); tr(prL, -166, -12);
  E('rect', { x: -158, y: -128, width: 316, height: 244, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, prL);
  T(prL, 0, -94, '1. PRICE & REVENUE VOLATILITY', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(prL, 0, -56, '• Price-inelastic demand (|PED| < 1)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(prL, 0, -28, '• Price-inelastic supply (PES < 1)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(prL, 0, 4, 'Tiny droughts or demand dips cause', { size: 13.2, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(prL, 0, 26, 'violent price swings → unstable tax', { size: 13.2, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(prL, 0, 48, 'budgets & deterred investment!', { size: 13.2, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Mini volatile zigzag line
  E('path', { d: 'M -110 92 L -70 68 L -30 98 L 10 66 L 50 96 L 90 72 L 116 90', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3 }, prL);

  const prR = G(prG); tr(prR, 166, -12);
  E('rect', { x: -158, y: -128, width: 316, height: 244, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F5B731', 'stroke-width': 2.5 }, prR);
  T(prR, 0, -94, '2. DETERIORATING TERMS OF TRADE', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -130, y: -74, width: 260, height: 38, rx: 8, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 1.8 }, prR);
  T(prR, 0, -49, 'ToT = (P_X ÷ P_M) × 100', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(prR, 0, -10, '• Low YED (0 < YED < 1) vs high YED', { size: 13.2, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(prR, 0, 14, '  for manufactures & services', { size: 13.2, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(prR, 0, 44, '• Prebisch–Singer Hypothesis:', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(prR, 0, 68, '  Need more raw tonnes to buy the', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(prR, 0, 88, '  same imported machinery & medicine!', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(prG, 0, 178, 'Solution link: **Export diversification** into processed goods, manufacturing & services!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 3. Other Economic Barriers 4-Quadrant Grid ('econbar')
  const ebG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, ebG);
  T(ebG, 0, -176, 'OTHER ECONOMIC BARRIERS TO DEVELOPMENT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ebQuads = [
    [-166, -68, 'INFRASTRUCTURE & CREDIT', 'Poor roads/grids raise firm costs\nNo collateral blocks formal loans', '#38BDF8'],
    [166, -68, 'INFORMAL SECTOR & FLIGHT', 'Untaxed workers starve public funds\nCapital flight drains local savings', '#F5B731'],
    [-166, 82, 'RISING INEQUALITY', 'Concentrates political power\nSlows consumption & poverty drop', '#A78BFA'],
    [166, 82, 'UNSUSTAINABLE EXTERNAL DEBT', 'DSR = (Debt Servicing ÷ Exports) × 100\nOpportunity cost crowds out schools!', '#FF6B6B'],
  ].map(([qx, qy, hd, bd, col]) => {
    const r = G(ebG); tr(r, qx, qy);
    E('rect', { x: -158, y: -64, width: 316, height: 128, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, 0, -30, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(r, 0, 6 + k * 26, ln, { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return r;
  });
  T(ebG, 0, 188, 'High **Debt-Service Ratios** consume foreign exchange needed for clinics & capital imports!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 4. Political & Institutional Barriers ('instbar')
  const ibG = ibeconCard(d.fg,
    '**POLITICAL & INSTITUTIONAL BARRIERS**\n• **Weak property rights & rule of law:** Without secure land titles or enforceable contracts, farmers lack loan collateral and investors stay away.\n• **Corruption & narrow tax bases:** Bribes divert public budgets away from merit goods and deter reputable FDI.\n• **Political instability & conflict:** Destroys infrastructure, halts tourism/FDI, and triggers human-capital flight (**brain drain**)!',
    { w: 700, size: 21.5, tab: 'INSTITUTIONAL ROOTS', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#FFE45C' });

  // 5. Social, Cultural & Geographic Barriers ('socbar')
  const sbG = ibeconCard(d.fg,
    '**SOCIAL, CULTURAL & GEOGRAPHIC BARRIERS**\n• **Gender inequality:** Blocking women from secondary school, land & credit wastes half a nation’s human capital — whereas **educating women** lowers **GII**, lifts wages & funds child nutrition/schooling!\n• **Weak merit goods:** Malnutrition & preventable disease trap productivity.\n• **Geography & climate:** Landlocked transit costs, tropical disease & climate shocks.',
    { w: 700, size: 21, tab: 'SOCIAL & GEOGRAPHIC', tabCol: '#0284C7', stroke: IBECON.sky, boldFill: '#56D69B' });

  // 6. Binding Constraint & Botswana Escape ('binding')
  const bnG = ibeconCard(d.fg,
    '**PAPER 1 ESSAY STRATEGY: FIND THE BINDING CONSTRAINT!**\n• Organise barriers into **Economic · Institutional · Social/Geographic**, then judge which obstacle blocks progress most in that country.\n• **Real-World Star — Botswana (since 1966):** Escaped the resource curse by pairing diamond revenues with **strong property rights**, anti-corruption courts, its sovereign **Pula Fund**, and heavy health & schooling investment!',
    { w: 700, size: 21.5, tab: 'BOTSWANA CASE STUDY', tabCol: '#047857', stroke: IBECON.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('primary') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('econbar') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('instbar') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('socbar') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('binding') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(pcG, at('cycle') + 0.06, end('cycle') + 0.2, 780, 385);
  d.pop(prG, at('primary') + 0.06, end('primary') + 0.2, 780, 385);
  d.pop(ebG, at('econbar') + 0.06, end('econbar') + 0.2, 780, 385);
  d.pop(ibG, at('instbar') + 0.06, end('instbar') + 0.2, 785, 380);
  d.pop(sbG, at('socbar') + 0.06, end('socbar') + 0.2, 780, 380);
  d.pop(bnG, at('binding') + 0.06, end('binding') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('cycle') && t <= end('cycle') + 0.3) {
      op(nTop, P(t, at('cycle') + 0.15, 0.4, pop));
      const p1 = P(t, at('cycle') + 0.65, 0.55, easeOut); a1.set(p1); op(nRight, P(t, at('cycle') + 0.95, 0.4, pop));
      const p2 = P(t, mid('cycle', 0.32), 0.55, easeOut); a2.set(p2); op(nBot, P(t, mid('cycle', 0.40), 0.4, pop));
      const p3 = P(t, mid('cycle', 0.54), 0.55, easeOut); a3.set(p3); op(nLeft, P(t, mid('cycle', 0.62), 0.4, pop));
      const p4 = P(t, mid('cycle', 0.72), 0.5, easeOut); a4.set(p4);
      op(nBreak, P(t, mid('cycle', 0.80), 0.45, pop));
    }
    if (t >= at('primary') && t <= end('primary') + 0.3) {
      op(prL, P(t, at('primary') + 0.25, 0.45, pop));
      op(prR, P(t, mid('primary', 0.45), 0.45, pop));
    }
    if (t >= at('econbar') && t <= end('econbar') + 0.3) {
      ebQuads.forEach((r, i) => op(r, P(t, at('econbar') + 0.2 + i * 0.5, 0.4, pop)));
    }
  };
});
