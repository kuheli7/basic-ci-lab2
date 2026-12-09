const test = require("node:test");
const assert = require("node:assert");
const { getGrade, average } = require("../src/grade");

test("gives the right grade for each band", () => {
  assert.strictEqual(getGrade(95), "A+");
  assert.strictEqual(getGrade(85), "A");
  assert.strictEqual(getGrade(72), "B");
  assert.strictEqual(getGrade(60), "C");
  assert.strictEqual(getGrade(55), "D");
  assert.strictEqual(getGrade(30), "F");
});

test("rejects marks outside 0-100", () => {
  assert.throws(() => getGrade(120));
  assert.throws(() => getGrade(-5));
});

test("works out the class average", () => {
  assert.strictEqual(average([80, 90, 70]), 80);
  assert.strictEqual(average([]), 0);
});
