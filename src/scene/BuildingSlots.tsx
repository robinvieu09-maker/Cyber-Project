import { Base, Refinery, Jack, Pump, Laser, Gatling } from "./Machines";
import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, Vector3 } from "three";
import { pads, useGame } from "../store/gameStore";
import { Box, Ring } from "./Parts";
import { bots, beams, gold, cyan } from "./shared";
import { tone } from "../audio";

function Slot({ i, x, z }: { i: number; x: number; z: number }) {
  const { slots, phase, selected, select } = useGame();
  const kind = slots[i],
    free = kind < 0,
    laser = kind === 2;
  const [over, set] = useState(false);
  const top = useRef<Group>(null!),
    timer = useRef(0);
  const c = kind === 0 ? gold : cyan;
  useFrame(({ clock }, dt) => {
    if (free) {
      top.current.position.y = 0.95 + 0.1 * Math.sin(clock.elapsedTime * 3);
      return;
    }
    top.current.position.y = 0.95;
    if (!kind) {
      top.current.rotation.y += dt;
      return;
    }
    timer.current -= dt;
    const origin = new Vector3(x, 0, z);
    const target = bots.find(
      (b) => b.hp > 0 && b.pos.distanceTo(origin) < (laser ? 10 : 7),
    );
    if (!target) return;
    top.current.rotation.y = Math.atan2(target.pos.x - x, target.pos.z - z);
    if (timer.current <= 0) {
      timer.current = laser ? 0.92 : 0.17;
      beams.push({
        from: origin.setY(1),
        to: target.pos.clone().setY(0.53),
        life: laser ? 0.19 : 0.075,
        laser,
      });
      target.hp -= laser ? 65 : 9;
      target.flash = 0.08;
      target.pos.x += laser ? 0.28 : 0.055;
      tone(laser ? 660 : 135, 0.055);
    }
  });
  return (
    <group
      position={[x, 0, z]}
      onPointerOver={() => set(true)}
      onPointerOut={() => set(false)}
      onPointerDown={(e) => {
        if (e.button === 0 && phase === "PREP") {
          e.stopPropagation();
          select(i);
          tone(720);
        }
      }}
    >
      {kind === 0 ? <Refinery /> : <Base />}
      <Ring
        r={1.15}
        y={0.03}
        c={selected === i || over ? gold : c}
        w={over || selected === i ? 0.09 : 0.028}
      />
      {free ? (
        <mesh position={[0, 0.6, 0]}>
          <cylinderGeometry args={[0.93, 0.74, 0.72, 32, 1, true]} />
          <meshBasicMaterial
            transparent
            opacity={0.08}
            depthWrite={false}
            color={cyan}
          />
        </mesh>
      ) : kind > 0 ? (
        <Jack />
      ) : null}
      <group ref={top}>
        {free ? (
          <>
            {[0, 1].map((j) => (
              <Box
                key={j}
                p={[0, 0, 0]}
                s={j ? [0.11, 0.65, 0.11] : [0.65, 0.11, 0.11]}
                c={over ? gold : c}
                lit={3}
              />
            ))}
          </>
        ) : kind === 0 ? (
          <Pump />
        ) : laser ? (
          <Laser />
        ) : (
          <Gatling />
        )}
      </group>
      <pointLight position={[0, 1, 0]} intensity={3} distance={3} color={c} />
    </group>
  );
}
export function BuildingSlots() {
  return pads.map(([x, z], i) => <Slot key={i} {...{ x, z, i }} />);
}
