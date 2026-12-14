import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, Vector3 } from "three";
import { Trail } from "@react-three/drei";
import { cyan, hero, input, glow, red } from "./shared";
import { Kit, black, bone, steel, iron, brass } from "./Kit";
const suit = new Kit();
suit.shell([0, 0.27, 0], [0.255, 0.4, 0.19], black, [0.19, 0, 0]);
suit.shell([0, 0.44, 0.085], [0.35, 0.235, 0.215], bone, [0.27, 0, 0]);
for (let i = 0; i < 3; i++)
  suit.plate([0, 0.1 + i * 0.09, 0.158], [0.33, 0.073, 0.093], iron);
suit.drum([0, 0.05, 0], 0.245, 0.108, iron, 0.25, 0, 10);
suit.drum([0, 0.63, 0.1], 0.26, 0.15, black, 0.33, 0, 14);
suit.shell([0, 0.827, 0.14], [0.225, 0.25, 0.23], black);
suit.shell([0, 0.9, 0.13], [0.23, 0.193, 0.227], steel);
suit.shell([0, 0.825, 0.314], [0.207, 0.11, 0.094], iron);
suit.shell([0, 0.83, 0.361], [0.185, 0.043, 0.058], cyan, undefined, 5);
suit.plate([0, 0.41, -0.14], [0.39, 0.54, 0.2], iron, [0.19, 0, 0]);
for (let i = 0; i < 4; i++)
  suit.plate(
    [0, 0.27 + i * 0.081, -0.274 + i * 0.016],
    [0.21, 0.031, 0.028],
    cyan,
    undefined,
    3,
  );
