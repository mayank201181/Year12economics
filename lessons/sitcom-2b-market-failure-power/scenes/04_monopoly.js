/* Scene 4: 2.11 Perfect Competition vs Monopoly [HL].
   PC industry-to-firm LR adjustment -> PC LR double efficiency (P=MR=MC=min AC) ->
   Showpiece Analytic Monopoly Diagram (Cross MC=MR -> Up to D=AR -> Down to AC -> Abnormal Profit
   Box + DWL triangle, MC cutting exact min AC!) -> Biotech Monopoly Worked Example (Qm=25, Pm=$70,
   Profit=$850, DWL=$625) -> Natural Monopoly (P=MC loss vs P=AC fair-return) -> Schumpeter R&D. */
scene('monopoly', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro'); d.who('devon');

  // Exact analytic Monopoly cost curves (min AVC at q=20 c=24; min AC at q=25 c=35; MC=MR at q=20 c=24)
  const acM = q => 0.04 * q * q - 1.6 * q + 40 + 250 / q;
  const mcM = q => 0.12 * q * q - 3.2 * q + 40;
  const pathFn = (fn, q0, q1, step, sx, sy) => {
    const pts = [];
    for (let q = q0; q <= q1 + 0.01; q += step) pts.push([sx(q), sy(fn(q))]);
    return openPath(pts);
  };

  // 1. Perfect Competition Industry -> Firm LR Equilibrium ('pc' & 'pceff')
  const pcG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, pcG);
  const pcTitle = T(pcG, 0, -178, 'PERFECT COMPETITION: ENTRY TO LONG-RUN EQUILIBRIUM', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: Industry S1 -> S2
  E('rect', { x: -332, y: -146, width: 296, height: 274, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2 }, pcG);
  T(pcG, -184, -118, 'INDUSTRY (Price Setter)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -294, y1: 92, x2: -58, y2: 92, stroke: '#E2E8F0', 'stroke-width': 2.5 }, pcG);
  E('line', { x1: -294, y1: 92, x2: -294, y2: -94, stroke: '#E2E8F0', 'stroke-width': 2.5 }, pcG);
  E('line', { x1: -272, y1: -80, x2: -80, y2: 72, stroke: '#38BDF8', 'stroke-width': 3 }, pcG);
  E('line', { x1: -268, y1: 72, x2: -130, y2: -76, stroke: '#94A3B8', 'stroke-width': 2.8 }, pcG);
  T(pcG, -124, -74, 'S₁', { size: 14, weight: 800, fill: '#CBD5E1' });
  const s2Line = E('line', { x1: -214, y1: 82, x2: -76, y2: -66, stroke: '#34D399', 'stroke-width': 3.5 }, pcG);
  const s2Lbl = T(pcG, -70, -64, 'S₂', { size: 14.5, weight: 800, fill: '#56D69B' });
  T(pcG, -184, 114, 'Free entry shifts S₁ → S₂, P falls!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right panel: Firm LR P = MR = MC = min AC
  E('rect', { x: -16, y: -146, width: 348, height: 274, rx: 14, fill: 'rgba(52,211,153,0.08)', stroke: '#34D399', 'stroke-width': 2.5 }, pcG);
  T(pcG, 158, -118, 'FIRM LR: P = MR = MC = min AC', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const fx = q => 22 + q * 7.8, fy = c => 92 - c * 2.9;
  E('line', { x1: 22, y1: 92, x2: 312, y2: 92, stroke: '#E2E8F0', 'stroke-width': 2.5 }, pcG);
  E('line', { x1: 22, y1: 92, x2: 22, y2: -94, stroke: '#E2E8F0', 'stroke-width': 2.5 }, pcG);
  E('path', { d: pathFn(acM, 9, 34, 1, fx, fy), fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.2 }, pcG);
  T(pcG, fx(34) + 4, fy(acM(34)), 'AC', { size: 13.5, weight: 800, fill: '#7DD3FC' });
  E('path', { d: pathFn(mcM, 8, 32, 1, fx, fy), fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.5 }, pcG);
  T(pcG, fx(32) - 4, fy(mcM(32)) - 8, 'MC', { size: 13.5, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  // Horizontal P = MR = min AC = 35
  E('line', { x1: 22, y1: fy(35), x2: 306, y2: fy(35), stroke: '#FFE45C', 'stroke-width': 3.4 }, pcG);
  T(pcG, 308, fy(35) - 8, 'P=D=AR=MR', { size: 12.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('line', { x1: fx(25), y1: fy(35), x2: fx(25), y2: 92, stroke: '#FFE45C', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, pcG);
  const pcDot = E('circle', { cx: fx(25), cy: fy(35), r: 7, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, pcG);
  T(pcG, fx(25), 112, 'Q*', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const effBar = G(pcG);
  E('rect', { x: -332, y: 144, width: 664, height: 62, rx: 12, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2.5 }, effBar);
  T(effBar, 0, 182, '✓ **Allocative** (P = MC)  +  ✓ **Productive** (min AC)  +  **Normal Profit**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece: Analytic Monopoly Diagram ('mondef' & 'mondwl')
  const monG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, monG);
  const monTitle = T(monG, 0, -182, 'MONOPOLY: CROSS, UP, DOWN, BOX [HL]', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Exact coords: q in [0, 44] -> mx = -282 + q * 7.2; $ in [0, 92] -> my = 128 - p * 2.7
  const mx = q => -282 + q * 7.2, my = p => 128 - p * 2.7;
  E('line', { x1: -282, y1: 128, x2: 36, y2: 128, stroke: '#F8FAFC', 'stroke-width': 3 }, monG);
  E('line', { x1: -282, y1: 128, x2: -282, y2: -124, stroke: '#F8FAFC', 'stroke-width': 3 }, monG);
  T(monG, 32, 154, 'Quantity (Q)', { size: 15, weight: 800, anchor: 'end', fill: '#CBD5E1', font: FB });
  const ylM = G(monG); tr(ylM, -330, 0, 1, -90);
  T(ylM, 0, 0, 'Price, Costs, Rev ($)', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Shaded Abnormal Profit Box: q from 0 to 20, p from Cm=36.5 to Pm=56
  const profBox = G(monG);
  E('rect', { x: mx(0), y: my(56), width: mx(20) - mx(0), height: my(36.5) - my(56), fill: '#34D399', 'fill-opacity': 0.35, stroke: '#56D69B', 'stroke-width': 2 }, profBox);
  T(profBox, mx(10), (my(56) + my(36.5)) / 2 + 5, 'Abnormal Profit', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Shaded DWL Triangle: (20,56), (20,24), (27.75,43.6)
  const monDwl = G(monG);
  E('polygon', { points: `${mx(20)},${my(56)} ${mx(20)},${my(24)} ${mx(27.75)},${my(43.6)}`, fill: '#F59E0B', 'fill-opacity': 0.78, stroke: '#FFE45C', 'stroke-width': 2 }, monDwl);
  T(monDwl, mx(23.1), my(41), 'DWL', { size: 12.5, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Curves: D=88-1.6q, MR=88-3.2q, AC=acM, MC=mcM
  E('line', { x1: mx(0), y1: my(88), x2: mx(44), y2: my(17.6), stroke: '#38BDF8', 'stroke-width': 3.5 }, monG);
  T(monG, mx(43), my(12), 'D=AR', { size: 13.5, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  E('line', { x1: mx(0), y1: my(88), x2: mx(27.5), y2: my(0), stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, monG);
  T(monG, mx(28.5), my(6), 'MR', { size: 13.5, weight: 800, fill: '#C4B5FD' });
  E('path', { d: pathFn(acM, 7.5, 35, 1, mx, my), fill: 'none', stroke: '#34D399', 'stroke-width': 3.4 }, monG);
  T(monG, mx(35) + 4, my(acM(35)) + 4, 'AC', { size: 14, weight: 800, fill: '#56D69B' });
  E('path', { d: pathFn(mcM, 6, 33, 1, mx, my), fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.8 }, monG);
  T(monG, mx(33) + 4, my(mcM(33)), 'MC', { size: 14, weight: 800, fill: '#FCA5A5' });

  // Dashed guides for Qm=20, Qpc=27.75, Pm=56, Cm=36.5
  E('line', { x1: mx(20), y1: my(56), x2: mx(20), y2: 128, stroke: '#FFE45C', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, monG);
  E('line', { x1: mx(27.75), y1: my(43.6), x2: mx(27.75), y2: 128, stroke: '#F59E0B', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, monDwl);
  E('circle', { cx: mx(20), cy: my(24), r: 6, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 1.8 }, monG);
  E('circle', { cx: mx(25), cy: my(35), r: 5, fill: '#56D69B' }, monG);
  const upMon = arrow(monG, mx(20), my(26), mx(20), my(53), { color: '#FFE45C', width: 3.5, head: 11 });
  E('circle', { cx: mx(20), cy: my(56), r: 6.5, fill: '#FFE45C' }, monG);
  E('circle', { cx: mx(20), cy: my(36.5), r: 5.5, fill: '#34D399' }, monG);
  T(monG, mx(20), 146, 'Qₘ', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(monDwl, mx(27.75), 146, 'Qₚc', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(monG, -288, my(56) + 5, 'Pₘ', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(monG, -288, my(36.5) + 5, 'Cₘ', { size: 14.5, weight: 800, anchor: 'end', fill: '#56D69B' });

  // Right card for 'mondef' vs 'mondwl'
  const monSteps = G(monG);
  E('rect', { x: 52, y: -136, width: 282, height: 294, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, monSteps);
  T(monSteps, 193, -104, 'CROSS · UP · DOWN · BOX', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(monSteps, 193, -64, '1. CROSS MC = MR → find Qₘ', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(monSteps, 193, -24, '2. GO UP to D = AR → find Pₘ', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(monSteps, 193, 16, '3. READ DOWN to AC → cost Cₘ', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(monSteps, 193, 56, '4. SHADE BOX (Pₘ − Cₘ) × Qₘ', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(monSteps, 193, 106, 'High barriers keep abnormal', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(monSteps, 193, 128, 'profit persistent in the long run!', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const dwlInfo = G(monG);
  E('rect', { x: 52, y: -136, width: 282, height: 294, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F59E0B', 'stroke-width': 2.5 }, dwlInfo);
  T(dwlInfo, 193, -102, 'MONOPOLY WELFARE LOSS', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(dwlInfo, 193, -60, '✗ Allocative Efficiency: Pₘ > MC', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(dwlInfo, 193, -24, '✗ Productive Efficiency: Qₘ < min AC', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(dwlInfo, 193, 12, '✗ X-Inefficiency: slack cost control', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: 68, y: 42, width: 250, height: 92, rx: 10, fill: 'rgba(245,158,11,0.18)', stroke: '#F59E0B', 'stroke-width': 2 }, dwlInfo);
  T(dwlInfo, 193, 74, 'Output restricted: Qₘ < Qₚc', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(dwlInfo, 193, 102, 'Creates shaded DWL triangle!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Biotech Monopoly Worked Example ('biotech' & 'biodwl')
  const bioG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, bioG);
  const bioTitle = T(bioG, 0, -182, 'WORKED EXAMPLE: BIOTECH MONOPOLY PROFIT [HL]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Q in [0, 60] -> bx = -282 + q * 4.8; P in [0, 125] -> by = 126 - p * 1.92
  const bx = q => -282 + q * 4.8, by = p => 126 - p * 1.92;
  E('line', { x1: -282, y1: 126, x2: 18, y2: 126, stroke: '#F8FAFC', 'stroke-width': 3 }, bioG);
  E('line', { x1: -282, y1: 126, x2: -282, y2: -124, stroke: '#F8FAFC', 'stroke-width': 3 }, bioG);
  // Profit box: (0..25), (36..70)
  E('rect', { x: bx(0), y: by(70), width: bx(25) - bx(0), height: by(36) - by(70), fill: '#34D399', 'fill-opacity': 0.34, stroke: '#56D69B', 'stroke-width': 2 }, bioG);
  T(bioG, bx(12.5), (by(70) + by(36)) / 2 + 5, 'π = $850', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // DWL triangle: (25,70), (25,20), (50,20)
  const bioDwlTri = G(bioG);
  E('polygon', { points: `${bx(25)},${by(70)} ${bx(25)},${by(20)} ${bx(50)},${by(20)}`, fill: '#F59E0B', 'fill-opacity': 0.78, stroke: '#FFE45C', 'stroke-width': 2 }, bioDwlTri);
  T(bioDwlTri, bx(33), by(34), 'DWL\n$625', { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Curves: D=120-2Q, MR=120-4Q, MC=20
  E('line', { x1: bx(0), y1: by(120), x2: bx(60), y2: by(0), stroke: '#38BDF8', 'stroke-width': 3.5 }, bioG);
  T(bioG, bx(58), by(12), 'D', { size: 14, weight: 800, fill: '#7DD3FC' });
  E('line', { x1: bx(0), y1: by(120), x2: bx(30), y2: by(0), stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, bioG);
  T(bioG, bx(32), by(6), 'MR', { size: 13.5, weight: 800, fill: '#C4B5FD' });
  E('line', { x1: bx(0), y1: by(20), x2: bx(58), y2: by(20), stroke: '#FF6B6B', 'stroke-width': 3.6 }, bioG);
  T(bioG, bx(58), by(24), 'MC=$20', { size: 13, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  E('line', { x1: bx(25), y1: by(70), x2: bx(25), y2: 126, stroke: '#FFE45C', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, bioG);
  T(bioG, bx(25), 146, '25', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bioDwlTri, bx(50), 146, '50', { size: 14, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(bioG, -288, by(70) + 5, '$70', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(bioG, -288, by(36) + 5, '$36', { size: 13.5, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(bioG, -288, by(20) + 5, '$20', { size: 13.5, weight: 800, anchor: 'end', fill: '#FCA5A5' });

  // Right calculation box
  const bioCalc = G(bioG);
  E('rect', { x: 34, y: -136, width: 300, height: 294, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bioCalc);
  T(bioCalc, 184, -104, 'P = 120 − 2Q  |  MR = 120 − 4Q', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(bioCalc, 184, -76, 'MC = $20  |  TFC = $400', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(bioCalc, 184, -36, '1) MC=MR: 20 = 120−4Q → Qₘ = 25', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bioCalc, 184, -4, '2) Up to D: Pₘ = 120−50 = $70', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(bioCalc, 184, 28, '3) TR = $1,750  ·  TC = $900 (AC=$36)', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(bioCalc, 184, 62, 'Abnormal Profit = $850', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bioDwlBox = G(bioCalc);
  E('rect', { x: 48, y: 86, width: 272, height: 58, rx: 10, fill: 'rgba(245,158,11,0.2)', stroke: '#F59E0B', 'stroke-width': 2 }, bioDwlBox);
  T(bioDwlBox, 184, 112, 'Competitive P=MC → Qₚc = 50', { size: 14, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(bioDwlBox, 184, 134, 'DWL = ½ × ($70−$20) × 25 = $625', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Natural Monopoly ('natural')
  const natG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, natG);
  T(natG, 0, -174, 'NATURAL MONOPOLY & REGULATION TRADE-OFF [HL]', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Diagram left: falling LRAC across D, flat MC below LRAC
  E('line', { x1: -285, y1: 120, x2: 18, y2: 120, stroke: '#F8FAFC', 'stroke-width': 3 }, natG);
  E('line', { x1: -285, y1: 120, x2: -285, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3 }, natG);
  // D: (-285,-105) to (-15,111) slope +0.8 -> at x=-85: y=55 (MC=55), at x=-120: y=27 (LRAC)
  // Loss box at P=MC (x=-85): LRAC at -85 is y=16, MC is y=55 -> loss rect (-285.. -85, y=16..55)
  E('rect', { x: -285, y: 16, width: 200, height: 39, fill: '#EF4444', 'fill-opacity': 0.35, stroke: '#FF6B6B', 'stroke-width': 2 }, natG);
  T(natG, -200, 40, 'Loss → Subsidy', { size: 13, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: -285, y1: -105, x2: -5, y2: 119, stroke: '#38BDF8', 'stroke-width': 3.5 }, natG);
  T(natG, -10, 98, 'D=AR', { size: 13.5, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  E('path', { d: 'M-260,-98 Q-215,-4 -120,27 Q-50,42 12,48', fill: 'none', stroke: '#34D399', 'stroke-width': 4 }, natG);
  T(natG, 14, 42, 'LRAC', { size: 14, weight: 800, anchor: 'end', fill: '#56D69B' });
  E('line', { x1: -285, y1: 55, x2: 14, y2: 55, stroke: '#FF6B6B', 'stroke-width': 3.5 }, natG);
  T(natG, 14, 74, 'MC', { size: 14, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  E('circle', { cx: -120, cy: 27, r: 6.5, fill: '#FFE45C' }, natG);
  E('circle', { cx: -85, cy: 55, r: 6.5, fill: '#FF6B6B' }, natG);
  E('line', { x1: -120, y1: 27, x2: -120, y2: 120, stroke: '#FFE45C', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, natG);
  E('line', { x1: -85, y1: 55, x2: -85, y2: 120, stroke: '#FF6B6B', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, natG);
  T(natG, -124, 142, 'Q(AC)', { size: 13, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(natG, -81, 142, 'Q(MC)', { size: 13, weight: 800, anchor: 'start', fill: '#FCA5A5' });

  // Right notes
  E('rect', { x: 34, y: -126, width: 300, height: 276, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#A78BFA', 'stroke-width': 2.5 }, natG);
  T(natG, 184, -94, 'GRIDS & UTILITIES', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(natG, 184, -64, 'Water mains · SP Group (EMA)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(natG, 184, -40, 'UK Ofgem: 1 grid beats duplicates!', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(natG, 184, 0, 'P = MC (Allocative):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(natG, 184, 24, 'MC < LRAC → Permanent loss!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(natG, 184, 46, '(Requires taxpayer subsidy)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(natG, 184, 88, 'P = AC (Fair-Return):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(natG, 184, 114, 'Normal profit · No subsidy needed!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Schumpeter's Dynamic Efficiency ('schump')
  const schG = ibeconCard(d.fg,
    '**SCHUMPETER’S DYNAMIC EFFICIENCY (MONOPOLY EVALUATION):**\n• Persistent **abnormal profits** can finance costly, risky long-run **R&D and innovation** (pharmaceuticals, semiconductor lithography)\n• Atomistic perfectly competitive firms earning only normal profit could never fund multi-billion-dollar breakthroughs!',
    { w: 700, size: 23.5, tab: 'DYNAMIC EFFICIENCY [HL]', tabCol: '#047857', stroke: IBECON.accent, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pceff') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('mondef') - 0.05, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('mondwl') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('biotech') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('biodwl') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('natural') - 0.05, { conf: 'macro', cast: { macro: { x: 235, y: 445, s: 1.0, mood: 'neutral' } } })
    .shot(at('schump') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(pcG, at('pc') + 0.06, end('pceff') + 0.2, 780, 385);
  d.pop(monG, at('mondef') + 0.06, end('mondwl') + 0.2, 780, 385);
  d.pop(bioG, at('biotech') + 0.06, end('biodwl') + 0.2, 780, 385);
  d.pop(natG, at('natural') + 0.06, end('natural') + 0.2, 785, 385);
  d.pop(schG, at('schump') + 0.06, end('schump') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('pc') && t <= end('pceff') + 0.3) {
      const inEff = t >= at('pceff') - 0.05;
      setText(pcTitle, inEff ? 'PERFECT COMPETITION LR: ALLOCATIVE + PRODUCTIVE EFFICIENCY' : 'PERFECT COMPETITION: ENTRY TO LONG-RUN EQUILIBRIUM');
      op(s2Line, P(t, mid('pc', 0.45), 0.7, easeOut));
      op(s2Lbl, P(t, mid('pc', 0.45), 0.7, easeOut));
      op(effBar, inEff ? P(t, at('pceff') + 0.1, 0.5, pop) : 0.25);
      tr(pcDot, 0, 0, inEff ? 1 + 0.12 * wave(t, 1.2) : 1);
    }
    if (t >= at('mondef') && t <= end('mondwl') + 0.3) {
      const inDwl = t >= at('mondwl') - 0.05;
      setText(monTitle, inDwl ? 'MONOPOLY: WELFARE LOSS & INEFFICIENCY [HL]' : 'MONOPOLY: CROSS, UP, DOWN, BOX [HL]');
      op(monSteps, inDwl ? 0 : 1);
      op(dwlInfo, inDwl ? 1 : 0);
      upMon.set(P(t, mid('mondef', 0.4), 0.8, easeOut));
      op(profBox, P(t, mid('mondef', 0.65), 0.6, easeOut));
      op(monDwl, inDwl ? P(t, at('mondwl') + 0.15, 0.6, easeOut) : 0);
    }
    if (t >= at('biotech') && t <= end('biodwl') + 0.3) {
      const inBdwl = t >= at('biodwl') - 0.05;
      setText(bioTitle, inBdwl ? 'BIOTECH MONOPOLY: DEADWEIGHT LOSS = $625 [HL]' : 'WORKED EXAMPLE: BIOTECH MONOPOLY PROFIT [HL]');
      op(bioDwlTri, inBdwl ? P(t, at('biodwl') + 0.15, 0.6, easeOut) : 0);
      op(bioDwlBox, inBdwl ? P(t, at('biodwl') + 0.25, 0.5, pop) : 0);
    }
  };
});
