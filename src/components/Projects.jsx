import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink, FiStar } from 'react-icons/fi';
import { projects } from '../data/data';

const filters = ['All', 'MERN', 'React', 'AI APIs', 'Python'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.04 });

  const filtered = filter === 'All'
    ? projects
    : projects.filter(p => p.tech.some(t => t.toLowerCase().includes(filter.toLowerCase())));

  const visible = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="projects" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 section-glow-right pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-label mx-auto mb-5 w-fit">// Featured Work</div>
          <h2 className="font-clash text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Things I've <span className="grad-text">Built</span>
          </h2>
          <p className="text-ghost mt-3 max-w-lg mx-auto text-sm sm:text-base">
            Production-grade applications shipped with modern stacks
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          {filters.map(f => (
            <button key={f} onClick={() => { setFilter(f); setShowAll(false); }}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: filter === f ? 'linear-gradient(135deg, #2563EB, #7C3AED)' : 'rgba(255,255,255,0.04)',
                color: filter === f ? 'white' : '#94A3B8',
                border: filter === f ? 'none' : '1px solid rgba(255,255,255,0.08)',
                boxShadow: filter === f ? '0 8px 24px rgba(37,99,235,0.35)' : 'none',
              }}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card rounded-3xl p-6 card-lift flex flex-col group"
                style={{ border: '1px solid rgba(255,255,255,0.07)' }}
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-clash font-bold text-lg text-white"
                    style={{
                      background: `linear-gradient(135deg, ${p.color}30, ${p.color}10)`,
                      border: `1px solid ${p.color}35`,
                    }}>
                    {p.name[0]}
                  </div>
                  <div className="flex items-center gap-1.5">
                    {p.stars && (
                      <span className="flex items-center gap-1 font-mono-jb text-xs text-yellow-400 mr-1">
                        <FiStar size={11} />{p.stars}
                      </span>
                    )}
                    <a href={p.github} target="_blank" rel="noreferrer"
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-ghost hover:text-white transition-all hover:bg-white/8">
                      <FiGithub size={15} />
                    </a>
                    <a href={p.live} target="_blank" rel="noreferrer"
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-ghost transition-all hover:bg-white/8"
                      style={{ '--tw-text-opacity': 1 }}
                      onMouseEnter={e => e.currentTarget.style.color = p.color}
                      onMouseLeave={e => e.currentTarget.style.color = '#94A3B8'}
                    >
                      <FiExternalLink size={15} />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-clash font-bold text-white text-lg mb-0.5 group-hover:grad-text transition-all">
                    {p.name}
                  </h3>
                  <p className="font-mono-jb text-xs mb-3" style={{ color: p.color }}>— {p.tag}</p>
                  <p className="text-ghost text-sm leading-relaxed">{p.desc}</p>
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mt-5 pt-4"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  {p.tech.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-lg font-mono-jb text-[11px] font-medium"
                      style={{
                        color: p.color,
                        background: `${p.color}12`,
                        border: `1px solid ${p.color}25`,
                      }}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length > 6 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-center mt-10"
          >
            <button onClick={() => setShowAll(!showAll)} className="btn-ghost">
              {showAll ? '↑ Show Less' : `↓ Show All ${filtered.length} Projects`}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
