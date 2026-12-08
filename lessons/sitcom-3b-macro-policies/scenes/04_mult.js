/* Scene 4: 3.6 The Keynesian Multiplier & Crowding-Out Effect [HL].
   S-T-M Marginal Propensities identity -> Showpiece 1: Animated 4-Round Multiplier Cascade ($10bn -> $6bn ->
   $3.6bn -> $2.16bn, 40% leakages) -> Formula k=1/(1-MPC)=2.5 -> $25bn + strike 1/MPC ->
   Country Z ($18bn x 2 = $36bn + Singapore/Ireland high MPM) -> Country W Gap ($80bn/4 = $20bn) ->
   Keynesian AS price-level caveat -> Showpiece 2: Animated Crowding-Out Loop + AD1->AD2->AD3 Pullback ->
   Monetarist vs Keynesian regimes + Sept 2022 UK Mini-Budget (£45bn). */
scene('mult', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('elast'); d.who('curve'); d.who('macro');

  // 1. Marginal Propensities & S-T-M ('stm')
  const stmG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, stmG);
  T(stmG, 0, -168, '3.6 [HL] MARGINAL PROPENSITIES: STOP THE MULTIPLIER!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stmG, 0, -132, 'Every extra $1.00 of national income splits four ways:', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Segmented $1.00 bar (width 620, x=-310..310)
  const segs = [
    [-310, 372, 'MPC = 0.60', 'Domestic Consumption (Stays in flow!)', '#34D399', '#0F172A'],
    [62, 62, 'MPS', '0.10', '#38BDF8', '#0F172A'],
    [124, 124, 'MPT = 0.20', 'Tax Leakage', '#F59E0B', '#0F172A'],
    [248, 62, 'MPM', '0.10', '#FF6B6B', '#FFFFFF'],
  ];
  segs.forEach(([sx, sw, top, sub, fill, col]) => {
    E('rect', { x: sx, y: -102, width: sw - 4, height: 84, rx: 10, fill }, stmG);
    T(stmG, sx + sw / 2 - 2, -66, top, { size: sw > 100 ? 18 : 13.5, weight: 800, anchor: 'middle', fill: col });
    T(stmG, sx + sw / 2 - 2, -38, sub, { size: sw > 100 ? 13 : 12.5, weight: 700, anchor: 'middle', fill: col, font: FB });
  });

  E('rect', { x: -316, y: 8, width: 632, height: 74, rx: 14, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2.6 }, stmG);
  T(stmG, 0, 54, 'MPC  +  MPS  +  MPT  +  MPM  =  1', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -316, y: 102, width: 632, height: 86, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.6 }, stmG);
  T(stmG, 0, 138, '**S–T–M ("Stop The Multiplier!"):** **S**avings + **T**axes + i**M**ports', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(stmG, 0, 170, 'Marginal Propensity to Withdraw:  **MPW = MPS + MPT + MPM = 1 − MPC**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // 2. SHOWPIECE 1: Animated Multiplier Bar Cascade ('cascade')
  const casG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, casG);
  T(casG, 0, -176, '[HL] KEYNESIAN MULTIPLIER CASCADE (MPC = 0.6, MPW = 0.4)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Baseline y=68
  E('line', { x1: -312, y1: 68, x2: 112, y2: 68, stroke: '#F8FAFC', 'stroke-width': 3 }, casG);
  const barData = [
    [-260, 180, '$10.0bn', 'Round 1', '(ΔG)', '#34D399'],
    [-162, 108, '$6.0bn', 'Round 2', '× 0.6', '#38BDF8'],
    [-64, 65, '$3.6bn', 'Round 3', '× 0.6', '#60A5FA'],
    [34, 39, '$2.16bn', 'Rd 4', '…', '#A78BFA'],
  ];
  const bars = barData.map(([bx, bh, val, r1, r2, col]) => {
    const g = G(casG);
    const rect = E('rect', { x: bx, y: 68 - bh, width: 64, height: bh, rx: 7, fill: col }, g);
    const tv = T(g, bx + 32, 68 - bh - 10, val, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(g, bx + 32, 92, r1, { size: 14, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(g, bx + 32, 110, r2, { size: 13, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    g.rect = rect; g.bh = bh; g.tv = tv;
    return g;
  });

  // Leakage arrows downwards
  const lkArrs = [-188, -90, 8].map(lx => arrow(casG, lx, 72, lx, 126, { color: '#FF6B6B', width: 3, head: 9 }));
  E('rect', { x: -312, y: 132, width: 424, height: 58, rx: 10, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2 }, casG);
  T(casG, -100, 158, 'Leakages each round: MPS 0.1 + MPT 0.2 + MPM 0.1 = **40%**', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  T(casG, -100, 179, '60% re-spent domestically → geometric ripple!', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right total card
  E('rect', { x: 132, y: -130, width: 202, height: 320, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.8 }, casG);
  T(casG, 233, -94, 'RUNNING SUM', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(casG, 233, -54, 'Rd 1:  $10.00bn', { size: 15, weight: 700, anchor: 'middle', fill: '#34D399', font: FB });
  T(casG, 233, -24, 'Rd 2:  +$6.00bn', { size: 15, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(casG, 233, 6, 'Rd 3:  +$3.60bn', { size: 15, weight: 700, anchor: 'middle', fill: '#60A5FA', font: FB });
  T(casG, 233, 36, 'Rd 4:  +$2.16bn', { size: 15, weight: 700, anchor: 'middle', fill: '#A78BFA', font: FB });
  T(casG, 233, 64, '+ … forever', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  E('line', { x1: 150, y1: 84, x2: 316, y2: 84, stroke: '#334155', 'stroke-width': 2 }, casG);
  T(casG, 233, 120, 'Converges to:', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(casG, 233, 158, '$25.0 billion!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Exact Formula & Equilibrium Leakage Check ('formula')
  const formG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.emerald, 'stroke-width': 4 }, formG);
  T(formG, 0, -168, '[HL] KEYNESIAN MULTIPLIER FORMULA & EQUILIBRIUM CHECK', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -132, width: 640, height: 122, rx: 16, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 3 }, formG);
  T(formG, 0, -86, 'k  =  1 ÷ (1 − MPC)  =  1 ÷ MPW  =  1 ÷ 0.40  =  2.5', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(formG, 0, -38, 'ΔReal GDP  =  k × ΔG  =  2.5 × $10bn  =  **$25.0 billion**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  E('rect', { x: -320, y: 12, width: 312, height: 164, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, formG);
  T(formG, -164, 48, 'WHY IT STOPS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(formG, -164, 86, 'Total leakages = MPW × ΔY', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(formG, -164, 118, '= 0.40 × $25bn = **$10bn**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(formG, -164, 150, 'Equals original ΔG injection!', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 8, y: 12, width: 312, height: 164, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, formG);
  T(formG, 164, 48, 'EXAM BLUNDER ALERT', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(formG, 164, 92, 'k = 1 ÷ MPC', { size: 26, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const fStrike = strike(formG, 72, 84, 256, '#EF4444');
  T(formG, 164, 132, 'MPC = 0.8 gives **k = 5**,', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(formG, 164, 156, 'NOT 1 ÷ 0.8 = 1.25!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4. Worked Example: Country Z + Open Economy MPM ('countryz')
  const czSteps = ibeconSteps(d.fg, '[HL] WORKED EXAMPLE: COUNTRY Z & OPEN ECONOMIES', [
    ['LEAKAGES', '0.15 + 0.25 + 0.10 = **MPW 0.50** (MPC 0.50)'],
    ['MULTIPLIER', 'k = 1 ÷ 0.50 = **2.0**'],
    ['GDP GAIN', 'ΔI = $18bn → **ΔY = 2 × $18bn = $36bn**'],
    ['OPEN ECON', '**Singapore/Ireland:** high **MPM** → smaller **k**'],
  ], { w: 720, stroke: IBECON.sky });

  // 5. Worked Example: Country W Closing Deflationary Gap ('countryw')
  const cwSteps = ibeconSteps(d.fg, '[HL] CLOSING A DEFLATIONARY GAP: COUNTRY W', [
    ['OUTPUT GAP', 'Y_fe $560bn − Y $480bn = **$80bn gap**'],
    ['MULTIPLIER', 'MPC = 0.75 → k = 1 ÷ 0.25 = **4**'],
    ['EXACT ΔG', 'ΔG = $80bn ÷ 4 = **$20bn** initial boost!'],
    ['CHECK', 'Spending $80bn overshoots by **$240bn!**'],
  ], { w: 720, stroke: IBECON.gold });

  // 6. Keynesian AS Price-Level Caveat ('aslimit')
  const limG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, limG);
  T(limG, 0, -174, '[HL] REAL MULTIPLIER DEPENDS ON SPARE CAPACITY!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Keynesian AS diagram with 3 zones
  E('line', { x1: -285, y1: 126, x2: 18, y2: 126, stroke: '#F8FAFC', 'stroke-width': 3.2 }, limG);
  E('line', { x1: -285, y1: 126, x2: -285, y2: -124, stroke: '#F8FAFC', 'stroke-width': 3.2 }, limG);
  T(limG, -134, 166, 'Real GDP (Y)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const ylL = G(limG); tr(ylL, -330, 2, 1, -90);
  T(ylL, 0, 0, 'Average Price Level (PL)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3 color-coded segments of Keynesian AS
  E('line', { x1: -272, y1: 70, x2: -130, y2: 70, stroke: '#34D399', 'stroke-width': 5.5 }, limG);
  E('path', { d: 'M -130 70 Q -34 70 -16 -14', fill: 'none', stroke: '#F5B731', 'stroke-width': 5.5 }, limG);
  E('line', { x1: -16, y1: -14, x2: -16, y2: -112, stroke: '#FF6B6B', 'stroke-width': 5.5 }, limG);
  E('line', { x1: -16, y1: -14, x2: -16, y2: 126, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, limG);
  T(limG, -16, 146, 'Y_fe', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right 3 zone cards
  const zCards = [
    ['1. FLAT (SPARE CAPACITY)', 'Full real **k × ΔG** — zero inflation!', '#34D399'],
    ['2. UPWARD INTERMEDIATE', 'Rising **PL** erodes part of real gain!', '#F5B731'],
    ['3. VERTICAL (AT Y_fe)', 'Real multiplier ≈ **0** (pure inflation!)', '#FF6B6B'],
  ];
  zCards.forEach(([hd, bd, col], i) => {
    E('rect', { x: 34, y: -116 + i * 88, width: 304, height: 74, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, limG);
    T(limG, 186, -86 + i * 88, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(limG, 186, -58 + i * 88, bd, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  });

  // 7. SHOWPIECE 2: Crowding-Out Feedback Loop + AD1->AD2->AD3 Pullback ('crowdout')
  const coG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, coG);
  T(coG, 0, -180, '[HL] CROWDING-OUT EFFECT: INTEREST-RATE FEEDBACK LOOP', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: 4-step vertical causal chain
  const coSteps = [
    ['1. Deficit Borrowing (G > T)', 'Govt issues bonds in loanable funds market', '#38BDF8'],
    ['2. Real Interest Rate Spikes', 'Higher funds demand pushes **i₁ → i₂**', '#F5B731'],
    ['3. Private Spending Falls', 'Higher borrowing costs cut **I↓** & **C↓**', '#FF6B6B'],
    ['4. AD Pulls Back Partly/Fully', '**AD₁ → AD₂** snaps back to **AD₃**!', '#FCA5A5'],
  ].map(([hd, bd, col], i) => {
    const r = G(coG); tr(r, -172, -110 + i * 82);
    E('rect', { x: -162, y: -30, width: 324, height: 64, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.4 }, r);
    T(r, 0, -6, hd, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(r, 0, 18, bd, { size: 13.2, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // Right: AD1 -> AD2 -> AD3 diagram
  E('rect', { x: 10, y: -146, width: 326, height: 324, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#FF6B6B', 'stroke-width': 2.4 }, coG);
  T(coG, 173, -118, 'TWO-STEP AD SHIFT', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 56, y1: 112, x2: 314, y2: 112, stroke: '#F8FAFC', 'stroke-width': 2.8 }, coG);
  E('line', { x1: 56, y1: 112, x2: 56, y2: -90, stroke: '#F8FAFC', 'stroke-width': 2.8 }, coG);
  T(coG, 48, -78, 'PL', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(coG, 314, 134, 'Real GDP (Y)', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // SRAS
  E('line', { x1: 72, y1: 88, x2: 288, y2: -76, stroke: '#94A3B8', 'stroke-width': 3.2 }, coG);
  T(coG, 294, -72, 'AS', { size: 13.5, weight: 800, fill: '#CBD5E1' });
  // AD1
  E('line', { x1: 76, y1: -44, x2: 204, y2: 96, stroke: '#38BDF8', 'stroke-width': 3.2 }, coG);
  T(coG, 206, 106, 'AD₁', { size: 13, weight: 800, fill: '#7DD3FC' });
  // AD2 (G↑)
  const coAd2 = G(coG);
  E('line', { x1: 164, y1: -78, x2: 300, y2: 72, stroke: '#34D399', 'stroke-width': 3.6 }, coAd2);
  T(coAd2, 304, 80, 'AD₂', { size: 13.5, weight: 800, fill: '#56D69B' });
  const a12 = arrow(coAd2, 132, -26, 204, -26, { color: '#34D399', width: 3.4, head: 10 });
  // AD3 (Crowding out pullback!)
  const coAd3 = G(coG);
  E('line', { x1: 118, y1: -62, x2: 250, y2: 84, stroke: '#FF6B6B', 'stroke-width': 3.8, 'stroke-dasharray': '7 4' }, coAd3);
  T(coAd3, 254, 94, 'AD₃', { size: 14, weight: 800, fill: '#FF6B6B' });
  const a23 = arrow(coAd3, 238, 22, 198, 22, { color: '#FF6B6B', width: 3.6, head: 10 });
  T(coG, 173, 162, 'Green G↑ → Red pullback (I↓, C↓)', { size: 13.2, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 8. Regimes & Sept 2022 UK Mini-Budget ('regimes')
  const regCmp = ibeconCompare(d.fg,
    { title: 'MONETARIST (NEAR Y_fe)', col: IBECON.bad, body: '• **High / complete crowding out**: scarce savings spike interest rates\n• **UK Sept 2022 Mini-Budget**: £45bn unfunded tax cuts amid high inflation spiked gilt & mortgage yields!\n• Prefer **supply-side reforms**' },
    { title: 'KEYNESIAN (DEEP SLUMP)', col: IBECON.good, body: '• **Low / zero crowding out**: abundant idle savings sit in banks\n• Rising demand revives confidence and can **CROWD IN** private investment!\n• Discretionary fiscal works powerfully' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cascade') - 0.05, { set: 'stage', cast: { elast: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('formula') - 0.05, { set: 'stage', cast: { elast: { x: 225, y: 455, s: 0.96, mood: 'smug' } } })
    .shot(at('countryz') - 0.05, { set: 'stage', cast: { curve: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('countryw') - 0.05, { set: 'stage', cast: { elast: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('aslimit') - 0.05, { set: 'room', cast: { ms_menon: { x: 210, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('crowdout') - 0.05, { set: 'stage', cast: { curve: { x: 225, y: 455, s: 0.96, mood: 'annoyed' } } })
    .shot(at('regimes') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(stmG, at('stm') + 0.06, end('stm') + 0.2, 785, 375);
  d.pop(casG, at('cascade') + 0.06, end('cascade') + 0.2, 785, 375);
  d.pop(formG, at('formula') + 0.06, end('formula') + 0.2, 785, 375);
  d.pop(czSteps, at('countryz') + 0.06, end('countryz') + 0.2, 785, 375);
  d.pop(cwSteps, at('countryw') + 0.06, end('countryw') + 0.2, 785, 375);
  d.pop(limG, at('aslimit') + 0.06, end('aslimit') + 0.2, 785, 375);
  d.pop(coG, at('crowdout') + 0.06, end('crowdout') + 0.2, 785, 375);
  d.pop(regCmp, at('regimes') + 0.06, end('regimes') + 0.2, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('cascade') && t < at('formula')) {
      bars.forEach((b, i) => {
        const p = P(t, at('cascade') + 0.3 + i * 1.15, 0.65, easeOut);
        op(b, clamp(p * 2));
        attr(b.rect, 'height', Math.max(2, b.bh * p));
        attr(b.rect, 'y', 68 - b.bh * p);
      });
      lkArrs.forEach((a, i) => a.set(P(t, at('cascade') + 1.0 + i * 1.15, 0.45, easeOut)));
    }
    if (t >= at('formula') && t < at('countryz')) {
      fStrike.set(P(t, mid('formula', 0.55), 0.5, easeOut));
    }
    if (t >= at('countryz') && t < at('countryw')) {
      czSteps.step(1 + clamp((t - at('countryz')) / 2.0, 0, 3.5));
    }
    if (t >= at('countryw') && t < at('aslimit')) {
      cwSteps.step(1 + clamp((t - at('countryw')) / 1.9, 0, 3.5));
    }
    if (t >= at('crowdout') && t < at('regimes')) {
      coSteps.forEach((r, i) => op(r, P(t, at('crowdout') + 0.2 + i * 1.1, 0.45, easeOut)));
      const p1 = P(t, at('crowdout') + 0.5, 0.9, easeOut);
      op(coAd2, p1); a12.set(p1);
      const p2 = P(t, mid('crowdout', 0.48), 0.9, easeOut);
      op(coAd3, p2); a23.set(p2);
    }
  };
});
