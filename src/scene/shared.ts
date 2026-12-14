import { Vector3, Color } from "three";
export const cyan = "#00F0FF",
  red = "#FF003C",
  gold = "#FFAA00";
export const glow = (color: string, power = 4) =>
  new Color(color).multiplyScalar(power);
export const hero = new Vector3(-0.72, 0, 3.25);
export const aim = new Vector3(8, 0, 0);
export const keys = new Set<string>();
export const input = { fire: false, dash: false, sound: true, cooldown: 0 };
export type Bot = { pos: Vector3; hp: number; flash: number };
export const bots: Bot[] = [];
export const shots: { pos: Vector3; vel: Vector3 }[] = [];
export const beams: {
  from: Vector3;
  to: Vector3;
  life: number;
  laser: boolean;
}[] = [];
