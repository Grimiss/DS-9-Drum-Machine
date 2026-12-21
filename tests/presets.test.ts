import { test } from "node:test";
import assert from "node:assert/strict";
import { demo, drumPresets, presetPattern } from "../src/state.ts";

test("factory presets have twenty distinct grooves per meter with correct lane lengths and no hidden hits", () => {
  assert.equal(drumPresets.length, 40);
  assert.equal(new Set(drumPresets.map(p => p.id)).size, 40);
  for (const meter of ["4/4", "3/4"]) {
    const bank = drumPresets.filter(p => p.meter === meter);
    const length = meter === "4/4" ? 16 : 12;
    assert.equal(bank.length, 20);
    const patterns = bank.map(presetPattern);
    assert.equal(new Set(patterns.map(p => JSON.stringify(p))).size, 20);
    bank.forEach(p => {
      assert.ok(p.hits.length <= 9);
      for (const row of p.hits) for (const hit of row.split(/\s+/).filter(Boolean))
        assert.ok(Number.isInteger(Number(hit)) && Number(hit) >= 1 && Number(hit) <= length);
    });
    for (const p of patterns) {
      assert.equal(p.length, 9);
      assert.ok(p.some(l => l.steps.some(Boolean)));
      for (const lane of p) {
        assert.equal(lane.length, length);
        assert.equal(lane.steps.length, 16);
        assert.ok(lane.steps.slice(length).every(s => s === 0));
      }
    }
  }
});
test("default is a simple editable kick, snare and closed-hat groove", () => {
  const pattern = demo();
  assert.deepEqual(pattern, presetPattern(drumPresets[0]));
  assert.deepEqual(pattern.map(l => l.steps.filter(Boolean).length), [2,2,8,0,0,0,0,0,0]);
  pattern[0].steps[0] = 0;
  pattern[0].length = 1;
  assert.equal(demo()[0].steps[0], 1);
  assert.equal(demo()[0].length, 16);
});
