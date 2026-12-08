/* Scene 4: 2.5-2.6 Elasticities: PED, YED & PES.
   Showpiece: Linked dual-panel Linear Demand Curve + Total Revenue Parabola (PED = inf -> 1 -> 0),
   Rail vs Cinema discovery, Iced Latte worked example (PED=0.40, TR $800->$900), S.P.A.T,
   YED KEEP THE SIGN scale, Blueberries (YED=+2.4) & Engel's Law, PES axis-intercept shortcut rays,
   Mugs (PES=0.75) & T.S.S.M.C, and [HL] Primary Commodities (2024 cocoa >$10,000/tonne) vs Manufactured. */
scene('elastic', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('stage', ibeconStageBg(d.bg));
  d.add('room', ibeconRoom(d.bg));
  d.who('elast'); d.who('curve'); d.who('devon'); d.who('ms_menon'); d.who('macro');

  // 1. PED Formula + Rail vs Cinema Discovery ('peddef')
  const pedG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, pedG);
  T(pedG, 0, -176, '2.5 PRICE ELASTICITY OF DEMAND (PED)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -144, width: 648, height: 92, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, pedG);
  T(pedG, 0, -108, '**PED = | %ΔQ_d ÷ %ΔP |**   (IB reports positive magnitude)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pedG, 0, -74, 'Always use IB **initial-value** formula: ((New − Old) ÷ Old) × 100', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // Two side-by-side discovery cards (+20% Price Hike)
  const rc1 = G(pedG);
  E('rect', { x: -324, y: -26, width: 312, height: 190, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, rc1);
  T(rc1, -168, 8, 'PEAK COMMUTER RAIL', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rc1, -168, 40, 'Price +20%  →  Q falls ~5%', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(rc1, -168, 82, 'TR RISES +14%', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rc1, -168, 118, '**Price Inelastic (PED < 1)**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rc1, -168, 144, 'Few substitutes (necessity)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const rc2 = G(pedG);
  E('rect', { x: 12, y: -26, width: 312, height: 190, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, rc2);
  T(rc2, 168, 8, 'WEEKDAY CINEMA', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rc2, 168, 40, 'Price +20%  →  Q plunges ~30%', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(rc2, 168, 82, 'TR FALLS −16%', { size: 25, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(rc2, 168, 118, '**Price Elastic (PED > 1)**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rc2, 168, 144, 'Easy switch to streaming', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(pedG, 0, 196, 'Never use the midpoint formula — IB Paper 3 expects **initial values**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Worked Example [SL]: Iced Latte PED & Total Revenue ('latte')
  const latG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, latG);
  T(latG, 0, -176, '[SL] WORKED EXAMPLE: ICED LATTE PED & TR TEST', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lSteps = [
    ['1. %ΔP', '($5.00 − $4.00) ÷ $4.00 × 100 = **+25%**', '#38BDF8'],
    ['2. %ΔQ_d', '(180 − 200) ÷ 200 × 100 = **−10%**', '#F06A8A'],
    ['3. PED', '| −10% ÷ +25% | = **0.40**  (0 < 0.40 < 1 → **Price Inelastic**)', '#FFE45C'],
    ['4. TR Test', 'TR₁ = $4 × 200 = **$800**  →  TR₂ = $5 × 180 = **$900** (**+$100**!)', '#56D69B'],
  ].map(([tag, desc, col], i) => {
    const r = G(latG); tr(r, 0, -104 + i * 74);
    E('rect', { x: -326, y: -26, width: 124, height: 52, rx: 10, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -264, 7, tag, { size: 18, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -190, y: -26, width: 516, height: 52, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: '#334155', 'stroke-width': 2 }, r);
    T(r, -170, 7, desc, { size: 17.5, weight: 700, fill: '#F8FAFC', boldFill: col, font: FB });
    return r;
  });
  T(latG, 0, 186, 'Rule: Inelastic (**PED < 1**) → P & TR move **together** · Elastic (**PED > 1**) → **oppositely**!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. Showpiece: Linked Dual-Panel Linear Demand + Total Revenue Parabola ('lineartr')
  const linG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, linG);
  T(linG, 0, -186, 'PED VARIES ALONG A STRAIGHT-LINE DEMAND CURVE!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top panel: Demand line from (-260, -148) to (60, 12), midpoint (-100, -68)
  E('line', { x1: -260, y1: 12, x2: 88, y2: 12, stroke: '#E2E8F0', 'stroke-width': 2.5 }, linG);
  E('line', { x1: -260, y1: 12, x2: -260, y2: -156, stroke: '#E2E8F0', 'stroke-width': 2.5 }, linG);
  T(linG, -270, -144, 'P', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(linG, 88, 6, 'Q', { size: 15, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  E('line', { x1: -260, y1: -148, x2: -100, y2: -68, stroke: '#14B8A6', 'stroke-width': 5 }, linG);
  E('line', { x1: -100, y1: -68, x2: 60, y2: 12, stroke: '#FF6B6B', 'stroke-width': 5 }, linG);
  E('circle', { cx: -260, cy: -148, r: 5, fill: '#14B8A6' }, linG);
  E('circle', { cx: -100, cy: -68, r: 6.5, fill: '#FFE45C' }, linG);
  E('circle', { cx: 60, cy: 12, r: 5, fill: '#FF6B6B' }, linG);
  T(linG, -242, -138, 'PED = ∞', { size: 13.5, weight: 800, fill: '#5EEAD4' });
  T(linG, -158, -112, 'PED > 1 (Elastic)', { size: 13.5, weight: 800, fill: '#5EEAD4' });
  T(linG, -80, -76, 'Midpoint: PED = 1', { size: 14, weight: 800, fill: '#FFE45C' });
  T(linG, -14, -22, 'PED < 1 (Inelastic)', { size: 13.5, weight: 800, fill: '#FCA5A5' });
  T(linG, 62, 29, 'PED = 0', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Vertical linker at Q_mid = -100
  E('line', { x1: -100, y1: -68, x2: -100, y2: 174, stroke: '#FFE45C', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, linG);

  // Bottom panel: TR parabola from (-260, 174) peaking at (-100, 74) down to (60, 174)
  E('line', { x1: -260, y1: 174, x2: 88, y2: 174, stroke: '#E2E8F0', 'stroke-width': 2.5 }, linG);
  E('line', { x1: -260, y1: 174, x2: -260, y2: 52, stroke: '#E2E8F0', 'stroke-width': 2.5 }, linG);
  T(linG, -270, 66, 'TR', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(linG, -100, 196, 'Q_mid', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('path', { d: 'M-260,174 Q-100,-26 60,174', fill: 'none', stroke: '#F5B731', 'stroke-width': 4.5 }, linG);
  E('circle', { cx: -100, cy: 74, r: 6.5, fill: '#FFE45C' }, linG);
  T(linG, -80, 70, 'MAX Total Revenue!', { size: 14, weight: 800, fill: '#FFE45C' });

  // Animated linked dots sweeping along D and TR parabola
  const sweepD = E('circle', { cx: -260, cy: -148, r: 8, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 2.5 }, linG);
  const sweepTR = E('circle', { cx: -260, cy: 174, r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, linG);

  // Right summary card inside linG
  E('rect', { x: 108, y: -146, width: 224, height: 320, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, linG);
  T(linG, 220, -114, 'SLOPE ≠ PED!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(linG, 220, -76, 'Upper Half (PED > 1):', { size: 15, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(linG, 220, -54, 'Cut P → TR rises', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  E('line', { x1: 128, y1: -32, x2: 312, y2: -32, stroke: '#334155', 'stroke-width': 2 }, linG);
  T(linG, 220, -2, 'Midpoint (PED = 1):', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(linG, 220, 20, 'TR is MAXIMISED', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('line', { x1: 128, y1: 42, x2: 312, y2: 42, stroke: '#334155', 'stroke-width': 2 }, linG);
  T(linG, 220, 72, 'Lower Half (PED < 1):', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(linG, 220, 94, 'Raise P → TR rises', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(linG, 220, 142, 'Slope is constant,', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(linG, 220, 162, 'PED falls ∞ → 0!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. PED Determinants: S.P.A.T ('spat')
  const spatG = G(d.fg);
  E('rect', { x: -355, y: -196, width: 710, height: 392, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, spatG);
  T(spatG, 0, -148, 'DETERMINANTS OF PED — S · P · A · T', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const spatRows = [
    ['S · Substitutes', '**#1 factor!** Close brands → elastic; insulin/water → inelastic', '#38BDF8'],
    ['P · Proportion', 'Tiny budget share (salt) → inelastic; cars/laptops → elastic', '#34D399'],
    ['A · Addiction', 'Necessities & addictive goods (fuel, tobacco) → **PED < 1**', '#F5B731'],
    ['T · Time Period', 'Demand grows **more elastic** in the long run (e.g. EVs)', '#A78BFA'],
  ].map(([tag, desc, col], i) => {
    const r = G(spatG); tr(r, 0, -80 + i * 74);
    E('rect', { x: -326, y: -26, width: 162, height: 52, rx: 10, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -245, 7, tag, { size: 16, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -152, y: -26, width: 478, height: 52, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: '#334155', 'stroke-width': 2 }, r);
    T(r, -136, 6, desc, { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });
  spatG.step = n => spatRows.forEach((r, i) => op(r, clamp(n - i)));

  // 5. YED Formula & KEEP THE SIGN Scale ('yeddef')
  const yedG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, yedG);
  T(yedG, 0, -176, '2.5 INCOME ELASTICITY OF DEMAND (YED)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -144, width: 648, height: 68, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.8 }, yedG);
  T(yedG, 0, -102, '**YED = %ΔQ_d ÷ %ΔY**   —   **NEVER DROP THE PLUS / MINUS SIGN!**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const yZones = [
    ['YED < 0', 'INFERIOR GOOD', 'Demand falls as income rises (instant noodles; grows in recessions)', '#FF6B6B'],
    ['0 < YED < 1', 'NORMAL NECESSITY', 'Income inelastic: rises slower than income (bread, electricity)', '#38BDF8'],
    ['YED > 1', 'NORMAL LUXURY', 'Income elastic: surges faster than income (tourism, fine dining)', '#34D399'],
  ].map(([rngT, cls, desc, col], i) => {
    const r = G(yedG); tr(r, 0, -30 + i * 86);
    E('rect', { x: -324, y: -32, width: 158, height: 68, rx: 12, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -245, 8, rngT, { size: 20, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -154, y: -32, width: 478, height: 68, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: '#334155', 'stroke-width': 2 }, r);
    T(r, -138, -4, cls, { size: 17, weight: 800, fill: col });
    T(r, -138, 22, desc, { size: 13.8, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  // 6. YED Worked Example (Blueberries +2.4) + Engel's Law ('yedex')
  const yExG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, yExG);
  T(yExG, 0, -176, '[SL] YED EXAMPLE & ENGEL\'S LAW SECTORAL SHIFT', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -144, width: 648, height: 118, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, yExG);
  T(yExG, 0, -112, 'Income: **$40,000 → $44,000** (**+10%**)  ·  Organic Blueberries: **50 → 62** (**+24%**)', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(yExG, 0, -72, 'YED = (+24%) ÷ (+10%) = **+2.4**', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(yExG, 0, -40, 'YED > +1 → **Normal Luxury (income-elastic) good**!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // Engel's Law animated GDP sector shift bars
  T(yExG, 0, 12, 'ENGEL\'S LAW: AS REAL INCOMES RISE OVER DECADES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const secBars = [
    ['Primary (Agri · Low YED)', 44, -280, '#F59E0B', 110],
    ['Secondary (Mfg · Med YED)', 94, -280, '#38BDF8', 220],
    ['Tertiary (Services · High YED)', 144, -280, '#34D399', 410],
  ].map(([lbl, y, x0, col, targetW]) => {
    T(yExG, -320, y + 6, lbl, { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
    E('rect', { x: -45, y: y - 14, width: 370, height: 28, rx: 8, fill: 'rgba(255,255,255,0.08)' }, yExG);
    const bar = E('rect', { x: -45, y: y - 14, width: 0, height: 28, rx: 8, fill: col }, yExG);
    return { bar, targetW: Math.min(365, targetW) };
  });

  // 7. PES Formula + Axis-Intercept Shortcut ('pesdef')
  const pesG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, pesG);
  T(pesG, 0, -178, '2.6 PRICE ELASTICITY OF SUPPLY (PES) SHORTCUT', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pesG, 0, -146, '**PES = %ΔQ_s ÷ %ΔP**   (always positive: 0 to ∞)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Axes left: origin (-268, 130)
  E('line', { x1: -268, y1: 130, x2: 52, y2: 130, stroke: '#F8FAFC', 'stroke-width': 3 }, pesG);
  E('line', { x1: -268, y1: 130, x2: -268, y2: -118, stroke: '#F8FAFC', 'stroke-width': 3 }, pesG);
  T(pesG, -278, -106, 'P', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(pesG, 52, 154, 'Q', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(pesG, -280, 146, '0', { size: 14, weight: 700, fill: '#94A3B8' });

  const rayEl = E('line', { x1: -268, y1: 30, x2: 18, y2: -98, stroke: '#34D399', 'stroke-width': 4.5 }, pesG);
  const rayUn = E('line', { x1: -268, y1: 130, x2: -22, y2: -102, stroke: '#FFE45C', 'stroke-width': 4 }, pesG);
  const rayIn = E('line', { x1: -165, y1: 130, x2: 24, y2: -74, stroke: '#FF6B6B', 'stroke-width': 4.5 }, pesG);
  T(pesG, 24, -100, 'PES > 1', { size: 14.5, weight: 800, fill: '#56D69B' });
  T(pesG, -88, -102, 'PES = 1', { size: 14.5, weight: 800, fill: '#FFE45C' });
  T(pesG, 28, -68, 'PES < 1', { size: 14.5, weight: 800, fill: '#FCA5A5' });

  // Right legend
  E('rect', { x: 96, y: -104, width: 236, height: 244, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pesG);
  T(pesG, 214, -72, 'AXIS-INTERCEPT RULE', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pesG, 214, -34, 'Cuts Vertical P-Axis:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pesG, 214, -12, 'PES > 1 (Elastic)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pesG, 214, 24, 'Through Origin (0,0):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pesG, 214, 46, 'PES = 1 (Unitary)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pesG, 214, 82, 'Cuts Horizontal Q-Axis:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pesG, 214, 104, 'PES < 1 (Inelastic)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pesG, 0, 186, 'Instant IB diagram check — works for EVERY straight-line supply curve!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 8. PES Worked Example (Mugs 0.75) + T.S.S.M.C ('pesex')
  const pExG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, pExG);
  T(pExG, 0, -176, '[SL] PES EXAMPLE & DETERMINANTS (T · S · S · M · C)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -144, width: 648, height: 92, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, pExG);
  T(pExG, 0, -112, 'Mugs: **$10 → $12 (+20%)**  ·  Weekly Supply: **80 → 92 (+15%)**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(pExG, 0, -74, 'PES = (+15%) ÷ (+20%) = **0.75**  (Price Inelastic Supply!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  const tssmc = [
    ['T · Time Period', 'Momentary (PES ≈ 0) → Short Run (low) → Long Run (high PES)'],
    ['S · Spare Capacity', 'Idle factory lines allow fast output boost → higher PES'],
    ['S · Stocks', 'Storable goods (high PES) vs perishable seafood/hotels (low)'],
    ['M · Mobility', 'Easy switching of labour & machines → higher PES'],
    ['C · Cost Escalation', 'Steeply rising MC near capacity → lower PES'],
  ].map(([tg, ds], i) => {
    const r = G(pExG); tr(r, 0, -18 + i * 44);
    E('rect', { x: -324, y: -16, width: 172, height: 34, rx: 8, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 2 }, r);
    T(r, -238, 6, tg, { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    T(r, -138, 6, ds, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  // 9. [HL] Primary Commodities vs Manufactured Goods ('commod')
  const comCmp = ibeconCompare(d.fg,
    { title: '[HL] PRIMARY COMMODITIES', col: '#F97316', body: 'Oil, wheat, coffee, **cocoa**:\n• **Low PED** (essentials, few substitutes)\n• **Low PES** (slow harvest/mining cycles)\n• **2024 cocoa > $10,000/tonne** — severe export volatility!' },
    { title: '[HL] MANUFACTURED GOODS', col: '#34D399', body: 'Smartphones, trainers, furniture:\n• **Higher PED** (many rival brands)\n• **Higher PES** (spare shifts, warehouse inventories)\n• Much **more stable prices**!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('latte') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('lineartr') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('spat') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('yeddef') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('yedex') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('pesdef') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('pesex') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('commod') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'neutral' } } });

  d.pop(pedG, at('peddef') + 0.06, end('peddef') + 0.2, 780, 385);
  d.pop(latG, at('latte') + 0.06, end('latte') + 0.2, 780, 385);
  d.pop(linG, at('lineartr') + 0.06, end('lineartr') + 0.2, 780, 385);
  d.pop(spatG, at('spat') + 0.06, end('spat') + 0.2, 780, 385);
  d.pop(yedG, at('yeddef') + 0.06, end('yeddef') + 0.2, 785, 385);
  d.pop(yExG, at('yedex') + 0.06, end('yedex') + 0.2, 780, 385);
  d.pop(pesG, at('pesdef') + 0.06, end('pesdef') + 0.2, 780, 385);
  d.pop(pExG, at('pesex') + 0.06, end('pesex') + 0.2, 780, 385);
  d.pop(comCmp, at('commod') + 0.06, end('commod') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('peddef') && t <= end('peddef') + 0.3) {
      op(rc1, P(t, mid('peddef', 0.35), 0.45, pop));
      op(rc2, P(t, mid('peddef', 0.62), 0.45, pop));
    }
    if (t >= at('latte') && t <= end('latte') + 0.3) {
      lSteps.forEach((r, i) => op(r, P(t, at('latte') + 0.2 + i * 0.75, 0.35, pop)));
    }
    if (t >= at('lineartr') && t <= end('lineartr') + 0.3) {
      const f = clamp((t - at('lineartr') - 0.3) / Math.max(1, end('lineartr') - at('lineartr') - 0.8));
      const sx = lerp(-260, 60, f);
      const syD = lerp(-148, 12, f);
      const u = (f - 0.5) * 2; // -1..1
      const syTR = 74 + 100 * u * u;
      attr(sweepD, 'cx', sx); attr(sweepD, 'cy', syD);
      attr(sweepTR, 'cx', sx); attr(sweepTR, 'cy', syTR);
    }
    if (t >= at('spat') && t <= end('spat') + 0.3) {
      spatG.step(1 + 3.5 * clamp((t - at('spat')) / Math.max(1, end('spat') - at('spat') - 0.5)));
    }
    if (t >= at('yeddef') && t <= end('yeddef') + 0.3) {
      yZones.forEach((r, i) => op(r, P(t, at('yeddef') + 0.35 + i * 0.75, 0.35, pop)));
    }
    if (t >= at('yedex') && t <= end('yedex') + 0.3) {
      const pB = P(t, mid('yedex', 0.48), 0.9, easeOut);
      secBars.forEach(({ bar, targetW }) => attr(bar, 'width', targetW * pB));
    }
    if (t >= at('pesdef') && t <= end('pesdef') + 0.3) {
      op(rayEl, P(t, mid('pesdef', 0.3), 0.4, easeOut));
      op(rayUn, P(t, mid('pesdef', 0.52), 0.4, easeOut));
      op(rayIn, P(t, mid('pesdef', 0.72), 0.4, easeOut));
    }
    if (t >= at('pesex') && t <= end('pesex') + 0.3) {
      tssmc.forEach((r, i) => op(r, P(t, mid('pesex', 0.38) + i * 0.4, 0.3, pop)));
    }
  };
});
