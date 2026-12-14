import { Kit, orange, iron, steel, black, brass } from "./Kit";
import { red } from "./shared";
const k = new Kit();
k.plate([0, -0.55, 0], [22, 1.08, 14], black, undefined, 0, 0.18);
k.plate([14, -0.27, 0], [6, 0.52, 3.55], iron);
for (let i = 0; i < 32; i++)
  k.plate([11 + i * 0.18, 0.01, 0], [0.09, 0.035, 3.3], black, undefined, 0, 0);
for (const s of [-1, 1]) {
  const z = s * 7;
  k.plate([0, -0.3, z], [22.3, 0.52, 0.33], steel);
  for (let j = 0; j < 3; j++) {
    const y = -0.52 - j * 0.39;
    k.pipe(
      [
        [-12, y - 5, z],
        [-11.4, y, z],
        [-8, y, z + s * 0.4],
        [8, y, z + s * 0.4],
        [11.3, y, z],
        [12, y - 5, z],
      ],
      0.175,
      j === 1 ? brass : iron,
    );
  }
  for (let x = -10; x <= 10; x += 2) {
    k.plate([x, -0.45, z + s * 0.39], [0.25, 1.6, 0.65], iron, [
      s * 0.24,
      0,
      0,
    ]);
    k.plate([x, 0.11, z], [1.87, 0.26, 0.38], black);
    k.plate([x, 0.24, z], [1.77, 0.06, 0.24], steel);
    k.plate(
      [x, 0.28, z],
      [x % 4 ? 0.44 : 1.26, 0.04, 0.085],
      x % 4 ? orange : "#c2eaff",
      undefined,
      3,
      0,
    );
    k.plate(
      [x, 0.39, z + 0.15 * s],
      [0.064, 0.8, 0.065],
      steel,
      undefined,
      0,
      0,
    );
    if (s < 0 && x % 4 === 0) {
      k.drum([x, 1.15, z], 0.05, 2.25, steel);
      k.plate([x, 2.19, z], [0.67, 0.24, 0.31], black, [0.55, 0, 0]);
      k.plate(
        [x, 2.16, z + 0.13],
        [0.58, 0.125, 0.11],
        x === 0 ? "#abdaff" : orange,
        [0.55, 0, 0],
        5,
      );
    }
  }
  for (const y of [0.5, 0.8])
    k.pipe(
      [
        [-10, y, z + s * 0.15],
        [0, y, z + s * 0.15],
        [10, y, z + s * 0.15],
      ],
      0.024,
      y === 0.8 ? brass : steel,
    );
  for (let j = 0; j < 4; j++)
    k.pipe(
      [
        [-14, 4 + j * 0.22, z + s],
        [-7, (s === 1 ? 0.44 : 1) + j * 0.21, z + s * 1.1],
        [0, s === 1 ? 0.63 : 2.2, z],
        [6, 0.55 + j * 0.26, z + s * 0.6],
        [14, 5, z],
      ],
      0.024 + j * 0.009,
      black,
    );
  for (let j = 0; j < 3; j++) {
    const x = s * (11.35 + j * 0.59);
    k.pipe(
      [
        [x, -8, 10],
        [x, -1, 7],
        [x, -0.84, 4],
        [x, -0.9, -6],
        [x, -4, -9],
        [x, -16, -11],
      ],
      0.28,
      j === 1 ? brass : iron,
    );
    for (let n = -5; n <= 5; n += 2) {
      k.drum([x, -0.85, n], 0.37, 0.22, black, 0.37, 0, 16, [
        Math.PI / 2,
        0,
        0,
      ]);
      k.drum([x, -0.85, n], 0.38, 0.1, steel, 0.38, 0, 16, [Math.PI / 2, 0, 0]);
    }
  }
  // Lower maintenance gallery
  k.plate([0, -3, s * 8], [27, 0.28, 1.1], iron);
  for (let i = -40; i < 41; i++)
    k.plate(
      [i * 0.32, -2.83, s * 8],
      [0.16, 0.06, 1.1],
      black,
      undefined,
      0,
      0,
    );
  k.plate([0, -2.86, s * 8 + 0.54], [27, 0.07, 0.07], orange, undefined, 2, 0);
  // Power couplers and armoured entry gate
  for (const x of [-10.65, 10.68]) {
    const a = x < 0 ? 4.7 : 1.98;
    k.plate([x, 0.43, s * a], [0.8, 0.85, 0.82], iron, [-s * 0.2, 0, 0]);
    k.drum([x, 1, s * a], 0.25, 1, black, 0.37);
    k.drum([x, 1.54, s * a], 0.18, 0.53, x < 0 ? orange : red, 0.22, 4);
    k.drum([x, 1.86, s * a], 0.25, 0.13, steel);
    for (let j = 0; j < 4; j++)
      k.pipe(
        [
          [x, 0.85, s * a],
          [x - 0.4, 0.17, s * (a + 0.75)],
          [x - 0.7, 0.056, s * (a + 1 + j * 0.21)],
          [x - 1.6, 0.04, s * 6.6],
        ],
        0.043,
        j === 2 ? brass : black,
      );
  }
  k.plate([12, 0.07, s * 1.5], [6, 0.08, 0.08], red, undefined, 2, 0);
  for (let i = 0; i < 6; i++)
    k.plate(
      [9.5 - i * 1.8, 0.025, s * 0.2],
      [0.62, 0.023, 0.042],
      red,
      [0, -s * 0.7, 0],
      2,
      0,
    );
  for (let i = 0; i < 3; i++)
    k.pipe(
      [
        [-1 + i * 0.11, 0.05, s * 7],
        [-2 + i * 0.16, 0.07, s * 5.6],
        [-4 + i * 0.2, 0.04, s * 4.85],
        [-4.5 + i * 0.15, 0.06, s * 2],
        [-3, 0.35, 0],
      ],
      0.045,
      i === 1 ? brass : black,
    );
}
k.plate([5, 0.032, 0], [15, 0.03, 0.028], red, undefined, 3, 0);
export const Plant = k.finish();
