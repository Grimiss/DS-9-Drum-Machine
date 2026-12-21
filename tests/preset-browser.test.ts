import test from "node:test";
import assert from "node:assert/strict";
import { PatternClock, readUserPresets } from "../src/preset-browser.ts";
import { demo } from "../src/state.ts";

test("live preset changes land on old meter downbeat and restart new meter without resetting transport ticks", () => {
  const clock = new PatternClock();
  assert.equal(clock.isBoundary(15, 16), false);
  assert.equal(clock.isBoundary(16, 16), true);
  clock.change(16, 16);
  assert.equal(clock.local(16), 0);
  assert.deepEqual(clock.position(16, 12), {start: 16, bar: 2});
  assert.equal(clock.isBoundary(27, 12), false);
  assert.equal(clock.isBoundary(28, 12), true);
  clock.change(28, 12);
  assert.equal(clock.local(28), 0);
  assert.deepEqual(clock.position(43, 16), {start: 28, bar: 3});
  assert.equal(clock.isBoundary(44, 16), true);
  clock.reset();
  assert.deepEqual(clock.position(0, 16), {start: 0, bar: 1});
});
test("user presets retain all lane lengths, sound variants and accents in independent copies", () => {
  const lanes = demo();
  lanes[6].steps[0] = 4;
  lanes[6].length = 7;
  const preset = {id:"user-one",name:"My beat",meter:"3/4",lanes};
  const result = readUserPresets(JSON.parse(JSON.stringify([preset, preset, {name:"bad"}])));
  assert.equal(result.length, 1);
  assert.deepEqual(result[0], preset);
  result[0].lanes[6].steps[0] = 0;
  assert.equal(preset.lanes[6].steps[0], 4);
  assert.deepEqual(readUserPresets(null), []);
});
