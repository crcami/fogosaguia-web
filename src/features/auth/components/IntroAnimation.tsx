"use client";

import { CinematicIntro } from "./CinematicIntro";

interface IntroAnimationProps {
  onComplete: () => void;
  lightMode?: boolean;
}

export function IntroAnimation({
  onComplete,
  lightMode = false,
}: IntroAnimationProps) {
  return <CinematicIntro onComplete={onComplete} />;
}
