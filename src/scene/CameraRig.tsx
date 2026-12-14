import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { MathUtils, Plane, Raycaster, Vector2, Vector3 } from "three";
const start = new Vector3(9, 34.5, 43.5);
const floor = new Plane(new Vector3(0, 1, 0), 0);
export function CameraRig() {
  const { camera, size, gl } = useThree();
  const factor = useRef(1),
    center = useRef(new Vector3());
  useEffect(() => {
    const ray = new Raycaster();
    const reset = () => {
      factor.current = 1;
      center.current.set(0, 0, 0);
    };
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = gl.domElement.getBoundingClientRect();
      const mouse = new Vector2(
        (2 * (event.clientX - rect.left)) / rect.width - 1,
        1 - (2 * (event.clientY - rect.top)) / rect.height,
      );
      ray.setFromCamera(mouse, camera);
      const next = MathUtils.clamp(
        factor.current * Math.exp(-event.deltaY * 0.0015),
        1,
        2.65,
      );
      const target = ray.ray.intersectPlane(floor, new Vector3());
      if (next === 1) reset();
      else if (target && next > factor.current)
        center.current.lerp(target, 1 - factor.current / next);
      else center.current.multiplyScalar((next - 1) / (factor.current - 1));
      factor.current = next;
    };
    const home = (e: KeyboardEvent) => {
      if (e.code === "KeyR") reset();
    };
    const canvas = gl.domElement;
    canvas.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", home);
    return () => {
      canvas.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", home);
    };
  }, [camera, gl]);
  useFrame((_, dt) => {
    const base = Math.min(((size.width / size.height) * 16.8) / 29, 0.91);
    const alpha = 1 - Math.exp(-dt * 12);
    camera.position.lerp(center.current.clone().add(start), alpha);
    camera.zoom = MathUtils.lerp(camera.zoom, base * factor.current, alpha);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }, -2);
  return null;
}
