/* Scene 2: 2.8–2.10 CPRs, Public Goods & Asymmetric Information [SL + HL].
   2x2 Rivalrous x Excludable Matrix (RE-Check) -> CPR Tragedy of the Commons depletion meter ->
   Elinor Ostrom 5 self-governance pillars -> Pure Public Goods vs Merit Goods myth-buster ->
   Storm Siren vertical-summation worked example ($180k+$140k=$320k > $250k) ->
   [HL] Asymmetric Info AB-MA split -> Akerlof's Market for Lemons car-lot exit animation ->
   Moral Hazard (2008 banks) -> SI-SU + Government remedies. */
scene('goods', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro'); d.who('devon');

  // 1. Showpiece: 2x2 RE-Check Goods Classification Matrix ('grid')
  const gridG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, gridG);
  T(gridG, 0, -178, '2×2 CLASSIFICATION OF GOODS: THE RE-CHECK (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column Headers
  E('rect', { x: -165, y: -144, width: 242, height: 42, rx: 10, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2 }, gridG);
  T(gridG, -44, -116, 'EXCLUDABLE', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: 92, y: -144, width: 242, height: 42, rx: 10, fill: 'rgba(245,158,11,0.18)', stroke: '#F59E0B', 'stroke-width': 2 }, gridG);
  T(gridG, 213, -116, 'NON-EXCLUDABLE', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  // Row Headers
  E('rect', { x: -332, y: -88, width: 152, height: 128, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2 }, gridG);
  T(gridG, -256, -32, 'RIVALROUS', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gridG, -256, -8, '(depletes supply)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -332, y: 54, width: 152, height: 128, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2 }, gridG);
  T(gridG, -256, 104, 'NON-', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gridG, -256, 126, 'RIVALROUS', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gridG, -256, 150, '(shared freely)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cell = (x, y, title, ex, foot, bg, stroke, tcol) => {
    const c = G(gridG);
    E('rect', { x, y, width: 242, height: 128, rx: 12, fill: bg, stroke, 'stroke-width': 2.5 }, c);
    T(c, x + 121, y + 34, title, { size: 18.5, weight: 800, anchor: 'middle', fill: tcol });
    T(c, x + 121, y + 66, ex, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(c, x + 121, y + 102, foot, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    return c;
  };
  const cPriv = cell(-165, -88, 'PRIVATE GOODS', 'Coffee, laptops, haircuts', 'Price allocates supply ✓', 'rgba(148,163,184,0.14)', '#94A3B8', '#FFFFFF');
  const cCpr  = cell(92, -88, 'COMMON POOL (CPR)', 'Ocean fish, aquifers, air', 'Tragedy of the Commons!', 'rgba(245,158,11,0.16)', '#F59E0B', '#FDE68A');
  const cClub = cell(-165, 54, 'CLUB / TOLL GOODS', 'Netflix, Singapore ERP', 'Artificially scarce', 'rgba(20,184,166,0.16)', '#14B8A6', '#5EEAD4');
  const cPub  = cell(92, 54, 'PURE PUBLIC GOODS', 'Defence, street lamps', 'Free-rider → Missing Market', 'rgba(239,68,68,0.18)', '#EF4444', '#FCA5A5');

  // 2. CPR Depletion & Elinor Ostrom ('cpr' & 'ostrom')
  const cprG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, cprG);
  const cprTitle = T(cprG, 0, -174, 'COMMON POOL RESOURCES: TRAGEDY OF THE COMMONS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hardinBox = G(cprG);
  T(hardinBox, 0, -134, 'Rivalrous + Non-Excludable  (Open-ocean tuna, aquifers, rainforests, atmosphere)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(hardinBox, -310, -82, 'Open-Ocean Tuna Fish Stock (Garrett Hardin, 1968):', { size: 17.5, weight: 800, fill: '#FDE68A' });
  const stockBar = meter(hardinBox, { w: 620, h: 36, color: '#EF4444', track: '#1E293B' }); tr(stockBar, -310, -64);
  E('rect', { x: -310, y: 4, width: 620, height: 158, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, hardinBox);
  T(hardinBox, 0, 42, 'WHY RATIONAL SELF-INTEREST OVEREXPLOITS CPRs:', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(hardinBox, 0, 78, '• Each fisher captures **100%** of the benefit of catching one more fish', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(hardinBox, 0, 110, '• Depletion cost is shared across everyone → **Overexploitation**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(hardinBox, 0, 142, '• Direct threat to **environmental sustainability**!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const ostromBox = G(cprG);
  T(ostromBox, 0, -134, 'Elinor Ostrom (Nobel Laureate) · Swiss Alpine Pastures in Törbel (500+ years)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  [
    ['1. CLEAR BOUNDARIES', 'Defined local user rights & resource limits'],
    ['2. LOCAL RULES', 'Participatory rules fitted to local ecology'],
    ['3. PEER MONITORING', 'Community members observe & report use'],
    ['4. GRADUATED FINES', 'Escalating sanctions + fair dispute resolution'],
  ].forEach(([tag, desc], i) => {
    const yy = -94 + i * 72;
    E('rect', { x: -315, y: yy, width: 630, height: 56, rx: 12, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2 }, ostromBox);
    T(ostromBox, -296, yy + 35, tag, { size: 15.5, weight: 800, fill: '#FFE45C' });
    T(ostromBox, -78, yy + 35, desc, { size: 15, weight: 700, fill: '#F8FAFC', font: FB });
  });

  // 3. Pure Public Goods vs Merit Goods ('public')
  const pubG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, pubG);
  T(pubG, 0, -172, '2.9 PURE PUBLIC GOODS vs MERIT GOODS (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -136, width: 644, height: 152, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, pubG);
  T(pubG, 0, -100, 'PURE PUBLIC GOODS  (Defence · Street Lights · Marina Barrage)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pubG, 0, -64, '• **Non-rivalrous** (MC = 0 per extra user) + **Non-excludable**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pubG, 0, -30, '• **Free-rider problem** → private revenue = $0 → **Missing Market**!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  const mythBox = G(pubG);
  E('rect', { x: -322, y: 38, width: 644, height: 148, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 3 }, mythBox);
  T(mythBox, 0, 74, 'EXAMINER TRAP BUSTER: HOSPITALS & SCHOOLS', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mythBox, 0, 112, 'State hospitals & public schools are **RIVALROUS & EXCLUDABLE**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mythBox, 0, 148, 'They are **MERIT GOODS** (underallocated) — NOT public goods!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 4. Storm-Warning Siren Worked Example ('siren')
  const sirG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, sirG);
  T(sirG, 0, -172, 'WORKED EXAMPLE: COASTAL STORM-WARNING SIREN', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Vertical bar chart: District A ($180k) + District B ($140k) = $320k vs Cost ($250k)
  // Baseline y = 112; scale 0.68 px per $1k
  E('line', { x1: -285, y1: 112, x2: 45, y2: 112, stroke: '#E2E8F0', 'stroke-width': 3 }, sirG);
  E('rect', { x: -245, y: 112 - 122, width: 105, height: 122, rx: 8, fill: '#38BDF8' }, sirG);
  T(sirG, -192, 58, 'Dist. A\n$180k', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const barB = G(sirG);
  E('rect', { x: -245, y: 112 - 218, width: 105, height: 96, rx: 8, fill: '#34D399', stroke: '#FFE45C', 'stroke-width': 2.5 }, barB);
  T(barB, -192, -58, '+ Dist. B\n$140k', { size: 15.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(barB, -192, -120, 'MSB = $320k', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -95, y: 112 - 170, width: 105, height: 170, rx: 8, fill: '#F87171' }, sirG);
  T(sirG, -42, 34, 'Cost\n$250k', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Right verdict
  E('rect', { x: 58, y: -124, width: 274, height: 278, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#34D399', 'stroke-width': 2.5 }, sirG);
  T(sirG, 195, -90, 'VERTICAL SUMMATION', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sirG, 195, -56, '$180k + $140k = $320k', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sirG, 195, -24, 'Net Gain = $320k − $250k', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(sirG, 195, 6, '= +$70,000!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sirG, 195, 46, 'Neither pays alone (<$250k)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(sirG, 195, 70, '→ Free-rider → $0 private supply', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(sirG, 195, 112, 'Fix: Direct tax-funded provision', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(sirG, 195, 134, 'or competitive contracting out!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. [HL] Asymmetric Info AB-MA Split ('asym')
  const asymG = ibeconCompare(d.fg,
    { title: 'ADVERSE SELECTION (AB)', col: '#F59E0B', body: 'Hidden **information BEFORE** the deal!\n• Akerlof’s used-car lemons\n• High-risk health insurance buyers' },
    { title: 'MORAL HAZARD (MA)', col: '#FF6B6B', body: 'Hidden **action AFTER** the deal!\n• Insured carelessness (unlocked doors)\n• 2008 "too-big-to-fail" bank bets' },
    { w: 710 });

  // 6. [HL] Akerlof's Market for Lemons Animation ('lemons')
  const lemG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, lemG);
  T(lemG, 0, -174, '2.10 [HL] AKERLOF’S MARKET FOR LEMONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const carIcon = (parent, x, y, col, lbl, val) => {
    const cg = G(parent); tr(cg, x, y);
    E('rect', { x: -64, y: -28, width: 128, height: 56, rx: 12, fill: col, stroke: '#0F172A', 'stroke-width': 3 }, cg);
    T(cg, 0, -4, lbl, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(cg, 0, 18, val, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
    return cg;
  };
  const peaches = [
    carIcon(lemG, -240, -94, '#FDE68A', 'PEACH (50%)', 'Worth $14k'),
    carIcon(lemG, -90, -94, '#FDE68A', 'PEACH (50%)', 'Min $12k'),
  ];
  carIcon(lemG, 90, -94, '#94A3B8', 'LEMON (50%)', 'Worth $6k');
  carIcon(lemG, 240, -94, '#94A3B8', 'LEMON (50%)', 'Min $5k');

  E('rect', { x: -315, y: -32, width: 630, height: 84, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, lemG);
  T(lemG, 0, 4, 'Uninformed Buyer Expected Value:', { size: 17, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(lemG, 0, 36, 'E(V) = 0.5($14,000) + 0.5($6,000) = **$10,000**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  const exitBox = G(lemG);
  E('rect', { x: -315, y: 74, width: 630, height: 108, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 3 }, exitBox);
  T(exitBox, 0, 110, '$10,000 < $12,000 reservation → **PEACH SELLERS EXIT!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C' });
  T(exitBox, 0, 144, 'Only lemons remain ($5k–$6k) — good trades vanish (**Adverse Selection**)!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 7. [HL] Moral Hazard Card ('moral')
  const morG = ibeconCard(d.fg,
    '**MORAL HAZARD = HIDDEN ACTION AFTER SIGNING [HL]**\n• Insured homeowner takes risks (stops locking doors)\n• **2008 Global Financial Crisis:** "too-big-to-fail" banks took reckless subprime bets expecting taxpayer bailouts!',
    { w: 700, size: 24, tab: '2.10 MORAL HAZARD [HL]', tabCol: '#B91C1C', stroke: '#FF6B6B', boldFill: '#FFE45C' });

  // 8. [HL] Remedies SI-SU + Government ('remedy')
  const remG = ibeconSteps(d.fg, 'SOLVING ASYMMETRIC INFORMATION (SI-SU) [HL]', [
    ['SIGNALLING', '**Informed** side: warranties, degrees, brands'],
    ['SCREENING', '**Uninformed** side: mechanics, medicals'],
    ['REGULATION', '**Licensing**, labelling, **Basel III** rules'],
    ['PUBLIC INFO', 'Verified data: **SG hawker hygiene grades**'],
  ], { w: 710, stroke: IBECON.accent });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cpr') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('ostrom') - 0.05, { conf: 'macro', cast: { macro: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('public') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('siren') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('asym') - 0.05, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('lemons') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('moral') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('remedy') - 0.05, { conf: 'macro', cast: { macro: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(gridG, at('grid') + 0.06, end('grid') + 0.2, 780, 385);
  d.pop(cprG, at('cpr') + 0.06, end('ostrom') + 0.2, 780, 385);
  d.pop(pubG, at('public') + 0.06, end('public') + 0.2, 780, 385);
  d.pop(sirG, at('siren') + 0.06, end('siren') + 0.2, 780, 385);
  d.pop(asymG, at('asym') + 0.06, end('asym') + 0.2, 780, 385);
  d.pop(lemG, at('lemons') + 0.06, end('lemons') + 0.2, 780, 385);
  d.pop(morG, at('moral') + 0.06, end('moral') + 0.2, 780, 380);
  d.pop(remG, at('remedy') + 0.06, end('remedy') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('grid') && t <= end('grid') + 0.3) {
      op(cPriv, P(t, mid('grid', 0.22), 0.4, pop));
      op(cClub, P(t, mid('grid', 0.45), 0.4, pop));
      op(cCpr, P(t, mid('grid', 0.65), 0.4, pop));
      op(cPub, P(t, mid('grid', 0.78), 0.4, pop));
    }
    if (t >= at('cpr') && t <= end('ostrom') + 0.3) {
      const inOstrom = t >= at('ostrom') - 0.05;
      setText(cprTitle, inOstrom ? 'ELINOR OSTROM: COLLECTIVE SELF-GOVERNANCE' : 'COMMON POOL RESOURCES: TRAGEDY OF THE COMMONS');
      op(hardinBox, inOstrom ? 0 : 1);
      op(ostromBox, inOstrom ? 1 : 0);
      if (!inOstrom) stockBar.set(lerp(0.95, 0.14, P(t, at('cpr') + 0.3, end('cpr') - at('cpr') - 0.6, ease)));
    }
    if (t >= at('public') && t <= end('public') + 0.3) {
      op(mythBox, P(t, mid('public', 0.5), 0.45, pop));
    }
    if (t >= at('siren') && t <= end('siren') + 0.3) {
      op(barB, P(t, mid('siren', 0.28), 0.6, easeOut));
    }
    if (t >= at('lemons') && t <= end('lemons') + 0.3) {
      const pExit = P(t, mid('lemons', 0.52), 0.9, ease);
      peaches.forEach((p, idx) => {
        op(p, 1 - pExit * 0.78);
        tr(p, (idx === 0 ? -240 : -90) - pExit * 48, -94);
      });
      op(exitBox, P(t, mid('lemons', 0.55), 0.45, pop));
    }
    if (t >= at('remedy') && t <= end('remedy') + 0.4) {
      remG.step(1 + 3.5 * P(t, at('remedy') + 0.1, end('remedy') - at('remedy') - 0.8, linear));
    }
  };
});
