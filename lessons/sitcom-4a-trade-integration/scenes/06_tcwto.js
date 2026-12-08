/* Scene 6: 4.4 [HL] Trade Creation vs Trade Diversion & The World Trade Organization (WTO).
   Showpiece: Animated Shoe Customs Union Worked Example ($65 domestic / $50 B / $40 C, $20 tariff ->
   diversion from efficient C to partner B -> +$10 consumer saving - $20 lost tariff revenue = -$10/pair!),
   plus WTO 4 Core Roles vs Limitations (Doha Round, MFN erosion & 2019 Appellate Body paralysis)! */
scene('tcwto', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('elast'); d.who('devon'); d.who('macro');

  // 1. Trade Creation vs Trade Diversion [HL] ('tctd')
  const tcG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, tcG);
  T(tcG, 0, -178, '[HL] CUSTOMS UNIONS: TRADE CREATION vs TRADE DIVERSION', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Trade Creation (GOOD)
  E('rect', { x: -334, y: -144, width: 322, height: 294, rx: 14, fill: 'rgba(20,83,45,0.34)', stroke: '#34D399', 'stroke-width': 2.8 }, tcG);
  T(tcG, -173, -110, 'TRADE CREATION', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tcG, -173, -82, 'WELFARE-IMPROVING (+)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });
  E('rect', { x: -312, y: -62, width: 278, height: 50, rx: 10, fill: 'rgba(239,68,68,0.20)', stroke: '#FF6B6B', 'stroke-width': 2 }, tcG);
  T(tcG, -173, -32, 'Higher-Cost Domestic Producer', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const tcArr = arrow(tcG, -173, -8, -173, 30, { color: '#56D69B', width: 4, head: 11 });
  E('rect', { x: -312, y: 36, width: 278, height: 50, rx: 10, fill: 'rgba(52,211,153,0.22)', stroke: '#56D69B', 'stroke-width': 2 }, tcG);
  T(tcG, -173, 66, 'Lower-Cost Bloc Partner', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(tcG, -173, 114, 'Better allocation · Lower prices\nExpanded trade volume!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right: Trade Diversion (BAD)
  const tdPanel = G(tcG);
  E('rect', { x: 12, y: -144, width: 322, height: 294, rx: 14, fill: 'rgba(127,29,29,0.34)', stroke: '#FF6B6B', 'stroke-width': 2.8 }, tdPanel);
  T(tdPanel, 173, -110, 'TRADE DIVERSION', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(tdPanel, 173, -82, 'WELFARE-REDUCING (−)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FECACA', font: FB });
  E('rect', { x: 34, y: -62, width: 278, height: 50, rx: 10, fill: 'rgba(52,211,153,0.20)', stroke: '#56D69B', 'stroke-width': 2 }, tdPanel);
  T(tdPanel, 173, -32, 'Lower-Cost Non-Member (World)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const tdArr = arrow(tdPanel, 173, -8, 173, 30, { color: '#FF6B6B', width: 4, head: 11 });
  E('rect', { x: 34, y: 36, width: 278, height: 50, rx: 10, fill: 'rgba(239,68,68,0.22)', stroke: '#FF6B6B', 'stroke-width': 2 }, tdPanel);
  T(tdPanel, 173, 66, 'Higher-Cost Bloc Partner (CET)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(tdPanel, 173, 114, 'Higher real resource cost · Lost\ntariff revenue > consumer savings!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  T(tcG, 0, 190, 'Trading blocs liberalise **inside** while discriminating against **outsiders** via the CET!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2 & 3. SHOWPIECE: Animated Shoe Customs Union Worked Example ('shoecalc' .. 'shoevel')
  const shoeG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, shoeG);
  const shoeTitle = T(shoeG, 0, -184, '[HL] WORKED EXAMPLE: SHOE CUSTOMS UNION ($20 TARIFF)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Three producer cost columns across top half: Domestic ($65), Country B ($50), Country C ($40)
  // Left panel: BEFORE CU ($20 tariff on B & C)
  E('rect', { x: -334, y: -152, width: 322, height: 244, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.2 }, shoeG);
  T(shoeG, -173, -124, 'BEFORE CU ($20 TARIFF ON ALL)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Bars baseline y = 52, scale = 1.9 px per $ (70$ -> 133px)
  [[-268, 65, 0, 'Dom', '$65', '#94A3B8'],
   [-173, 50, 20, 'B', '$70', '#F59E0B'],
   [-78, 40, 20, 'C ★', '$60', '#56D69B']].forEach(([bx, cost, tar, lb, tot, col]) => {
    const ch = cost * 1.9, th = tar * 1.9;
    E('rect', { x: bx - 30, y: 52 - ch, width: 60, height: ch, rx: 6, fill: col, opacity: 0.78 }, shoeG);
    if (tar > 0) {
      E('rect', { x: bx - 30, y: 52 - ch - th, width: 60, height: th, rx: 4, fill: '#38BDF8', opacity: 0.65, stroke: '#7DD3FC', 'stroke-width': 1.5 }, shoeG);
      T(shoeG, bx, 52 - ch - th / 2 + 5, '+$20', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    }
    T(shoeG, bx, 52 - ch / 2 + 5, '$' + cost, { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(shoeG, bx, 52 - ch - th - 8, tot, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(shoeG, bx, 74, lb, { size: 13.5, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  });

  // Right panel: AFTER CU WITH B (0% on B, $20 CET on C)
  const postCU = G(shoeG);
  E('rect', { x: 12, y: -152, width: 322, height: 244, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FF6B6B', 'stroke-width': 2.2 }, postCU);
  T(postCU, 173, -124, 'AFTER CU WITH B (0% B · $20 CET C)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  [[78, 65, 0, 'Dom', '$65', '#94A3B8'],
   [173, 50, 0, 'B ★', '$50', '#FF6B6B'],
   [268, 40, 20, 'C', '$60', '#56D69B']].forEach(([bx, cost, tar, lb, tot, col]) => {
    const ch = cost * 1.9, th = tar * 1.9;
    E('rect', { x: bx - 30, y: 52 - ch, width: 60, height: ch, rx: 6, fill: col, opacity: 0.78 }, postCU);
    if (tar > 0) {
      E('rect', { x: bx - 30, y: 52 - ch - th, width: 60, height: th, rx: 4, fill: '#38BDF8', opacity: 0.65, stroke: '#7DD3FC', 'stroke-width': 1.5 }, postCU);
      T(postCU, bx, 52 - ch - th / 2 + 5, '+$20', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    }
    T(postCU, bx, 52 - ch / 2 + 5, '$' + cost, { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(postCU, bx, 52 - ch - th - 8, tot, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(postCU, bx, 74, lb, { size: 13.5, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  });
  const divArr = arrow(postCU, 242, -52, 200, -52, { color: '#FFE45C', width: 3.5, head: 10 });

  // Bottom bar switching from diversion identification ('shoecalc') to net welfare ledger ('shoevel')
  const shNote1 = G(shoeG);
  E('rect', { x: -334, y: 106, width: 668, height: 102, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F59E0B', 'stroke-width': 2.2 }, shNote1);
  T(shNote1, 0, 140, 'Before CU: Buy from **C at $60** (govt keeps **$20** tariff → real national cost = **$40**)', { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(shNote1, 0, 176, 'After CU: **B enters duty-free at $50 < $60** → imports switch **C → B**: **TRADE DIVERSION!**', { size: 13.6, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FF6B6B', font: FB });

  const shNote2 = G(shoeG);
  E('rect', { x: -334, y: 106, width: 668, height: 102, rx: 14, fill: 'rgba(127,29,29,0.42)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, shNote2);
  T(shNote2, 0, 140, 'Consumer Saving (**+$10**)  −  Lost Tariff Revenue (**−$20**)  =  **NET LOSS −$10 / PAIR!**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(shNote2, 0, 176, 'CU helps ONLY if **Trade Creation > Trade Diversion** (high prior tariffs, low CET)!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 4. World Trade Organization (WTO) Core Roles ('wtorole')
  const wto1G = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, wto1G);
  T(wto1G, 0, -176, 'WORLD TRADE ORGANIZATION (WTO · EST. 1995 · 160+ MEMBERS)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wtoTiles = [
    [-168, -62, '1. Administer Rules', 'Multilateral trade treaties on goods,\nservices (GATS) & IP (TRIPS)', '#38BDF8'],
    [168, -62, '2. MFN Liberalisation', 'Negotiation forum built on non-\ndiscrimination (Most-Favoured-Nation)', '#34D399'],
    [-168, 92, '3. Resolve Disputes', 'Formal dispute settlement panels\nenforcing rules-based global trade', '#F5B731'],
    [168, 92, '4. Monitor & Build', 'Reviews national trade policies &\nbuilds developing-nation trade capacity', '#A78BFA'],
  ].map(([cx, cy, hd, bd, col]) => {
    const r = G(wto1G); tr(r, cx, cy);
    E('rect', { x: -158, y: -64, width: 316, height: 128, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, 0, -30, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(r, 0, 8 + k * 28, ln, { size: 14.2, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return r;
  });
  T(wto1G, 0, 192, 'Succeeded **GATT (1947)** to anchor predictable, rules-based multilateral trade!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });

  // 5. WTO Limitations ('wtolimits')
  const wto2G = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, wto2G);
  T(wto2G, 0, -178, 'KEY LIMITATIONS OF THE WORLD TRADE ORGANIZATION', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const wtoLims = [
    ['Consensus Deadlock', '160+ member unanimity stalled the Doha Development Round over farm subsidies', '#FF6B6B'],
    ['Rich-Nation Asymmetry', 'Wealthy nations keep agricultural protection while pushing services & IP opening', '#F59E0B'],
    ['FTA Proliferation', 'Bilateral & regional trading blocs discriminate and erode multilateral MFN rules', '#A78BFA'],
    ['Appellate Paralysis (2019)', 'Blocked judge appointments removed quorum — nations "appeal into the void"!', '#FFE45C'],
  ].map(([hd, bd, col], i) => {
    const r = G(wto2G); tr(r, 0, -104 + i * 86);
    E('rect', { x: -328, y: -32, width: 656, height: 70, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.4 }, r);
    T(r, -308, -4, hd, { size: 15.5, weight: 800, fill: col });
    T(r, -308, 22, bd, { size: 13.2, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  // 6. Balanced IB Evaluation of WTO ('wtoeval')
  const wtoEval = ibeconCard(d.fg,
    '**BALANCED IB JUDGEMENT ON THE WTO:**\n• **NEVER** paint the WTO as all-powerful OR completely useless!\n• **Strengths:** Massive historical tariff cuts & rules-based predictability that protect small open economies (**Singapore, NZ**)\n• **Weaknesses:** Consensus stalemate (**Doha**), rich-country farm subsidies, and **Appellate Body paralysis since Dec 2019**!',
    { w: 710, size: 20.5, tab: 'IB EVALUATION BALANCE', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('shoecalc') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('shoevel') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('wtorole') - 0.05, { set: 'stage', cast: { macro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('wtolimits') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('wtoeval') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(tcG, at('tctd') + 0.06, end('tctd') + 0.2, 785, 385);
  d.pop(shoeG, at('shoecalc') + 0.06, end('shoevel') + 0.2, 785, 385);
  d.pop(wto1G, at('wtorole') + 0.06, end('wtorole') + 0.2, 780, 385);
  d.pop(wto2G, at('wtolimits') + 0.06, end('wtolimits') + 0.2, 780, 385);
  d.pop(wtoEval, at('wtoeval') + 0.06, end('wtoeval') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('tctd') && t <= end('tctd') + 0.3) {
      tcArr.set(P(t, at('tctd') + 0.3, 0.55, easeOut));
      op(tdPanel, P(t, mid('tctd', 0.44), 0.45, easeOut));
      tdArr.set(P(t, mid('tctd', 0.54), 0.55, easeOut));
    }
    if (t >= at('shoecalc') && t <= end('shoevel') + 0.3) {
      const inVel = t >= at('shoevel') - 0.05;
      const pPost = P(t, mid('shoecalc', 0.45), 0.55, easeOut);
      op(postCU, pPost); divArr.set(pPost);
      op(shNote1, inVel ? 0 : P(t, mid('shoecalc', 0.62), 0.4, easeOut));
      op(shNote2, inVel ? P(t, at('shoevel') + 0.12, 0.45, pop) : 0);
      setText(shoeTitle, inVel ? '[HL] NET WELFARE IMPACT: +$10 − $20 = −$10 / PAIR!' : '[HL] WORKED EXAMPLE: SHOE CUSTOMS UNION ($20 TARIFF)');
    }
    if (t >= at('wtorole') && t <= end('wtorole') + 0.3) {
      wtoTiles.forEach((r, i) => op(r, P(t, at('wtorole') + 0.15 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('wtolimits') && t <= end('wtolimits') + 0.3) {
      wtoLims.forEach((r, i) => op(r, P(t, at('wtolimits') + 0.15 + i * 0.5, 0.35, easeOut)));
    }
  };
});
