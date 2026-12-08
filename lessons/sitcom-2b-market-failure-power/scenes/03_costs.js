/* Scene 3: 2.11 Firm Costs, Revenues & Shut-Down [HL].
   Short-run diminishing marginal returns (MP mirror MC) -> Analytic SR Cost Curves (MC slicing
   strictly through exact minima of AVC at q=20 and AC at q=25!) -> LRAC Economies/MES/Diseconomies ->
   Price Taker vs Price Maker Revenue (MR twice slope) -> Profit Outcomes (Abnormal/Normal/Loss) ->
   Animated SR Shut-Down price slider -> Wheat Farm Worked Example (-$800 vs -$1,400) -> Alt Objectives. */
scene('costs', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro'); d.who('devon');

  // Analytic SR cost functions: TFC=250, TVC=0.04q^3 - 1.6q^2 + 30q
  // min AVC at q=20 (c=14); min AC at q=25 (c=25); MC cuts BOTH exactly at their minima!
  const avcF = q => 0.04 * q * q - 1.6 * q + 30;
  const acF  = q => avcF(q) + 250 / q;
  const mcF  = q => 0.12 * q * q - 3.2 * q + 30;
  const curvePts = (fn, q0, q1, step, sx, sy) => {
    const pts = [];
    for (let q = q0; q <= q1 + 0.01; q += step) pts.push([sx(q), sy(fn(q))]);
    return openPath(pts);
  };

  // 1. Short-Run Diminishing Marginal Returns ('sr')
  const srG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, srG);
  T(srG, 0, -174, '2.11 [HL] LAW OF DIMINISHING MARGINAL RETURNS (SR)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(srG, 0, -140, 'At least one factor (capital) is FIXED in the short run', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Left mini-plot: MP rises then falls
  E('rect', { x: -328, y: -112, width: 310, height: 244, rx: 14, fill: 'rgba(52,211,153,0.08)', stroke: '#34D399', 'stroke-width': 2.5 }, srG);
  T(srG, -173, -82, 'MARGINAL PRODUCT (MP)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -294, y1: 88, x2: -46, y2: 88, stroke: '#E2E8F0', 'stroke-width': 2.5 }, srG);
  E('line', { x1: -294, y1: 88, x2: -294, y2: -62, stroke: '#E2E8F0', 'stroke-width': 2.5 }, srG);
  E('path', { d: 'M-282,42 Q-215,-56 -165,-38 Q-105,-14 -62,76', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5 }, srG);
  T(srG, -173, 114, 'Extra workers crowd fixed machines', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right mini-plot: MC falls then rises steeply (mirror image!)
  E('rect', { x: 18, y: -112, width: 310, height: 244, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, srG);
  T(srG, 173, -82, 'MARGINAL COST (MC = MIRROR)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: 52, y1: 88, x2: 300, y2: 88, stroke: '#E2E8F0', 'stroke-width': 2.5 }, srG);
  E('line', { x1: 52, y1: 88, x2: 52, y2: -62, stroke: '#E2E8F0', 'stroke-width': 2.5 }, srG);
  const mcMir = E('path', { d: 'M64,-12 Q125,74 175,54 Q235,28 282,-54', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5 }, srG);
  T(srG, 173, 114, 'Same wage ÷ falling MP → rising MC!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(srG, 0, 178, 'Short-run **MC** rises strictly due to **diminishing marginal returns**!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece: Exact Analytic Short-Run Cost Curves ('curves')
  const curG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, curG);
  T(curG, 0, -182, 'SHORT-RUN COST CURVES: MC CUTS MIN AVC & MIN AC', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sx = q => -286 + q * 8.1, sy = c => 126 - c * 4.1;
  E('line', { x1: -286, y1: 126, x2: 14, y2: 126, stroke: '#F8FAFC', 'stroke-width': 3 }, curG);
  E('line', { x1: -286, y1: 126, x2: -286, y2: -126, stroke: '#F8FAFC', 'stroke-width': 3 }, curG);
  T(curG, 10, 152, 'Output (Q)', { size: 15, weight: 800, anchor: 'end', fill: '#CBD5E1', font: FB });
  const ylC = G(curG); tr(ylC, -326, 0, 1, -90);
  T(ylC, 0, 0, 'Costs ($)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('path', { d: curvePts(avcF, 5, 34, 1, sx, sy), fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.6 }, curG);
  T(curG, sx(34) + 6, sy(avcF(34)) + 5, 'AVC', { size: 14.5, weight: 800, fill: '#7DD3FC' });
  E('path', { d: curvePts(acF, 8.2, 34, 1, sx, sy), fill: 'none', stroke: '#34D399', 'stroke-width': 3.8 }, curG);
  T(curG, sx(34) + 6, sy(acF(34)) + 4, 'AC', { size: 14.5, weight: 800, fill: '#56D69B' });
  E('path', { d: curvePts(mcF, 5, 33.2, 1, sx, sy), fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.2 }, curG);
  T(curG, sx(33.2) - 4, sy(mcF(33.2)) - 10, 'MC', { size: 15, weight: 800, anchor: 'end', fill: '#FCA5A5' });

  // Exact minimum dots at (20, 14) and (25, 25)
  const minDots = G(curG);
  E('circle', { cx: sx(20), cy: sy(14), r: 7.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, minDots);
  T(minDots, sx(20) - 6, sy(14) + 22, 'min AVC', { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('circle', { cx: sx(25), cy: sy(25), r: 7.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, minDots);
  T(minDots, sx(25) - 24, sy(25) - 14, 'min AC', { size: 13.5, weight: 800, anchor: 'end', fill: '#56D69B' });

  // Right identity panel
  E('rect', { x: 48, y: -136, width: 286, height: 294, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, curG);
  T(curG, 191, -104, 'COST IDENTITIES [HL]', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(curG, 191, -68, 'TC  =  TFC  +  TVC', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(curG, 191, -34, 'AC  =  TC ÷ Q  =  AFC + AVC', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(curG, 191, -8, '(AFC falls continuously as Q rises)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(curG, 191, 28, 'MC  =  ΔTC ÷ ΔQ', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: 64, y: 54, width: 254, height: 84, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: '#FFE45C', 'stroke-width': 2 }, curG);
  T(curG, 191, 84, 'EXAMINER GOLD RULE:', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(curG, 191, 108, 'MC < AC pulls AC down;', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(curG, 191, 128, 'MC cuts min AVC & min AC!', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Long-Run Average Cost LRAC ('lrac')
  const lrG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, lrG);
  T(lrG, 0, -174, 'LONG-RUN AVERAGE COST (LRAC): ALL FACTORS VARIABLE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -290, y1: 92, x2: 295, y2: 92, stroke: '#F8FAFC', 'stroke-width': 3 }, lrG);
  E('line', { x1: -290, y1: 92, x2: -290, y2: -130, stroke: '#F8FAFC', 'stroke-width': 3 }, lrG);
  // 3 faint SRAC curves + bold LRAC envelope
  E('path', { d: 'M-255,-92 Q-205,-10 -150,-52', fill: 'none', stroke: '#64748B', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, lrG);
  E('path', { d: 'M-110,-46 Q-35,48 45,-40', fill: 'none', stroke: '#64748B', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, lrG);
  E('path', { d: 'M115,-34 Q185,12 255,-96', fill: 'none', stroke: '#64748B', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, lrG);
  E('path', { d: 'M-265,-96 Q-180,26 -85,26 L90,26 Q185,26 268,-98', fill: 'none', stroke: '#A78BFA', 'stroke-width': 5 }, lrG);
  T(lrG, 272, -104, 'LRAC', { size: 17, weight: 800, anchor: 'end', fill: '#C4B5FD' });
  // MES point
  E('line', { x1: -85, y1: 26, x2: -85, y2: 92, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, lrG);
  E('circle', { cx: -85, cy: 26, r: 7, fill: '#FFE45C' }, lrG);
  T(lrG, -85, 114, 'MES', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Zone labels
  T(lrG, -190, 56, 'Economies of Scale', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lrG, -190, 76, '(bulk, finance, R&D)', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(lrG, 5, 56, 'Constant Returns', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(lrG, 198, 56, 'Diseconomies', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(lrG, 198, 76, '(bureaucracy)', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -315, y: 134, width: 630, height: 60, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2 }, lrG);
  T(lrG, 0, 170, 'TRAP: SR **diminishing returns** (fixed K) ≠ LR **diseconomies of scale** (all variable)!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. Revenue Curves: Price Taker vs Price Maker ('rev')
  const revG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, revG);
  T(revG, 0, -174, 'REVENUES: PRICE TAKER vs PRICE MAKER [HL]', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(revG, 0, -140, 'TR = P × Q   ·   AR = TR ÷ Q = P (Demand)   ·   MR = ΔTR ÷ ΔQ', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Left: Price Taker
  E('rect', { x: -328, y: -112, width: 310, height: 280, rx: 14, fill: 'rgba(52,211,153,0.08)', stroke: '#34D399', 'stroke-width': 2.5 }, revG);
  T(revG, -173, -82, 'PRICE TAKER (Perfect Comp.)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -294, y1: 86, x2: -46, y2: 86, stroke: '#E2E8F0', 'stroke-width': 2.5 }, revG);
  E('line', { x1: -294, y1: 86, x2: -294, y2: -54, stroke: '#E2E8F0', 'stroke-width': 2.5 }, revG);
  E('line', { x1: -294, y1: 4, x2: -54, y2: 4, stroke: '#56D69B', 'stroke-width': 4.5 }, revG);
  T(revG, -173, -12, 'P = D = AR = MR', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(revG, -173, 126, 'Horizontal demand: every extra unit', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(revG, -173, 148, 'sells at the exact same market price.', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Price Maker (MR exact twice slope!)
  E('rect', { x: 18, y: -112, width: 310, height: 280, rx: 14, fill: 'rgba(167,139,250,0.10)', stroke: '#A78BFA', 'stroke-width': 2.5 }, revG);
  T(revG, 173, -82, 'PRICE MAKER (Downward D)', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('line', { x1: 52, y1: 86, x2: 300, y2: 86, stroke: '#E2E8F0', 'stroke-width': 2.5 }, revG);
  E('line', { x1: 52, y1: 86, x2: 52, y2: -54, stroke: '#E2E8F0', 'stroke-width': 2.5 }, revG);
  E('line', { x1: 52, y1: -44, x2: 292, y2: 86, stroke: '#38BDF8', 'stroke-width': 4 }, revG);
  T(revG, 294, 72, 'D=AR', { size: 14, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  const mrLn = E('line', { x1: 52, y1: -44, x2: 172, y2: 86, stroke: '#F59E0B', 'stroke-width': 3.8, 'stroke-dasharray': '7 4' }, revG);
  T(revG, 182, 74, 'MR', { size: 14.5, weight: 800, fill: '#FFE45C' });
  T(revG, 173, 124, 'Linear P = a − bQ  →  MR = a − 2bQ', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(revG, 173, 148, 'Same intercept · TWICE the slope!', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Profit Maximization Outcomes ('profit')
  const profG = ibeconSteps(d.fg, 'PROFIT MAXIMISATION AT MC = MR (MC RISING) [HL]', [
    ['P > AC', '**Abnormal Profit** (TR > TC) > opp. cost'],
    ['P = AC', '**Normal Profit** (TR = TC) covers opp. cost'],
    ['P < AC', '**Economic Loss** (TR < TC) — check P vs AVC'],
  ], { w: 710, stroke: IBECON.gold });

  // 6. Animated Short-Run Shut-Down Rule ('shutdown')
  const shutG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, shutG);
  T(shutG, 0, -182, 'SHORT-RUN SHUT-DOWN RULE (P vs AVC vs AC)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -286, y1: 126, x2: 14, y2: 126, stroke: '#F8FAFC', 'stroke-width': 3 }, shutG);
  E('line', { x1: -286, y1: 126, x2: -286, y2: -126, stroke: '#F8FAFC', 'stroke-width': 3 }, shutG);
  E('path', { d: curvePts(avcF, 5, 34, 1, sx, sy), fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5 }, shutG);
  T(shutG, sx(34) + 5, sy(avcF(34)) + 5, 'AVC', { size: 14, weight: 800, fill: '#7DD3FC' });
  E('path', { d: curvePts(acF, 8.2, 34, 1, sx, sy), fill: 'none', stroke: '#34D399', 'stroke-width': 3.5 }, shutG);
  T(shutG, sx(34) + 5, sy(acF(34)) + 4, 'AC', { size: 14, weight: 800, fill: '#56D69B' });
  E('path', { d: curvePts(mcF, 5, 33.2, 1, sx, sy), fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4 }, shutG);
  T(shutG, sx(33.2) - 4, sy(mcF(33.2)) - 10, 'MC', { size: 14.5, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  // Dashed thresholds at min AC (25) and min AVC (14)
  E('line', { x1: -286, y1: sy(25), x2: 10, y2: sy(25), stroke: '#56D69B', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, shutG);
  E('line', { x1: -286, y1: sy(14), x2: 10, y2: sy(14), stroke: '#FF6B6B', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, shutG);
  T(shutG, -292, sy(25) + 5, 'BE', { size: 13.5, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(shutG, -292, sy(14) + 5, 'SD', { size: 13.5, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  // Animated price slider line
  const pLine = E('line', { x1: -286, y1: sy(19), x2: 10, y2: sy(19), stroke: '#FFE45C', 'stroke-width': 4 }, shutG);
  const pTag = T(shutG, -292, sy(19) + 5, 'P', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Right decision rules
  E('rect', { x: 48, y: -130, width: 286, height: 84, rx: 12, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2 }, shutG);
  T(shutG, 191, -100, 'P ≥ AC  (Break-Even / Profit)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(shutG, 191, -72, 'Earn normal or abnormal profit ✓', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 48, y: -32, width: 286, height: 92, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, shutG);
  T(shutG, 191, -2, 'AVC ≤ P < AC  (Stay Open SR!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(shutG, 191, 24, 'Covers TVC + offsets part of TFC', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(shutG, 191, 44, '(Smaller loss than TFC; exit in LR)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 48, y: 74, width: 286, height: 84, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, shutG);
  T(shutG, 191, 104, 'P < AVC  (SHUT DOWN NOW!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(shutG, 191, 132, 'Operating loses MORE than TFC!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 7. Worked Example: Wheat Farm Shut-Down vs Operate ('wheat')
  const whG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, whG);
  T(whG, 0, -174, 'WORKED EXAMPLE: WHEAT FARM SHUT-DOWN CHECK [HL]', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(whG, 0, -138, 'Q = 200 tonnes  ·  P = MC = MR = $18  ·  TFC = $1,400  ·  TVC = $3,000', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  E('rect', { x: -322, y: -108, width: 644, height: 74, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#34D399', 'stroke-width': 2 }, whG);
  T(whG, 0, -76, 'AVC = $3,000 ÷ 200 = **$15**    |    AC = $4,400 ÷ 200 = **$22**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(whG, 0, -48, 'AVC ($15) < P ($18) < AC ($22) → TR ($3,600) beats TVC ($3,000) by $600!', { size: 13.8, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Side-by-side loss comparison boxes
  E('rect', { x: -322, y: -12, width: 306, height: 152, rx: 14, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 3 }, whG);
  T(whG, -169, 22, 'OPTION A: STAY OPEN ✓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(whG, -169, 60, 'TR − TC = $3,600 − $4,400', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(whG, -169, 98, 'Loss = −$800', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(whG, -169, 126, 'Saves $600 toward rent!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 16, y: -12, width: 306, height: 152, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, whG);
  T(whG, 169, 22, 'OPTION B: SHUT DOWN ✗', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(whG, 169, 60, 'Still must pay full TFC!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(whG, 169, 98, 'Loss = −$1,400', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(whG, 169, 126, '$600 WORSE than operating!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  T(whG, 0, 180, 'Verdict: **Continue operating** in the short run (exit in LR if P stays below $22).', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 8. Alternative Firm Objectives ('alt')
  const altG = ibeconSteps(d.fg, 'ALTERNATIVE FIRM OBJECTIVES [HL]', [
    ['REV MAX', '**MR = 0** — maximises total revenue'],
    ['SALES MAX', '**AR = AC** — growth at normal profit'],
    ['SATISFICING', '**Herbert Simon**: "good enough" profit'],
    ['CSR', '**Corporate Social Responsibility** goals'],
  ], { w: 710, stroke: IBECON.accent });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('curves') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('lrac') - 0.05, { conf: 'macro', cast: { macro: { x: 235, y: 445, s: 1.0, mood: 'neutral' } } })
    .shot(at('rev') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('profit') - 0.05, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('shutdown') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('wheat') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('alt') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(srG, at('sr') + 0.06, end('sr') + 0.2, 780, 385);
  d.pop(curG, at('curves') + 0.06, end('curves') + 0.2, 780, 385);
  d.pop(lrG, at('lrac') + 0.06, end('lrac') + 0.2, 785, 385);
  d.pop(revG, at('rev') + 0.06, end('rev') + 0.2, 780, 385);
  d.pop(profG, at('profit') + 0.06, end('profit') + 0.2, 780, 380);
  d.pop(shutG, at('shutdown') + 0.06, end('shutdown') + 0.2, 780, 385);
  d.pop(whG, at('wheat') + 0.06, end('wheat') + 0.2, 780, 385);
  d.pop(altG, at('alt') + 0.06, end('alt') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('sr') && t <= end('sr') + 0.3) {
      op(mcMir, P(t, mid('sr', 0.45), 0.6, easeOut));
    }
    if (t >= at('curves') && t <= end('curves') + 0.3) {
      op(minDots, P(t, mid('curves', 0.52), 0.5, pop));
    }
    if (t >= at('rev') && t <= end('rev') + 0.3) {
      op(mrLn, P(t, mid('rev', 0.5), 0.5, easeOut));
    }
    if (t >= at('profit') && t <= end('profit') + 0.3) {
      profG.step(1 + 2.5 * P(t, at('profit') + 0.1, end('profit') - at('profit') - 0.6, linear));
    }
    if (t >= at('shutdown') && t <= end('shutdown') + 0.3) {
      // Slide P line from shut-down zone (c=9) up into continue-operating zone (c=19)
      const pSlide = P(t, mid('shutdown', 0.48), 1.0, ease);
      const yNow = sy(lerp(9, 19, pSlide));
      attr(pLine, 'y1', yNow); attr(pLine, 'y2', yNow);
      attr(pTag, 'y', yNow + 5);
    }
    if (t >= at('alt') && t <= end('alt') + 0.4) {
      altG.step(1 + 3.5 * P(t, at('alt') + 0.1, end('alt') - at('alt') - 0.6, linear));
    }
  };
});
