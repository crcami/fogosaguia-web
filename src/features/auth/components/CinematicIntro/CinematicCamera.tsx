import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useEffect } from "react";

export function CinematicCamera() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 0, 15);
  }, [camera]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    if (t < 1.8) {
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 12, 0.035);
      camera.position.x = Math.sin(t * 35) * 0.015;
      camera.position.y = Math.cos(t * 30) * 0.015;
    } else if (t < 2.8) {
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.1);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0, 0.1);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 10, 0.05);
    } else if (t < 4.2) {
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 18, 0.12);
      const shakeDecay = Math.max(0, 1 - (t - 2.8) * 0.8);
      camera.position.x = Math.sin(t * 60) * 0.35 * shakeDecay;
      camera.position.y = Math.cos(t * 70) * 0.35 * shakeDecay;
    } else {
      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        Math.sin(t * 0.5) * 1.5,
        0.05,
      );
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        Math.cos(t * 0.4) * 0.8,
        0.05,
      );
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 20, 0.02);
    }

    camera.lookAt(0, 0, 0);
  });

  return null;
}
