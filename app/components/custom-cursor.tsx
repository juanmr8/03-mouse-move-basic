'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'motion/react';

const LERP = (start: number, end: number, factor: number) =>
  start * (1 - factor) + end * factor;

export default function CustomCursor() {
  const [hoveredElement, setHoveredElement] = useState<boolean>(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const mousePosition = useRef({ x: 0, y: 0 });
  const cursorPosition = useRef({ x: 0, y: 0 });
  const rafIdRef = useRef<number>(0);
  // We set the size of the cursor based on state
  const size = hoveredElement ? 50 : 10;

  function handleMouseMove(event: MouseEvent) {
    const { clientX, clientY } = event;
    mousePosition.current = { x: clientX, y: clientY };
  }

  function updateCursor(x: number, y: number) {
    gsap.set(cursorRef.current, { x, y, xPercent: -50, yPercent: -50 });
    // We get the element under the cursor
    const elementUnderCursor = document.elementFromPoint(x, y);

    // We check if the element has the data-image attribute
    if (
      elementUnderCursor &&
      (elementUnderCursor as HTMLElement).dataset.image
    ) {
      setHoveredElement(true);
    } else {
      setHoveredElement(false);
    }
  }

  function animate() {
    const { x: currentX, y: currentY } = cursorPosition.current;
    const { x: targetX, y: targetY } = mousePosition.current;

    cursorPosition.current = {
      x: LERP(currentX, targetX, 0.15),
      y: LERP(currentY, targetY, 0.15),
    };
    updateCursor(cursorPosition.current.x, cursorPosition.current.y);
    rafIdRef.current = requestAnimationFrame(animate);
  }

  useEffect(() => {
    animate();
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  // We add some styles to smooth the cursor size change
  return (
    <div
      ref={cursorRef}
      className='pointer-events-none fixed top-0 left-0 rounded-full bg-neutral-50 transition-[width,height] duration-[400ms] ease-in-out mix-blend-difference'
      style={{ width: size, height: size }}
    />
  );
}
