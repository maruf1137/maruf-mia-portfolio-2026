'use client';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-32 border-t border-white/10">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl font-bold tracking-tighter mb-8">Crafting digital experiences with passion & precision.</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-lg text-zinc-400 leading-relaxed space-y-6"
          >
            <p>I build exceptional web applications and intelligent systems that solve real problems. With expertise in modern web technologies and AI, I turn complex challenges into elegant solutions.</p>
            <p>Currently focused on creating AI-powered education tools and high-performance digital products.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
