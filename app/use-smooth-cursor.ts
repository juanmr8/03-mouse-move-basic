import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const LERP = (start: number, end: number, factor: number) =>
  start * (1 - factor) + end * factor;

interface UseSmoothCursorOptions {
  lerpFactor?: number;
}

export function useSmoothCursor(options: UseSmoothCursorOptions = {}) {
  const { lerpFactor = 0.1 } = options;
  const [hoveredElement, setHoveredElement] = useState('');
  const cursorRef = useRef<HTMLDivElement>(null);
  const rafIdRef = useRef<number>(0);
  const mousePosition = useRef({ x: 0, y: 0 });
  const cursorPosition = useRef({ x: 0, y: 0 });

  const handleMouseMove = (event: MouseEvent) => {
    mousePosition.current = {
      x: event.clientX,
      y: event.clientY,
    };
  };
  const updateCursor = (x: number, y: number) => {
    gsap.set(cursorRef.current, { x, y, xPercent: -50, yPercent: -50 });

    const elementUnderCursor = document.elementFromPoint(x, y);
    if (elementUnderCursor) {
      const imageLabel = elementUnderCursor.getAttribute('data-image') || '';
      setHoveredElement(imageLabel);
    }
  };

  const animate = () => {
    const { x: currentX, y: currentY } = cursorPosition.current;
	const { x: targetX, y: targetY } = mousePosition.current;

    cursorPosition.current = {
      x: LERP(currentX, targetX, lerpFactor),
      y: LERP(currentY, targetY, lerpFactor),
    };

    updateCursor(cursorPosition.current.x, cursorPosition.current.y);
    rafIdRef.current = window.requestAnimationFrame(animate);
  };
  useEffect(() => {
	animate();
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafIdRef.current);
    };
  }, [lerpFactor]);

  return { cursorRef, hoveredElement };
}
