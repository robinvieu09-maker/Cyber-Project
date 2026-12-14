import { input } from "./scene/shared";
let play: typeof import("zzfx").zzfx | undefined;
export function unlock() {
  import("zzfx").then((m) => (play = m.zzfx));
}
export function tone(freq: number, length = 0.08, slide = -0.5) {
  if (input.sound && play)
    play(0.17, 0.03, freq, 0.003, 0.02, length, 0, 1, slide);
}
