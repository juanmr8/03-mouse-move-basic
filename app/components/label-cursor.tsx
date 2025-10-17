'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const LERP = (start: number, end: number, factor: number) =>
  start * (1 - factor) + end * factor;

export default function CursorLabel() {
  const [hoveredElement, setHoveredElement] = useState<string>('');
  const cursorRef = useRef<HTMLDivElement>(null);
  const mousePosition = useRef({ x: 0, y: 0 });
  const cursorPosition = useRef({ x: 0, y: 0 });
  const rafIdRef = useRef<number>(0);
  const size = hoveredElement ? 100 : 10;
  const textRef = useRef<HTMLParagraphElement>(null);

  function handleMouseMove(event: MouseEvent) {
    const { clientX, clientY } = event;
    mousePosition.current = { x: clientX, y: clientY };
  }

  function updateCursor(x: number, y: number) {
    gsap.set(cursorRef.current, { x, y, xPercent: -50, yPercent: -50 });
    const elementUnderCursor = document.elementFromPoint(x, y);

    if (
      elementUnderCursor &&
      (elementUnderCursor as HTMLElement).dataset.image &&
      (elementUnderCursor as HTMLElement).dataset.image!.length > 0
    ) {
      setHoveredElement(
        (elementUnderCursor as HTMLElement).dataset.image as string
      );
      gsap.to(textRef.current, {
        opacity: 1,
        duration: 0.4,
        delay: 0.1,
        ease: 'easeInOut',
      });
    } else {
      setHoveredElement('');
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

  return (
    <div
      ref={cursorRef}
      className='pointer-events-none fixed top-0 left-0 grid place-items-center rounded-full bg-neutral-900 transition-[width,height] duration-[400ms] ease-in-out'
      style={{ width: size, height: size }}
    >
      {/* We conditionally render the text based on the hovered element */}
      {hoveredElement && (
        <p ref={textRef} style={{ opacity: 0 }} className='text-sm text-white'>
          {hoveredElement}
        </p>
      )}
    </div>
  );
}
