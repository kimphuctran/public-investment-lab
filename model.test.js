'use strict';
const assert = require('node:assert/strict');
const model = require('./model.js');
const near = (a,b) => assert.ok(Math.abs(a-b) < 1e-8, a + ' differs from ' + b);
const run = p => model.run(p).lines.map(line => line[1]);
const [release, scarce, full] = model.presets.map(([, p]) => run(p));
assert.ok(release[0][12] > release[1][12]);
assert.deepEqual(scarce[0], scarce[1]);
assert.deepEqual(full[0], full[1]);
const [free, locked] = run([40, 0, 6, 0]);
near(free[1], 6);
near(free[2], 12);
near(free[12], 12);
near(locked[12], 0);
const exhausted = run([42, 100, 5, 20])[0];
near(exhausted[1], 2);
near(exhausted[12], 2 * 0.8**11);
for (const budget of [40,60,120]) for (const effort of [0,45,100])
for (const slots of [0,3,12]) for (const lapse of [0,15,40]) {
  const paths = run([budget,effort,slots,lapse]);
  for (const policy of [0,1]) {
    const active = paths[policy];
    let paid = 0;
    for (let q=1; q<=12; q++) {
      const reviews = active[q] - active[q-1] * (1 - lapse/100);
      assert.ok(reviews >= -1e-9 && reviews <= slots + 1e-9);
      assert.ok(paths[0][q] >= paths[1][q] - 1e-9);
      assert.ok(active[q] <= paths[2][q] + 1e-9);
      paid += reviews;
    }
    const available = budget - 40 + (policy === 0 ? 20 * (1-effort/100) : 0);
    assert.ok(paid <= available + 1e-9);
  }
}
console.log('Public budget, settlement, capacity and lapse checks passed.');
