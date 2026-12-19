const assert = require('node:assert/strict');
const model = require('./model.js');
const paths = values => model.run(values).lines.map(([, ys]) => ys);
const near = (x, y) => assert.ok(Math.abs(x - y) < 1e-9, x + ' != ' + y);
const trials = model.presets.map(([, values]) => model.run(values));
assert.equal(new Set(trials.map(t => t.verdict)).size, 3);
const [students, faculty] = paths(model.presets[0][1]);
assert.ok(students[18] > 40 && faculty[18] < 40);
assert.ok(paths([100, 85, 35, 30])[1][18] < 40);
assert.ok(paths([80, 85, 60, 30])[1][18] < 40);
assert.ok(paths([80, 85, 65, 30])[1][18] > 40);
const balanced = paths([100, 50, 50, 30]);
assert.deepEqual(balanced[0], balanced[2]);
assert.deepEqual(balanced[1], balanced[2]);
const idle = paths([0, 100, 100, 0]);
near(idle[0][18], 40 * Math.exp(-1.8));
assert.deepEqual(idle, paths([100, 0, 0, 100]));
const swapped = paths([80, 35, 85, 30]);
assert.deepEqual(swapped[0], faculty);
assert.deepEqual(swapped[1], students);
for (const i of [0, 50, 80, 100]) {
  for (const s of [0, 50, 100]) {
    for (const f of [0, 35, 100]) {
      for (const d of [0, 30, 100]) {
        const run = paths([i, s, f, d]);
        [s, f].forEach((uptake, index) => {
          const steady = 40 * i * uptake / (100 * (d + 20));
          let c = 40;
          for (const point of run[index]) {
            near(point, c);
            c = steady + (c - steady) * Math.exp(-0.1);
          }
        });
      }
    }
  }
}
