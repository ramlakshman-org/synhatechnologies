import { useEffect, useRef, useState } from "react";

interface ParallaxOptions {
  /** Max translation in px on each axis for the default style. Default 24. */
  strength?: number;
  /** Max tilt rotation in deg for the default style. Default 4. */
  tilt?: number;
  /** Disable the effect entirely (e.g. for reduced-motion or mobile). */
  disabled?: boolean;
}

interface NormalizedPointer {
  /** -1..1 relative to container, 0 = center. 0,0 when idle/reduced-motion. */
  x: number;
  y: number;
}

const IDLE: NormalizedPointer = { x: 0, y: 0 };

/** Build a translate/tilt transform for a given depth from a normalized pointer position. */
export function parallaxLayerStyle(
  pointer: NormalizedPointer,
  { strength = 24, tilt = 4 }: { strength?: number; tilt?: number } = {}
): React.CSSProperties {
  return {
    transform: `translate3d(${pointer.x * strength}px, ${pointer.y * strength}px, 0) rotateX(${pointer.y * -tilt}deg) rotateY(${pointer.x * tilt}deg)`,
    transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
    willChange: "transform",
  };
}

/**
 * Tracks pointer position (normalized -1..1) relative to a container.
 * Attach the returned ref to the container you want to measure movement
 * within. Use the returned `style` directly for a single moving layer,
 * or use `pointer` + `parallaxLayerStyle(pointer, { strength, tilt })`
 * to drive several layers at different depths from one listener.
 */
export function useMouseParallax<T extends HTMLElement>({
  strength = 24,
  tilt = 4,
  disabled = false,
}: ParallaxOptions = {}) {
  const containerRef = useRef<T>(null);
  const [pointer, setPointer] = useState<NormalizedPointer>(IDLE);

  useEffect(() => {
    if (disabled) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const node = containerRef.current;
    if (!node) return;

    let frame = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const relX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const relY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setPointer({ x: relX, y: relY });
      });
    };

    const handlePointerLeave = () => {
      cancelAnimationFrame(frame);
      setPointer(IDLE);
    };

    node.addEventListener("pointermove", handlePointerMove);
    node.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("pointermove", handlePointerMove);
      node.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [disabled]);

  return {
    containerRef,
    pointer,
    style: parallaxLayerStyle(pointer, { strength, tilt }),
  };
}
