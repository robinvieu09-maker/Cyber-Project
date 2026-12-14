import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group } from "three";
import { Kit, black, iron, steel, bone, brass, tau } from "./Kit";
import { cyan, red } from "./shared";
import { useGame } from "../store/gameStore";
function forge(c: string) {
  const k = new Kit();
  k.drum([0, 0.16, 0], 1.66, 0.32, black, 1.9, 0, 48);
  k.drum([0, 0.42, 0], 1.35, 0.27, steel, 1.58, 0, 32);
  k.ring(0.32, 1.59, 0.033, c, 4);
  k.drum([0, 0.69, 0], 1.09, 0.36, black, 1.32);
  k.ring(0.72, 1.18, 0.042, brass);
  k.drum([0, 1.69, 0], 0.57, 1.78, c, 0.79, 3);
  for (let i = 0; i < 9; i++)
    k.ring(0.88 + i * 0.19, 0.77 - i * 0.019, 0.035, iron);
  k.radial(8, (i) => {
    k.plate([0, 0.24, 1.71], [0.67, 0.37, 0.45], iron, [0.48, 0, 0]);
    for (const s of [-1, 1])
      k.drum([s * 0.19, 0.46, 1.67], 0.069, 0.07, steel, 0.069, 0, 6);
    k.plate(
      [0, 0.86, 1.22],
      [0.42, 0.97, 0.56],
      i % 2 ? steel : bone,
      [-0.37, 0, 0],
      0,
      0.09,
    );
    k.plate([0, 0.97, 1.48], [0.26, 0.5, 0.06], black, [-0.37, 0, 0]);
    k.plate([0, 1, 1.5], [0.09, 0.33, 0.06], c, [-0.37, 0, 0], 3);
    k.drum([0, 1.86, 0.94], 0.09, 1.43, steel, 0.15, 0, 12, [-0.12, 0, 0]);
    for (const s of [-1, 1])
      k.pipe(
        [
          [s * 0.21, 0.44, 1.78],
          [s * 0.34, 0.93, 1.38],
          [s * 0.31, 1.04, 0.98],
          [s * 0.18, 2.24, 0.85],
          [s * 0.12, 2.49, 0.62],
        ],
        0.053,
        s === 1 ? black : brass,
      );
  });
  k.drum([0, 2.46, 0], 1.08, 0.24, iron, 0.89);
  k.drum([0, 2.64, 0], 1.04, 0.14, black, 1.11);
  k.ring(2.59, 1.08, 0.032, c, 3);
  k.ring(2.74, 0.65, 0.082, steel);
  k.ring(2.76, 0.49, 0.038, c, 4);
  k.shell([0, 2.72, 0], [0.31, 0.49, 0.31], c, undefined, 5);
  return k.finish();
}
const rotor = new Kit();
rotor.radial(12, (i) => {
  rotor.plate(
    [0, 2.79, 0.92],
    [0.4, 0.17, 0.4],
    i % 3 ? iron : brass,
    [0.19, 0, 0],
  );
  rotor.plate([0, 2.88, 0.96], [0.19, 0.04, 0.055], cyan, undefined, 2);
});
rotor.radial(3, () => rotor.ring(1.95, 1.23, 0.035, cyan, 3, tau * 0.23));
const Rotor = rotor.finish(),
  Online = forge(cyan),
  Alert = forge(red);
export function Reactor() {
  const head = useRef<Group>(null!);
  const low = useGame((s) => s.hp <= 30);
  useFrame((_, dt) => (head.current.rotation.y += dt * 0.78));
  return (
    <group position={[-3, 0, 0]}>
      {low ? <Alert /> : <Online />}
      <group ref={head}>
        <Rotor />
      </group>
      <pointLight
        position={[0, 2, 0]}
        color={low ? red : cyan}
        intensity={30}
        distance={6}
      />
    </group>
  );
}
