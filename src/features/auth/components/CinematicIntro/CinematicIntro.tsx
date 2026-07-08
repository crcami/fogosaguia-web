import { useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import {
  EffectComposer,
  Bloom,
  Noise,
  Vignette,
} from "@react-three/postprocessing";
import { FireworksIconOrbit } from "./FireworksIconOrbit";
import { EmberParticles } from "./EmberParticles";
import { CinematicCamera } from "./CinematicCamera";

interface CinematicIntroProps {
  onComplete: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 5500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#000000",
      }}
    >
      <Canvas gl={{ antialias: true }} camera={{ fov: 50 }}>
        <color attach="background" args={["#000000"]} />
        <ambientLight intensity={0.1} />
        <pointLight position={[0, 2, 6]} intensity={3} color="#ff8800" />
        <pointLight position={[0, -2, 4]} intensity={2} color="#ffcc00" />
        <CinematicCamera />
        <FireworksIconOrbit />
        <EmberParticles />
        <EffectComposer enableNormalPass={false}>
          <Bloom
            luminanceThreshold={0.05}
            luminanceSmoothing={0.3}
            intensity={4.5}
            mipmapBlur
            radius={0.9}
          />
          <Noise opacity={0.025} />
          <Vignette eskil={false} offset={0.15} darkness={1.3} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
