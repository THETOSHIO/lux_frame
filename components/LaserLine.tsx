import React from 'react';
import { motion } from 'framer-motion';

export const LaserLine: React.FC = () => {
  return (
    <div className="relative w-full h-[1px] bg-lux-gray overflow-hidden">
      <motion.div
        className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-lux-accent to-transparent"
        initial={{ x: '-100%' }}
        whileInView={{ x: '100%' }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
          repeatDelay: 3
        }}
      />
    </div>
  );
};