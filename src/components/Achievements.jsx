import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { achievements, certifications } from '../data/data';

export default function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.06 });

  return (
    <section id="achievements" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 section-glow-left pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-label mx-auto mb-5 w-fit">// Milestones</div>
          <h2 className="font-clash text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Key <span className="grad-text">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {achievements.map((a, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-3xl p-7 card-lift"
              style={{ border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="text-4xl">{a.icon}</div>
                <div>
                  <div className="font-clash font-bold text-white text-3xl leading-none">{a.value}</div>
                  <div className="font-mono-jb text-xs text-ghost/70 mt-0.5">{a.label}</div>
                </div>
              </div>
              <h3 className="font-clash font-semibold text-white text-base mb-1.5">{a.title}</h3>
              <p className="text-ghost text-sm leading-relaxed">{a.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider mb-20" />

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="section-label mx-auto mb-5 w-fit">// Verified Skills</div>
          <h2 className="font-clash text-3xl sm:text-4xl font-bold text-white">
            <span className="grad-text">Certifications</span>
          </h2>
        </motion.div>

        <div className="flex flex-wrap gap-4 justify-center">
          {certifications.map((cert, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.35 + i * 0.09, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4 rounded-2xl px-6 py-4 card-lift"
              style={{
                background: cert.bg,
                border: `1px solid ${cert.color}30`,
                minWidth: '220px',
              }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-base"
                style={{ background: cert.bg, border: `1px solid ${cert.color}50`, color: cert.color }}>
                ✓
              </div>
              <div>
                <div className="font-semibold text-white text-sm">{cert.name}</div>
                <div className="font-mono-jb text-xs mt-0.5" style={{ color: cert.color }}>{cert.issuer}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
