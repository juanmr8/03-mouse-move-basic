'use client';
import { useEffect, useRef, useState } from 'react';
import { useMotionValue } from 'framer-motion';
import { motion, useSpring } from 'framer-motion';

const CURSOR_SIZE = 40;

const SMOOTH_OPTIONS = {
  damping: 20,
  stiffness: 300,
  mass: 0.5,
};

export default function StickyMouse() {
  const [hoveredBox, setHoveredBox] = useState<string | null>(null);
  const cursorSize = useRef(CURSOR_SIZE);

  const cursorPosition = {
    x: useMotionValue(0),
    y: useMotionValue(0),
  };

  const smoothCursorPosition = {
    x: useSpring(cursorPosition.x, SMOOTH_OPTIONS),
    y: useSpring(cursorPosition.y, SMOOTH_OPTIONS),
  };

  const updateMousePosition = (ev: MouseEvent) => {
    cursorPosition.x.set(ev.pageX - cursorSize.current / 2);
    cursorPosition.y.set(ev.pageY - cursorSize.current / 2);

    const elementUnderMouse = document.elementFromPoint(ev.clientX, ev.clientY);

    const boxElement = elementUnderMouse?.closest(
      '[data-image]'
    ) as HTMLElement;

    if (boxElement) {
      const boxName = boxElement.getAttribute('data-image');
      cursorSize.current = 100;
      setHoveredBox(boxName);
    } else {
      setHoveredBox(null);
      cursorSize.current = CURSOR_SIZE;
    }
  };

  useEffect(() => {
    window.addEventListener('mousemove', updateMousePosition);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return (
    <motion.div
      className={`pointer-events-none absolute z-50 flex items-center justify-center rounded-full bg-black text-xs font-bold text-white mix-blend-difference`}
      style={{
        left: smoothCursorPosition.x,
        top: smoothCursorPosition.y,
        width: cursorSize.current,
        height: cursorSize.current,
      }}
      animate={{
        width: cursorSize.current,
        height: cursorSize.current,
      }}
      transition={{
        duration: 0.3,
        ease: [0.76, 0, 0.24, 1],
      }}
    >
      {hoveredBox && (
        <span className='whitespace-nowrap'>
          {hoveredBox.replace('-', ' ')}
        </span>
      )}
    </motion.div>
  );
}
