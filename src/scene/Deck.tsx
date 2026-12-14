import { MeshReflectorMaterial } from "@react-three/drei";
import { useTexture } from "@react-three/drei";
import {
  SRGBColorSpace,
  DataTexture,
  RepeatWrapping,
  RGBAFormat,
  LinearFilter,
} from "three";

// Rain streaks vary the reflection blur across the metal.
function brushedMetal() {
  const n = 512,
    data = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const wet =
        Math.sin(x * 0.057 + Math.cos(y * 0.14)) +
        Math.sin(y * 0.12 + x * 0.02) +
        Math.cos(y * 0.27);
      const value = Math.min(
        255,
        Math.max(28, 110 + wet * 16 + Math.random() * 65),
      );
      data.set([value, value, value, 255], (y * n + x) * 4);
    }
  const map = new DataTexture(data, n, n, RGBAFormat);
  map.magFilter = map.minFilter = LinearFilter;
  map.wrapS = map.wrapT = RepeatWrapping;
  map.repeat.set(3, 2);
  map.needsUpdate = true;
  return map;
}
const roughness = brushedMetal();
export function Deck() {
  const deck = useTexture("/deck.png");
  deck.colorSpace = SRGBColorSpace;
  deck.anisotropy = 8;
  return (
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[22, 14]} />
      <MeshReflectorMaterial
        map={deck}
        bumpMap={deck}
        bumpScale={0.09}
        resolution={768}
        blur={[160, 90]}
        mixBlur={1.2}
        mixStrength={2.3}
        mirror={0.38}
        metalness={0.52}
        roughnessMap={roughness}
        roughness={0.86}
        color="#9999a6"
      />
    </mesh>
  );
}
