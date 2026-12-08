/* Scene 2: 4.2 Import Tariffs & HL Welfare Geometry.
   Showpiece: Animated Specific Import Tariff Diagram (P vs Q, horizontal S_world -> S_world + t)
   with sequential shaded Domestic PS Gain trapezoid, Government Tariff Revenue rectangle,
   Production Inefficiency DWL1 & Consumption Inefficiency DWL2 triangles, plus $400->$500 Steel Math! */
scene('tariffs', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('curve'); d.who('ms_menon'); d.who('elast'); d.who('devon'); d.who('macro');

  // Shared Showpiece Tariff Diagram across lines 'benchmark', 'shift', 'areas'
  const tarG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, tarG);
  const tarTitle = T(tarG, 0, -184, '4.2 FREE-TRADE BENCHMARK: SMALL OPEN ECONOMY', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinate frame for diagram:
  // Origin: x=-285, y=132 | Top: y=-132 | Right: x=265
  // S_dom: (-275, 132) to (25, -120) -> slope dy/dx = -252/300 = -0.84
  // At y=76 (P_w): x = -275 + (132-76)/0.84 = -208.3 -> Q1 = -208
  // At y=16 (P_w + t): x = -275 + (132-16)/0.84 = -136.9 -> Q3 = -137
  // D_dom: (-125, -120) to (175, 132) -> slope dy/dx = +0.84
  // At y=76 (P_w): x = -125 + (76+120)/0.84 = 108.3 -> Q2 = 108
  // At y=16 (P_w + t): x = -125 + (16+120)/0.84 = 36.9 -> Q4 = 37
  // Note: P_autarky intersection: -275 + (132-y)/0.84 = -125 + (y+120)/0.84 -> y=-57, x=-50

  // Shaded welfare areas (under lines)
  const shPS = E('polygon', { points: '-285,16 -137,16 -208,76 -285,76', fill: '#22C55E', opacity: 0.38 }, tarG);
  const shDWL1 = E('polygon', { points: '-208,76 -137,16 -137,76', fill: '#F59E0B', opacity: 0.55 }, tarG);
  const shRev = E('rect', { x: -137, y: 16, width: 174, height: 60, fill: '#38BDF8', opacity: 0.36 }, tarG);
  const shDWL2 = E('polygon', { points: '37,16 37,76 108,76', fill: '#EF4444', opacity: 0.52 }, tarG);

  // Axes
  E('line', { x1: -285, y1: 132, x2: 245, y2: 132, stroke: '#F8FAFC', 'stroke-width': 3 }, tarG);
  E('line', { x1: -285, y1: 132, x2: -285, y2: -134, stroke: '#F8FAFC', 'stroke-width': 3 }, tarG);
  T(tarG, -294, -120, 'Price ($)', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(tarG, 248, 156, 'Quantity', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // S_dom & D_dom
  E('line', { x1: -275, y1: 132, x2: 25, y2: -120, stroke: '#34D399', 'stroke-width': 4 }, tarG);
  T(tarG, 32, -116, 'S_dom', { size: 15, weight: 800, fill: '#34D399' });
  E('line', { x1: -125, y1: -120, x2: 175, y2: 132, stroke: '#F59E0B', 'stroke-width': 4 }, tarG);
  T(tarG, 178, 124, 'D_dom', { size: 15, weight: 800, fill: '#F59E0B' });

  // Horizontal S_world at y=76
  E('line', { x1: -285, y1: 76, x2: 220, y2: 76, stroke: '#38BDF8', 'stroke-width': 3.5 }, tarG);
  T(tarG, -294, 81, 'P_w', { size: 15, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(tarG, 226, 81, 'S_world', { size: 14.5, weight: 800, fill: '#38BDF8' });

  // Q1, Q2 drop lines
  E('line', { x1: -208, y1: 76, x2: -208, y2: 132, stroke: '#94A3B8', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, tarG);
  E('line', { x1: 108, y1: 76, x2: 108, y2: 132, stroke: '#94A3B8', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, tarG);
  T(tarG, -208, 152, 'Q₁', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(tarG, 108, 152, 'Q₂', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC' });

  // Free-trade imports bracket (shown in 'benchmark')
  const ftBr = G(tarG);
  E('line', { x1: -208, y1: 106, x2: 108, y2: 106, stroke: '#38BDF8', 'stroke-width': 3 }, ftBr);
  T(ftBr, -50, 99, 'Free-Trade Imports = Q₂ − Q₁', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Post-tariff shift group ('shift' & 'areas')
  const tShift = G(tarG);
  E('line', { x1: -285, y1: 16, x2: 220, y2: 16, stroke: '#FF6B6B', 'stroke-width': 3.8 }, tShift);
  T(tShift, -294, 21, 'P_w+t', { size: 14, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  T(tShift, 226, 21, 'S_w + t', { size: 14.5, weight: 800, fill: '#FF6B6B' });
  const tArr = arrow(tShift, 195, 70, 195, 22, { color: '#FF6B6B', width: 3.5, head: 10 });
  E('line', { x1: -137, y1: 16, x2: -137, y2: 132, stroke: '#FFE45C', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, tShift);
  E('line', { x1: 37, y1: 16, x2: 37, y2: 132, stroke: '#FFE45C', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, tShift);
  T(tShift, -137, 152, 'Q₃', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tShift, 37, 152, 'Q₄', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Area labels ('areas')
  const lblPS = T(tarG, -238, 51, 'PS Gain', { size: 12.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const lblD1 = T(tarG, -158, 69, 'DWL₁', { size: 11, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  const lblRev = T(tarG, -50, 51, 'Tariff Revenue', { size: 14.5, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  const lblD2 = T(tarG, 59, 69, 'DWL₂', { size: 11, weight: 800, anchor: 'middle', fill: '#FECACA' });

  // Bottom legend line
  const tarFoot = T(tarG, 0, 198, 'Price taker: horizontal **S_world** below autarky → imports bridge **Q₂ − Q₁**!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 4. Worked Example [HL]: Steel Tariff Math ('steelcalc')
  const calcG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, calcG);
  T(calcG, 0, -178, '[HL] STEEL TARIFF WORKED EXAMPLE ($400 → $500 / TONNE)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Given strip
  E('rect', { x: -328, y: -146, width: 656, height: 50, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2 }, calcG);
  T(calcG, 0, -115, 'P_w = $400 · t = $100 → $500   |   Q₁ = 20k → Q₃ = 40k   |   Q₄ = 80k ← Q₂ = 100k', { size: 14.8, weight: 800, anchor: 'middle', fill: '#E0F2FE', font: FB });

  const calcRows = [
    ['Post-Tariff Imports', 'Q₄ − Q₃ = 80,000 − 40,000 = **40,000 tonnes**', '#7DD3FC'],
    ['Govt Tariff Revenue', '40,000 × $100 = **$4,000,000 ($4 million)**', '#38BDF8'],
    ['Production DWL₁', '½ × (40,000 − 20,000) × $100 = **$1 million**', '#F59E0B'],
    ['Consumption DWL₂', '½ × (100,000 − 80,000) × $100 = **$1 million**', '#FF6B6B'],
    ['TOTAL DEADWEIGHT LOSS', '$1 million + $1 million = **$2 million**', '#FFE45C'],
  ].map(([hd, bd, col], i) => {
    const r = G(calcG); tr(r, 0, -54 + i * 62);
    E('rect', { x: -328, y: -24, width: 656, height: 50, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, r);
    T(r, -308, 7, hd, { size: 15.5, weight: 800, fill: col });
    T(r, -68, 7, bd, { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // 5. Accounting Check & Halved-Tariff Quadratic Rule ('steelcheck')
  const chkG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.emerald, 'stroke-width': 4 }, chkG);
  T(chkG, 0, -176, '[HL] CS LOSS = P + G + 2D  &  THE QUADRATIC DWL RULE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: Exact accounting check
  E('rect', { x: -330, y: -142, width: 660, height: 146, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.5 }, chkG);
  T(chkG, 0, -108, 'EXACT WELFARE ACCOUNTING CHECK (t = $100/tonne)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chkG, 0, -72, 'Domestic PS Gain (trapezoid) = ½ × (20k + 40k) × $100 = **$3 million**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(chkG, 0, -40, 'Consumer Surplus Loss = ½ × (100k + 80k) × $100 = **$9 million**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(chkG, 0, -8, '**$9m CS Loss**  =  **$3m** (PS Gain)  +  **$4m** (Govt Rev)  +  **$2m** (Total DWL)  ✓', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // Bottom box: Halving tariff cuts DWL to 1/4
  const quadBox = G(chkG);
  E('rect', { x: -330, y: 26, width: 660, height: 162, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, quadBox);
  T(quadBox, 0, 60, 'QUADRATIC RULE: HALVE THE TARIFF → CUT DWL TO ONE-QUARTER!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(quadBox, 0, 96, 'If t drops **$100 → $50/t** ($450): Q₃ = 30k, Q₄ = 90k', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });
  T(quadBox, 0, 128, 'DWL₁ = ½(10k)($50) = **$0.25m**  +  DWL₂ = ½(10k)($50) = **$0.25m** = **$0.5m**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(quadBox, 0, 162, 'Both triangle base AND height halve → **DWL ∝ t²** ($2m ÷ 4 = $0.5m)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C', font: FB });

  // 6. Four IB Stakeholders ('stakeholders')
  const stG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, stG);
  T(stG, 0, -176, 'TARIFF IMPACT ACROSS ALL FOUR IB STAKEHOLDERS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stCards = [
    [-168, -62, 'DOMESTIC PRODUCERS', 'WIN: Higher price (P_w + t)\nOutput Q₁ → Q₃ · PS +$3m · Jobs ↑', '#56D69B'],
    [168, -62, 'GOVERNMENT', 'WIN: Tariff revenue (Q₄ − Q₃) × t\n+$4m transfer from consumers', '#38BDF8'],
    [-168, 92, 'DOMESTIC CONSUMERS', 'LOSE MOST: Pay P_w + t, buy Q₄\nCS −$9m · Regressive burden!', '#FF6B6B'],
    [168, 92, 'FOREIGN EXPORTERS', 'LOSE: Import volume shrinks\n(Q₂ − Q₁) → (Q₄ − Q₃) · Revenue ↓', '#F59E0B'],
  ].map(([cx, cy, hd, bd, col]) => {
    const r = G(stG); tr(r, cx, cy);
    E('rect', { x: -158, y: -64, width: 316, height: 128, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, r);
    T(r, 0, -32, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(r, 0, 6 + k * 28, ln, { size: 14.3, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return r;
  });
  T(stG, 0, 192, 'Net domestic social welfare ALWAYS falls by **DWL₁ + DWL₂**!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });

  d.shot(0, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('shift') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('areas') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('steelcalc') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('steelcheck') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('stakeholders') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'neutral' } } });

  d.pop(tarG, at('benchmark') + 0.06, end('areas') + 0.2, 785, 385);
  d.pop(calcG, at('steelcalc') + 0.06, end('steelcalc') + 0.2, 780, 385);
  d.pop(chkG, at('steelcheck') + 0.06, end('steelcheck') + 0.2, 780, 385);
  d.pop(stG, at('stakeholders') + 0.06, end('stakeholders') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('benchmark') && t <= end('areas') + 0.3) {
      const inShift = t >= at('shift') - 0.05;
      const inAreas = t >= at('areas') - 0.05;
      op(ftBr, inShift ? 0 : P(t, mid('benchmark', 0.4), 0.4, easeOut));
      const pSh = inShift ? P(t, at('shift') + 0.15, 0.7, easeOut) : 0;
      op(tShift, pSh); tArr.set(pSh);
      const pPS = inAreas ? P(t, at('areas') + 0.15, 0.45, easeOut) : 0;
      const pRev = inAreas ? P(t, mid('areas', 0.32), 0.45, easeOut) : 0;
      const pD1 = inAreas ? P(t, mid('areas', 0.56), 0.45, easeOut) : 0;
      const pD2 = inAreas ? P(t, mid('areas', 0.76), 0.45, easeOut) : 0;
      op(shPS, pPS); op(lblPS, pPS);
      op(shRev, pRev); op(lblRev, pRev);
      op(shDWL1, pD1); op(lblD1, pD1);
      op(shDWL2, pD2); op(lblD2, pD2);
      if (inAreas) {
        setText(tarTitle, '[HL] TARIFF WELFARE AREAS: CS LOSS = P + G + 2D');
        setText(tarFoot, 'PS Gain + Govt Tariff Revenue + Production DWL₁ + Consumption DWL₂!');
      } else if (inShift) {
        setText(tarTitle, '4.2 SPECIFIC TARIFF: S_world → S_world + t');
        setText(tarFoot, 'Label left-to-right: Q₁ → Q₃ → Q₄ → Q₂ · Imports shrink to (Q₄ − Q₃)!');
      } else {
        setText(tarTitle, '4.2 FREE-TRADE BENCHMARK: SMALL OPEN ECONOMY');
        setText(tarFoot, 'Price taker: horizontal S_world below autarky → imports = Q₂ − Q₁');
      }
    }
    if (t >= at('steelcalc') && t <= end('steelcalc') + 0.3) {
      calcRows.forEach((r, i) => op(r, P(t, at('steelcalc') + 0.12 + i * 0.5, 0.35, easeOut)));
    }
    if (t >= at('steelcheck') && t <= end('steelcheck') + 0.3) {
      op(quadBox, P(t, mid('steelcheck', 0.45), 0.45, pop));
    }
    if (t >= at('stakeholders') && t <= end('stakeholders') + 0.35) {
      stCards.forEach((r, i) => op(r, P(t, at('stakeholders') + 0.15 + i * 0.45, 0.35, pop)));
    }
  };
});
