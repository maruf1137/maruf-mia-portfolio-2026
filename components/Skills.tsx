'use client';
import { motion } from 'framer-motion';

const skills = [
  ['Next.js', 'TypeScript', 'Tailwind', 'Framer Motion'],
  ['Django', 'Python', 'PostgreSQL', 'Docker'],
  ['Gemini', 'OpenAI', 'LLM', 'RAG'],
  ['React', 'Node.js', 'Three.js', 'GSAP']
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-zinc-950 border-t border-white/10">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-5xl font-bold tracking-tighter mb-16">Expertise</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((group, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-zinc-900/50 p-8 rounded-3xl border border-white/5">
              <ul className="space-y-4 text-xl">
                {group.map((skill, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <span className="text-indigo-400">→</span> {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
