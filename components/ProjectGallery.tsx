import React, { useState } from 'react';
import { CONTENT } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';

export const ProjectGallery: React.FC = () => {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-1 px-1 bg-lux-gray/20">
      {CONTENT.projects.map((project) => (
        <motion.div
          key={project.id}
          className="relative group h-[400px] md:h-[500px] overflow-hidden cursor-pointer bg-lux-black"
          onMouseEnter={() => setHoveredProject(project.id)}
          onMouseLeave={() => setHoveredProject(null)}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {/* Background Image */}
          <motion.div
            className="absolute inset-0 w-full h-full"
            animate={{
              scale: hoveredProject === project.id ? 1.05 : 1,
              filter: hoveredProject === project.id ? 'grayscale(0%)' : 'grayscale(100%) brightness(70%)'
            }}
            transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
          >
             <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
             />
             {/* Tech Overlay Grid on Hover */}
             <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-[size:20px_20px] bg-[linear-gradient(to_right,#00ff9d_1px,transparent_1px),linear-gradient(to_bottom,#00ff9d_1px,transparent_1px)]"
                transition={{ duration: 0.3 }}
             />
          </motion.div>

          {/* Scanning Line Effect */}
          <AnimatePresence>
            {hoveredProject === project.id && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-transparent via-lux-accent/10 to-transparent w-full h-[20%]"
                initial={{ top: '-20%' }}
                animate={{ top: '120%' }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              />
            )}
          </AnimatePresence>

          {/* Static Info (Always Visible) */}
          <div className="absolute top-0 left-0 p-6 w-full flex justify-between items-start z-20">
            <span className="font-mono text-xs text-lux-accent/80 tracking-widest border border-lux-accent/30 px-2 py-1 bg-lux-black/50 backdrop-blur">
              {project.category}
            </span>
            <ArrowUpRight className="text-lux-light/50 group-hover:text-lux-accent transition-colors" />
          </div>

          {/* Expanded Info (Reveal on Hover) */}
          <div className="absolute bottom-0 left-0 w-full z-20">
             {/* Gradient fade for text readability */}
             <div className="absolute inset-0 bg-gradient-to-t from-lux-black via-lux-black/80 to-transparent h-[150%] -z-10" />

             <div className="p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex justify-between items-end mb-2">
                    <h3 className="font-tech text-4xl md:text-5xl font-bold text-lux-white tracking-wide">
                        {project.title}
                    </h3>
                    <span className="font-mono text-xs text-lux-light/50 mb-2 block md:hidden">
                        {project.year}
                    </span>
                </div>

                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                        height: hoveredProject === project.id ? 'auto' : 0,
                        opacity: hoveredProject === project.id ? 1 : 0
                    }}
                    className="overflow-hidden"
                >
                    <div className="flex flex-col md:flex-row md:items-end gap-4 pt-4 border-t border-lux-gray/50">
                        <p className="text-sm md:text-base text-lux-light/80 font-light max-w-md">
                            {project.description}
                        </p>
                        <div className="flex gap-4 ml-auto text-xs font-mono text-lux-accent">
                            <span>{project.location.toUpperCase()}</span>
                            <span>—</span>
                            <span>{project.year}</span>
                        </div>
                    </div>
                </motion.div>
             </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};