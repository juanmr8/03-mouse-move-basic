'use client';
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function Image({
  name,
  src,
  className,
}: {
  name: string;
  src: string;
  className?: string;
}) {
  const [entered, setEntered] = useState(false);

  return (
    <motion.img
      onMouseEnter={() => setEntered(true)}
      onMouseLeave={() => setEntered(false)}
      src={src}
      data-image={name}
      className={className}
      animate={{
        scale: entered ? 1.03 : 1,
      }}
      transition={{
        duration: 1,
        ease: [0.76, 0, 0.24, 1],
      }}
    />
  );
}

export default Image;
