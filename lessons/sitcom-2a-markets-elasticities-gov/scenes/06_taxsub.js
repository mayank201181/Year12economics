/* Scene 6: 2.7 Indirect taxes, subsidies & HL welfare math.
   Showpiece: Animated Specific Indirect Tax vertical shift (S1 -> S2 = S1 + t) decomposing
   Consumer Burden, Producer Burden, Govt Revenue & DWL; Tax Incidence Rule ($2 drink -> $1.40/$0.60);
   UK 2018 Soft Drinks Levy vs SG Nutri-Grade; [HL] Exact Tax Algebra (Q_d=100-2P, Q_s=-20+2P, t=$10);
   Animated Per-Unit Subsidy (S1 -> S1 - s) with Govt Cost & DWL; [HL] Exact Subsidy Algebra
   (Q_d=120-4P, Q_s=4P, s=$5); and Paper 1 Part (b) 13-15 Marks Checklist! */
scene('taxsub', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('stage', ibeconStageBg(d.bg));
  d.add('room', ibeconRoom(d.bg));
  d.who('curve'); d.who('elast'); d.who('macro'); d.who('devon'); d.who('ms_menon');

  // 1. Showpiece: Specific Indirect Tax Diagram ('taxshift')
  const txG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#F97316', 'stroke-width': 4 }, txG);
  T(txG, 0, -182, 'SPECIFIC INDIRECT TAX ($t): VERTICAL SUPPLY SHIFT', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plot left: origin (-265, 132), E1=(-94, 21), E2=(-154, -19), P_p on S1 at x=-154 is y=+51 (t=70px)
  const consBox = E('rect', { x: -265, y: -19, width: 111, height: 40, fill: '#0284C7', 'fill-opacity': 0.36 }, txG);
  const prodBox = E('rect', { x: -265, y: 21, width: 111, height: 30, fill: '#F59E0B', 'fill-opacity': 0.34 }, txG);
  const txDWL = E('polygon', { points: '-154,-19 -154,51 -94,21', fill: '#EF4444', 'fill-opacity': 0.42, stroke: '#FCA5A5', 'stroke-width': 2 }, txG);
  const consLbl = T(txG, -210, 6, 'Consumer', { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const prodLbl = T(txG, -210, 40, 'Producer', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCD34D' });
  const txDWLL = T(txG, -130, 24, 'DWL', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -265, y1: 132, x2: 72, y2: 132, stroke: '#F8FAFC', 'stroke-width': 3.5 }, txG);
  E('line', { x1: -265, y1: 132, x2: -265, y2: -128, stroke: '#F8FAFC', 'stroke-width': 3.5 }, txG);
  T(txG, -275, -118, 'P', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(txG, 72, 154, 'Q', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // D: (-265,-93) to (35,107); S1: (-265,107) to (35,-43); S2: (-265,37) to (15,-103)
  E('line', { x1: -265, y1: -93, x2: 35, y2: 107, stroke: '#34D399', 'stroke-width': 4 }, txG);
  T(txG, 40, 110, 'D', { size: 16.5, weight: 800, fill: '#34D399' });
  E('line', { x1: -265, y1: 107, x2: 35, y2: -43, stroke: '#F5B731', 'stroke-width': 4 }, txG);
  T(txG, 40, -40, 'S₁', { size: 16.5, weight: 800, fill: '#F5B731' });
  const txS2 = E('line', { x1: -265, y1: 37, x2: 15, y2: -103, stroke: '#FF6B6B', 'stroke-width': 4.5 }, txG);
  const txS2L = T(txG, 18, -100, 'S₂=S₁+t', { size: 15, weight: 800, fill: '#FF6B6B' });
  const txShArr = arrow(txG, -35, -14, -35, -72, { color: '#FF6B6B', width: 4, head: 11 });

  // Dashed projections
  E('line', { x1: -265, y1: 21, x2: -94, y2: 21, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, txG);
  E('line', { x1: -94, y1: 21, x2: -94, y2: 132, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, txG);
  E('line', { x1: -265, y1: -19, x2: -154, y2: -19, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, txG);
  E('line', { x1: -265, y1: 51, x2: -154, y2: 51, stroke: '#F59E0B', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, txG);
  E('line', { x1: -154, y1: -19, x2: -154, y2: 132, stroke: '#E2E8F0', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, txG);
  T(txG, -274, -14, 'P_c', { size: 15, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  T(txG, -274, 25, 'P_e', { size: 14.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(txG, -274, 56, 'P_p', { size: 15, weight: 800, anchor: 'end', fill: '#FCD34D' });
  T(txG, -154, 152, 'Q_t', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(txG, -94, 152, 'Q_e', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Right summary panel
  E('rect', { x: 96, y: -128, width: 236, height: 274, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F97316', 'stroke-width': 2.5 }, txG);
  T(txG, 214, -96, 'SPECIFIC vs AD VALOREM', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(txG, 214, -64, 'Specific ($t): parallel shift', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(txG, 214, -42, 'Ad valorem (% GST): pivots S', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: 114, y1: -22, x2: 314, y2: -22, stroke: '#334155', 'stroke-width': 2 }, txG);
  T(txG, 214, 6, 'Producer nets P_p = P_c − t', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCD34D', font: FB });
  T(txG, 214, 30, '(ALWAYS read P_p on S₁!)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(txG, 214, 66, 'Govt Rev = t × Q_t', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(txG, 214, 100, 'DWL = ½ × t × (Q_e − Q_t)', { size: 15, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(txG, 0, 192, 'Govt Revenue = **Consumer burden + Producer burden** = (P_c − P_p) × Q_t', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Golden Rule of Tax Incidence ('incid')
  const incCmp = ibeconCompare(d.fg,
    { title: 'PED < PES (INELASTIC D)', col: '#38BDF8', body: '**Consumers bear MOST burden!**\nExample: **$2.00/L** sugary-drink tax → shoppers pay **+$1.40**, firms absorb **$0.60**.\nOn fuel/food, indirect taxes are **regressive**!' },
    { title: 'PED > PES (ELASTIC D)', col: '#F5B731', body: '**Producers absorb MOST burden!**\nBuyers easily switch away (luxury yachts).\nIf **PED = PES**, tax splits **50 / 50**.\nLegal incidence ≠ economic incidence!' },
    { w: 720 });

  // 3. UK Soft Drinks Levy (2018) vs Singapore Nutri-Grade (2022) ('uksg')
  const ukCmp = ibeconCompare(d.fg,
    { title: 'UK SOFT DRINKS LEVY (2018)', col: '#F97316', body: '• Tiered **indirect tax** on high-sugar drinks\n• Prompted recipe reformulation: sugar cut **>35%**\n• Raised **~£330 million/year** in fiscal revenue' },
    { title: 'SG NUTRI-GRADE (2022) [HL]', col: '#34D399', body: '• Behavioural **colour-label nudge (A–D)** + Grade D ad ban\n• Low fiscal cost, non-regressive\n• Prime Paper 1 Part (b) policy contrast!' },
    { w: 720 });

  // 4. Showpiece [HL]: Tax Algebra & Boxes ('taxhl1' & 'taxhl2')
  const thlG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, thlG);
  const tBdg = chip(thlG, 'HL WORKED EXAMPLE', { size: 16.5, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(tBdg, -220, -228, 1, -1.5);
  T(thlG, 0, -178, 'SPECIFIC TAX ($10) LINEAR WELFARE MATH', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Exact equations & substitution card
  E('rect', { x: -332, y: -146, width: 326, height: 294, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, thlG);
  T(thlG, -169, -114, '1. POST-TAX SUPPLY SHIFT', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(thlG, -169, -82, 'Q_d = 100 − 2P  ·  Q_s = −20 + 2P', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(thlG, -169, -56, 'Pre-tax: P_e = $30, Q_e = 40', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -314, y: -38, width: 290, height: 68, rx: 10, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2 }, thlG);
  T(thlG, -169, -12, 'Replace P with (P − 10):', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(thlG, -169, 14, 'Q_s\' = −20 + 2(P − 10) = **−40 + 2P**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(thlG, -169, 54, '100 − 2P = −40 + 2P → 4P = 140', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(thlG, -169, 86, '**P_c = $35**  ·  **P_p = $25**  ·  **Q_t = 30**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(thlG, -169, 122, '(NEVER write −20 − 10 = −30!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Revenue, Incidence & DWL breakdown (revealed on 'taxhl2')
  const thl2 = G(thlG);
  E('rect', { x: 8, y: -146, width: 324, height: 294, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#56D69B', 'stroke-width': 2.5 }, thl2);
  T(thl2, 170, -114, '2. REVENUE, INCIDENCE & DWL', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 26, y: -92, width: 288, height: 52, rx: 10, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, thl2);
  T(thl2, 170, -60, 'Govt Rev = $10 × 30 = **$300**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  E('rect', { x: 26, y: -28, width: 288, height: 82, rx: 10, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2 }, thl2);
  T(thl2, 170, 0, 'Consumer = ($35−$30)×30 = **$150**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(thl2, 170, 28, 'Producer = ($30−$25)×30 = **$150**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCD34D', font: FB });
  T(thl2, 170, 48, '(50 / 50 split — equal slopes!)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 26, y: 68, width: 288, height: 60, rx: 10, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2 }, thl2);
  T(thl2, 170, 96, 'DWL = ½ × $10 × (40 − 30)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(thl2, 170, 118, '= **$50** welfare loss!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(thlG, 0, 192, 'Check: Consumer ($150) + Producer ($150) = Govt Revenue ($300) ✓', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Showpiece: Per-Unit Subsidy Diagram ('subshift')
  const subG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#34D399', 'stroke-width': 4 }, subG);
  T(subG, 0, -182, 'PER-UNIT SUBSIDY ($s): DOWNWARD SUPPLY SHIFT', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plot left: origin (-265, 132), E1=(-145, 2), E2=(-85, 42), P_p on S1 at x=-85 is y=-28 (s=70px)
  const costBox = E('rect', { x: -265, y: -28, width: 180, height: 70, fill: '#38BDF8', 'fill-opacity': 0.24, stroke: '#38BDF8', 'stroke-width': 2 }, subG);
  const subDWL = E('polygon', { points: '-145,2 -85,-28 -85,42', fill: '#F97316', 'fill-opacity': 0.44, stroke: '#FB923C', 'stroke-width': 2 }, subG);
  const costLbl = T(subG, -206, 12, 'Govt Cost', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const subDWLL = T(subG, -104, 10, 'DWL', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('line', { x1: -265, y1: 132, x2: 72, y2: 132, stroke: '#F8FAFC', 'stroke-width': 3.5 }, subG);
  E('line', { x1: -265, y1: 132, x2: -265, y2: -124, stroke: '#F8FAFC', 'stroke-width': 3.5 }, subG);
  T(subG, -275, -114, 'P', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(subG, 72, 154, 'Q', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // D: (-265,-78) to (35,122); S1: (-265,62) to (35,-88); S2=S1-s: (-265,132) to (35,-18)
  E('line', { x1: -265, y1: -78, x2: 35, y2: 122, stroke: '#34D399', 'stroke-width': 4 }, subG);
  T(subG, 40, 124, 'D', { size: 16.5, weight: 800, fill: '#34D399' });
  E('line', { x1: -265, y1: 62, x2: 35, y2: -88, stroke: '#F5B731', 'stroke-width': 4 }, subG);
  T(subG, 40, -84, 'S₁', { size: 16.5, weight: 800, fill: '#F5B731' });
  const subS2 = E('line', { x1: -265, y1: 132, x2: 35, y2: -18, stroke: '#38BDF8', 'stroke-width': 4.5 }, subG);
  const subS2L = T(subG, 38, -14, 'S₂=S₁−s', { size: 14.5, weight: 800, fill: '#38BDF8' });
  const subShArr = arrow(subG, -15, -56, -15, 2, { color: '#38BDF8', width: 4, head: 11 });

  E('line', { x1: -265, y1: 2, x2: -145, y2: 2, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, subG);
  E('line', { x1: -145, y1: 2, x2: -145, y2: 132, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, subG);
  E('line', { x1: -85, y1: -28, x2: -85, y2: 132, stroke: '#E2E8F0', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, subG);
  T(subG, -274, -23, 'P_p', { size: 15, weight: 800, anchor: 'end', fill: '#FCD34D' });
  T(subG, -274, 7, 'P_e', { size: 14.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(subG, -274, 47, 'P_c', { size: 15, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(subG, -145, 152, 'Q_e', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(subG, -85, 152, 'Q_sub', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 96, y: -124, width: 236, height: 268, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#34D399', 'stroke-width': 2.5 }, subG);
  T(subG, 214, -92, 'SUBSIDY EFFECTS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(subG, 214, -56, '• Buyers pay lower P_c', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(subG, 214, -32, '• Firms get P_p = P_c + s', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCD34D', font: FB });
  T(subG, 214, -8, '• Output expands Q_e → Q_sub', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  E('line', { x1: 114, y1: 12, x2: 314, y2: 12, stroke: '#334155', 'stroke-width': 2 }, subG);
  T(subG, 214, 42, 'Govt Cost = s × Q_sub', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(subG, 214, 66, '(real opportunity cost!)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(subG, 214, 102, 'Overproduction DWL:', { size: 15, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(subG, 214, 124, 'MC > MB (Q_e to Q_sub)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(subG, 0, 192, 'CS & PS both grow, YET Govt Cost exceeds their gain by the **DWL triangle**!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FB923C', font: FB });

  // 6. Showpiece [HL]: Subsidy Algebra ('subhl1' & 'subhl2')
  const shlG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, shlG);
  const sBdg = chip(shlG, 'HL WORKED EXAMPLE', { size: 16.5, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(sBdg, -220, -224, 1, -1.5);
  T(shlG, 0, -174, 'PER-UNIT SUBSIDY ($5) LINEAR WELFARE MATH', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -332, y: -142, width: 326, height: 288, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.5 }, shlG);
  T(shlG, -169, -110, '1. POST-SUBSIDY EQUILIBRIUM', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(shlG, -169, -78, 'Q_d = 120 − 4P  ·  Q_s = 4P', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(shlG, -169, -52, 'Pre-subsidy: P_e = $15, Q_e = 60', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -314, y: -32, width: 290, height: 64, rx: 10, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2 }, shlG);
  T(shlG, -169, -6, 'Replace P with (P + 5):', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(shlG, -169, 18, 'Q_s\' = 4(P + 5) = **20 + 4P**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(shlG, -169, 56, '120 − 4P = 20 + 4P → 8P = 100', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(shlG, -169, 88, '**P_c = $12.50**  ·  **P_p = $17.50**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(shlG, -169, 118, '**Q_sub = 120 − 4(12.50) = 70**', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const shl2 = G(shlG);
  E('rect', { x: 8, y: -142, width: 324, height: 288, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FFE45C', 'stroke-width': 2.5 }, shl2);
  T(shl2, 170, -110, '2. FISCAL COST & DWL', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 26, y: -76, width: 288, height: 82, rx: 10, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, shl2);
  T(shl2, 170, -46, 'Government Expenditure:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(shl2, 170, -14, '$5 × 70 = **$350**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC' });
  E('rect', { x: 26, y: 24, width: 288, height: 96, rx: 10, fill: 'rgba(249,115,22,0.16)', stroke: '#F97316', 'stroke-width': 2 }, shl2);
  T(shl2, 170, 52, 'Deadweight Welfare Loss:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(shl2, 170, 80, '½ × $5 × (70 − 60) = **$25**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(shl2, 170, 106, '(assuming no positive externality)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(shlG, 0, 188, 'Substitute **(P − t)** for a tax and **(P + s)** for a subsidy — NEVER alter c alone!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 7. Paper 1 Part (b) Top-Band Checklist ('p1tip')
  const p1Card = ibeconCard(d.fg,
    '**IB PAPER 1 PART (b) — UNLOCKING 13–15 MARKS:**\n• **Named Real-World Examples** (Singapore COE, Berlin Rent Freeze, Thailand Rice Floor, UK Sugar Levy, SG Nutri-Grade, UK 2012 Pensions)\n• **All 4 Stakeholders** (Consumers · Producers · Workers · Govt Budget)\n• **Short-Run vs Long-Run** + **Elasticity & Equity vs Efficiency** evaluation!',
    { w: 710, size: 21, tab: 'EXAMINER TOP-BAND KEY', tabCol: '#047857', stroke: IBECON.accent, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('incid') - 0.05, { conf: 'elast', cast: { elast: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('uksg') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('taxhl1') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('taxhl2') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('subshift') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('subhl1') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('subhl2') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('p1tip') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(txG, at('taxshift') + 0.06, end('taxshift') + 0.2, 780, 385);
  d.pop(incCmp, at('incid') + 0.06, end('incid') + 0.2, 785, 380);
  d.pop(ukCmp, at('uksg') + 0.06, end('uksg') + 0.2, 785, 380);
  d.pop(thlG, at('taxhl1') + 0.06, end('taxhl2') + 0.2, 780, 385);
  d.pop(subG, at('subshift') + 0.06, end('subshift') + 0.2, 780, 385);
  d.pop(shlG, at('subhl1') + 0.06, end('subhl2') + 0.2, 780, 385);
  d.pop(p1Card, at('p1tip') + 0.06, end('p1tip') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('taxshift') && t <= end('taxshift') + 0.3) {
      const pS = P(t, at('taxshift') + 0.2, 0.7, easeOut);
      op(txS2, pS); op(txS2L, pS); txShArr.set(pS);
      const pB = P(t, mid('taxshift', 0.48), 0.6, easeOut);
      op(consBox, pB); op(consLbl, pB); op(prodBox, pB); op(prodLbl, pB); op(txDWL, pB); op(txDWLL, pB);
    }
    if (t >= at('taxhl1') && t <= end('taxhl2') + 0.3) {
      op(thl2, t >= at('taxhl2') - 0.05 ? P(t, at('taxhl2') + 0.1, 0.5, pop) : 0.12);
    }
    if (t >= at('subshift') && t <= end('subshift') + 0.3) {
      const pS = P(t, at('subshift') + 0.2, 0.7, easeOut);
      op(subS2, pS); op(subS2L, pS); subShArr.set(pS);
      const pB = P(t, mid('subshift', 0.48), 0.6, easeOut);
      op(costBox, pB); op(costLbl, pB); op(subDWL, pB); op(subDWLL, pB);
    }
    if (t >= at('subhl1') && t <= end('subhl2') + 0.3) {
      op(shl2, t >= at('subhl2') - 0.05 ? P(t, at('subhl2') + 0.1, 0.5, pop) : 0.12);
    }
  };
});
