import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const LERP = (start: number, end: number, factor: number) =>
  start * (1 - factor) + end * factor;

interface UseStickyCursorOptions {
  lerpFactor?: number;
}

export function useStickyCursor(options: UseStickyCursorOptions = {}) {
  const { lerpFactor = 0.2 } = options;
  const [hoveredElement, setHoveredElement] = useState(false);
  const stickyElementRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const rafIdRef = useRef<number>(0);
  const actualMousePosition = useRef({ x: 0, y: 0 });
  const smoothMousePosition = useRef({ x: 0, y: 0 });
  const realMousePosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      // Always track the real mouse position
      realMousePosition.current = {
        x: event.clientX,
        y: event.clientY,
      };

      // Update actual mouse position when not hovering
      if (!hoveredElement) {
        actualMousePosition.current = {
          x: event.clientX,
          y: event.clientY,
        };
      }
    };

    const updateCursor = (x: number, y: number) => {
      gsap.set(cursorRef.current, { x, y, xPercent: -50, yPercent: -50 });

      // Check if the REAL mouse position (not cursor) is over a sticky element
      const elementUnderMouse = document.elementFromPoint(
        realMousePosition.current.x,
        realMousePosition.current.y
      );

      if (elementUnderMouse && elementUnderMouse.getAttribute('data-sticky')) {
        setHoveredElement(true);
        stickyElementRef.current = elementUnderMouse as HTMLDivElement;
      } else {
        setHoveredElement(false);
        stickyElementRef.current = null;
      }
    };

    const animate = () => {
      const { x, y } = smoothMousePosition.current;

      // Update target position based on hover state
      if (hoveredElement && stickyElementRef.current) {
        const { top, left, width, height } =
          stickyElementRef.current.getBoundingClientRect();
        const center = { x: left + width / 2, y: top + height / 2 };

        actualMousePosition.current = {
          x: center.x,
          y: center.y,
        };
      }

      smoothMousePosition.current = {
        x: LERP(x, actualMousePosition.current.x, lerpFactor),
        y: LERP(y, actualMousePosition.current.y, lerpFactor),
      };

      updateCursor(
        smoothMousePosition.current.x,
        smoothMousePosition.current.y
      );
      rafIdRef.current = window.requestAnimationFrame(animate);
    };

    rafIdRef.current = window.requestAnimationFrame(animate);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafIdRef.current);
    };
  }, [lerpFactor, hoveredElement]);

  return { cursorRef, hoveredElement };
}
