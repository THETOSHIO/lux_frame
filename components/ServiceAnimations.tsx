import React from 'react';
import { motion } from 'framer-motion';

interface ServiceAnimationProps {
  type: string;
}

export const ServiceAnimation: React.FC<ServiceAnimationProps> = ({ type }) => {
  // Common style for laser effects
  const laserFilter = "drop-shadow(0 0 5px rgba(0, 255, 157, 0.8))";

  switch (type) {
    case 'laser-mapping':
      return (
        <div className="w-full h-full flex items-center justify-center bg-lux-dark/50 overflow-hidden relative border border-lux-gray/30">
          <svg viewBox="0 0 200 200" className="w-2/3 h-2/3">
            <defs>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            {/* Architectural Outline */}
            <motion.path
              d="M 50 150 L 50 50 L 100 20 L 150 50 L 150 150 L 50 150 M 50 50 L 150 50 M 100 20 L 100 150 M 150 50 L 150 150"
              fill="transparent"
              stroke="#00ff9d"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1, 0],
                opacity: [0, 1, 1, 0],
                strokeDashoffset: [0, 0]
              }}
              transition={{
                duration: 4,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: 0.5
              }}
            />
            {/* Scanning beam */}
            <motion.line
              x1="40" y1="160" x2="160" y2="160"
              stroke="#00ff9d"
              strokeWidth="1"
              opacity="0.5"
              initial={{ y1: 160, y2: 160, opacity: 0 }}
              animate={{ y1: 10, y2: 10, opacity: [0, 0.8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>
      );

    case 'projection-mapping':
      return (
        <div className="w-full h-full flex items-center justify-center bg-lux-dark/50 overflow-hidden relative border border-lux-gray/30 perspective-[1000px]">
          <div className="relative w-48 h-48 transform-style-3d rotate-x-12 rotate-y-12">
             {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 border border-white/10 bg-white/5"
                  initial={{ rotateY: 0, z: i * 20 }}
                  animate={{
                     scale: [1, 0.95, 1],
                     opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    delay: i * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
             ))}
             {/* Content Simulation */}
             <motion.div
                className="absolute inset-0 bg-gradient-to-br from-lux-accent/0 via-lux-accent/20 to-lux-accent/0"
                animate={{
                   backgroundPosition: ['0% 0%', '100% 100%'],
                   opacity: [0, 1, 0]
                }}
                transition={{ duration: 2, repeat: Infinity }}
             />
             {/* Grid overlay */}
             <div className="absolute inset-0 grid grid-cols-4 grid-rows-4">
                {Array.from({ length: 16 }).map((_, i) => (
                   <motion.div
                     key={i}
                     className="border border-white/5"
                     animate={{ opacity: [0.1, 0.5, 0.1] }}
                     transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                   />
                ))}
             </div>
          </div>
        </div>
      );

    case 'graphic-laser':
      return (
        <div className="w-full h-full flex items-center justify-center bg-lux-dark/50 overflow-hidden relative border border-lux-gray/30">
           <svg viewBox="0 0 200 200" className="w-2/3 h-2/3">
             {/* Rotating Star/Lissajous */}
             <motion.path
               d="M100,20 L120,80 L180,80 L130,120 L150,180 L100,140 L50,180 L70,120 L20,80 L80,80 Z"
               fill="none"
               stroke="#00ff9d"
               strokeWidth="1"
               filter="url(#glow)"
               initial={{ rotate: 0, scale: 0.5, opacity: 0 }}
               animate={{
                 rotate: 360,
                 scale: [0.5, 1, 0.5],
                 opacity: 1
               }}
               transition={{
                 rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                 scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
               }}
               style={{ originX: "100px", originY: "100px" }}
             />
              <motion.circle
                cx="100" cy="100" r="40"
                stroke="#00ff9d"
                strokeWidth="1"
                fill="none"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 2, opacity: [1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
           </svg>
        </div>
      );

    case 'immersive':
        return (
            <div className="w-full h-full flex items-center justify-center bg-lux-dark/50 overflow-hidden relative border border-lux-gray/30">
               {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 border border-lux-accent/20 rounded-full"
                    style={{ margin: `${i * 10}%` }}
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.2, 0.5, 0.2],
                        borderColor: ["rgba(0,255,157,0.2)", "rgba(0,255,157,0.5)", "rgba(0,255,157,0.2)"]
                    }}
                    transition={{
                        duration: 3,
                        delay: i * 0.2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                  />
               ))}
               <motion.div
                 className="absolute w-2 h-2 bg-lux-accent rounded-full blur-[2px]"
                 animate={{
                     x: [0, 50, 0, -50, 0],
                     y: [0, 50, 0, -50, 0],
                     scale: [1, 2, 1]
                 }}
                 transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
               />
            </div>
        );

    case 'rental':
        return (
            <div className="w-full h-full flex items-center justify-center bg-lux-dark/50 overflow-hidden relative border border-lux-gray/30">
               {/* Stylized Projector/Hardware */}
               <svg viewBox="0 0 200 200" className="w-2/3 h-2/3">
                  <defs>
                     <linearGradient id="beamGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#00ff9d" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#00ff9d" stopOpacity="0" />
                     </linearGradient>
                  </defs>
                  
                  {/* Box */}
                  <motion.rect
                    x="20" y="80" width="60" height="40"
                    stroke="#00ff9d" strokeWidth="2" fill="none"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 20 }}
                    transition={{ duration: 1 }}
                  />
                  
                  {/* Lens */}
                  <motion.circle
                    cx="80" cy="100" r="10"
                    fill="#00ff9d"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />

                  {/* Beam */}
                  <motion.path
                    d="M90,100 L180,50 L180,150 Z"
                    fill="url(#beamGradient)"
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: [0.4, 0.6, 0.4], scaleX: 1 }}
                    transition={{ duration: 0.2, repeat: Infinity, repeatType: "reverse" }}
                    style={{ originX: "90px" }}
                  />
                  
                  {/* Particles in beam */}
                  {[0, 1, 2, 3].map(i => (
                     <motion.circle
                        key={i}
                        r="1"
                        fill="#fff"
                        initial={{ x: 90, y: 100, opacity: 0 }}
                        animate={{ 
                            x: 180, 
                            y: [100, 50 + Math.random() * 100], 
                            opacity: [1, 0] 
                        }}
                        transition={{ 
                            duration: 1 + Math.random(), 
                            repeat: Infinity, 
                            delay: i * 0.3 
                        }}
                     />
                  ))}
               </svg>
            </div>
        );

    default:
      return null;
  }
};