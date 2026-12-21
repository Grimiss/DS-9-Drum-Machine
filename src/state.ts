export const names = [
  "KICK",
  "SNARE",
  "CLOSED HI-HAT",
  "OPEN HI-HAT",
  "CLAP",
  "CLAVES",
  "TOMS",
  "PERCUSSION",
  "CYMBAL",
];
export type Lane = { steps: number[]; length: number };
export type Voice = {
  level: number;
  tune: number;
  decay: number;
  tone: number;
  mode: "analog" | "sample";
  start: number;
  end: number;
  pitch: number;
  reverse: boolean;
  sample?: AudioBuffer;
};
export const emptyPattern = (): Lane[] =>
  names.map(() => ({ steps: Array(16).fill(0), length: 16 }));
// Factory presets use one-based sixteenth-note positions in DSM9 lane order.
// Storage remains 16 steps per lane for project compatibility; 3/4 uses 12.
export type PresetMeter = "4/4" | "3/4";
type PresetRow = [name: string, ...hits: string[]];
export type DrumPreset = { id: string; name: string; meter: PresetMeter; hits: string[] };
const fourFour: PresetRow[] = [
  ["Simple Beat","1 9","5 13","1 3 5 7 9 11 13 15"],
  ["Four on the Floor","1 5 9 13","5 13","3 7 11 15","","5 13"],
  ["Half-Time","1 7 11","9","1 5 9 13","15"],
  ["Slow Pulse","1 9","","3 11","","","","","7"],
  ["Soft Shuffle","1 9 12","5 13","1 4 5 8 9 12 13 16"],
  ["Deep House","1 5 9 13","","3 7 11 15","7 15","5 13","","","16"],
  ["Downtempo","1 7 10","5 13","3 5 9 15","","","","","12"],
  ["Broken Beat","1 4 11","7 13","1 3 6 9 12 15","16"],
  ["Electro","1 4 9 11","5 13","3 7 10 15","","13","2 14"],
  ["Motorik","1 5 9 13","5 13","1 3 5 7 9 11 13 15","16","","","","","1"],
  ["Dub Space","1 9","5 13","","7 15","","4 12","","11"],
  ["Minimal Tech","1 5 9 13","","3 11","15","","","7","12"],
  ["Trip Hop","1 7 9 16","5 13","1 3 4 7 9 11 15","","","","","12"],
  ["Syncopated Funk","1 4 7 9 15","5 13","1 3 5 6 9 11 13 14","16","","","12"],
  ["Latin Pulse","1 7 11","5 13","3 7 11 15","","","1 4 7 11 13","","2 8 14"],
  ["Ambient Toms","1 9","","","","","","3 7 11 15","","13"],
  ["Sparse Ritual","1 11","","","","","7 15","5 13","4"],
  ["Cinematic","1 5 11","","1 9","","","","7 10 13 16","","1 9"],
  ["Percussion Grid","1 9","13","3 7 11 15","","","2 8 14","5 12","4 10 16"],
  ["End of Phrase","1 5 9","5 13","1 3 5 7 9 11","15","","","12 14 15 16","","16"],
];
const threeFour: PresetRow[] = [
  ["Simple Waltz","1","5 9","1 3 5 7 9 11"],
  ["Three Pulse","1 5 9","","3 7 11","","5 9"],
  ["Half-Time Waltz","1 8","9","1 5 9","11"],
  ["Quiet Waltz","1","","3 7 11","","","","","9"],
  ["Soft Shuffle","1 9","5","1 4 5 8 9 12"],
  ["Electronic Waltz","1 5 9","5 9","3 7 11","11","","","12"],
  ["Downtempo Three","1 7","5 9","3 7 10","","","","","12"],
  ["Broken Waltz","1 4 10","7","1 3 6 8 11","12"],
  ["Electro Three","1 4 9","5 11","3 7 10","","9","2"],
  ["Motorik Three","1 5 9","5 9","1 3 5 7 9 11","12","","","","","1"],
  ["Dub Waltz","1 9","5","","7 11","","4 8","","10"],
  ["Minimal Three","1 5 9","","3 11","","","","7","12"],
  ["Triplet Feel","1 4 7 10","5 9","1 3 5 7 9 11","","","","","12"],
  ["Funky Three","1 4 7 11","5 9","1 3 5 6 8 10","12","","","8"],
  ["Clave Waltz","1 7","5 9","3 7 11","","","1 4 7 10","","2 8"],
  ["Ambient Toms","1","","","","","","3 7 11","","9"],
  ["Sparse Ritual","1 10","","","","","5 11","3 9","7"],
  ["Cinematic Three","1 5","","1 9","","","","6 8 10 12","","1"],
  ["Percussion Grid","1 9","5","3 7 11","","","2 8","6 11","4 10 12"],
  ["Waltz Fill","1 5","5 9","1 3 5 7","11","","","8 10 11 12","","12"],
];

export const drumPresets: DrumPreset[] = ([["4/4", fourFour], ["3/4", threeFour]] as const)
  .flatMap(([meter, rows]) => rows.map(([name, ...hits], i) => ({
    id: meter + "-" + String(i + 1).padStart(2, "0"), name, meter, hits
  })));
export function presetPattern(preset: DrumPreset): Lane[] {
  const length = preset.meter === "3/4" ? 12 : 16;
  return names.map((_, lane) => {
    const steps = Array<number>(16).fill(0);
    for (const hit of (preset.hits[lane] ?? "").split(/\s+/).filter(Boolean)) {
      const index = Number(hit) - 1;
      if (Number.isInteger(index) && index >= 0 && index < length) steps[index] = 1;
    }
    return { steps, length };
  });
}
export const demo = (): Lane[] => presetPattern(drumPresets[0]);
export const clone = <T>(x: T): T => structuredClone(x);
export const position = (tick: number, length: number) => tick % length;
export const interval = (tick: number, bpm: number, swing: number) =>
  (60 / bpm / 4) * (tick % 2 ? 1 - swing : 1 + swing);
export const voices: Voice[] = names.map(() => ({
  level: 0.7,
  tune: 0.5,
  decay: 0.5,
  tone: 0.5,
  mode: "analog",
  start: 0,
  end: 1,
  pitch: 0.5,
  reverse: false,
}));

/** Mute takes priority; any active solo excludes tracks outside the solo group. */
export const isAudible = (lane:number, muted:boolean[], solo:boolean[]) => !muted[lane] && (!solo.some(Boolean) || !!solo[lane]);

export const slotCount=(lane:number)=>lane<6?1:2;
export const oldLaneOrder=[0,1,2,3,5,6,4,7,8];
