/* Scene 4: 4.3 Evaluating Arguments For & Against Trade Protection.
   Showpiece: Animated Infant Industry LRAC Curve SVG (sliding from Q_infant AC1 > P_w down LRAC
   to Q_mature AC2 < P_w via economies of scale & South Korea case study), I-N-D-E-R-S cards,
   costs against protection, and $90m/yr ($22,500/job) downstream steel tariff worked example! */
scene('protect', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('curve'); d.who('ms_menon'); d.who('macro'); d.who('elast');

  // 1. SHOWPIECE: Animated Infant Industry LRAC Curve SVG ('infant')
  const infG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, infG);
  T(infG, 0, -184, '4.3 INFANT INDUSTRY ARGUMENT: SLIDING DOWN LRAC', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes (-276, 120) -> (76, 120) and (-276, -126)
  E('line', { x1: -276, y1: 120, x2: 78, y2: 120, stroke: '#F8FAFC', 'stroke-width': 3 }, infG);
  E('line', { x1: -276, y1: 120, x2: -276, y2: -126, stroke: '#F8FAFC', 'stroke-width': 3 }, infG);
  T(infG, -284, -112, 'Cost / $', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(infG, 80, 144, 'Output (Q)', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // LRAC curve
  E('path', { d: 'M -250 -104 Q -170 74 -30 70 Q 32 68 68 40', fill: 'none', stroke: '#F59E0B', 'stroke-width': 4.5 }, infG);
  T(infG, 52, 64, 'LRAC', { size: 14.5, weight: 800, fill: '#F59E0B' });

  // Horizontal dashed P_w at y=12
  E('line', { x1: -276, y1: 12, x2: 72, y2: 12, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, infG);
  T(infG, -284, 17, 'P_w', { size: 14.5, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(infG, 74, 3, 'World Price', { size: 12.5, weight: 800, anchor: 'end', fill: '#7DD3FC' });

  // Point 1: Q_infant (-212, -56) where AC1 > P_w
  E('line', { x1: -276, y1: -56, x2: -212, y2: -56, stroke: '#FF6B6B', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, infG);
  E('line', { x1: -212, y1: -56, x2: -212, y2: 120, stroke: '#FF6B6B', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, infG);
  E('circle', { cx: -212, cy: -56, r: 7, fill: '#FF6B6B', stroke: '#0F172A', 'stroke-width': 2 }, infG);
  T(infG, -284, -51, 'AC₁', { size: 14, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  T(infG, -212, 140, 'Q_inf', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(infG, -200, -68, 'Uncompetitive (AC₁ > P_w)', { size: 12.5, weight: 800, fill: '#FCA5A5', font: FB });

  // Animated slide to Point 2: Q_mature (-44, 68) where AC2 < P_w
  const infSlide = arrow(infG, -196, -38, -62, 56, { color: '#56D69B', width: 4, head: 12, bend: -26 });
  const infPt2 = G(infG);
  E('line', { x1: -276, y1: 68, x2: -44, y2: 68, stroke: '#56D69B', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, infPt2);
  E('line', { x1: -44, y1: 68, x2: -44, y2: 120, stroke: '#56D69B', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, infPt2);
  E('circle', { cx: -44, cy: 68, r: 7.5, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, infPt2);
  T(infPt2, -284, 73, 'AC₂', { size: 14, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(infPt2, -44, 140, 'Q_mat', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(infPt2, -44, 96, 'Competitive (AC₂ < P_w)!', { size: 12.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right side: South Korea case + Evaluation risks
  E('rect', { x: 102, y: -124, width: 232, height: 256, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.4 }, infG);
  T(infG, 218, -92, 'SOUTH KOREA (1960s–90s)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(infG, 218, -58, 'POSCO · Hyundai · Samsung\nTied support to export\ntargets, then phased out!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  E('line', { x1: 120, y1: 12, x2: 316, y2: 12, stroke: '#334155', 'stroke-width': 2 }, infG);
  T(infG, 218, 42, 'EVALUATION RISKS', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(infG, 218, 72, '• Hard to "pick winners"\n• "Perpetual infants" lobby\n• Subsidies beat tariffs!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(infG, 0, 198, 'Goal: build **dynamic comparative advantage** via scale & learning-by-doing, then REMOVE protection!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. I-N-D-E-R-S Part 1 ('inders1')
  const ind1G = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, ind1G);
  T(ind1G, 0, -178, 'ARGUMENTS FOR PROTECTION (I-N-D-E-R-S · PART 1)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ind1Cards = [
    ['N · NATIONAL SECURITY', 'Defence, semiconductors, energy & staple food during wars/sanctions.', 'Eval: Easily abused by connected lobbies calling sugar or footwear "strategic"!', '#38BDF8'],
    ['D · PREVENTING DUMPING', 'Exporting below production cost or home price (WTO anti-dumping duties).', 'Eval: Predatory intent is hard to prove; low prices often mean comparative advantage!', '#F59E0B'],
    ['E · ENVIRONMENT & SAFETY', 'Restrict unsafe goods & carbon leakage (e.g. EU Carbon Border Adjustment, CBAM).', 'Eval: Often weaponised as disguised "green protectionism" against poorer exporters!', '#34D399'],
  ].map(([hd, bd, ev, col], i) => {
    const r = G(ind1G); tr(r, 0, -96 + i * 114);
    E('rect', { x: -328, y: -44, width: 656, height: 96, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -308, -16, hd, { size: 16.5, weight: 800, fill: col });
    T(r, -308, 12, bd, { size: 14.2, weight: 700, fill: '#F8FAFC', font: FB });
    T(r, -308, 38, ev, { size: 13.8, weight: 700, fill: '#FCA5A5', font: FB });
    return r;
  });

  // 3. I-N-D-E-R-S Part 2 ('inders2')
  const ind2G = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, ind2G);
  T(ind2G, 0, -178, 'ARGUMENTS FOR PROTECTION (I-N-D-E-R-S · PART 2)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ind2Cards = [
    ['DIVERSIFICATION', 'Developing nations overly reliant on volatile primary commodities (low YED < 1) protect nascent manufacturing to broaden exports.', '#A78BFA'],
    ['R · TARIFF REVENUE', 'In developing economies with large informal sectors, port customs duties offer reliable fiscal revenue to fund schools & clinics.', '#38BDF8'],
    ['S · EMPLOYMENT (WEAKEST!)', 'Shielding declining industries slows short-run structural unemployment — BUT destroys downstream user jobs & invites retaliation!', '#FF6B6B'],
  ].map(([hd, bd, col], i) => {
    const r = G(ind2G); tr(r, 0, -96 + i * 114);
    E('rect', { x: -328, y: -44, width: 656, height: 96, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -308, -12, hd, { size: 16.5, weight: 800, fill: col });
    ibeconWrap(bd, 15, 616, FB, 700).forEach((ln, k) => {
      T(r, -308, 16 + k * 24, ln, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
    });
    return r;
  });

  // 4. Five Economic Costs AGAINST Protectionism ('against')
  const agG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, agG);
  T(agG, 0, -178, 'FIVE ECONOMIC COSTS AGAINST TRADE PROTECTION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const agRows = [
    ['1. Misallocation', 'Keeps high-cost firms alive → allocative & productive DWL', '#FF6B6B'],
    ['2. Regressive Prices', 'Higher food & clothing prices take larger share of poor budgets', '#F59E0B'],
    ['3. Input Inflation', 'Higher steel/chip costs shift SRAS left → hurts domestic exports', '#FFE45C'],
    ['4. Trade Wars', 'Retaliation spirals: 1930 Smoot–Hawley · US–China 2018–2025', '#A78BFA'],
    ['5. Less Innovation', 'Sheltered firms cut R&D; quota licences breed rent-seeking', '#38BDF8'],
  ].map(([hd, bd, col], i) => {
    const r = G(agG); tr(r, 0, -118 + i * 70);
    E('rect', { x: -328, y: -26, width: 656, height: 56, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, r);
    E('rect', { x: -316, y: -14, width: 172, height: 32, rx: 8, fill: 'rgba(255,255,255,0.06)' }, r);
    T(r, -230, 7, hd, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(r, -130, 6, bd, { size: 13.6, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  // 5. Worked Example: Downstream Steel Cost + US Section 232 ('downstream')
  const dnG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, dnG);
  T(dnG, 0, -176, 'DOWNSTREAM COSTS OF UPSTREAM STEEL PROTECTION', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -140, width: 656, height: 150, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F59E0B', 'stroke-width': 2.5 }, dnG);
  T(dnG, 0, -108, 'WORKED EXAMPLE: 25% STEEL TARIFF', { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(dnG, 0, -72, 'Saves **4,000** mill jobs · Raises steel **+$180/t** · Downstream demand = **500,000 t/yr**', { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(dnG, 0, -38, 'Extra Downstream Input Cost = 500,000 × $180 = **$90 million / year**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', boldFill: '#FF6B6B', font: FB });
  T(dnG, 0, -4, 'Cost per Saved Job = $90,000,000 ÷ 4,000 = **$22,500 / job / yr** (steel alone!)', { size: 14.2, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  const usBox = G(dnG);
  E('rect', { x: -328, y: 30, width: 656, height: 158, rx: 14, fill: 'rgba(127,29,29,0.38)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, usBox);
  T(usBox, 0, 64, 'REAL-WORLD CASE · US SECTION 232 TARIFFS (2018–PRESENT)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(usBox, 0, 98, '25% steel & 10% aluminium tariffs citing national security:', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(usBox, 0, 130, 'Retaliation from **EU, China, Canada & Mexico** + higher auto/machinery costs', { size: 14.8, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(usBox, 0, 162, 'Estimated real cost: **$650,000+ per domestic steel job saved**!', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B', boldFill: '#FFE45C', font: FB });

  // 6. Political Economy & Paper 1(b) Evaluation ('evalp1')
  const evCard = ibeconCard(d.fg,
    '**WHY BAD PROTECTION SURVIVES:**\n• **Concentrated benefits** (few firms lobby hard) vs **dispersed costs** (millions lose small amounts)\n\n**IB PAPER 1(b) 15-MARK EVALUATION TOOLKIT:**\n• Separate **nuanced** cases (infant industry, CBAM, anti-dumping) from **weak** job protection\n• Weigh **short-run vs long-run** and **developed vs developing** contexts\n• Compare superior **supply-side alternatives**: worker retraining, R&D subsidies & infrastructure!',
    { w: 710, size: 19.5, tab: 'PAPER 1(b) EVALUATION', tabCol: '#047857', stroke: IBECON.accent, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('inders1') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('inders2') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'neutral' } } })
    .shot(at('against') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('downstream') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('evalp1') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(infG, at('infant') + 0.06, end('infant') + 0.2, 785, 385);
  d.pop(ind1G, at('inders1') + 0.06, end('inders1') + 0.2, 780, 385);
  d.pop(ind2G, at('inders2') + 0.06, end('inders2') + 0.2, 785, 385);
  d.pop(agG, at('against') + 0.06, end('against') + 0.2, 780, 385);
  d.pop(dnG, at('downstream') + 0.06, end('downstream') + 0.2, 780, 385);
  d.pop(evCard, at('evalp1') + 0.06, end('evalp1') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('infant') && t <= end('infant') + 0.3) {
      infSlide.set(P(t, mid('infant', 0.24), 0.8, easeOut));
      op(infPt2, P(t, mid('infant', 0.44), 0.45, pop));
    }
    if (t >= at('inders1') && t <= end('inders1') + 0.3) {
      ind1Cards.forEach((r, i) => op(r, P(t, at('inders1') + 0.15 + i * 0.65, 0.35, easeOut)));
    }
    if (t >= at('inders2') && t <= end('inders2') + 0.3) {
      ind2Cards.forEach((r, i) => op(r, P(t, at('inders2') + 0.15 + i * 0.6, 0.35, easeOut)));
    }
    if (t >= at('against') && t <= end('against') + 0.3) {
      agRows.forEach((r, i) => op(r, P(t, at('against') + 0.12 + i * 0.45, 0.35, easeOut)));
    }
    if (t >= at('downstream') && t <= end('downstream') + 0.3) {
      op(usBox, P(t, mid('downstream', 0.50), 0.45, pop));
    }
  };
});
