import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skillCategories, allTechBadges } from '../data/data';

export default function Skills() {
  const [active, setActive] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  const cat = skillCategories[active];

  return (
    <section id="skills" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 section-glow-left pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <div className="section-label mx-auto mb-5 w-fit">// Tech Stack</div>
          <h2 className="font-clash text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            My <span className="grad-text">Arsenal</span>
          </h2>
          <p className="text-ghost mt-3 max-w-lg mx-auto text-sm sm:text-base">
            Technologies I work with — from pixel to production
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap gap-2 justify-center mb-10"
        >
          {skillCategories.map((cat, i) => (
            <button key={i} onClick={() => setActive(i)}
              className="relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 overflow-hidden"
              style={{
                background: active === i ? 'transparent' : 'rgba(255,255,255,0.04)',
                border: active === i ? `1px solid ${cat.color}50` : '1px solid rgba(255,255,255,0.08)',
                color: active === i ? 'white' : '#94A3B8',
              }}
            >
              {active === i && (
                <motion.div layoutId="tab-bg" className="absolute inset-0 rounded-xl"
                  style={{ background: `linear-gradient(135deg, ${cat.color}25, ${cat.color}10)` }} />
              )}
              <span className="relative font-mono-jb text-xs mr-2" style={{ color: active === i ? cat.color : '#94A3B8' }}>
                {cat.icon}
              </span>
              <span className="relative">{cat.name}</span>
            </button>
          ))}
        </motion.div>

        {/* Skill Bars */}
        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="glass-card rounded-3xl p-8 mb-12"
            style={{ border: `1px solid ${cat.color}18` }}
          >
            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-7">
              {cat.items.map((skill, i) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-white font-medium text-sm">{skill.name}</span>
                    <span className="font-mono-jb text-xs" style={{ color: cat.color }}>{skill.level}%</span>
                  </div>
                  <div className="progress-track">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1.3, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                      style={{ background: `linear-gradient(90deg, ${cat.color}cc, ${cat.color})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Divider */}
        <div className="divider mb-12" />

        {/* Badge Cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-center font-mono-jb text-xs text-ghost/50 uppercase tracking-widest mb-6">
            All Technologies
          </p>
          <div className="flex flex-wrap gap-2.5 justify-center">
            {allTechBadges.map((badge, i) => (
              <motion.span key={badge}
                initial={{ opacity: 0, scale: 0.75 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.025, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="skill-tag px-3.5 py-1.5 rounded-xl text-xs font-medium text-ghost"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  cursor: 'default',
                }}
              >
                {badge}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
