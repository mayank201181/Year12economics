/* Scene 1: 2.8 Externalities & welfare loss (SL).
   Allocative efficiency MSB=MSC -> Coal power $60+$25=$85 discovery -> 4-Quadrant Externality
   Diagram Grid (all 4 types with DWL arrowheads pointing to Q*) -> Axis & Arrowhead rule ->
   Worked Example 1 (Coal Qm=40, Q*=30, DWL=$100) + animated $20 Pigouvian tax & Singapore Carbon Tax ->
   Worked Example 2 (Flu vaccine merit good Qm=40k, Q*=60k, DWL=$200k, $20 subsidy) -> Policy evaluation. */
scene('extern', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  // 1. Allocative Efficiency vs Market Failure ('define')
  const defG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, defG);
  T(defG, 0, -166, '2.8 MARKET FAILURE & ALLOCATIVE EFFICIENCY (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -126, width: 630, height: 112, rx: 16, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 3 }, defG);
  T(defG, 0, -82, 'ALLOCATIVE EFFICIENCY (SOCIAL OPTIMUM)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(defG, 0, -38, 'MSB  =  MSC', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: 12, width: 630, height: 140, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 3 }, defG);
  T(defG, 0, 50, 'MARKET FAILURE  (MSB ≠ MSC)', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(defG, 0, 88, 'Free market allocates resources where **MPB = MPC**,', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(defG, 0, 122, 'missing the social optimum **Q∗** → **Deadweight Welfare Loss**!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(defG, 0, 188, 'Community surplus is maximised ONLY where MSB = MSC.', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Coal Power Discovery Balance ('coal')
  const coalG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, coalG);
  T(coalG, 0, -168, 'EXTERNALITY = UNPRICED SPILLOVER ON A THIRD PARTY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coalG, 0, -134, 'Coal-Fired Power Station · Last Megawatt-Hour (MWh)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bars: Social Benefit $60 vs Social Cost $60+$25=$85
  T(coalG, -210, -84, 'Consumer Benefit (MPB = MSB)', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: -310, y: -66, width: 200, height: 150, rx: 12, fill: 'rgba(15,23,42,0.75)', stroke: '#334155', 'stroke-width': 2 }, coalG);
  const bBen = E('rect', { x: -275, y: -22, width: 130, height: 106, rx: 8, fill: '#38BDF8' }, coalG);
  T(coalG, -210, 40, '$60', { size: 32, weight: 800, anchor: 'middle', fill: '#0F172A' });

  T(coalG, 65, -84, 'True Social Cost (MSC = MPC + MEC)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -65, y: -66, width: 260, height: 150, rx: 12, fill: 'rgba(15,23,42,0.75)', stroke: '#334155', 'stroke-width': 2 }, coalG);
  E('rect', { x: -10, y: -22, width: 150, height: 106, rx: 8, fill: '#64748B' }, coalG);
  T(coalG, 65, 40, 'MPC $60', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const bExt = G(coalG);
  E('rect', { x: -10, y: -64, width: 150, height: 42, rx: 8, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 2.5 }, bExt);
  T(bExt, 65, -36, '+ MEC $25', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const lossBox = G(coalG);
  E('rect', { x: -310, y: 106, width: 620, height: 78, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 3 }, lossBox);
  T(lossBox, 0, 140, 'Total Social Cost **$60 + $25 = $85**  vs  Benefit **$60**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(lossBox, 0, 170, 'Net Social Loss = **−$25**/MWh → Cutting output raises welfare!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 3. Showpiece: 4-Quadrant Externality Diagram Grid ('four')
  const fourG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, fourG);
  T(fourG, 0, -186, 'ALL FOUR EXTERNALITY DIAGRAMS (SL)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeQuad = (qx, qy, title, sub, col, kind) => {
    const q = G(fourG); tr(q, qx, qy);
    const box = E('rect', { x: -162, y: -88, width: 324, height: 176, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: col, 'stroke-width': 2.5 }, q);
    T(q, 0, -63, title, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(q, 0, -44, sub, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    // Mini axes: origin ox=-134, oy=64; u in [0,130], v in [0,95]
    const ox = -134, oy = 64;
    const X = u => ox + u, Y = v => oy - v;
    E('line', { x1: ox, y1: oy, x2: ox + 132, y2: oy, stroke: '#94A3B8', 'stroke-width': 2 }, q);
    E('line', { x1: ox, y1: oy, x2: ox, y2: oy - 96, stroke: '#94A3B8', 'stroke-width': 2 }, q);
    if (kind === 'np') {
      // D: 90-0.65u; MPC: 8+0.65u; MSC: 34+0.65u. Q*=43.1(62), Qm=63.1(49), MSC@Qm=75
      E('polygon', { points: `${X(43.1)},${Y(62)} ${X(63.1)},${Y(75)} ${X(63.1)},${Y(49)}`, fill: '#F59E0B', 'fill-opacity': 0.8 }, q);
      E('line', { x1: X(8), y1: Y(84.8), x2: X(118), y2: Y(13.3), stroke: '#38BDF8', 'stroke-width': 2.5 }, q);
      E('line', { x1: X(10), y1: Y(14.5), x2: X(112), y2: Y(80.8), stroke: '#94A3B8', 'stroke-width': 2.3 }, q);
      E('line', { x1: X(10), y1: Y(40.5), x2: X(84), y2: Y(88.6), stroke: '#FF6B6B', 'stroke-width': 2.8 }, q);
      T(q, X(43), oy + 15, 'Q*', { size: 12, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      T(q, X(66), oy + 15, 'Qₘ', { size: 12, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
      T(q, 80, -8, 'MSC > MPC', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
      T(q, 80, 16, 'Overproduction', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
      T(q, 80, 38, 'Qₘ > Q* (DWL ←)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
      T(q, 80, 62, 'Coal, river smog', { size: 12.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    } else if (kind === 'nc') {
      // MPB: 90-0.65u; MSB: 64-0.65u; S: 8+0.65u. Q*=43.1(36), Qm=63.1(49), MSB@Qm=23
      E('polygon', { points: `${X(43.1)},${Y(36)} ${X(63.1)},${Y(49)} ${X(63.1)},${Y(23)}`, fill: '#F59E0B', 'fill-opacity': 0.8 }, q);
      E('line', { x1: X(10), y1: Y(14.5), x2: X(112), y2: Y(80.8), stroke: '#94A3B8', 'stroke-width': 2.5 }, q);
      E('line', { x1: X(8), y1: Y(84.8), x2: X(118), y2: Y(13.3), stroke: '#38BDF8', 'stroke-width': 2.3 }, q);
      E('line', { x1: X(8), y1: Y(58.8), x2: X(88), y2: Y(6.8), stroke: '#FF6B6B', 'stroke-width': 2.8 }, q);
      T(q, X(43), oy + 15, 'Q*', { size: 12, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      T(q, X(66), oy + 15, 'Qₘ', { size: 12, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
      T(q, 80, -8, 'MPB > MSB', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
      T(q, 80, 16, 'Overconsumption', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
      T(q, 80, 38, 'Qₘ > Q* (DWL ←)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
      T(q, 80, 62, 'Demerit: cigarettes', { size: 12.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    } else if (kind === 'pp') {
      // D: 90-0.65u; MPC: 34+0.65u; MSC: 8+0.65u. Qm=43.1(62), Q*=63.1(49), MSC@Qm=36
      E('polygon', { points: `${X(63.1)},${Y(49)} ${X(43.1)},${Y(62)} ${X(43.1)},${Y(36)}`, fill: '#34D399', 'fill-opacity': 0.8 }, q);
      E('line', { x1: X(8), y1: Y(84.8), x2: X(118), y2: Y(13.3), stroke: '#38BDF8', 'stroke-width': 2.5 }, q);
      E('line', { x1: X(10), y1: Y(40.5), x2: X(84), y2: Y(88.6), stroke: '#94A3B8', 'stroke-width': 2.3 }, q);
      E('line', { x1: X(10), y1: Y(14.5), x2: X(112), y2: Y(80.8), stroke: '#34D399', 'stroke-width': 2.8 }, q);
      T(q, X(42), oy + 15, 'Qₘ', { size: 12, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
      T(q, X(65), oy + 15, 'Q*', { size: 12, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      T(q, 80, -8, 'MPC > MSC', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
      T(q, 80, 16, 'Underproduction', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
      T(q, 80, 38, 'Qₘ < Q* (DWL →)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
      T(q, 80, 62, 'Clean-tech R&D', { size: 12.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    } else {
      // MPB: 64-0.65u; MSB: 90-0.65u; S: 8+0.65u. Qm=43.1(36), Q*=63.1(49), MSB@Qm=62
      E('polygon', { points: `${X(63.1)},${Y(49)} ${X(43.1)},${Y(62)} ${X(43.1)},${Y(36)}`, fill: '#34D399', 'fill-opacity': 0.8 }, q);
      E('line', { x1: X(10), y1: Y(14.5), x2: X(112), y2: Y(80.8), stroke: '#94A3B8', 'stroke-width': 2.5 }, q);
      E('line', { x1: X(8), y1: Y(58.8), x2: X(88), y2: Y(6.8), stroke: '#38BDF8', 'stroke-width': 2.3 }, q);
      E('line', { x1: X(8), y1: Y(84.8), x2: X(118), y2: Y(13.3), stroke: '#34D399', 'stroke-width': 2.8 }, q);
      T(q, X(42), oy + 15, 'Qₘ', { size: 12, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
      T(q, X(65), oy + 15, 'Q*', { size: 12, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      T(q, 80, -8, 'MSB > MPB', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
      T(q, 80, 16, 'Underconsumption', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
      T(q, 80, 38, 'Qₘ < Q* (DWL →)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
      T(q, 80, 62, 'Merit: vaccines', { size: 12.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    }
    q.box = box;
    return q;
  };
  const q1 = makeQuad(-170, -72, '1. NEGATIVE PRODUCTION', 'External cost (MEC)', '#FF6B6B', 'np');
  const q2 = makeQuad(170, -72, '2. NEGATIVE CONSUMPTION', 'Demerit goods', '#FB923C', 'nc');
  const q3 = makeQuad(-170, 118, '3. POSITIVE PRODUCTION', 'External production benefit', '#38BDF8', 'pp');
  const q4 = makeQuad(170, 118, '4. POSITIVE CONSUMPTION', 'Merit goods', '#34D399', 'pc');

  // 4. Axis & Arrowhead Geometry Rule ('triangle')
  const triG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, triG);
  T(triG, 0, -176, 'THE ARROWHEAD RULE & EXACT AXIS LABELS', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Clean big Negative Prod diagram (origin -245, 130)
  E('line', { x1: -245, y1: 130, x2: 35, y2: 130, stroke: '#F8FAFC', 'stroke-width': 3.5 }, triG);
  E('line', { x1: -245, y1: 130, x2: -245, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3.5 }, triG);
  T(triG, -105, 178, 'Quantity (Q)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const ylTri = G(triG); tr(ylTri, -310, 6, 1, -90);
  T(ylTri, 0, 0, 'Price, Costs & Benefits ($)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Curves: Q*=(-135, -16), Qm=(-80, 22), MSC@Qm=(-80, -54)
  E('polygon', { points: '-135,-16 -80,-54 -80,22', fill: '#F59E0B', 'fill-opacity': 0.78, stroke: '#FFE45C', 'stroke-width': 2.5 }, triG);
  E('line', { x1: -225, y1: -78, x2: 12, y2: 86, stroke: '#38BDF8', 'stroke-width': 3.8 }, triG);
  T(triG, 18, 108, 'D=MPB=MSB', { size: 14, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  E('line', { x1: -215, y1: 115, x2: 0, y2: -34, stroke: '#94A3B8', 'stroke-width': 3.2 }, triG);
  T(triG, 18, -28, 'S=MPC', { size: 14.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  E('line', { x1: -215, y1: 39, x2: -25, y2: -92, stroke: '#FF6B6B', 'stroke-width': 4 }, triG);
  T(triG, -14, -92, 'MSC', { size: 15, weight: 800, fill: '#FCA5A5' });
  E('line', { x1: -135, y1: -16, x2: -135, y2: 130, stroke: '#FFE45C', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, triG);
  E('line', { x1: -80, y1: 22, x2: -80, y2: 130, stroke: '#94A3B8', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, triG);
  E('circle', { cx: -135, cy: -16, r: 6.5, fill: '#FFE45C' }, triG);
  E('circle', { cx: -80, cy: 22, r: 5.5, fill: '#CBD5E1' }, triG);
  T(triG, -135, 152, 'Q*', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(triG, -80, 152, 'Qₘ', { size: 16.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const tipArr = arrow(triG, -42, -16, -124, -16, { color: '#FFE45C', width: 4, head: 13 });

  // Right rule box
  E('rect', { x: 52, y: -124, width: 278, height: 276, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#34D399', 'stroke-width': 2.5 }, triG);
  T(triG, 191, -92, '3-STEP CHECKLIST', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(triG, 191, -56, '1. Vertical axis: Price, Costs &', { size: 13.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(triG, 191, -36, 'Benefits ($) — NEVER just Price!', { size: 13.8, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const badPr = T(triG, 191, 2, 'Just "Price"', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const prStrike = strike(triG, 125, -4, 257, '#EF4444');
  T(triG, 191, 44, '2. Flat vertical base at Qₘ', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(triG, 191, 66, '(between private & social curves)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(triG, 191, 104, '3. Sharp tip ALWAYS aims at Q*', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(triG, 191, 128, 'Neg: points ←  |  Pos: points →', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Worked Example 1 + Animated Pigouvian Tax ('taxmath' & 'pigou')
  const coalEx = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, coalEx);
  const exTitle = T(coalEx, 0, -182, 'WORKED EXAMPLE: COAL NEGATIVE PRODUCTION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Exact graph: Q in [0, 60] -> x = -280 + Q * 4.4; P in [0, 100] -> y = 128 - P * 2.3
  const cx1 = q => -280 + q * 4.4, cy1 = p => 128 - p * 2.3;
  E('line', { x1: -280, y1: 128, x2: 10, y2: 128, stroke: '#F8FAFC', 'stroke-width': 3 }, coalEx);
  E('line', { x1: -280, y1: 128, x2: -280, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3 }, coalEx);
  T(coalEx, -135, 166, 'Quantity (MWh)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const ylC1 = G(coalEx); tr(ylC1, -334, 4, 1, -90);
  T(ylC1, 0, 0, 'Price, Costs, Benefits ($)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // D: P = 100 - Q (0->100, 60->40)
  E('line', { x1: cx1(0), y1: cy1(100), x2: cx1(60), y2: cy1(40), stroke: '#38BDF8', 'stroke-width': 3.5 }, coalEx);
  T(coalEx, cx1(58), cy1(32), 'MPB=MSB', { size: 13, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  // MSC: P = 40 + Q (0->40, 55->95)
  E('line', { x1: cx1(0), y1: cy1(40), x2: cx1(55), y2: cy1(95), stroke: '#FF6B6B', 'stroke-width': 3.8 }, coalEx);
  T(coalEx, cx1(55), cy1(98), 'MSC', { size: 14, weight: 800, fill: '#FCA5A5' });
  // MPC (shifts up during 'pigou'!): P = 20 + Q
  const mpcLine = E('line', { x1: cx1(0), y1: cy1(20), x2: cx1(58), y2: cy1(78), stroke: '#94A3B8', 'stroke-width': 3.4 }, coalEx);
  const mpcLbl = T(coalEx, cx1(58), cy1(74), 'MPC', { size: 13.5, weight: 800, fill: '#CBD5E1' });
  // DWL triangle: (30,70), (40,80), (40,60)
  const dwl1 = E('polygon', { points: `${cx1(30)},${cy1(70)} ${cx1(40)},${cy1(80)} ${cx1(40)},${cy1(60)}`, fill: '#F59E0B', 'fill-opacity': 0.8, stroke: '#FFE45C', 'stroke-width': 2 }, coalEx);
  // Guides
  E('line', { x1: cx1(30), y1: cy1(70), x2: cx1(30), y2: 128, stroke: '#FFE45C', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, coalEx);
  E('line', { x1: -280, y1: cy1(70), x2: cx1(30), y2: cy1(70), stroke: '#FFE45C', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, coalEx);
  E('line', { x1: cx1(40), y1: cy1(60), x2: cx1(40), y2: 128, stroke: '#94A3B8', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, coalEx);
  E('line', { x1: -280, y1: cy1(60), x2: cx1(40), y2: cy1(60), stroke: '#94A3B8', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, coalEx);
  T(coalEx, cx1(30), 146, '30', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coalEx, cx1(40), 146, '40', { size: 14, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(coalEx, -286, cy1(70) + 5, '$70', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(coalEx, -286, cy1(60) + 5, '$60', { size: 13.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });

  // Right card for 'taxmath'
  const mathBox = G(coalEx);
  E('rect', { x: 26, y: -136, width: 306, height: 294, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, mathBox);
  T(mathBox, 179, -104, 'LINEAR EQUATIONS', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mathBox, 179, -74, 'MPB = 100 − Q  |  MPC = 20 + Q', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(mathBox, 179, -50, 'MEC = $20  →  MSC = 40 + Q', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(mathBox, 179, -12, 'Market: 20+Q = 100−Q', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(mathBox, 179, 12, 'Qₘ = 40 MWh,  Pₘ = $60', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mathBox, 179, 48, 'Optimum: 40+Q = 100−Q', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(mathBox, 179, 72, 'Q* = 30 MWh,  P* = $70', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 44, y: 94, width: 270, height: 48, rx: 10, fill: 'rgba(245,158,11,0.2)', stroke: '#F5B731', 'stroke-width': 2 }, mathBox);
  T(mathBox, 179, 124, 'DWL = ½ × 10 × $20 = $100', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right card for 'pigou'
  const pigouBox = G(coalEx);
  E('rect', { x: 26, y: -136, width: 306, height: 294, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#34D399', 'stroke-width': 2.5 }, pigouBox);
  T(pigouBox, 179, -102, 'PIGOUVIAN TAX (t = MEC)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pigouBox, 179, -70, 'Tax $20/MWh shifts MPC → MSC', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(pigouBox, 179, -44, 'Internalises harm → Q* = 30 (not 0!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('line', { x1: 44, y1: -22, x2: 314, y2: -22, stroke: '#334155', 'stroke-width': 2 }, pigouBox);
  T(pigouBox, 179, 10, 'SINGAPORE CARBON TAX', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pigouBox, 179, 40, 'S$5 (2019) → S$25 (2024)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pigouBox, 179, 68, '→ S$45 (2026) → S$50–80 (2030)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(pigouBox, 179, 102, '"Double Dividend": revenue recycled', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(pigouBox, 179, 124, 'into household U-Save rebates!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. Worked Example 2: Flu Vaccines Positive Consumption + Subsidy ('vacmath')
  const vacG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.emerald, 'stroke-width': 4 }, vacG);
  T(vacG, 0, -182, 'MERIT GOOD: FLU VACCINES & $20 SUBSIDY', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Q in [0, 80]k -> x = -280 + Q * 3.4; P in [0, 90] -> y = 128 - P * 2.5
  const vx = q => -280 + q * 3.4, vy = p => 128 - p * 2.5;
  E('line', { x1: -280, y1: 128, x2: 12, y2: 128, stroke: '#F8FAFC', 'stroke-width': 3 }, vacG);
  E('line', { x1: -280, y1: 128, x2: -280, y2: -116, stroke: '#F8FAFC', 'stroke-width': 3 }, vacG);
  T(vacG, -135, 166, 'Doses (thousands)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const ylV = G(vacG); tr(ylV, -334, 4, 1, -90);
  T(ylV, 0, 0, 'Price, Costs, Benefits ($)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // MPB: 60 - 0.5Q; MSB: 80 - 0.5Q; MPC=MSC: 20 + 0.5Q; MPC_sub: 0.5Q
  E('polygon', { points: `${vx(60)},${vy(50)} ${vx(40)},${vy(60)} ${vx(40)},${vy(40)}`, fill: '#34D399', 'fill-opacity': 0.72, stroke: '#56D69B', 'stroke-width': 2 }, vacG);
  E('line', { x1: vx(0), y1: vy(60), x2: vx(80), y2: vy(20), stroke: '#94A3B8', 'stroke-width': 3.2 }, vacG);
  T(vacG, vx(78), vy(14), 'MPB', { size: 13.5, weight: 800, fill: '#CBD5E1' });
  E('line', { x1: vx(0), y1: vy(80), x2: vx(80), y2: vy(40), stroke: '#34D399', 'stroke-width': 3.8 }, vacG);
  T(vacG, vx(78), vy(44), 'MSB', { size: 14, weight: 800, fill: '#56D69B' });
  E('line', { x1: vx(0), y1: vy(20), x2: vx(76), y2: vy(58), stroke: '#38BDF8', 'stroke-width': 3.4 }, vacG);
  T(vacG, vx(68), vy(63), 'MPC=MSC', { size: 12.5, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  const subLine = E('line', { x1: vx(0), y1: vy(0), x2: vx(76), y2: vy(38), stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '7 4' }, vacG);
  const subLbl = T(vacG, vx(78), vy(28), 'MPC−$20', { size: 12.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('line', { x1: vx(40), y1: vy(40), x2: vx(40), y2: 128, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, vacG);
  E('line', { x1: vx(60), y1: vy(50), x2: vx(60), y2: 128, stroke: '#56D69B', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, vacG);
  T(vacG, vx(40), 146, '40k', { size: 14, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(vacG, vx(60), 146, '60k', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vacG, -286, vy(50) + 5, '$50', { size: 13.5, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(vacG, -286, vy(30) + 5, '$30', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });

  E('rect', { x: 26, y: -136, width: 306, height: 294, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#34D399', 'stroke-width': 2.5 }, vacG);
  T(vacG, 179, -104, 'POSITIVE CONSUMPTION', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vacG, 179, -72, 'Qₘ = 40,000  (Pₘ = $40)', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(vacG, 179, -46, 'Q* = 60,000  (P* = $50)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(vacG, 179, -8, 'DWL = ½ × 20,000 × $20', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(vacG, 179, 20, '= $200,000  (points → Q*)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 42, y: 48, width: 274, height: 92, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, vacG);
  T(vacG, 179, 76, '$20 / DOSE SUBSIDY:', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vacG, 179, 102, 'Patients pay $30 · Clinics get $50', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vacG, 179, 126, 'Output expands 40k → 60k!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. Policy Evaluation Board ('evalpol')
  const polG = ibeconSteps(d.fg, 'EVALUATING EXTERNALITY POLICIES (PAPER 1 PART B)', [
    ['CARBON TAX', 'Internalises MEC; **inelastic PED** regressive'],
    ['CAP & TRADE', '**EU ETS (€60–90/t)**: lowest cost; **leakage**'],
    ['SUBSIDIES', 'Expands merit goods; **budget opp. cost**'],
    ['LAWS / NUDGE', 'Certain caps; **education** shifts **MPB**'],
  ], { w: 710, stroke: IBECON.violet });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('coal') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('four') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('triangle') - 0.05, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('taxmath') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('pigou') - 0.05, { conf: 'macro', cast: { macro: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('vacmath') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('evalpol') - 0.05, { conf: 'macro', cast: { macro: { x: 235, y: 445, s: 1.0, mood: 'smug' } } });

  d.pop(defG, at('define') + 0.06, end('define') + 0.2, 780, 385);
  d.pop(coalG, at('coal') + 0.06, end('coal') + 0.2, 780, 385);
  d.pop(fourG, at('four') + 0.06, end('four') + 0.2, 780, 385);
  d.pop(triG, at('triangle') + 0.06, end('triangle') + 0.2, 780, 385);
  d.pop(coalEx, at('taxmath') + 0.06, end('pigou') + 0.2, 780, 385);
  d.pop(vacG, at('vacmath') + 0.06, end('vacmath') + 0.2, 780, 385);
  d.pop(polG, at('evalpol') + 0.06, end('evalpol') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('coal') && t <= end('coal') + 0.3) {
      op(bExt, P(t, mid('coal', 0.32), 0.5, pop));
      op(lossBox, P(t, mid('coal', 0.62), 0.5, easeOut));
    }
    if (t >= at('four') && t <= end('four') + 0.3) {
      op(q1, P(t, at('four') + 0.1, 0.4, easeOut));
      op(q2, P(t, mid('four', 0.25), 0.4, easeOut));
      op(q3, P(t, mid('four', 0.52), 0.4, easeOut));
      op(q4, P(t, mid('four', 0.72), 0.4, easeOut));
    }
    if (t >= at('triangle') && t <= end('triangle') + 0.3) {
      prStrike.set(P(t, mid('triangle', 0.3), 0.45, easeOut));
      tipArr.set(P(t, mid('triangle', 0.58), 0.6, easeOut));
    }
    if (t >= at('taxmath') && t <= end('pigou') + 0.3) {
      const inPigou = t >= at('pigou') - 0.05;
      setText(exTitle, inPigou ? 'PIGOUVIAN TAX ($20) & SINGAPORE CARBON TAX' : 'WORKED EXAMPLE: COAL NEGATIVE PRODUCTION');
      op(mathBox, inPigou ? 0 : 1);
      op(pigouBox, inPigou ? 1 : 0);
      const pTax = inPigou ? P(t, at('pigou') + 0.25, 1.3, ease) : 0;
      tr(mpcLine, 0, lerp(0, -46, pTax));
      tr(mpcLbl, 0, lerp(0, -46, pTax));
      op(dwl1, 1 - pTax * 0.85);
    }
    if (t >= at('vacmath') && t <= end('vacmath') + 0.3) {
      const pSub = P(t, mid('vacmath', 0.58), 0.8, easeOut);
      op(subLine, pSub); op(subLbl, pSub);
    }
    if (t >= at('evalpol') && t <= end('evalpol') + 0.4) {
      polG.step(1 + 3.5 * P(t, at('evalpol') + 0.1, end('evalpol') - at('evalpol') - 0.8, linear));
    }
  };
});
