import React, { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { LaserLine } from './components/LaserLine';
import { MouseFollower } from './components/MouseFollower';
import { ProjectGallery } from './components/ProjectGallery';
import { ServiceAnimation } from './components/ServiceAnimations';
import { CONTENT } from './constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Layers, MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState<string>(CONTENT.services[0].id);

  return (
    <div ref={containerRef} className="bg-lux-black min-h-screen text-lux-light relative selection:bg-lux-accent selection:text-lux-black">
      <MouseFollower />
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Parallax */}
        <div className="absolute inset-0 z-0 opacity-40">
           <img
            src="https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=2000&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover object-bottom"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-lux-black via-lux-black/50 to-transparent" />
        </div>

        {/* Laser Grid Overlay */}
        <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(0,255,157,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,157,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

        <div className="relative z-10 max-w-7xl w-full px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-end pb-32">
          <div className="md:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="border-l-2 border-lux-accent pl-8 py-8 mb-8 backdrop-blur-sm bg-lux-black/20"
            >
              <h1 className="font-tech text-7xl md:text-9xl font-bold leading-[0.85] tracking-tight mb-2">
                {CONTENT.hero.title[0]}<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                  {CONTENT.hero.title[1]}
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <h2 className="text-xl md:text-2xl font-light text-lux-light/80 mb-2 font-tech uppercase tracking-widest">
                {CONTENT.hero.subtitle}
              </h2>
              <p className="text-lux-accent font-mono text-sm tracking-wider">
                {CONTENT.hero.description}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-lux-accent to-transparent" />
        </motion.div>
      </section>

      <LaserLine />

      {/* LUZ COMO ESTRUTURA */}
      <section id="structure" className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-tech text-4xl md:text-5xl font-semibold mb-12 tracking-wide border-l border-lux-accent pl-6">
              {CONTENT.intro.title}
            </h2>
            <div className="space-y-8 text-lg font-light text-lux-light/80 leading-relaxed">
              {CONTENT.intro.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="mt-12 space-y-2">
              {CONTENT.intro.tagline.map((line, idx) => (
                <p key={idx} className="font-tech text-xl text-lux-white uppercase tracking-wider">
                  {line}
                </p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full"
          >
             {/* Abstract Laser visual simulation */}
             <div className="absolute inset-0 bg-lux-gray overflow-hidden border border-lux-gray/50 group">
                <img
                  src="https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=1000&auto=format&fit=crop"
                  alt="Laser Structure"
                  className="w-full h-full object-cover opacity-60 mix-blend-screen group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-lux-black via-transparent to-transparent" />
                {/* Simulated laser beams */}
                <div className="absolute top-1/4 left-0 w-full h-[1px] bg-lux-accent/50 rotate-12 blur-[1px]" />
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-lux-accent/30 -rotate-6 blur-[1px]" />
                <div className="absolute bottom-1/3 left-1/3 w-[1px] h-full bg-lux-accent/40 rotate-45 blur-[1px]" />
             </div>
          </motion.div>
        </div>
      </section>

      <LaserLine />

      {/* PROJECTS SHOWCASE */}
      <section id="projects" className="py-32 bg-lux-dark relative">
          <div className="max-w-7xl mx-auto px-6 mb-16 flex justify-between items-end">
             <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="font-tech text-4xl tracking-widest uppercase"
             >
                {CONTENT.nav[1].label}
             </motion.h2>
             <span className="hidden md:block font-mono text-xs text-lux-light/50">SELECTED WORKS 2023-2024</span>
          </div>
          <div className="max-w-7xl mx-auto">
             <ProjectGallery />
          </div>
      </section>

      <LaserLine />

      {/* SERVICES / ANIMATED DEMOS */}
      <section id="services" className="py-32 bg-lux-black relative overflow-hidden">
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Left: Service List */}
            <div className="flex flex-col justify-center">
               <motion.h2
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="font-tech text-4xl mb-12 tracking-widest uppercase flex items-center gap-4"
               >
                 <Layers className="w-8 h-8 text-lux-accent" strokeWidth={1} />
                 SERVIÇOS
               </motion.h2>

               <div className="space-y-2">
                  {CONTENT.services.map((service) => (
                     <div
                        key={service.id}
                        onMouseEnter={() => setActiveService(service.id)}
                        className={`p-6 border-l-2 transition-all duration-300 cursor-pointer group ${activeService === service.id ? 'border-lux-accent bg-lux-gray/10' : 'border-lux-gray/30 hover:border-lux-accent/50'}`}
                     >
                        <h3 className={`font-tech text-2xl tracking-wide mb-2 transition-colors ${activeService === service.id ? 'text-lux-white' : 'text-lux-light/60 group-hover:text-lux-light'}`}>
                           {service.title}
                        </h3>
                        <div className={`overflow-hidden transition-all duration-500 ${activeService === service.id ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                           <p className="text-lux-light/70 font-light text-sm md:text-base leading-relaxed">
                              {service.description}
                           </p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>

            {/* Right: Visual Animation */}
            <div className="relative h-[400px] lg:h-[600px] w-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                   <motion.div
                      key={activeService}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                   >
                      <ServiceAnimation type={activeService} />
                   </motion.div>
                </AnimatePresence>
                
                {/* Decorative corners */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-lux-accent/50" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-lux-accent/50" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-lux-accent/50" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-lux-accent/50" />
            </div>

         </div>
      </section>

      {/* PROCESSO */}
      <section id="process" className="py-32 relative border-t border-lux-gray/20">
        {/* Background texture */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
             <div className="absolute w-[200%] h-[200%] top-[-50%] left-[-50%] animate-[spin_60s_linear_infinite] opacity-30">
                 <div className="absolute top-1/2 left-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-lux-accent to-transparent" />
                 <div className="absolute top-1/2 left-1/2 h-full w-[1px] bg-gradient-to-b from-transparent via-lux-accent to-transparent" />
             </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.h2
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="font-tech text-4xl mb-16 tracking-widest uppercase border-b border-lux-gray pb-4 inline-block"
          >
            {CONTENT.process.title}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-0 border-l border-lux-gray/30">
            {CONTENT.process.steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative pl-8 py-8 border-b border-lux-gray/20 hover:bg-lux-accent/5 transition-colors"
              >
                <div className="absolute left-[-5px] top-1/2 -translate-y-1/2 w-[9px] h-[9px] bg-lux-black border border-lux-accent rounded-full group-hover:bg-lux-accent transition-colors" />
                <div className="flex items-baseline gap-6">
                    <span className="font-mono text-lux-accent/50 text-sm">0{step.id}</span>
                    <h3 className="font-tech text-2xl md:text-3xl font-light tracking-wide text-lux-light group-hover:translate-x-4 transition-transform duration-300">
                    {step.text}
                    </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTITUCIONAL */}
      <section id="institutional" className="py-32 bg-lux-black border-t border-lux-gray/20">
         <div className="max-w-7xl mx-auto px-6">
             <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-4xl"
             >
                <h2 className="font-tech text-3xl mb-12 tracking-widest uppercase flex items-center gap-3">
                   <Zap className="w-6 h-6 text-lux-accent" strokeWidth={1} />
                   {CONTENT.institutional.title}
                </h2>
                <p className="text-xl md:text-2xl font-light leading-relaxed text-lux-light/80">
                   {CONTENT.institutional.text}
                </p>
                <div className="mt-12 flex flex-wrap gap-4">
                   {['Video Mapping', 'Laser Systems', 'Interactive Installations', 'Light Art', 'Stage Design'].map((tag) => (
                      <span key={tag} className="px-4 py-2 border border-lux-gray text-xs font-tech uppercase tracking-wider hover:border-lux-accent hover:text-lux-accent transition-colors cursor-default">
                         {tag}
                      </span>
                   ))}
                </div>
             </motion.div>
         </div>
      </section>

      <LaserLine />

      {/* CONTACT */}
      <footer className="py-24 relative overflow-hidden bg-lux-dark/30">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
            >
                <h2 className="font-tech text-5xl md:text-7xl font-bold mb-12 tracking-tighter uppercase">
                    {CONTENT.contact.title}
                </h2>
                
                <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-12">
                   {CONTENT.contact.phones.map((contact, idx) => (
                      <a 
                        key={idx}
                        href={`https://wa.me/${contact.number}?text=Olá, gostaria de saber mais sobre a LUX FRAME.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 p-6 border border-lux-gray hover:border-lux-accent/50 bg-lux-black/40 backdrop-blur-sm transition-all duration-300 hover:bg-lux-accent/5 rounded-sm min-w-[300px]"
                      >
                         <div className="w-12 h-12 rounded-full bg-lux-gray/30 flex items-center justify-center group-hover:bg-lux-accent/20 transition-colors">
                            <MessageCircle className="w-6 h-6 text-lux-light group-hover:text-lux-accent transition-colors" />
                         </div>
                         <div className="text-left">
                            <p className="font-tech text-xl text-lux-white group-hover:text-lux-accent transition-colors uppercase tracking-wide">
                               {contact.name}
                            </p>
                            <p className="font-mono text-sm text-lux-light/60">
                               {contact.display}
                            </p>
                         </div>
                      </a>
                   ))}
                </div>

                <a 
                   href={`https://instagram.com/${CONTENT.contact.social.replace('@', '')}`} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="font-mono text-lux-accent/60 hover:text-lux-accent transition-colors text-lg"
                >
                    {CONTENT.contact.social}
                </a>
            </motion.div>

            <div className="mt-24 pt-8 border-t border-lux-gray/30 flex flex-col md:flex-row justify-between items-center text-xs text-lux-light/40 font-mono">
                <p>&copy; {new Date().getFullYear()} LUX FRAME. All rights reserved.</p>
                <div className="flex gap-8 mt-4 md:mt-0">
                    <span>São Paulo, Brasil</span>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;