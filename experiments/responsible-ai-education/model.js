const model = {
  title: 'Responsible AI in higher education',
  area: 'Curriculum and faculty development',
  question: 'Can students gain AI skills while course oversight falls behind?',
  description: 'Students check AI-generated designs against specifications. Faculty build the same checks into assessment rubrics. Compare what each group sustains when both receive the same training opportunities.',
  reference: 'This exercise applies Human-Centered Learning Mechanics to two groups. It explores how access to relevant AI training, uptake in everyday work and barriers to responsible use jointly shape capability over time.',
  controls: [
    ['Learning opportunities', '%', 0, 100, 5, 80],
    ['Student practice', '%', 0, 100, 5, 85],
    ['Faculty integration', '%', 0, 100, 5, 35],
    ['Shared barriers', '%', 0, 100, 5, 30]
  ],
  presets: [
    ['Uneven uptake', [80, 85, 35, 30]],
    ['Coordinated practice', [80, 85, 75, 30]],
    ['Overloaded programme', [95, 85, 75, 80]]
  ],
  chart: 'Capability in student work and programme assessment',
  x: 'Months',
  y: 'Index points',
  formula: 'R = χI / (D + 0.20)   •   dC/dt = 4R − 0.10C',
  notes: [
    'Use fractions for opportunity I, uptake χ and barriers D. Students apply checks in their work. Faculty embed checks in assessment, representing institutional practice. Barriers such as workload and unclear rules affect both groups. The offset 0.20 keeps the denominator positive.',
    'Each capability index C starts at 40 points. With fixed inputs it approaches 40R, so a readiness ratio R above one implies growth from the starting level. The indices can exceed 100. They are hypothetical trajectories for two groups, unsuitable for grading students or ranking institutions.'
  ],
  exercise: 'Start with uneven uptake and raise opportunities to 100%. Can faculty practice grow? Restore the original settings and identify the first faculty integration setting that produces growth.',
  run([opportunities, student, faculty, barriers]) {
    const labels = Array.from({length: 19}, (_, t) => t);
    const readiness = uptake => (opportunities / 100) * (uptake / 100) / (barriers / 100 + 0.20);
    const rs = readiness(student), rf = readiness(faculty);
    // Exact constant-input solution with C(0) = 40 and equilibrium C = 40R.
    const path = r => labels.map(t => 40 + 40 * (r - 1) * (-Math.expm1(-0.10 * t)));
    const cohort = path(rs), programme = path(rf);
    const trend = r => Math.abs(r - 1) < 1e-10 ? 'holds steady' : r > 1 ? 'grows' : 'declines';
    const a = trend(rs), b = trend(rf);
    const verdict = a !== b ? 'The two groups follow different paths'
      : a === 'grows' ? 'Both groups build capability'
      : a === 'declines' ? 'Both groups lose capability'
      : 'Both groups maintain their starting levels';
    const detail = 'Student capability ' + a + ' and programme capability ' + b + '. Each group needs uptake times opportunity above ' + ((barriers + 20) / 100).toFixed(2) + ' to exceed its initial 40 points.';
    return {
      metrics: [
        ['Student practice', cohort[18].toFixed(1) + ' pts', 'Month 18 · readiness ' + rs.toFixed(3)],
        ['Programme assessment', programme[18].toFixed(1) + ' pts', 'Month 18 · readiness ' + rf.toFixed(3)],
        ['Capability gap', Math.abs(cohort[18] - programme[18]).toFixed(1) + ' pts', 'Absolute difference at month 18']
      ],
      verdict, detail, labels,
      lines: [
        ['Student work', cohort],
        ['Institutional practice', programme],
        ['Starting level', labels.map(() => 40)]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
