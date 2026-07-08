import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { Shape, ShapeGeometry, DoubleSide, Group, Mesh } from "three";

function FireMaterial({ color }: { color: string }) {
  return (
    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={4}
      toneMapped={false}
    />
  );
}

function ExplosionRing() {
  return (
    <Float speed={2.0} rotationIntensity={0.6} floatIntensity={1.3}>
      <group position={[5.8, 1.2, 0]} rotation={[0.4, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[0.7, 0.08, 8, 32]} />
          <FireMaterial color="#ff4400" />
        </mesh>
        <mesh rotation={[0.5, 0.5, 0]}>
          <torusGeometry args={[0.4, 0.06, 8, 24]} />
          <FireMaterial color="#ffaa00" />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.15, 12, 12]} />
          <FireMaterial color="#ffea00" />
        </mesh>
      </group>
    </Float>
  );
}

const STARBURST_SHAPE = (() => {
  const s = new Shape();
  const outer = 0.75;
  const inner = 0.3;
  const points = 8;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    if (i === 0) s.moveTo(Math.cos(angle) * r, Math.sin(angle) * r);
    else s.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
  }
  s.closePath();
  return s;
})();

const STARBURST_GEOMETRY = new ShapeGeometry(STARBURST_SHAPE);

function Starburst() {
  const spinRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (spinRef.current) spinRef.current.rotation.z = clock.elapsedTime * 0.8;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.2} floatIntensity={1.5}>
      <group position={[-2.9, -0.6, 5.0]}>
        <mesh ref={spinRef} geometry={STARBURST_GEOMETRY}>
          <meshStandardMaterial
            color="#ffcc00"
            emissive="#ffaa00"
            emissiveIntensity={4}
            toneMapped={false}
            side={DoubleSide}
          />
        </mesh>
      </group>
    </Float>
  );
}

function FireworkBurst() {
  const spikes = 12;
  const outerR = 0.9;
  const innerR = 0.35;
  const sparkLen = 0.18;

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.0}>
      <group position={[-2.9, 0.4, -5.0]}>
        <mesh>
          <sphereGeometry args={[0.22, 12, 12]} />
          <meshStandardMaterial
            color="#ff6a00"
            emissive="#ff4500"
            emissiveIntensity={5}
            toneMapped={false}
          />
        </mesh>
        {Array.from({ length: spikes }).map((_, i) => {
          const angle = (i / spikes) * Math.PI * 2;
          const x = Math.cos(angle);
          const y = Math.sin(angle);
          const cx = x * ((outerR + innerR) / 2);
          const cy = y * ((outerR + innerR) / 2);
          const len = outerR - innerR + sparkLen;
          const rotZ = angle + Math.PI / 2;
          return (
            <mesh key={i} position={[cx, cy, 0]} rotation={[0, 0, rotZ]}>
              <cylinderGeometry args={[0.025, 0.005, len, 4]} />
              <meshStandardMaterial
                color="#ffb300"
                emissive="#ff6600"
                emissiveIntensity={4}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
}

export function FireworksIconOrbit() {
  const groupRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    if (!groupRef.current) return;

    if (t < 1.3) {
      groupRef.current.visible = false;
      return;
    }

    groupRef.current.visible = true;
    const scale = Math.min(1, (t - 1.3) * 1.8);
    groupRef.current.scale.setScalar(scale);

    const speed = t > 2.5 ? 0.012 : 0.004;
    groupRef.current.rotation.y += speed;
  });

  return (
    <group ref={groupRef}>
      <ExplosionRing />
      <Starburst />
      <FireworkBurst />
    </group>
  );
}
