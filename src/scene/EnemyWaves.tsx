import { Drone } from "./Operator";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group, Vector3 } from "three";
import { count, useGame } from "../store/gameStore";
import { beams, bots, cyan, shots } from "./shared";
import { Box } from "./Parts";
import { tone } from "../audio";
const pool = Array.from({ length: 36 }, (_, i) => i);
export function EnemyWaves() {
  const enemies = useRef<Group>(null!),
    bullets = useRef<Group>(null!),
    rays = useRef<Group>(null!);
  const spawn = useRef(0),
    sent = useRef(0);
  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta),
      s = useGame.getState();
    if (s.phase === "PREP") {
      bots.length = 0;
      sent.current = 0;
      spawn.current = 0;
    } else if (
      (spawn.current -= dt) <= 0 &&
      sent.current < count(s.wave) &&
      bots.length < 36
    ) {
      bots.push({
        pos: new Vector3(12, 0, Math.sin(sent.current * 2.2) * 0.94),
        hp: 35 + s.wave * 10,
        flash: 0,
      });
      sent.current++;
      spawn.current = Math.max(0.42, 1.05 - 0.05 * s.wave);
    }
    for (let i = shots.length - 1; i >= 0; i--) {
      const shot = shots[i];
      shot.pos.addScaledVector(shot.vel, dt);
      const hit = bots.find(
        (b) => b.hp > 0 && b.pos.distanceTo(shot.pos) < 0.64,
      );
      if (hit) {
        hit.hp -= 24;
        hit.flash = 0.09;
        hit.pos.x += 0.18;
      }
      if (hit || Math.abs(shot.pos.x) > 15 || Math.abs(shot.pos.z) > 9 || !s.hp)
        shots.splice(i, 1);
    }
    for (let i = bots.length - 1; i >= 0; i--) {
      const b = bots[i];
      b.pos.x -= dt * Math.min(4, 1.32 + 0.125 * s.wave);
      b.flash -= dt;
      if (b.hp <= 0 || b.pos.x < -1.35) {
        bots.splice(i, 1);
        s.resolve(b.hp > 0);
        tone(b.hp > 0 ? 60 : 190, 0.19, -1);
      }
    }
    for (let i = beams.length - 1; i >= 0; i--)
      if ((beams[i].life -= dt) <= 0) beams.splice(i, 1);
    enemies.current.children.forEach((g, i) => {
      const b = bots[i];
      g.visible = !!b;
      if (b) {
        g.position.copy(b.pos);
        g.position.y = 0.07 * Math.sin(b.pos.x * 5);
        g.scale.setScalar(b.flash > 0 ? 1.18 : 1);
      }
    });
    bullets.current.children.forEach((g, i) => {
      const a = shots[i];
      g.visible = !!a;
      if (a) {
        g.position.copy(a.pos).setY(1.34);
        g.rotation.y = Math.atan2(a.vel.x, a.vel.z);
      }
    });
    rays.current.children.forEach((g, i) => {
      const a = beams[i];
      g.visible = !!a;
      if (a) {
        g.position.lerpVectors(a.from, a.to, 0.5);
        g.lookAt(a.to);
        const w = a.laser ? 0.085 : 0.029;
        g.scale.set(w, w, a.from.distanceTo(a.to));
      }
    });
  });
  return (
    <>
      <group ref={enemies}>
        {pool.map((i) => (
          <group key={i} visible={false}>
            <Drone />
          </group>
        ))}
      </group>
      <group ref={bullets}>
        {pool.slice(0, 16).map((i) => (
          <group key={i} visible={false}>
            <Box p={[0, 0, 0]} s={[0.12, 0.12, 0.58]} c={cyan} lit={6} />
          </group>
        ))}
      </group>
      <group ref={rays}>
        {pool.slice(0, 8).map((i) => (
          <group key={i} visible={false}>
            <Box p={[0, 0, 0]} s={[1, 1, 1]} c={cyan} lit={5} />
          </group>
        ))}
      </group>
    </>
  );
}
