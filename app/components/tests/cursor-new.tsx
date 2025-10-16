'use client';
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const LERP = (start: number, end: number, factor: number) => start * (1 - factor) + end * factor;

function CursorNew() {
  const [hovered, setHovered] = useState('');
  const size = hovered ? 150 : 20;
  const mouseRef = useRef<HTMLDivElement>(null);

  const mousePosition = useRef({ x: 0, y: 0 });
  const delayedMouse = useRef({ x: 0, y: 0 });

  const manageMouseMove = (event: MouseEvent) => {
    const { clientX, clientY } = event;
    mousePosition.current = { x: clientX, y: clientY };
  };

  const moveCursor = (x: number, y: number) => {
    gsap.set(mouseRef.current, { x, y, xPercent: -50, yPercent: -50 });
    const elementUnderMouse = document.elementFromPoint(x, y);
    if (elementUnderMouse) {
      setHovered(elementUnderMouse.getAttribute('data-image') || '');
    }
  };

  const animate = () => {
    const { x, y } = delayedMouse.current;

    delayedMouse.current = {
      x: LERP(x, mousePosition.current.x, 0.2),
      y: LERP(y, mousePosition.current.y, 0.2),
    };

    moveCursor(delayedMouse.current.x, delayedMouse.current.y);
    window.requestAnimationFrame(animate);
  };

  useEffect(() => {
    void animate();
    window.addEventListener('mousemove', manageMouseMove);
    return () => {
      window.removeEventListener('mousemove', manageMouseMove);
    };
  }, []);

  return (
    <div
      className='pointer-events-none fixed top-0 left-0 grid size-30 place-items-center rounded-full bg-[#2b2b2b] mix-blend-difference transition-[width,height] duration-[400ms] ease-in-out'
      ref={mouseRef}
      style={{
        width: size,
        height: size,
      }}
    >
      <span
        className='text-white transition-opacity duration-200 ease-in'
        style={{
          opacity: hovered ? 1 : 0,
          transitionDelay: hovered ? '400ms' : '0ms',
        }}
      >
        {hovered}
      </span>
      <div className='absolute inset-0 -z-10 size-full rounded-full bg-white'></div>
    </div>
  );
}

export default CursorNew;
