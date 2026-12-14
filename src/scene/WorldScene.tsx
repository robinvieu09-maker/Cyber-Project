import { CameraRig } from "./CameraRig";
import { Canvas, useThree } from "@react-three/fiber";
import { Deck } from "./Deck";
import { Physics } from "@react-three/rapier";
import {
  Bloom,
  EffectComposer,
  Vignette,
  ChromaticAberration,
} from "@react-three/postprocessing";
import { Suspense, useLayoutEffect } from "react";
import { Vector2 } from "three";
import { Industry } from "./Industry";
import { Reactor } from "./Reactor";
import { BuildingSlots } from "./BuildingSlots";
import { PlayerHero } from "./PlayerHero";
import { EnemyWaves } from "./EnemyWaves";
import { red } from "./shared";
function Level() {
  const { camera, size } = useThree();
  useLayoutEffect(() => {
    camera.zoom = Math.min(((size.width / size.height) * 16.8) / 29, 0.91);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, size]);
  return (
    <>
      <color attach="background" args={["#07080C"]} />
      <fogExp2 attach="fog" args={["#11182a", 0.006]} />
      <hemisphereLight args={["#a8cdff", "#633446", 0.64]} />
      <directionalLight
        position={[-10, 16, -12]}
        color="#94bdff"
        intensity={3.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-normalBias={0.027}
        shadow-bias={-0.0002}
      />
      <pointLight
        position={[8, 2, 0]}
        color={red}
        intensity={45}
        distance={9}
      />
      <pointLight
        position={[-9, 3, -5]}
        color="#ff6611"
        intensity={100}
        distance={13}
      />
      <pointLight
        position={[6, 4, 7]}
        color="#ff6010"
        intensity={86}
        distance={12}
      />
      <pointLight
        position={[1, 4, -7]}
        color="#457bff"
        intensity={95}
        distance={12}
      />
      <pointLight
        position={[-6, 2, -6.8]}
        color="#ff5407"
        intensity={62}
        distance={7}
      />
      <pointLight
        position={[9, 2, -5.7]}
        color="#ff240b"
        intensity={95}
        distance={8}
      />
      <pointLight
        position={[-7, 2, 6.3]}
        color="#347ecc"
        intensity={56}
        distance={7}
      />
      <CameraRig />
      <Industry />
      <Deck />
      <Reactor />
      <BuildingSlots />
      <Physics gravity={[0, 0, 0]}>
        <PlayerHero />
        <EnemyWaves />
      </Physics>
      <EffectComposer multisampling={0}>
        <Bloom
          mipmapBlur
          intensity={0.72}
          luminanceThreshold={0.91}
          luminanceSmoothing={0.18}
        />
        <ChromaticAberration offset={new Vector2(0.00038, 0.00036)} />
        <Vignette offset={0.24} darkness={0.75} />
      </EffectComposer>
    </>
  );
}
export function WorldScene() {
  return (
    <Canvas
      shadows
      camera={{ fov: 17, position: [9, 34.5, 43.5], near: 0.1, far: 110 }}
      dpr={[1, 1.5]}
      onContextMenu={(e) => e.preventDefault()}
    >
      <Suspense fallback={null}>
        <Level />
      </Suspense>
    </Canvas>
  );
}
