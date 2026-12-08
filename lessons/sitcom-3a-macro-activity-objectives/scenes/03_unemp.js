/* Scene 3: 3.3 Economic Growth, Unemployment, Hidden Joblessness & NRU.
   Showpiece: Actual vs Potential Growth PPC comparator, ILO Labour-Force segmented bar
   (19m + 1m = 20m -> U=5.0%, LFPR=80.0%), Country M discouraged-worker illusion, and S-F-S-C NRU meter! */
scene('unemp', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('macro'); d.who('ms_menon'); d.who('elast'); d.who('devon'); d.who('curve');

  // 1. Actual vs Potential Economic Growth ('growth')
  const grG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, grG);
  T(grG, 0, -178, '3.3 ACTUAL GROWTH  vs  POTENTIAL GROWTH', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left mini PPC: Actual growth (dot moving inside -> frontier)
  E('rect', { x: -332, y: -146, width: 318, height: 248, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, grG);
  T(grG, -173, -116, 'ACTUAL GROWTH', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -286, y1: 42, x2: -64, y2: 42, stroke: '#E2E8F0', 'stroke-width': 2.5 }, grG);
  E('line', { x1: -286, y1: 42, x2: -286, y2: -94, stroke: '#E2E8F0', 'stroke-width': 2.5 }, grG);
  E('path', { d: 'M -286 -82 Q -146 -82 -96 42', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5 }, grG);
  E('circle', { cx: -220, cy: -2, r: 5.5, fill: '#94A3B8' }, grG);
  const actArr = arrow(grG, -214, -6, -158, -36, { color: '#FFE45C', width: 3.5, head: 11 });
  E('circle', { cx: -152, cy: -40, r: 6.5, fill: '#FFE45C' }, grG);
  T(grG, -173, 70, 'Uses idle capacity (AD →)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(grG, -173, 90, 'Move inside PPC to frontier', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right mini PPC: Potential growth (PPC shifts outwards)
  E('rect', { x: 14, y: -146, width: 318, height: 248, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#34D399', 'stroke-width': 2.5 }, grG);
  T(grG, 173, -116, 'POTENTIAL GROWTH', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 60, y1: 42, x2: 282, y2: 42, stroke: '#E2E8F0', 'stroke-width': 2.5 }, grG);
  E('line', { x1: 60, y1: 42, x2: 60, y2: -94, stroke: '#E2E8F0', 'stroke-width': 2.5 }, grG);
  E('path', { d: 'M 60 -52 Q 152 -52 192 42', fill: 'none', stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, grG);
  const potP2 = E('path', { d: 'M 60 -86 Q 198 -86 248 42', fill: 'none', stroke: '#34D399', 'stroke-width': 4 }, grG);
  const potArr = arrow(grG, 152, -16, 198, -42, { color: '#56D69B', width: 3.5, head: 11 });
  T(grG, 173, 70, 'Expands capacity (LRAS →)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(grG, 173, 90, 'Outward shift of entire PPC', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -332, y: 120, width: 664, height: 76, rx: 12, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.2 }, grG);
  T(grG, 0, 148, '**Benefits:** higher living standards, lower cyclical U, stronger tax revenues', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(grG, 0, 176, '**Risks:** demand-pull inflation, rising imports, inequality & environmental harm', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FCA5A5', font: FB });

  // 2. ILO Definition & Exact Formulas ('ilo')
  const iloG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, iloG);
  T(iloG, 0, -176, 'ILO UNEMPLOYMENT DEFINITION & FORMULAS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const iloTags = ['1. Working age', '2. Without work', '3. Available', '4. Actively seeking'].map((txt, i) => {
    const ch = chip(iloG, txt, { size: 15, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', sw: 2, color: '#FFFFFF', w: 154, h: 38 });
    tr(ch, -244 + i * 163, -124);
    return ch;
  });

  const iloForms = [
    ['LABOUR FORCE', 'Labour Force = Employed + Unemployed  (excludes inactive!)', '#34D399'],
    ['UNEMPLOYMENT RATE (%)', '(Unemployed ÷ Labour Force) × 100   — NEVER ÷ total population!', '#FF6B6B'],
    ['PARTICIPATION RATE (LFPR)', '(Labour Force ÷ Working-Age Population) × 100', '#F5B731'],
  ].map(([hd, bd, col], i) => {
    const r = G(iloG); tr(r, 0, -40 + i * 86);
    E('rect', { x: -326, y: -32, width: 652, height: 68, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, r);
    T(r, -304, -5, hd, { size: 16.5, weight: 800, fill: col });
    T(r, -304, 22, bd, { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  // 3. Worked Example [SL]: Unemployment Rate & LFPR ('workedunemp')
  const wuG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, wuG);
  T(wuG, 0, -178, '[SL] WORKED EXAMPLE: UNEMPLOYMENT RATE & LFPR', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Segmented working-age population bar (total width 620 -> 25m -> 24.8 px/m)
  T(wuG, -135, -134, 'Working-Age Population = 25.0 million', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(wuG, 174, -134, '↓ Unemp: 1.0 m', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -310, y: -120, width: 620, height: 52, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: '#475569', 'stroke-width': 2 }, wuG);
  const segEmp = E('rect', { x: -310, y: -120, width: 0, height: 52, rx: 8, fill: '#10B981' }, wuG); // 19/25*620 = 471.2
  const segUn = E('rect', { x: 161.2, y: -120, width: 0, height: 52, fill: '#EF4444' }, wuG);       // 1/25*620 = 24.8
  const segIn = E('rect', { x: 186, y: -120, width: 0, height: 52, rx: 8, fill: '#475569' }, wuG); // 5/25*620 = 124
  T(wuG, -74, -88, 'Employed: 19.0 m', { size: 15.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(wuG, 248, -88, 'Inactive: 5.0 m', { size: 14, weight: 800, anchor: 'middle', fill: '#F8FAFC' });

  // Labour Force bracket
  E('path', { d: 'M -308 -60 L -308 -48 L 184 -48 L 184 -60', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, wuG);
  T(wuG, -62, -26, 'Labour Force = 19.0 + 1.0 = 20.0 million', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Two calculation cards
  const wuC1 = G(wuG); tr(wuC1, -166, 86);
  E('rect', { x: -158, y: -74, width: 316, height: 152, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FF6B6B', 'stroke-width': 2.8 }, wuC1);
  T(wuC1, 0, -40, 'UNEMPLOYMENT RATE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wuC1, 0, -4, '(1.0 ÷ 20.0) × 100', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(wuC1, 0, 42, '= 5.0%', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const wuC2 = G(wuG); tr(wuC2, 166, 86);
  E('rect', { x: -158, y: -74, width: 316, height: 152, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.8 }, wuC2);
  T(wuC2, 0, -40, 'PARTICIPATION RATE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(wuC2, 0, -4, '(20.0 ÷ 25.0) × 100', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(wuC2, 0, 42, '= 80.0%', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });

  T(wuG, 0, 194, 'Dividing 1.0 m by 25.0 m gives 4.0% — **WRONG!** Always divide by Labour Force!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FCA5A5', font: FB });

  // 4. Hidden Unemployment & Country M Puzzle ('hidden')
  const hidG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#F59E0B', 'stroke-width': 4 }, hidG);
  T(hidG, 0, -176, 'HIDDEN UNEMPLOYMENT: THE COUNTRY M ILLUSION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -144, width: 652, height: 86, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, hidG);
  T(hidG, 0, -110, 'Headline: Country M U-Rate dropped **6.4% → 5.5%** with **0 NEW JOBS!**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(hidG, 0, -78, 'Why? **Discouraged workers** stopped actively searching → dropped out of Labour Force!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFFFFF', font: FB });

  const hidItems = [
    ['Discouraged Workers', 'Quit searching → shrink numerator & denominator, lowering U-rate artificially', '#F59E0B'],
    ['Underemployed', 'Involuntary part-time workers counted as "employed" despite wanting full-time hours', '#38BDF8'],
    ['Masked Disparities', 'National averages hide much higher youth, regional & ethnic unemployment', '#A78BFA'],
  ].map(([hd, bd, col], i) => {
    const r = G(hidG); tr(r, 0, -12 + i * 74);
    E('rect', { x: -326, y: -26, width: 652, height: 58, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.4 }, r);
    T(r, -304, -3, hd, { size: 16.5, weight: 800, fill: col });
    T(r, -304, 20, bd, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  // 5. Four Types of Unemployment: S-F-S-C ('fourtypes')
  const ftG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, ftG);
  T(ftG, 0, -178, 'FOUR TYPES OF UNEMPLOYMENT: S · F · S · C', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Outer green dashed box around top 3 (NRU)
  E('rect', { x: -334, y: -146, width: 668, height: 190, rx: 16, fill: 'rgba(52,211,153,0.08)', stroke: '#34D399', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, ftG);
  T(ftG, 0, -120, 'NATURAL RATE OF UNEMPLOYMENT (NRU) — EXISTS EVEN AT Y_fe', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const nruTiles = [
    [-216, -32, 'S · STRUCTURAL', 'Long-term skills or\nlocation mismatch\n(tech / offshoring)', '#34D399'],
    [0, -32, 'F · FRICTIONAL', 'Short temporary\nsearch gap between\nleaving & new job', '#38BDF8'],
    [216, -32, 'S · SEASONAL', 'Predictable annual\nswings in tourism,\nfarming & retail', '#A78BFA'],
  ].map(([tx, ty, hd, bd, col]) => {
    const r = G(ftG); tr(r, tx, ty);
    E('rect', { x: -100, y: -66, width: 200, height: 132, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, 0, -38, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(r, 0, -4 + k * 22, ln, { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return r;
  });

  const cycBox = G(ftG); tr(cycBox, 0, 126);
  E('rect', { x: -334, y: -56, width: 668, height: 112, rx: 14, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 3 }, cycBox);
  T(cycBox, 0, -22, 'C · CYCLICAL (DEMAND-DEFICIENT) UNEMPLOYMENT', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cycBox, 0, 12, 'Layoffs caused by falling Aggregate Demand during recessions (deflationary gap)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cycBox, 0, 38, 'Disappears to **0%** when the economy reaches full-employment output **Y_fe**!', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });

  // 6. NRU & Full Employment Card ('nru')
  const nruG = G(d.fg);
  E('rect', { x: -355, y: -206, width: 710, height: 412, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.emerald, 'stroke-width': 4 }, nruG);
  T(nruG, 0, -156, 'FULL EMPLOYMENT ≠ ZERO UNEMPLOYMENT!', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -112, width: 640, height: 78, rx: 14, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2.8 }, nruG);
  T(nruG, 0, -78, 'NRU = Structural + Frictional + Seasonal', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nruG, 0, -48, 'At full-employment output (Y_fe): Cyclical Unemployment = 0%, while NRU persists!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const nruBar1 = meter(nruG, { w: 580, h: 32, color: '#34D399', label: 'NRU (Structural + Frictional + Seasonal) — always > 0% at Y_fe', labelSize: 16.5, labelFill: '#56D69B' });
  tr(nruBar1, -290, 22);
  const nruBar2 = meter(nruG, { w: 580, h: 32, color: '#F59E0B', label: 'Cyclical Unemployment — drops to 0% at full employment Y_fe!', labelSize: 16.5, labelFill: '#FFE45C' });
  tr(nruBar2, -290, 120);

  d.shot(0, { set: 'stage', cast: { macro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('ilo') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('workedunemp') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('hidden') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('fourtypes') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('nru') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(grG, at('growth') + 0.06, end('growth') + 0.2, 780, 385);
  d.pop(iloG, at('ilo') + 0.06, end('ilo') + 0.2, 785, 385);
  d.pop(wuG, at('workedunemp') + 0.06, end('workedunemp') + 0.2, 780, 385);
  d.pop(hidG, at('hidden') + 0.06, end('hidden') + 0.2, 780, 385);
  d.pop(ftG, at('fourtypes') + 0.06, end('fourtypes') + 0.2, 780, 385);
  d.pop(nruG, at('nru') + 0.06, end('nru') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('growth') && t <= end('growth') + 0.3) {
      actArr.set(P(t, at('growth') + 0.3, 0.7, easeOut));
      const pP = P(t, mid('growth', 0.35), 0.7, easeOut);
      op(potP2, pP); potArr.set(pP);
    }
    if (t >= at('ilo') && t <= end('ilo') + 0.3) {
      iloTags.forEach((c, i) => op(c, P(t, at('ilo') + 0.15 + i * 0.3, 0.35, pop)));
      iloForms.forEach((r, i) => op(r, P(t, mid('ilo', 0.32) + i * 0.7, 0.4, easeOut)));
    }
    if (t >= at('workedunemp') && t <= end('workedunemp') + 0.3) {
      const pB = P(t, at('workedunemp') + 0.25, 0.9, easeOut);
      attr(segEmp, 'width', 471.2 * pB);
      attr(segUn, 'width', 24.8 * pB);
      attr(segIn, 'width', 124 * pB);
      op(wuC1, P(t, mid('workedunemp', 0.42), 0.45, pop));
      op(wuC2, P(t, mid('workedunemp', 0.66), 0.45, pop));
    }
    if (t >= at('hidden') && t <= end('hidden') + 0.3) {
      hidItems.forEach((r, i) => op(r, P(t, at('hidden') + 0.4 + i * 0.8, 0.4, easeOut)));
    }
    if (t >= at('fourtypes') && t <= end('fourtypes') + 0.3) {
      nruTiles.forEach((r, i) => op(r, P(t, at('fourtypes') + 0.2 + i * 0.55, 0.4, pop)));
      op(cycBox, P(t, mid('fourtypes', 0.62), 0.45, pop));
    }
    if (t >= at('nru') && t <= end('nru') + 0.4) {
      nruBar1.set(0.32 * P(t, at('nru') + 0.3, 0.8, easeOut));
      nruBar2.set(0.55 * (1 - P(t, mid('nru', 0.45), 0.9, easeOut)));
    }
  };
});
