import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { education, experience } from '../data/data';

function TimelineCard({ item, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.1 + index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-12 pb-10 last:pb-0"
    >
      {/* Dot */}
      <div className="timeline-dot top-1"
        style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}99)`, boxShadow: `0 0 12px ${item.color}60` }} />

      {/* Card */}
      <div className="glass-card rounded-2xl p-6 card-lift"
        style={{ border: `1px solid ${item.color}18` }}>
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">{item.icon}</span>
            <h3 className="font-clash font-bold text-white text-base leading-tight">
              {item.degree || item.role}
            </h3>
          </div>
          <span className="font-mono-jb text-[11px] px-2.5 py-1 rounded-lg"
            style={{ background: `${item.color}15`, color: item.color, border: `1px solid ${item.color}25` }}>
            {item.period}
          </span>
        </div>

        <p className="font-medium text-sm mb-1" style={{ color: item.color }}>
          {item.school || item.company}
        </p>

        {item.detail && (
          <span className="inline-block font-mono-jb text-[11px] text-ghost/70 mb-3">{item.detail}</span>
        )}
        {item.type && (
          <span className="inline-block font-mono-jb text-[11px] px-2 py-0.5 rounded-md mb-3"
            style={{ background: 'rgba(255,255,255,0.06)', color: '#94A3B8' }}>
            {item.type}
          </span>
        )}

        {item.desc && <p className="text-ghost text-sm leading-relaxed mb-3">{item.desc}</p>}

        {item.tech && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {item.tech.map(t => (
              <span key={t} className="text-[11px] px-2 py-0.5 rounded font-mono-jb"
                style={{ background: 'rgba(255,255,255,0.04)', color: '#94A3B8', border: '1px solid rgba(255,255,255,0.07)' }}>
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Journey() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.06 });

  return (
    <section id="journey" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 section-glow-center pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-label mx-auto mb-5 w-fit">// Background</div>
          <h2 className="font-clash text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            My <span className="grad-text">Journey</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Experience */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.05, duration: 0.5 }}
              className="font-clash font-bold text-white text-2xl mb-8 flex items-center gap-3"
            >
              <span className="w-9 h-9 rounded-xl flex items-center justify-center text-sm"
                style={{ background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.25)' }}>
                💼
              </span>
              Experience
            </motion.h3>
            <div className="relative">
              <div className="timeline-line" />
              {experience.map((item, i) => (
                <TimelineCard key={i} item={item} index={i} inView={inView} />
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.05, duration: 0.5 }}
              className="font-clash font-bold text-white text-2xl mb-8 flex items-center gap-3"
            >
              <span className="w-9 h-9 rounded-xl flex items-center justify-center text-sm"
                style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.25)' }}>
                🎓
              </span>
              Education
            </motion.h3>
            <div className="relative">
              <div className="timeline-line" />
              {education.map((item, i) => (
                <TimelineCard key={i} item={item} index={i} inView={inView} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
