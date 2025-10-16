'use client'
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

// We create the formula
  const LERP = (start: number, end: number, factor: number) =>
  start * (1 - factor) + end * factor;

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  // We will use a ref to track the mouse position
  const mousePosition = useRef({ x: 0, y: 0 });
  // We also initialize the ref where we will store the cursor position
  const cursorPosition = useRef({ x: 0, y: 0 });


  function handleMouseMove(event: MouseEvent) {
    const { clientX, clientY } = event;
    // We remove the invokation here and replace by an update of the ref
    // updateCursor(clientX, clientY);
    mousePosition.current = { x: clientX, y: clientY };
  }

  function updateCursor(x: number, y: number) {
    gsap.set(cursorRef.current, { x, y });
  }

  function animate() {
    const { x: currentX, y: currentY } = cursorPosition.current;
    const { x: targetX, y: targetY } = mousePosition.current;

    cursorPosition.current = {
      x: LERP(currentX, targetX, 0.1),
      y: LERP(currentY, targetY, 0.1)
    }
	updateCursor(cursorPosition.current.x, cursorPosition.current.y);
  }

  useEffect(() => {
	animate();
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <div ref={cursorRef}
              className='size-10 rounded-full left-0 top-0 fixed bg-red-500'
         />;
}
