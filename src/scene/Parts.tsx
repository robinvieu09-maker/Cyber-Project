import { glow } from "./shared";
type XYZ = [number, number, number];
type Props = { p: XYZ; c?: string; lit?: number };
export function Box({
  p,
  s,
  c = "#344358",
  lit,
  r,
}: Props & { s: XYZ; r?: XYZ }) {
  return (
    <mesh position={p} rotation={r}>
      <boxGeometry args={s} />
      {lit ? (
        <meshBasicMaterial color={glow(c, lit)} toneMapped={false} />
      ) : (
        <meshStandardMaterial color={c} metalness={0.58} roughness={0.46} />
      )}
    </mesh>
  );
}
export function Ring({
  r,
  y,
  c,
  power = 3,
  w = 0.03,
}: {
  r: number;
  y: number;
  c: string;
  power?: number;
  w?: number;
}) {
  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[r - w, r, 64]} />
      <meshBasicMaterial color={glow(c, power)} toneMapped={false} />
    </mesh>
  );
}
