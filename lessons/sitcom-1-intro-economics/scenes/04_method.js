/* Scene 4: 1.2 Positive vs normative economics, ceteris paribus & equity vs equality.
   Covers 4-step social-science methodology, animated Ceteris Paribus variable-lock console,
   Positive vs Normative comparison (false claims can still be positive!), animated Wealth Tax
   Statement Scanner, Equity vs Equality visual (flat $1,000 vs progressive), and sugar tax policy bridge. */
scene('method', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('devon'); d.who('macro');

  // 1. Economics as a Social Science 4-step loop ('science')
  const sciG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, sciG);
  T(sciG, 0, -178, 'ECONOMICS AS A SOCIAL SCIENCE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sciG, 0, -148, 'Studies human behaviour & institutions — no controlled national labs!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const sciSteps = [
    ['1. OBSERVE', 'Real-world patterns\n(e.g. petrol prices vs fuel)', -175, -62, '#38BDF8'],
    ['2. MODEL', 'Simplified hypotheses &\nbehavioural assumptions', 175, -62, '#34D399'],
    ['3. PREDICT', 'Logical cause-and-effect\nforecasts from model', 175, 86, '#F5B731'],
    ['4. TEST & REFUTE', 'Check empirical data;\nrevise or falsify theory', -175, 86, '#A78BFA'],
  ].map(([h, sub, cx, cy, col]) => {
    const sg = G(sciG); tr(sg, cx, cy);
    E('rect', { x: -136, y: -52, width: 272, height: 104, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -16, h, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, 12, sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return sg;
  });
  const a12 = arrow(sciG, -34, -62, 34, -62, { color: '#FFE45C', width: 4, head: 12 });
  const a23 = arrow(sciG, 175, -6, 175, 30, { color: '#FFE45C', width: 4, head: 12 });
  const a34 = arrow(sciG, 34, 86, -34, 86, { color: '#FFE45C', width: 4, head: 12 });
  const a41 = arrow(sciG, -175, 30, -175, -6, { color: '#FFE45C', width: 4, head: 12 });
  T(sciG, 0, 188, 'Theories are **empirically tested & revised**, never proven once and for all!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 2. Showpiece: Ceteris Paribus Variable-Lock Console ('ceteris')
  const cpG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, cpG);
  T(cpG, 0, -178, 'CETERIS PARIBUS ("ALL OTHER THINGS BEING EQUAL")', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Active causal channel (Left -> Right)
  E('rect', { x: -322, y: -134, width: 256, height: 108, rx: 14, fill: 'rgba(52,211,153,0.16)', stroke: '#34D399', 'stroke-width': 3 }, cpG);
  T(cpG, -194, -92, 'Price of Coffee ↑', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cpG, -194, -56, 'ISOLATED VARIABLE', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const cpArr = arrow(cpG, -58, -80, 58, -80, { color: '#FFE45C', width: 5, head: 15 });
  E('rect', { x: 66, y: -134, width: 256, height: 108, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, cpG);
  T(cpG, 194, -92, 'Qty Demanded ↓', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(cpG, 194, -56, 'PURE CAUSAL EFFECT', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Locked confounding dials below
  T(cpG, 0, 12, 'CONFOUNDING VARIABLES HELD CONSTANT (LOCKED):', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const locks = ['Income', 'Weather', 'Tastes', 'Expectations'].map((lb, i) => {
    const lx = -246 + i * 164;
    const lg = G(cpG); tr(lg, lx, 78);
    E('rect', { x: -72, y: -42, width: 144, height: 84, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 2.5 }, lg);
    T(lg, 0, -10, lb, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(lg, 0, 22, 'LOCKED', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return lg;
  });
  T(cpG, 0, 174, '**IB Evaluation Gold:** In real policy, other things rarely stay equal!', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Positive vs Normative Comparison ('posnorm')
  const pnG = ibeconCompare(d.fg,
    { title: 'POSITIVE STATEMENTS', col: '#38BDF8',
      body: '• Objective: **what is, was, or will be**\n• **Testable / refutable** (can be true OR false!)\n• E.g. "Japan unemployment is 50%" or "+15% min wage cuts retail jobs 3%"' },
    { title: 'NORMATIVE STATEMENTS', col: '#F5B731',
      body: '• Subjective **value judgements** (**what ought to be**)\n• **Not testable** by evidence alone\n• Signal words: **should, ought, fair, unjust, excessive, too high**' },
    { w: 720 });

  // 4. Showpiece: Wealth Tax Statement Scanner ('wealth')
  const wtG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, wtG);
  T(wtG, 0, -178, 'WORKED EXAMPLE: STATEMENT SCANNER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Positive slice (top)
  const posBox = G(wtG);
  E('rect', { x: -322, y: -140, width: 644, height: 132, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3.5 }, posBox);
  const pTag = chip(posBox, 'POSITIVE (TESTABLE)', { size: 17, fill: '#0369A1', stroke: '#7DD3FC', sw: 2, color: '#FFFFFF' }); tr(pTag, -186, -140);
  T(posBox, 0, -84, '"Introducing a 2% wealth tax on assets above $10 million', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(posBox, 0, -56, 'will raise $4 billion annually..."', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(posBox, 0, -24, 'Empirical data can check receipts (even if avoidance lowers it to $2.5 bn!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Normative slice (bottom)
  const normBox = G(wtG);
  E('rect', { x: -322, y: 24, width: 644, height: 132, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3.5 }, normBox);
  const nTag = chip(normBox, 'NORMATIVE (VALUE JUDGEMENT)', { size: 17, fill: '#B45309', stroke: '#FFE45C', sw: 2, color: '#FFFFFF' }); tr(nTag, -150, 24);
  T(normBox, 0, 82, '"…we **should** implement it immediately to create a **fairer** society."', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(normBox, 0, 126, 'No dataset can prove what is "fair" — depends on ethics & priorities!', { size: 16, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  T(wtG, 0, 192, 'Rule: Future predictions are **POSITIVE** if empirical data can refute them!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 5. Equity vs Equality Panel ('equity')
  const eqG = ibeconCompare(d.fg,
    { title: 'EQUALITY (POSITIVE)', col: '#38BDF8',
      body: '• **Sameness** — identical outcomes\n• Statistically measurable (**Gini coefficient**)\n• Example: every household pays a flat **$1,000** tax' },
    { title: 'EQUITY (NORMATIVE)', col: '#56D69B',
      body: '• **Fairness / justice** (value-laden)\n• Often requires **unequal** treatment!\n• Examples: **progressive taxes** (ability to pay) & **means-tested bursaries**' },
    { w: 720 });

  // 6. Policy Bridge: Sugar Tax Example ('policy')
  const polG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, polG);
  T(polG, 0, -168, 'HOW POSITIVE ANALYSIS INFORMS NORMATIVE POLICY', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -124, width: 294, height: 224, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, polG);
  T(polG, -175, -84, 'SHARED POSITIVE FACT', { size: 18.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(polG, -175, -40, 'Sugar tax cuts soda', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(polG, -175, -10, 'sales by **12%**', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C' });
  T(polG, -175, 34, 'AND takes a larger share', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(polG, -175, 62, 'from low-income buyers', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const brArr = arrow(polG, -22, -12, 22, -12, { color: '#FFE45C', width: 5, head: 14 });

  E('rect', { x: 28, y: -124, width: 294, height: 224, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 3 }, polG);
  T(polG, 175, -84, 'NORMATIVE DEBATE', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(polG, 175, -38, 'Economist A: Health gain', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(polG, 175, -12, 'justifies the sugar tax!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(polG, 175, 36, 'Economist B: Regressive', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(polG, 175, 62, 'burden is unfair to the poor!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(polG, 0, 154, 'Positive models predict outcomes · Normative priorities choose goals!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ceteris') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('posnorm') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('wealth') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('equity') - 0.05, { set: 'stage', cast: { macro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('policy') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(sciG, at('science') + 0.06, end('science') + 0.2, 780, 385);
  d.pop(cpG, at('ceteris') + 0.06, end('ceteris') + 0.2, 780, 385);
  d.pop(pnG, at('posnorm') + 0.06, end('posnorm') + 0.2, 780, 385);
  d.pop(wtG, at('wealth') + 0.06, end('wealth') + 0.2, 780, 385);
  d.pop(eqG, at('equity') + 0.06, end('equity') + 0.2, 780, 385);
  d.pop(polG, at('policy') + 0.06, end('policy') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('science') && t <= end('science') + 0.3) {
      sciSteps.forEach((sg, i) => op(sg, P(t, at('science') + 0.2 + i * 0.55, 0.35, pop)));
      [a12, a23, a34, a41].forEach((a, i) => a.set(P(t, at('science') + 0.5 + i * 0.55, 0.35, easeOut)));
    }
    if (t >= at('ceteris') && t <= end('ceteris') + 0.3) {
      cpArr.set(P(t, at('ceteris') + 0.4, 0.8, easeOut));
      locks.forEach((lg, i) => op(lg, P(t, at('ceteris') + 0.25 + i * 0.3, 0.35, pop)));
    }
    if (t >= at('wealth') && t <= end('wealth') + 0.3) {
      op(posBox, P(t, at('wealth') + 0.15, 0.4, pop));
      op(normBox, P(t, mid('wealth', 0.52), 0.4, pop));
    }
    if (t >= at('policy') && t <= end('policy') + 0.4) {
      brArr.set(P(t, mid('policy', 0.3), 0.7, easeOut));
    }
  };
});
