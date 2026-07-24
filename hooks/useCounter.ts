"use client";

import { useEffect, useState } from "react";

/**
 * Animates a number from 0 to a target value over a given duration.
 * Used in the Statistics section to create live counter effects.
 */
export function useCounter(
  target: number,
  duration: number = 2000,
  isActive: boolean = false
): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const startTime = performance.now();
    const startValue = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out expo
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(startValue + eased * (target - startValue)));

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(tick);
  }, [target, duration, isActive]);

  return count;
}
