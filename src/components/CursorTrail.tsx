import { useEffect, useRef, useState } from "react";

interface CursorTrailProps {
  /** Ref to the container the trail should be confined to (shows only while hovering it). */
  targetRef: React.RefObject<HTMLElement>;
}

/**
 * A small accent-colored glow that trails the real cursor with a spring lag,
 * visible only while hovering `targetRef`. Unlike a `cursor: none` approach,
 * the system cursor stays fully visible and functional — this is a purely
 * additive decorative layer. Disabled on touch devices and under
 * prefers-reduced-motion.
 */
export function CursorTrail({ targetRef }: CursorTrailProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = targetRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (prefersReducedMotion || isTouch) return;

    let mouseX = 0;
    let mouseY = 0;
    let dotX = 0;
    let dotY = 0;
    let t = 0;
    let frame = 0;
    let hovering = false;

    const step = () => {
      t += 0.05;
      dotX += (mouseX - dotX) * 0.15;
      dotY += (mouseY - dotY) * 0.15;
      const bounce = hovering ? Math.sin(t) * 3 : 0;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(-50%, -50%) translate(${dotX}px, ${dotY + bounce}px)`;
      }
      frame = requestAnimationFrame(step);
    };

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleEnter = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dotX = e.clientX;
      dotY = e.clientY;
      hovering = true;
      setActive(true);
    };

    const handleLeave = () => {
      hovering = false;
      setActive(false);
    };

    node.addEventListener("mouseenter", handleEnter);
    node.addEventListener("mouseleave", handleLeave);
    node.addEventListener("mousemove", handleMove);
    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("mouseenter", handleEnter);
      node.removeEventListener("mouseleave", handleLeave);
      node.removeEventListener("mousemove", handleMove);
    };
  }, [targetRef]);

  return (
    <div
      ref={dotRef}
      className={`cursor-trail ${active ? "is-visible" : ""}`}
      aria-hidden="true"
    />
  );
}
