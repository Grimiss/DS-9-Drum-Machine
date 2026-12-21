import type { Lane } from "./state";
import type { Meter } from "./song";

export type UserPreset = { id: string; name: string; meter: Meter; lanes: Lane[] };
const validMeters = ["2/4","3/4","4/4","5/4","6/8","7/8","9/8","12/8"];
export function readUserPresets(value: unknown): UserPreset[] {
  if (!Array.isArray(value)) return [];
  const ids = new Set<string>();
  const result: UserPreset[] = [];
  for (const p of value) {
    if (!p || typeof p.id !== "string" || !p.id.startsWith("user-") || ids.has(p.id) ||
        typeof p.name !== "string" || !p.name.trim() || p.name.length > 60 ||
        !validMeters.includes(p.meter) || !Array.isArray(p.lanes) || p.lanes.length !== 9 ||
        !p.lanes.every((lane: Lane) => lane && Number.isInteger(lane.length) && lane.length >= 1 && lane.length <= 16 &&
          Array.isArray(lane.steps) && lane.steps.length === 16 && lane.steps.every(v => [0,1,2,3,4].includes(v)))) continue;
    ids.add(p.id);
    result.push(structuredClone(p));
    if (result.length === 128) break;
  }
  return result;
}

/** Keep the global transport running while restarting the pattern at its new downbeat. */
export class PatternClock {
  origin = 0;
  barOffset = 0;
  local(tick: number) { return Math.max(0, tick - this.origin); }
  position(tick: number, length: number) {
    const bar = Math.floor(this.local(tick) / length);
    return { start: this.origin + bar * length, bar: this.barOffset + bar + 1 };
  }
  isBoundary(tick: number, length: number) { return tick >= this.origin && this.local(tick) % length === 0; }
  change(tick: number, oldLength: number) {
    this.barOffset += Math.floor(this.local(tick) / oldLength);
    this.origin = tick;
  }
  reset() { this.origin = 0; this.barOffset = 0; }
}
