import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BallCollider, RapierRigidBody, RigidBody } from "@react-three/rapier";
import { Group, Plane, Vector3 } from "three";
import { Operator } from "./Operator";
import { aim, hero, input, keys, shots } from "./shared";
import { useGame } from "../store/gameStore";
import { Ring } from "./Parts";
import { tone, unlock } from "../audio";
const floor = new Plane(new Vector3(0, 1, 0), 0);
export function PlayerHero() {
  const body = useRef<RapierRigidBody>(null!),
    model = useRef<Group>(null!);
  const timer = useRef(0),
    dash = useRef(new Vector3());
  const canvas = useThree((s) => s.gl.domElement);
  useEffect(() => {
    const down = (e: PointerEvent) => {
      unlock();
      if (e.button === 0) input.fire = true;
      if (e.button === 2) input.dash = true;
    };
    const up = () => (input.fire = false);
    const clear = () => {
      up();
      keys.clear();
      input.dash = false;
    };
    const press = (e: KeyboardEvent) => {
      keys.add(e.code);
      if (e.code === "Escape") useGame.getState().select(-1);
      if (e.code === "Space") {
        e.preventDefault();
        if (!e.repeat) input.dash = true;
      }
    };
    const release = (e: KeyboardEvent) => keys.delete(e.code);
    canvas.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("keydown", press);
    window.addEventListener("keyup", release);
    window.addEventListener("blur", clear);
    return () => {
      canvas.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("keydown", press);
      window.removeEventListener("keyup", release);
      window.removeEventListener("blur", clear);
    };
  }, [canvas]);
  useFrame(({ pointer, raycaster, camera }, delta) => {
    const dt = Math.min(0.05, delta),
      b = body.current;
    const { x, z } = b.translation();
    hero.set(x, 0, z);
    raycaster.setFromCamera(pointer, camera);
    raycaster.ray.intersectPlane(floor, aim);
    const dir = aim.clone().sub(hero).normalize();
    model.current.rotation.y = Math.atan2(dir.x, dir.z);
    const held = (s: string) => Number(keys.has("Key" + s));
    const v = new Vector3(held("D") - held("A"), 0, held("S") - held("W"))
      .normalize()
      .applyAxisAngle(new Vector3(0, 1, 0), Math.atan2(6, 29));
    const { hp, selected } = useGame.getState();
    timer.current -= dt;
    input.cooldown = Math.max(0, input.cooldown - dt);
    if (input.dash && !input.cooldown && hp) {
      dash.current.copy(v.lengthSq() ? v : dir);
      input.cooldown = 1.35;
      tone(240, 0.18, 2);
    }
    input.dash = false;
    const fast = input.cooldown > 1.19;
    if (fast) v.copy(dash.current);
    v.multiplyScalar(hp ? (fast ? 24 : 5.7) : 0);
    v.x = Math.max((-10.5 - x) / dt, Math.min((10.5 - x) / dt, v.x));
    v.z = Math.max((-6.5 - z) / dt, Math.min((6.5 - z) / dt, v.z));
    b.setLinvel({ x: v.x, y: 0, z: v.z }, true);
    if (input.fire && timer.current <= 0 && hp && selected < 0) {
      timer.current = 0.14;
      tone(550, 0.09, -3);
      shots.push({
        pos: hero.clone().addScaledVector(dir, 0.52),
        vel: dir.multiplyScalar(21),
      });
    }
  });
  return (
    <>
      <RigidBody type="fixed" position={[-3, 0, 0]} colliders={false}>
        <BallCollider args={[1.45]} />
      </RigidBody>
      <RigidBody
        ref={body}
        position={[-0.72, 0, 3.25]}
        colliders={false}
        lockRotations
        enabledTranslations={[true, false, true]}
        linearDamping={0}
      >
        <BallCollider args={[0.35]} />
        <Ring r={0.59} y={0.04} c="#ffffff" power={1.8} />
        <group ref={model}>
          <Operator />
        </group>
      </RigidBody>
    </>
  );
}
