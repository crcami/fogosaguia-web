import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function EmberParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const explosionRef = useRef<THREE.Points>(null);
  const explosionMatRef = useRef<THREE.PointsMaterial>(null);

  const particleCount = 250;

  const dotTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, []);

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const spd = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
      spd[i] = Math.random() * 2 + 0.5;
    }
    return [pos, spd];
  }, []);

  const explosionCount = 800;
  const [expPositions, expVelocities] = useMemo(() => {
    const pos = new Float32Array(explosionCount * 3);
    const vel = new Float32Array(explosionCount * 3);
    for (let i = 0; i < explosionCount; i++) {
      pos[i * 3] = 0;
      pos[i * 3 + 1] = 0;
      pos[i * 3 + 2] = -1;

      const r = Math.random() * 15 + 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      vel[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      vel[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      vel[i * 3 + 2] = r * Math.cos(phi);
    }
    return [pos, vel];
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const dt = 0.016;

    if (pointsRef.current) {
      const positionsAttr = pointsRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      const arr = positionsAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        arr[i * 3 + 1] += speeds[i] * dt;
        arr[i * 3] += Math.sin(t * 2 + i) * 0.02;

        if (arr[i * 3 + 1] > 15) {
          arr[i * 3 + 1] = -15;
        }
      }
      positionsAttr.needsUpdate = true;
    }

    if (explosionRef.current && explosionMatRef.current) {
      if (t < 2.8) {
        explosionRef.current.visible = false;
      } else {
        explosionRef.current.visible = true;
        const timeSinceExp = t - 2.8;

        if (timeSinceExp < 2.5) {
          const positionsAttr = explosionRef.current.geometry.attributes
            .position as THREE.BufferAttribute;
          const arr = positionsAttr.array as Float32Array;
          for (let i = 0; i < explosionCount; i++) {
            arr[i * 3] += expVelocities[i * 3] * dt * (1 - timeSinceExp * 0.3);
            arr[i * 3 + 1] +=
              expVelocities[i * 3 + 1] * dt * (1 - timeSinceExp * 0.3);
            arr[i * 3 + 2] +=
              expVelocities[i * 3 + 2] * dt * (1 - timeSinceExp * 0.3);

            expVelocities[i * 3 + 1] -= 2 * dt;
          }
          positionsAttr.needsUpdate = true;
          explosionMatRef.current.opacity = Math.max(0, 1 - timeSinceExp / 2.5);
        }
      }
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.35}
          map={dotTexture}
          color="#ff5500"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <points ref={explosionRef} visible={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[expPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          ref={explosionMatRef}
          size={0.4}
          map={dotTexture}
          color="#ffaa00"
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