for (const s of [-1, 1]) {
  suit.drum([s * 0.21, 0.827, 0.14], 0.087, 0.058, steel, 0.086, 0, 12, [
    0,
    0,
    Math.PI / 2,
  ]);
  suit.plate([s * 0.245, 0.01, 0], [0.11, 0.19, 0.18], black);
  suit.shell(
    [s * 0.35, 0.43, 0.105],
    [0.166, 0.212, 0.172],
    s > 0 ? bone : brass,
    [0.43, 0, s * 0.14],
  );
  suit.shell(
    [s * 0.385, 0.355, 0.21],
    [0.115, 0.137, 0.24],
    black,
    [0.62, 0, 0],
  );
  suit.pipe(
    [
      [s * 0.388, 0.24, 0.31],
      [s * 0.322, 0.32, 0.49],
      [s > 0 ? 0.23 : 0.12, 0.39, s > 0 ? 0.55 : 0.75],
    ],
    0.098,
    steel,
  );
  suit.shell(
    [s > 0 ? 0.23 : 0.12, 0.39, s > 0 ? 0.55 : 0.75],
    [0.102, 0.1, 0.11],
    black,
  );
}
suit.plate([0.2, 0.51, 0.63], [0.18, 0.21, 0.78], black);
suit.plate([0.2, 0.62, 0.65], [0.145, 0.057, 0.52], bone);
suit.drum([0.2, 0.5, 1.08], 0.081, 0.32, steel, 0.09, 0, 12, [
  Math.PI / 2,
  0,
  0,
]);
suit.drum([0.2, 0.5, 1.25], 0.069, 0.037, cyan, 0.069, 5, 12, [
  Math.PI / 2,
  0,
  0,
]);
suit.plate([0.3, 0.52, 0.71], [0.028, 0.051, 0.48], cyan, undefined, 4);
suit.plate([0, 1.08, 0.129], [0.098, 0.041, 0.203], brass);
suit.plate([0, 0.956, 0.336], [0.26, 0.051, 0.043], black);
suit.pipe(
  [
    [-0.21, 0.88, 0.14],
    [-0.26, 0.72, -0.09],
    [-0.16, 0.63, -0.23],
  ],
  0.028,
  brass,
);
suit.drum([0, 0.675, 0.075], 0.294, 0.099, "#ff4811", 0.33, 0, 16);
for (const s of [-1, 1]) {
  suit.plate([s * 0.418, 0.538, 0.101], [0.173, 0.13, 0.278], steel, [
    0.43,
    0,
    s * 0.14,
  ]);
  suit.plate(
    [s * 0.406, 0.606, 0.127],
    [0.086, 0.034, 0.185],
    s > 0 ? black : brass,
    [0.43, 0, s * 0.14],
  );
  suit.drum([s * 0.369, 0.283, 0.34], 0.113, 0.088, black, 0.112, 0, 12, [
    1.22,
    0,
    s * 0.36,
  ]);
  suit.plate([s * 0.27, 0.02, 0.061], [0.116, 0.128, 0.145], steel);
}
suit.pipe(
  [
    [-0.16, 0.66, -0.13],
    [-0.21, 0.63, -0.32],
    [-0.37, 0.51, -0.45],
    [-0.39, 0.25, -0.61],
    [-0.55, 0.14, -0.83],
  ],
  0.071,
  "#ff4612",
);
suit.pipe(
  [
    [-0.16, 0.64, -0.11],
    [-0.18, 0.52, -0.32],
    [-0.26, 0.31, -0.39],
    [-0.23, 0.17, -0.55],
  ],
  0.063,
  "#cb3212",
);
const Body = suit.finish();
const limb = new Kit();
limb.shell([0, -0.17, 0.048], [0.134, 0.256, 0.139], iron, [-0.28, 0, 0]);
limb.shell([0, -0.365, 0.143], [0.125, 0.132, 0.093], bone);
limb.drum([0, -0.53, 0.014], 0.122, 0.32, black, 0.091, 0, 12, [0.4, 0, 0]);
limb.plate([0, -0.69, 0.035], [0.209, 0.151, 0.353], black);
limb.plate([0, -0.55, 0.088], [0.134, 0.23, 0.068], steel, [0.43, 0, 0]);
const Leg = limb.finish();
const drone = new Kit();
drone.shell([0, 0.51, 0], [0.53, 0.32, 0.38], "#8a1226");
drone.shell([-0.33, 0.48, 0], [0.26, 0.19, 0.3], black);
drone.shell([-0.55, 0.5, 0], [0.078, 0.084, 0.23], red, undefined, 6);
for (const s of [-1, 1]) {
  drone.plate([0, 0.69, s * 0.21], [0.69, 0.16, 0.19], iron, [s * 0.3, 0, 0.2]);
  drone.plate(
    [0, 0.78, s * 0.21],
    [0.48, 0.04, 0.063],
    red,
    [s * 0.3, 0, 0.2],
    4,
  );
  for (const x of [-1, 1]) {
    drone.pipe(
      [
        [x * 0.14, 0.38, s * 0.24],
        [x * 0.43, 0.48, s * 0.46],
        [x * 0.61, 0.09, s * 0.53],
      ],
      0.074,
      black,
    );
    drone.shell([x * 0.43, 0.46, s * 0.46], [0.13, 0.14, 0.12], red);
  }
}
export const Drone = drone.finish();
export function Operator() {
  const torso = useRef<Group>(null!),
    legs = useRef<Group>(null!),
    last = useRef(new Vector3(-0.72, 0, 3.25));
  useFrame(({ clock }, dt) => {
    const delta = hero.clone().sub(last.current);
    const moving = delta.length() > 0.002,
      fast = input.cooldown > 1.19;
    last.current.copy(hero);
    const t = clock.elapsedTime,
      stride = moving ? Math.sin(t * 15) : 0;
    if (moving)
      legs.current.rotation.y =
        Math.atan2(delta.x, delta.z) - legs.current.parent!.rotation.y;
    else legs.current.rotation.y = 0;
    legs.current.children.forEach(
      (g, i) => (g.rotation.x = (i ? 1 : -1) * (0.13 + stride * 0.61)),
    );
    torso.current.position.y =
      0.76 + (moving ? Math.abs(stride) * 0.067 : Math.sin(t * 3) * 0.016);
    torso.current.rotation.x +=
      ((fast ? 0.64 : moving ? 0.23 : 0.065) - torso.current.rotation.x) *
      Math.min(1, dt * 14);
  });
  return (
    <group scale={1.1}>
      <group ref={legs} position-y={0.76}>
        {[-1, 1].map((s) => (
          <group key={s} position-x={s * 0.15}>
            <Leg />
          </group>
        ))}
      </group>
      <group ref={torso}>
        <Body />
        <Trail
          width={1.3}
          length={3}
          decay={2}
          color={glow(cyan)}
          attenuation={(t) => t * t}
        >
          <mesh position={[0, 0.42, -0.26]}>
            <sphereGeometry args={[0.044]} />
            <meshBasicMaterial color={cyan} />
          </mesh>
        </Trail>
      </group>
      <pointLight
        position={[0, 2.25, 0.4]}
        intensity={1.1}
        distance={3}
        color="#c6efff"
      />
    </group>
  );
}
