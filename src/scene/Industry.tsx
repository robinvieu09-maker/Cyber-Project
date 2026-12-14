import { Atmosphere } from "./Atmosphere";
import { Environment, Lightformer, useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import {
  Group,
  SRGBColorSpace,
  BufferGeometry,
  Float32BufferAttribute,
} from "three";
import { Plant } from "./Plant";
const streaks = [];
for (let i = 0; i < 1400; i++) {
  const x = Math.random() * 32 - 16,
    y = Math.random() * 18 - 8,
    z = Math.random() * 24 - 12;
  streaks.push(x, y, z, x + 0.054, y - 0.3, z);
}
const rain = new BufferGeometry();
rain.setAttribute("position", new Float32BufferAttribute(streaks, 3));
export function Industry() {
  const city = useTexture("/city.png");
  city.colorSpace = SRGBColorSpace;
  const { camera, size } = useThree();
  const showers = useRef<Group>(null!);
  useFrame(
    ({ clock }) =>
      (showers.current.position.y = -((clock.elapsedTime * 10) % 4)),
  );
  const scale = Math.max(
    1.16,
    (size.width / size.height) * 0.73,
    (1.82 * size.height) / size.width,
  );
  return (
    <>
      <Environment resolution={64} frames={1}>
        <Lightformer
          position={[0, 6, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[9, 4, 1]}
          color="#c7daff"
          intensity={2}
        />
        <Lightformer
          position={[-6, 1, 1]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[9, 2, 1]}
          color="#ff661a"
          intensity={4}
        />
        <Lightformer
          position={[0, 1, -6]}
          scale={[13, 2, 1]}
          color="#72caff"
          intensity={5}
        />
      </Environment>
      <mesh
        quaternion={camera.quaternion}
        position={[-5.4, -20.7, -26.1]}
        scale={scale}
      >
        <planeGeometry args={[44, 27.5]} />
        <meshBasicMaterial map={city} color="#98a6bf" fog={false} />
      </mesh>
      <Plant />
      <Atmosphere />
      <group ref={showers}>
        <lineSegments geometry={rain}>
          <lineBasicMaterial
            transparent
            opacity={0.105}
            color="#b4d7ff"
            depthWrite={false}
          />
        </lineSegments>
      </group>
    </>
  );
}
