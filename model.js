'use strict';

const model = {
  title: 'Public investment and review capacity',
  area: 'Public investment',
  question: 'Does releasing unused funding put more AI services into operation?',
  description: 'A public fund co-finances 20 AI pilots. Each installed service needs a current qualification. Compare two rules for unused commitments as reviewers clear the queue and some qualifications lapse.',
  reference: 'Public investment under revocable qualification separates installed capacity from usable service. This simplified cohort illustrates how contingent commitments and review capacity jointly affect service over time.',
  controls: [
    ['Initial public budget', 'units', 40, 120, 2, 60],
    ['Partner contribution', '%', 0, 100, 5, 40],
    ['Reviews per quarter', 'slots', 0, 12, 1, 5],
    ['Qualification lapse', '%', 0, 40, 5, 15]
  ],
  presets: [
    ['Release matters', [60, 40, 5, 15]],
    ['Short of reviewers', [96, 40, 1, 15]],
    ['Full matching payment', [60, 100, 5, 15]]
  ],
  chart: 'Qualified services under two settlement rules',
  x: 'Quarter',
  y: 'Service equivalents',
  formula: 'Reviews = min(slots, free funds, installed − still qualified)   ·   Active = still qualified + reviews',
  notes: [
    'The fund reserves 40 units up front. Each pilot receives one unit plus a match equal to the partner fraction e, so 20(1 − e) units remain unused. They become available in quarter 1 under release or stay locked for all 12 quarters. Installed capacity is assumed to be 12 + 8e in both cases.',
    'All services start unqualified. Each quarter a fixed fraction of prior qualifications lapses before review. One review costs one unit and qualifies one service. Fractional service equivalents represent a divisible cohort. This illustration fixes contributions and omits strategic responses, delivery shocks and new awards.'
  ],
  exercise: 'In the first scenario, reduce review capacity to one slot and compare the two qualification curves. Restore five slots, set the lapse rate to zero and explain when unused commitments affect service.',
  run([budget, share, slots, lapse]) {
    const e = share / 100;
    const installed = 12 + 8 * e;
    const unused = 20 * (1 - e);
    const labels = Array.from({length: 13}, (_, q) => q);
    const track = released => {
      let cash = budget - 40 + released;
      let active = 0;
      const path = [0];
      for (let q = 1; q <= 12; q++) {
        const retained = active * (1 - lapse / 100);
        const reviews = Math.min(installed - retained, slots, cash);
        active = retained + reviews;
        cash -= reviews;
        path.push(active);
      }
      return {path, cash};
    };
    const open = track(unused);
    const locked = track(0);
    const area = a => a.reduce((x, v) => x + v, 0);
    const difference = area(open.path) - area(locked.path);
    const fmt = n => Math.abs(n) < 1e-9 ? '0' : n > 0 && n < 0.005 ? '<0.005' : n.toFixed(2);
    const verdict = !slots ? 'No reviews can take place' :
      !unused ? 'Full matching leaves no funds to release' :
      difference > 1e-9 ? 'Release increases cumulative service' :
      open.path[12] < installed - 1e-9 ? 'Review slots limit service under both rules' :
      'Both rules fund the same review schedule';
    return {
      metrics: [
        ['Funds released', fmt(unused), 'Units available from quarter 1'],
        ['Active with release', fmt(open.path[12]), 'Service equivalents in quarter 12'],
        ['Extra service', fmt(difference), 'Service-quarters gained over 12 quarters']
      ],
      verdict,
      detail: 'Of ' + fmt(installed) + ' installed equivalents, ' + fmt(locked.path[12]) +
        ' operate in quarter 12 with funds locked and ' + fmt(open.path[12]) +
        ' with release. Free funds left under release total ' + fmt(open.cash) + ' units.',
      labels, lines: [
        ['Released', open.path],
        ['Locked', locked.path],
        ['Installed', labels.map(() => installed)]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
