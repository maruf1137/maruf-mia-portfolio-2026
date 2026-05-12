'use client';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(#27272a_0.8px,transparent_1px)] bg-[length:4px_4px]" />
      
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-7xl md:text-[120px] font-bold tracking-tighter leading-none mb-6">
            MARUF MIA
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-2xl md:text-4xl text-zinc-400 mb-8 tracking-tight"
        >
          Full-Stack Developer &amp; AI Engineer
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a href="#projects" className="group px-10 py-4 bg-white text-black font-medium rounded-full flex items-center gap-3 hover:bg-indigo-500 hover:text-white transition-all duration-300">
            View My Work
            <span className="group-hover:translate-x-1 transition">→</span>
          </a>
          
          <a href="#contact" className="px-10 py-4 border border-white/30 hover:bg-white/10 rounded-full transition-all">
            Get In Touch
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-xs tracking-widest text-zinc-500"
      >
        SCROLL TO EXPLORE
        <ArrowDown className="mt-2" />
      </motion.div>
    </section>
  );
}
