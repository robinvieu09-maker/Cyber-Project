import { Kit, black, iron, steel, bone, brass, tau } from "./Kit";
import { cyan, gold } from "./shared";
function mount(c: string) {
  const k = new Kit();
  k.drum([0, 0.09, 0], 0.93, 0.18, black, 1.08, 0, 32);
  k.drum([0, 0.19, 0], 0.8, 0.12, iron, 0.91);
  k.ring(0.25, 0.68, 0.018, c, 3);
  k.ring(0.27, 0.53, 0.024, steel);
  k.drum([0, 0.27, 0], 0.45, 0.06, black);
  k.radial(12, (i) => {
    k.plate(
      [0, 0.18, 0.91],
      [0.41, 0.2, 0.24],
      i % 3 ? steel : brass,
      [0.36, 0, 0],
    );
    k.drum([0, 0.295, 0.88], 0.055, 0.046, black, 0.055, 0, 6);
    k.plate([0, 0.18, 1.04], [0.22, 0.047, 0.03], c, undefined, 3, 0);
  });
  return k.finish();
}
export const Base = mount(cyan),
  Refinery = mount(gold);
const jack = new Kit();
jack.drum([0, 0.53, 0], 0.31, 0.54, iron, 0.46);
jack.drum([0, 0.73, 0], 0.45, 0.12, black);
jack.ring(0.66, 0.38, 0.04, cyan, 3);
jack.radial(6, () =>
  jack.drum([0, 0.48, 0.42], 0.06, 0.48, steel, 0.1, 0, 8, [-0.28, 0, 0]),
);
export const Jack = jack.finish();
const pump = new Kit();
pump.drum([0, 0.07, 0], 0.29, 1.4, gold, 0.34, 3);
pump.radial(5, () => {
  pump.drum([0, 0.11, 0.44], 0.12, 1.39, black, 0.17);
  pump.drum([0, 0.24, 0.44], 0.14, 0.42, brass);
  pump.pipe(
    [
      [0, -0.3, 0.5],
      [0, 0.4, 0.6],
      [0, 0.86, 0.46],
      [0, 0.9, 0.16],
    ],
    0.052,
    steel,
  );
  pump.plate([0, 0.07, 0.61], [0.06, 0.7, 0.04], gold, undefined, 4);
});
for (const y of [-0.47, 0.74, 0.91])
  pump.drum([0, y, 0], 0.51, 0.13, iron, 0.56);
pump.ring(0.99, 0.33, 0.045, gold, 4);
pump.drum([0, 1.03, 0], 0.14, 0.23, gold, 0.26, 2);
export const Pump = pump.finish();
function tower(laser: boolean) {
  const k = new Kit();
  k.shell([0, 0.11, 0], [0.5, 0.4, 0.57], iron);
  k.plate(
    [0, 0.33, -0.12],
    [0.5, 0.25, 0.73],
    laser ? bone : steel,
    [0.19, 0, 0],
  );
  for (let i = 0; i < 5; i++)
    k.plate([0, 0.44 - i * 0.02, -0.12 - i * 0.08], [0.34, 0.04, 0.034], black);
  for (const s of [-1, 1]) {
    k.plate(
      [s * 0.46, 0.09, -0.075],
      [0.26, 0.55, 0.81],
      laser ? steel : brass,
      [0.2, 0, s * 0.14],
    );
    k.plate([s * 0.49, 0.34, 0], [0.083, 0.04, 0.51], cyan, [0.2, 0, 0], 3);
    k.pipe(
      [
        [s * 0.42, 0.13, -0.39],
        [s * 0.31, -0.13, -0.59],
        [s * 0.12, -0.26, -0.32],
      ],
      0.055,
      black,
    );
    if (laser) {
      k.plate([s * 0.25, 0.15, 0.78], [0.16, 0.33, 1.12], iron, [
        -0.06,
        s * 0.09,
        0,
      ]);
      k.plate([s * 0.16, 0.2, 0.74], [0.045, 0.24, 1.08], cyan, undefined, 4);
    } else {
      for (let j = 0; j < 3; j++) {
        const a = (j * tau) / 3;
        k.drum(
          [0.24 * s + 0.085 * Math.cos(a), 0.12 + 0.085 * Math.sin(a), 0.79],
          0.062,
          1.05,
          steel,
          0.062,
          0,
          10,
          [Math.PI / 2, 0, 0],
        );
      }
      for (const z of [0.43, 0.86, 1.21])
        k.drum([s * 0.24, 0.12, z], 0.17, 0.145, black, 0.17, 0, 16, [
          Math.PI / 2,
          0,
          0,
        ]);
    }
  }
  if (laser) k.shell([0, 0.12, 0.48], [0.2, 0.23, 0.33], cyan, undefined, 5);
  return k.finish();
}
export const Laser = tower(true),
  Gatling = tower(false);
