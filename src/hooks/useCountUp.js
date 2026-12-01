import { useEffect, useRef, useState } from 'react';

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

/**
 * Animates a number from its previous value to `target`.
 * - Uses requestAnimationFrame, so it runs in step with the browser's repaint.
 * - Cancels the running animation when the target changes or the component unmounts.
 * - Jumps straight to the target for users who prefer reduced motion.
 */
export function useCountUp(target, duration = 600) {
  const [value, setValue] = useState(target);
  const currentRef = useRef(target); // where the number is right now

  useEffect(() => {
    const from = currentRef.current;
    if (from === target || prefersReducedMotion()) {
      currentRef.current = target;
      setValue(target);
      return undefined;
    }

    let frameId;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3; // ease-out: fast start, gentle finish
      const next = from + (target - from) * eased;
      currentRef.current = next;
      setValue(next);
      if (progress < 1) frameId = requestAnimationFrame(tick);
    }

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, duration]);

  return value;
}
