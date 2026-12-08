/* Scene 5: 1.2 Evolution of economic thought (18th to 21st Century).
   Showpiece animated 4-century Timeline spine (18th Smith -> 19th Marginalism/Marx ->
   20th Keynes vs Monetarism -> 21st Behavioural & Doughnut), animated UK 2012 pension nudge bars
   (55% -> 88%), animated Kate Raworth Doughnut (2017) with Social Foundation & Ecological Ceiling,
   and 3-school 12% recession comparison card. */
scene('thought', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('macro'); d.who('elast'); d.who('devon');

  // Helper: 4-century top progress spine inside panels
  const drawSpine = (parent, activeIdx) => {
    E('line', { x1: -260, y1: -146, x2: 260, y2: -146, stroke: '#475569', 'stroke-width': 4 }, parent);
    const cols = ['#F5B731', '#38BDF8', '#A78BFA', '#34D399'];
    const lbls = ['18th c.', '19th c.', '20th c.', '21st c.'];
    for (let i = 0; i < 4; i++) {
      const cx = -240 + i * 160, on = i === activeIdx;
      E('circle', { cx, cy: -146, r: on ? 13 : 8, fill: on ? cols[i] : '#1E293B', stroke: cols[i], 'stroke-width': 3 }, parent);
      T(parent, cx, -118, lbls[i], { size: on ? 17 : 15, weight: 800, anchor: 'middle', fill: on ? cols[i] : '#94A3B8' });
    }
  };

  // 1. 18th Century: Adam Smith (1776) ('smith')
  const smG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#F5B731', 'stroke-width': 4 }, smG);
  T(smG, 0, -184, '18th CENTURY: ADAM SMITH (1776)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  drawSpine(smG, 0);

  E('rect', { x: -322, y: -96, width: 644, height: 186, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 2.5 }, smG);
  T(smG, 0, -60, 'The Wealth of Nations (1776) — Challenging Mercantilism', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(smG, -296, -22, '• **Laissez-faire:** minimal state interference & free competition', { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(smG, -296, 16, '• **Invisible Hand:** self-interest via prices promotes social welfare', { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(smG, -296, 54, '• **Division of labour:** famous **pin factory** multiplies productivity', { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });

  E('rect', { x: -322, y: 108, width: 644, height: 92, rx: 14, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2.5 }, smG);
  T(smG, 0, 144, '**IB Nuance — NOT zero government!**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(smG, 0, 178, 'Smith backed defence, justice, infrastructure, basic education & curbing monopolies!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. 19th Century: Marginalism, Say's Law & Marx (1867) ('marx')
  const mxG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, mxG);
  T(mxG, 0, -184, '19th CENTURY: CLASSICAL MARGINALISM vs MARX', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  drawSpine(mxG, 1);

  E('rect', { x: -326, y: -96, width: 312, height: 292, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, mxG);
  T(mxG, -170, -60, 'CLASSICAL & MARGINALISM', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(mxG, -170, -24, 'Jevons · Menger · Walras · Marshall', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(mxG, -308, 16, '• **Marginal utility:** extra satisfaction', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });
  T(mxG, -296, 40, 'from one more unit → D & S curves', { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });
  T(mxG, -308, 86, '• **Say\'s Law:** "supply creates its own', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(mxG, -296, 110, 'demand" — flexible wages & prices', { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });
  T(mxG, -296, 134, 'self-correct to **full employment**', { size: 15.5, weight: 700, fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  E('rect', { x: 14, y: -96, width: 312, height: 292, rx: 16, fill: 'rgba(239,68,68,0.10)', stroke: '#F87171', 'stroke-width': 3 }, mxG);
  T(mxG, 170, -60, 'KARL MARX (1867)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mxG, 170, -24, 'Das Kapital · Victorian factory crisis', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(mxG, 32, 16, '• Workers create value; capitalists', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(mxG, 44, 40, 'capture **surplus value** as profit', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });
  T(mxG, 32, 86, '• Wealth concentrates → recurring', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(mxG, 44, 110, '**overproduction crises** until', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(mxG, 44, 134, 'collective ownership replaces it', { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });

  // 3. 20th Century: Keynes (1936) vs Monetarism / New Classical (1970s–80s) ('keynes' & 'monet')
  const k20G = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#A78BFA', 'stroke-width': 4 }, k20G);
  const k20Title = T(k20G, 0, -184, '20th CENTURY: KEYNES vs MONETARISM', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  drawSpine(k20G, 2);

  const keyBox = G(k20G);
  E('rect', { x: -326, y: -96, width: 312, height: 294, rx: 16, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3.5 }, keyBox);
  T(keyBox, -170, -60, 'J. M. KEYNES (1936)', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(keyBox, -170, -30, 'Trigger: 1930s Great Depression (25% U)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(keyBox, -308, 12, '• **Aggregate demand** drives output', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(keyBox, -308, 48, '• **Sticky downward wages** & weak', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#C4B5FD', font: FB });
  T(keyBox, -296, 72, '**animal spirits** trap recessions', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(keyBox, -308, 114, '• Active **fiscal stimulus** (G ↑, T ↓)', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(keyBox, -296, 140, 'within mixed capitalism!', { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });

  const monBox = G(k20G);
  E('rect', { x: 14, y: -96, width: 312, height: 294, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 3.5 }, monBox);
  T(monBox, 170, -60, 'MONETARISM / NEW CLASSICAL', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(monBox, 170, -30, 'Trigger: 1970s Stagflation (π ↑ + U ↑)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(monBox, 32, 12, '• **Friedman · Hayek · Lucas**', { size: 16.5, weight: 800, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(monBox, 32, 48, '• Excess money growth → inflation', { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  T(monBox, 32, 84, '• State intervention creates **lags**', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });
  T(monBox, 32, 120, '• Revived **laissez-faire**, deregulation,', { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });
  T(monBox, 44, 144, 'privatisation & monetary control', { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });

  // 4. 21st Century Part 1: Behavioural Economics + UK Pension Nudge Bar ('behav')
  const bhG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#34D399', 'stroke-width': 4 }, bhG);
  T(bhG, 0, -184, '21st CENTURY: BEHAVIOURAL ECONOMICS', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  drawSpine(bhG, 3);

  E('rect', { x: -326, y: -96, width: 320, height: 288, rx: 16, fill: 'rgba(56,189,248,0.09)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bhG);
  T(bhG, -166, -60, 'BEYOND HOMO ECONOMICUS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bhG, -166, -30, 'Kahneman · Tversky · Thaler', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(bhG, -306, 12, '• **Bounded rationality**', { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(bhG, -306, 48, '• **Bounded self-control**', { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(bhG, -306, 84, '• **Bounded selfishness**', { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(bhG, -306, 124, '• Biases: anchoring, framing,', { size: 16, weight: 700, fill: '#CBD5E1', font: FB });
  T(bhG, -294, 148, 'loss aversion & status-quo bias', { size: 16, weight: 700, fill: '#CBD5E1', font: FB });

  // Right: UK 2012 Opt-Out Pension Nudge Bar Jump (55% -> 88%)
  E('rect', { x: 10, y: -96, width: 316, height: 288, rx: 16, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, bhG);
  T(bhG, 168, -60, 'UK PENSION NUDGE (2012)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bhG, 168, -32, 'Choice architecture: Opt-in → Opt-out', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const barOptIn = meter(bhG, { w: 252, h: 30, color: '#94A3B8', label: 'Opt-in before 2012 (~55%)', labelSize: 16 }); tr(barOptIn, 42, 22);
  const barOptOut = meter(bhG, { w: 252, h: 30, color: '#34D399', label: 'Auto opt-out after 2012 (~88%!)', labelSize: 16 }); tr(barOptOut, 42, 102);
  T(bhG, 168, 170, 'Huge jump — WITHOUT any ban!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Showpiece: Animated Kate Raworth Doughnut (2017) + Circular Economy ('doughnut')
  const dnG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#34D399', 'stroke-width': 4 }, dnG);
  T(dnG, 0, -184, 'CIRCULAR ECONOMY & RAWORTH\'S DOUGHNUT (2017)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated Doughnut visual on left
  const donut = G(dnG); tr(donut, -158, 12);
  E('circle', { r: 146, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, donut);
  E('circle', { r: 118, fill: 'rgba(34,197,94,0.34)', stroke: '#34D399', 'stroke-width': 4 }, donut);
  E('circle', { r: 58, fill: '#0D1D1A', stroke: '#F5B731', 'stroke-width': 4 }, donut);
  const spinRing = E('circle', { r: 88, fill: 'none', stroke: 'rgba(255,228,92,0.55)', 'stroke-width': 3, 'stroke-dasharray': '14 14' }, donut);
  T(donut, 0, -128, 'ECOLOGICAL CEILING', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(donut, 0, -82, 'SAFE & JUST', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(donut, 0, 78, 'SAFE SPACE', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(donut, 0, 95, 'FOR HUMANITY', { size: 12, weight: 800, anchor: 'middle', fill: '#D1FAE5' });
  T(donut, 0, -4, 'SOCIAL', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(donut, 0, 14, 'FOUNDATION', { size: 12, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: Circular + Amsterdam cards
  E('rect', { x: 14, y: -136, width: 312, height: 144, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, dnG);
  T(dnG, 170, -104, 'CIRCULAR ECONOMY', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(dnG, 170, -74, 'Rejects linear "take–make–dispose"', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(dnG, 170, -44, 'Repair · Reuse · Remanufacture · Recycle', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(dnG, 170, -14, 'Real world: Fairphone & EU Right-to-Repair', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: 14, y: 24, width: 312, height: 144, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, dnG);
  T(dnG, 170, 56, 'AMSTERDAM CITY MODEL (2020)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dnG, 170, 88, 'First major city adopting Doughnut', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dnG, 170, 116, 'Halve raw-material use by 2030', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(dnG, 170, 144, '100% circular economy by 2050!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. Worked Example: Three Schools on a 12% Unemployment + High-Carbon Recession ('crisis')
  const crG = ibeconSteps(d.fg, 'AO3 CONTRAST: 12% UNEMPLOYMENT + HIGH CARBON', [
    ['CLASSICAL', 'Wait for flexible wages to self-correct'],
    ['KEYNESIAN', 'Boost AD via active fiscal stimulus'],
    ['DOUGHNUT', 'Green transit, retrofits & recycling!'],
  ], { w: 720, stroke: IBECON.accent });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('marx') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('keynes') - 0.05, { set: 'stage', cast: { macro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('monet') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('behav') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('doughnut') - 0.05, { set: 'stage', cast: { macro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('crisis') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(smG, at('smith') + 0.06, end('smith') + 0.2, 780, 385);
  d.pop(mxG, at('marx') + 0.06, end('marx') + 0.2, 780, 385);
  d.pop(k20G, at('keynes') + 0.06, end('monet') + 0.2, 780, 385);
  d.pop(bhG, at('behav') + 0.06, end('behav') + 0.2, 780, 385);
  d.pop(dnG, at('doughnut') + 0.06, end('doughnut') + 0.2, 780, 385);
  d.pop(crG, at('crisis') + 0.06, end('crisis') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('keynes') && t <= end('monet') + 0.3) {
      const inMon = t >= at('monet') - 0.05;
      setText(k20Title, inMon ? '20th CENTURY: MONETARIST COUNTER-REVOLUTION' : '20th CENTURY: THE KEYNESIAN REVOLUTION (1936)');
      op(keyBox, inMon ? 0.45 : 1);
      op(monBox, inMon ? 1 : 0.25);
    }
    if (t >= at('behav') && t <= end('behav') + 0.3) {
      barOptIn.set(0.55 * P(t, mid('behav', 0.35), 0.7, easeOut));
      barOptOut.set(0.88 * P(t, mid('behav', 0.55), 0.8, easeOut));
    }
    if (t >= at('doughnut') && t <= end('doughnut') + 0.3) {
      tr(spinRing, 0, 0, 1, (t * 14) % 360);
    }
    if (t >= at('crisis') && t <= end('crisis') + 0.4) {
      crG.step(1 + 2.5 * P(t, at('crisis') + 0.2, end('crisis') - at('crisis') - 1.2, linear));
    }
  };
});
