'use client';
import React from 'react';
import { useStickyCursor } from '../use-sticky-cursor';

const CURSOR_SIZE_DEFAULT = 20;
const CURSOR_SIZE_HOVERED = 40;

function CursorSmooth() {
  const { cursorRef, hoveredElement } = useStickyCursor({ lerpFactor: 0.1 });
  const size = hoveredElement ? CURSOR_SIZE_HOVERED : CURSOR_SIZE_DEFAULT;

  return (
    <div
      className='pointer-events-none fixed top-0 left-0 grid place-items-center rounded-full bg-[#2b2b2b] mix-blend-difference transition-[width,height] duration-[400ms] ease-in-out'
      ref={cursorRef}
      style={{ width: size, height: size }}
    >
      <span
        className='text-white transition-opacity duration-200 ease-in'
        style={{
          opacity: hoveredElement ? 1 : 0,
          transitionDelay: hoveredElement ? '400ms' : '0ms',
        }}
      >
        {hoveredElement}
      </span>
      <div className='absolute inset-0 -z-10 size-full rounded-full bg-white' />
    </div>
  );
}

export default CursorSmooth;
