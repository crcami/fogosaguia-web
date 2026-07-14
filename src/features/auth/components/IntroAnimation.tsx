"use client";

import { useEffect, useState } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import styles from "./IntroAnimation.module.css";

interface IntroAnimationProps {
  onComplete: () => void;
  lightMode?: boolean;
}

const initParticles = async (engine: any) => {
  await loadSlim(engine);
};

export function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [isFadingOut, setIsFadingOut] = useState(false);

  return (
    <div className={`${styles.overlay} ${isFadingOut ? styles.fadeOut : ""}`}>
      <ParticlesProvider init={initParticles}>
        <ActiveParticlesScene
          onComplete={onComplete}
          onFadeStart={() => setIsFadingOut(true)}
        />
      </ParticlesProvider>
    </div>
  );
}

function ActiveParticlesScene({
  onComplete,
  onFadeStart,
}: {
  onComplete: () => void;
  onFadeStart: () => void;
}) {
  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      onFadeStart();
    }, 600);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 1000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete, onFadeStart]);

  return (
    <Particles
      id="tsparticles"
      options={{
        fpsLimit: 120,
        background: {
          color: {
            value: "transparent",
          },
        },
        particles: {
          color: {
            value: ["#ff5500", "#ffaa00", "#ffffff", "#ff2200"],
          },
          links: {
            color: "#ff8800",
            distance: 120,
            enable: true,
            opacity: 0.35,
            width: 1,
          },
          move: {
            direction: "none",
            enable: true,
            outModes: {
              default: "bounce",
            },
            random: true,
            speed: 2.5,
            straight: false,
          },
          number: {
            density: {
              enable: true,
              width: 1920,
              height: 1080,
            },
            value: 120,
          },
          opacity: {
            value: { min: 0.3, max: 0.8 },
          },
          shape: {
            type: "circle",
          },
          size: {
            value: { min: 1.5, max: 4 },
          },
        },
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab",
            },
          },
          modes: {
            grab: {
              distance: 140,
              links: {
                opacity: 0.6,
              },
            },
          },
        },
        detectRetina: true,
      }}
    />
  );
}
