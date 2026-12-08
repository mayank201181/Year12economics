/* Scene 0: Cold open (no card). IB Econ Room E1: Devon's 4-blunder Unit 4A trade mock ->
   Ms Menon 0/4 CETERIS PANIC stamp -> Curve animated FTA vs Customs Union CET Audit ->
   Elastic subsidy-price & quota-rent fix -> Policy Unit 4A roadmap ->
   Devon border-check panic -> CETERIS PANIC Episode 6 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibeconDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(13,29,26,0.95)', stroke: o.stroke || IBECON.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibeconRoom(d.bg));
  d.add('title', ibeconTitle(d.bg, 'Episode 6: Terms of Trade-Off'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const cLoc = pill('IB Econ Room E1 · Unit 4A: International Trade (SL & HL)', { stroke: IBECON.accent });

  const cDevon = ibeconCard(d.fg,
    '1. "Country X leads in **both goods**, so it **never** gains from trade!"\n2. "Production subsidies cut **consumer price below P_w**!"\n3. "Import **quotas** raise automatic government **tax revenue**!"\n4. "Every Free Trade Area like **ASEAN** has a **CET**!"',
    { w: 710, size: 21.5, tab: "DEVON'S UNIT 4A SHEET", tabCol: '#0284C7', stroke: IBECON.accent, boldFill: '#FFE45C' });

  const stmp = ibeconStamp(d.fg, '0 / 4  CETERIS PANIC!', '#EF4444');

  // Showpiece: Animated FTA vs Customs Union CET Audit
  const auditG = G(d.fg);
  E('rect', { x: -355, y: -214, width: 710, height: 428, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, auditG);
  T(auditG, 0, -168, 'TRADING BLOC AUDIT: WHERE DOES THE CET BELONG?', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: Free Trade Area (NO CET)
  E('rect', { x: -334, y: -134, width: 320, height: 282, rx: 14, fill: 'rgba(245,158,11,0.10)', stroke: '#F59E0B', 'stroke-width': 2.5 }, auditG);
  T(auditG, -174, -100, '2. FREE TRADE AREA (FTA)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(auditG, -174, -70, 'ASEAN (AFTA) · USMCA · RCEP', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -314, y: -48, width: 280, height: 42, rx: 10, fill: 'rgba(52,211,153,0.16)', stroke: '#34D399', 'stroke-width': 2 }, auditG);
  T(auditG, -174, -22, '✓  Zero internal tariffs', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('rect', { x: -314, y: 8, width: 280, height: 50, rx: 10, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.2 }, auditG);
  T(auditG, -174, 39, 'COMMON EXTERNAL TARIFF', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const ftaX = cross(auditG, 24, '#EF4444'); tr(ftaX, -174, 33);
  T(auditG, -174, 92, 'Own independent external tariffs', { size: 14.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(auditG, -174, 120, 'Needs **Rules of Origin** at borders!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C', font: FB });

  // Right panel: Customs Union (ADDS CET)
  E('rect', { x: 14, y: -134, width: 320, height: 282, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, auditG);
  T(auditG, 174, -100, '3. CUSTOMS UNION (CU)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(auditG, 174, -70, 'Mercosur · SACU · EU–Turkey CU', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 34, y: -48, width: 280, height: 42, rx: 10, fill: 'rgba(52,211,153,0.16)', stroke: '#34D399', 'stroke-width': 2 }, auditG);
  T(auditG, 174, -22, '✓  Zero internal tariffs', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const cuCet = G(auditG);
  E('rect', { x: 34, y: 8, width: 280, height: 54, rx: 10, fill: 'rgba(52,211,153,0.25)', stroke: '#56D69B', 'stroke-width': 3 }, cuCet);
  T(cuCet, 174, 41, '✓  COMMON EXTERNAL TARIFF', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cuCet, 174, 94, 'Unified tariff on all non-members', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(cuCet, 174, 120, 'Joint external trade negotiations!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  T(auditG, 0, 186, 'Exact IB dividing line: **Customs Union = FTA + Common External Tariff (CET)**!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  const cElast = ibeconCard(d.fg,
    '**TWO INSTANT PROTECTIONISM FIXES:**\n• **Production Subsidy:** Consumer price stays pinned at **P_w** → **Consumption DWL = $0**!\n• **Import Quota:** Middle box is **Quota Rent** for licence holders — **ZERO** tax revenue unless **auctioned**!',
    { w: 710, size: 22, tab: "ELASTIC'S REALITY CHECK", tabCol: '#B45309', stroke: IBECON.gold, boldFill: '#FFE45C' });

  const cMacro = ibeconCard(d.fg,
    '**UNIT 4A ROADMAP (IB FA2022 · 4.1–4.4):**\n• **4.1** Free Trade Benefits & **[HL] Comparative Advantage + ToT**\n• **4.2** Tariffs, Quotas, Production Subsidies & Admin Barriers\n• **4.3** Evaluating Arguments For & Against Trade Protection\n• **4.4** 5-Stage Integration Ladder, **[HL] Trade Diversion** & WTO',
    { w: 710, size: 21.5, tab: 'UNIT 4A MAP', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#56D69B' });

  const cFix = pill('HOLD THE SHIPS · NO CET ON ASEAN!', { size: 23, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('devon1') - 0.05, { set: 'room', cast: { devon: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('menon1') - 0.05, { set: 'room', cast: { ms_menon: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, devon: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('curve1') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('elast1') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('macro1') - 0.05, { conf: 'macro', cast: { macro: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
    .shot(at('devon2') - 0.05, { set: 'room', cast: { devon: { x: 245, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      devon: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      ms_menon: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      curve: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      elast: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      macro: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('devon', at('devon1') + 0.1, 2.7);
  d.lower('ms_menon', at('menon1') + 0.1, 2.7);
  d.lower('curve', at('curve1') + 0.1, 2.7);
  d.lower('elast', at('elast1') + 0.1, 2.7);
  d.lower('macro', at('macro1') + 0.1, 2.7);
  d.shake(at('menon1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cDevon, at('devon1') + 0.08, end('devon1') + 0.2, 780, 355);
  d.pop(stmp, at('menon1') + 0.12, end('menon1') + 0.25, 615, 290);
  d.pop(auditG, at('curve1') + 0.06, end('curve1') + 0.2, 785, 375);
  d.pop(cElast, at('elast1') + 0.08, end('elast1') + 0.2, 785, 360);
  d.pop(cMacro, at('macro1') + 0.08, end('macro1') + 0.2, 785, 365);
  d.pop(cFix, at('devon2') + 0.08, end('devon2') + 0.2, 760, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('menon1') && t < at('curve1')) stmp.set(P(t, at('menon1') + 0.12, 0.35, linear));
    if (t >= at('curve1') && t < at('elast1')) {
      op(ftaX, P(t, at('curve1') + 0.45, 0.45, pop));
      op(cuCet, P(t, at('curve1') + 1.35, 0.55, easeOut));
    }
  };
});
