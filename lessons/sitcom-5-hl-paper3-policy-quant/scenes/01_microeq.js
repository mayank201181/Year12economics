/* Scene 1: Micro I — Linear Markets, Surplus, Specific Tax & Subsidy.
   Showpiece: Animated Bottled Iced Tea Linear Market & $8 Specific Tax Welfare Breakdown
   (Qd = 200 - 5P, Qs = -40 + 3P -> Pe=$30, Qe=50k, CS=$250k -> Qs' = -64 + 3P ->
   Pc=$33, Pp=$25, Qt=35k, Rev=$280k [$105k cons 37.5%, $175k prod 62.5%], DWL=$60k). */
scene('microeq', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('stage', ibeconStageBg(d.bg));
  d.add('room', ibeconRoom(d.bg));
  d.who('curve'); d.who('elast'); d.who('devon'); d.who('ms_menon');

  // 1. Linear Pipeline Card ('pipeline')
  const pipeSteps = ibeconSteps(d.fg, 'HL PAPER 3 MICRO EQUILIBRIUM PIPELINE', [
    ['DEMAND', '**Q_d = a − bP**  (P_max = a/b at Q = 0)'],
    ['SUPPLY', '**Q_s = c + dP**  (P_min = −c/d if c < 0)'],
    ['SOLVE P_e', 'Set equal → **P_e = (a − c) / (b + d)**'],
    ['VERIFY Q_e', 'Plug P_e into **BOTH** Q_d & Q_s to check!'],
  ], { w: 710, stroke: IBECON.accent });

  // 2. Surplus Geometry Comparator: Triangle vs Trapezoid PS ('surplus')
  const surpCmp = ibeconCompare(d.fg,
    { title: 'SUPPLY CUTS P-AXIS (c < 0)', col: '#34D399', body: '**CS** = ½ × Q_e × (P_max − P_e)\n**PS** = **Triangle** ½ × Q_e × (P_e − P_min)\nwhere P_max = a/b and P_min = −c/d.' },
    { title: 'SUPPLY CUTS Q-AXIS (c > 0)', col: '#F5B731', body: '**PAPER 3 TRAP:** Supply meets Q-axis at **Q = c**, P = 0!\n**PS** is a **TRAPEZOID**, NOT a triangle:\n**PS = ½ × (c + Q_e) × P_e**!' },
    { w: 720 });

  // 3. Specific Tax (P - t) vs Ad Valorem Card ('taxshift')
  const shiftCard = ibeconCard(d.fg,
    '**SHIFT SUPPLY IN THE P-DIRECTION — NEVER CUT c BY t!**\n• Inverse MC rises vertically by **$t**: producers only keep **(P − t)**\n• Substitute **(P − t)** for P: **Q_s\' = c + d(P − t) = (c − dt) + dP**\n• **Ad valorem tax (τ %):** producers keep **P / (1 + τ)** (pivots S steeper!)',
    { w: 710, size: 22, tab: 'ALGEBRAIC PROOF', tabCol: '#B45309', stroke: IBECON.gold, boldFill: '#FFE45C' });

  // 4. SHOWPIECE: Animated Bottled Iced Tea Linear Tax Diagram ('iced1', 'iced2', 'iced3')
  // Coordinate system inside iceG (origin at x=-260, y=126; width 330px for Q in [0..80k], height 240px for P in [0..45]):
  // sx(Q) = -260 + Q * 4.0  (Q=0 -> -260; Q=35 -> -120; Q=50 -> -60; Q=65 -> 0)
  // sy(P) = 126 - P * 5.6   (P=0 -> 126; P=13.33 -> 51.3; P=25 -> -14; P=30 -> -42; P=33 -> -58.8; P=40 -> -98)
  const iceG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, iceG);
  const iceBdg = chip(iceG, 'WORKED EXAMPLE · BOTTLED ICED TEA', { size: 15.5, fill: '#0284C7', stroke: '#7DD3FC', sw: 2.5, color: '#FFFFFF' });
  tr(iceBdg, -180, -228, 1, -1.2);
  T(iceG, 0, -176, 'Q_d = 200 − 5P  ·  Q_s = −40 + 3P  ·  $8 SPECIFIC TAX', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Pre-tax CS triangle: (-260,-98) -> (-260,-42) -> (-60,-42)
  const preCS = E('polygon', { points: '-260,-98 -260,-42 -60,-42', fill: '#38BDF8', 'fill-opacity': 0.25 }, iceG);
  const preCSL = T(iceG, -206, -54, 'Pre CS=$250k', { size: 13, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Post-tax shaded welfare regions (revealed on 'iced3')
  const consTax = E('rect', { x: -260, y: -58.8, width: 140, height: 16.8, fill: '#38BDF8', 'fill-opacity': 0.45 }, iceG);
  const prodTax = E('rect', { x: -260, y: -42, width: 140, height: 28, fill: '#F59E0B', 'fill-opacity': 0.45 }, iceG);
  const dwlTri = E('polygon', { points: '-120,-58.8 -60,-42 -120,-14', fill: '#EF4444', 'fill-opacity': 0.55, stroke: '#FCA5A5', 'stroke-width': 2 }, iceG);
  const consTaxL = T(iceG, -206, -47, 'Cons $105k', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const prodTaxL = T(iceG, -206, -24, 'Prod $175k', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  const dwlLbl = T(iceG, -103, -34, 'DWL', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -260, y1: 126, x2: 72, y2: 126, stroke: '#F8FAFC', 'stroke-width': 3.5 }, iceG);
  E('line', { x1: -260, y1: 126, x2: -260, y2: -130, stroke: '#F8FAFC', 'stroke-width': 3.5 }, iceG);
  T(iceG, -268, -118, 'P ($)', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(iceG, 72, 148, 'Q (k)', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Demand line: P=40 (Q=0) -> (-260,-98); P=10 (Q=150) clipped at Q=75 -> (40, -14)? Wait: Q=200-5P => P=40-0.2Q.
  // At Q=75: P=25 -> sy(25)=-14! Wait: let's check! Q=50 -> P=30 (sy=-42). Q=75 -> P=25 (sy=-14). Q=80 -> P=24 (sy=-8.4).
  // Supply S: Q=-40+3P => P=(Q+40)/3. At Q=0: P=13.33 (sy=51.3). At Q=50: P=30 (sy=-42). At Q=70: P=36.67 (sy=-79.3).
  // Supply S': Q=-64+3P => P=(Q+64)/3. At Q=0: P=21.33 (sy=6.5). At Q=35: P=33 (sy=-58.8). At Q=56: P=40 (sy=-98).
  E('line', { x1: -260, y1: -98, x2: 60, y2: -8.4, stroke: '#38BDF8', 'stroke-width': 4 }, iceG);
  T(iceG, 62, -4, 'D', { size: 16, weight: 800, fill: '#38BDF8' });
  E('line', { x1: -260, y1: 51.3, x2: 20, y2: -79.3, stroke: '#34D399', 'stroke-width': 4 }, iceG);
  T(iceG, 24, -76, 'S', { size: 16, weight: 800, fill: '#34D399' });

  const sTaxLine = E('line', { x1: -260, y1: 6.5, x2: -36, y2: -98, stroke: '#F97316', 'stroke-width': 4.5 }, iceG);
  const sTaxLbl = T(iceG, -32, -96, 'S\' (+$8)', { size: 14.5, weight: 800, fill: '#F97316' });
  const shiftArr = arrow(iceG, -190, 14, -190, -24, { color: '#F97316', width: 3.5, head: 10 });

  // Dashed guide lines
  E('line', { x1: -260, y1: -42, x2: -60, y2: -42, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, iceG);
  E('line', { x1: -60, y1: -42, x2: -60, y2: 126, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, iceG);
  E('circle', { cx: -60, cy: -42, r: 5.5, fill: '#E2E8F0' }, iceG);

  const postGuides = G(iceG);
  E('line', { x1: -260, y1: -58.8, x2: -120, y2: -58.8, stroke: '#7DD3FC', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, postGuides);
  E('line', { x1: -260, y1: -14, x2: -120, y2: -14, stroke: '#FCD34D', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, postGuides);
  E('line', { x1: -120, y1: -58.8, x2: -120, y2: 126, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, postGuides);
  E('circle', { cx: -120, cy: -58.8, r: 5.5, fill: '#F97316' }, postGuides);
  E('circle', { cx: -120, cy: -14, r: 5.5, fill: '#34D399' }, postGuides);
  T(postGuides, -268, -54, '$33', { size: 14, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  T(postGuides, -268, -9, '$25', { size: 14, weight: 800, anchor: 'end', fill: '#FCD34D' });
  T(postGuides, -120, 146, '35k', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(iceG, -268, -93, '$40', { size: 14, weight: 800, anchor: 'end', fill: '#94A3B8' });
  T(iceG, -268, -37, '$30', { size: 14, weight: 800, anchor: 'end', fill: '#E2E8F0' });
  T(iceG, -60, 146, '50k', { size: 14, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Right working panel inside iceG (3 stacked boxes lighting up across iced1 -> iced2 -> iced3)
  const rBox1 = G(iceG);
  E('rect', { x: 96, y: -134, width: 242, height: 84, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, rBox1);
  T(rBox1, 217, -108, '1. PRE-TAX EQUILIBRIUM', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(rBox1, 217, -84, '8P = 240 → **P_e = $30, Q_e = 50k**', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rBox1, 217, -62, 'P_max = $40 → **CS = $250k**', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });

  const rBox2 = G(iceG);
  E('rect', { x: 96, y: -38, width: 242, height: 86, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#F97316', 'stroke-width': 2.5 }, rBox2);
  T(rBox2, 217, -12, '2. POST-TAX SHIFT ($8)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(rBox2, 217, 12, 'Q_s\' = −40 + 3(P−8) = **−64 + 3P**', { size: 13, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rBox2, 217, 35, '**P_c = $33 · P_p = $25 · Q_t = 35k**', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const rBox3 = G(iceG);
  E('rect', { x: 96, y: 60, width: 242, height: 96, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#56D69B', 'stroke-width': 2.5 }, rBox3);
  T(rBox3, 217, 84, '3. REVENUE, SPLIT & DWL', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rBox3, 217, 106, 'Rev = $8×35k = **$280k**', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(rBox3, 217, 126, 'Cons **$105k** (37.5%) · Prod **$175k**', { size: 12.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rBox3, 217, 146, 'DWL = ½ × $8 × 15k = **$60k**', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  T(iceG, 0, 192, 'Incidence Shortcut: Consumer share = **d / (b + d) = 3/8 (37.5%)** · Producer = **b / (b + d) = 5/8 (62.5%)**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 5. Per-Unit Subsidy Card ('subsidy')
  const subCard = ibeconCard(d.fg,
    '**PER-UNIT SUBSIDY ($s) — FLIP THE SIGN INSIDE BRACKETS!**\n• Producers receive **(P + s)**: **Q_s\' = c + d(P + s) = (c + ds) + dP**\n• Consumer price **P_c** falls; producer gets **P_p = P_c + s**; quantity rises **Q_s1**\n• **Govt Outlay = s × Q_s1** · Overproduction **DWL = ½ × s × (Q_s1 − Q_e)**',
    { w: 710, size: 22, tab: 'SUBSIDY FORMULA', tabCol: '#047857', stroke: IBECON.accent, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('surplus') - 0.05, { conf: 'curve', cast: { curve: { x: 240, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('taxshift') - 0.05, { conf: 'elast', cast: { elast: { x: 240, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('iced1') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('iced2') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('iced3') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('subsidy') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 0.98, mood: 'neutral' } } });

  d.pop(pipeSteps, at('pipeline') + 0.06, end('pipeline') + 0.2, 780, 375);
  d.pop(surpCmp, at('surplus') + 0.06, end('surplus') + 0.2, 780, 375);
  d.pop(shiftCard, at('taxshift') + 0.06, end('taxshift') + 0.2, 780, 375);
  d.pop(iceG, at('iced1') + 0.06, end('iced3') + 0.2, 780, 382);
  d.pop(subCard, at('subsidy') + 0.06, end('subsidy') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('pipeline') && t <= end('pipeline') + 0.3) {
      pipeSteps.step(1 + 3.2 * P(t, at('pipeline') + 0.15, Math.max(1.4, (end('pipeline') - at('pipeline')) * 0.55), linear));
    }
    if (t >= at('iced1') && t <= end('iced3') + 0.3) {
      const in2 = t >= at('iced2') - 0.05;
      const in3 = t >= at('iced3') - 0.05;
      op(preCS, in3 ? 0.08 : P(t, mid('iced1', 0.45), 0.5, easeOut));
      op(preCSL, in3 ? 0 : P(t, mid('iced1', 0.5), 0.5, easeOut));
      const p2 = in2 ? P(t, at('iced2') + 0.15, 0.7, easeOut) : 0;
      op(sTaxLine, p2); op(sTaxLbl, p2); shiftArr.set(p2); op(postGuides, p2);
      op(rBox2, in2 ? p2 : 0.15);
      const p3 = in3 ? P(t, at('iced3') + 0.15, 0.6, easeOut) : 0;
      op(consTax, p3); op(prodTax, p3); op(dwlTri, p3);
      op(consTaxL, p3); op(prodTaxL, p3); op(dwlLbl, p3);
      op(rBox3, in3 ? p3 : 0.15);
    }
  };
});
