import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const MouseFollower: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Outer Glow - Significantly stronger for "destaque maior" */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 w-[1000px] h-[1000px] bg-lux-accent/15 rounded-full blur-[100px] z-0 mix-blend-screen"
        animate={{
          x: mousePosition.x - 500,
          y: mousePosition.y - 500,
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.8 }}
      />
      {/* Inner Core - Sharper and brighter */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 w-[150px] h-[150px] bg-lux-accent/30 rounded-full blur-[40px] z-0 mix-blend-plus-lighter"
        animate={{
          x: mousePosition.x - 75,
          y: mousePosition.y - 75,
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.2 }}
      />
    </>
  );
};