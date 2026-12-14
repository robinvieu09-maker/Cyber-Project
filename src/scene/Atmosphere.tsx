import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, CanvasTexture, Group, Sprite } from "three";
import { useRef } from "react";

function vapour() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  for (let i = 0; i < 1300; i++) {
    const a = Math.random() * 6.28,
      r = Math.random() ** 0.7 * 96;
    const x = 128 + r * Math.sin(a),
      y = 128 + r * Math.cos(a);
    const g = ctx.createRadialGradient(x, y, 0, x, y, 5 + Math.random() * 27);
    g.addColorStop(0, "rgba(255,255,255,.16)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - 32, y - 32, 64, 64);
  }
  return new CanvasTexture(canvas);
}
const steam = vapour();
const vents: [number, number, string][] = [
  [-9, -6.8, "#ff9944"],
  [2, -6.65, "#71aaff"],
  [8.3, 6.6, "#ff7338"],
  [-11, 1, "#70a4ca"],
  [10.9, -2, "#ff003c"],
  [-5, 7, "#699edd"],
];
export function Atmosphere() {
  const ref = useRef<Group>(null!);
  useFrame(({ clock }) => {
    ref.current.children.forEach((v, i) => {
      const [x, z] = vents[Math.floor(i / 5)];
      const t = (clock.elapsedTime * 0.28 + i * 0.2) % 1;
      v.position.set(
        x + t * (1 + 0.45 * Math.sin(i * 23 + t * 5)),
        0.06 + t * 2.7,
        z + 0.47 * Math.sin(i * 31 + t * 3),
      );
      v.scale.setScalar(0.52 + t * 3.1);
      const m = (v as Sprite).material;
      m.opacity = 0.19 * Math.sin(Math.PI * t);
      m.rotation = i * 79 + t;
    });
  });
  return (
    <group ref={ref}>
      {Array.from({ length: vents.length * 5 }, (_, i) => (
        <sprite key={i}>
          <spriteMaterial
            color={vents[Math.floor(i / 5)][2]}
            map={steam}
            depthWrite={false}
            transparent
            blending={AdditiveBlending}
          />
        </sprite>
      ))}
    </group>
  );
}
