import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink } from 'react-icons/fi';
import { codingProfiles, marqueeTech } from '../data/data';

function Marquee() {
  const doubled = [...marqueeTech, ...marqueeTech];
  return (
    <div className="overflow-hidden py-6 my-8" style={{ mask: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)' }}>
      <div className="flex gap-8 marquee-inner whitespace-nowrap" style={{ width: 'max-content' }}>
        {doubled.map((t, i) => (
          <span key={i} className="font-mono-jb text-sm text-ghost/50 flex items-center gap-3">
            {t}
            <span className="text-ghost/20 text-lg">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Profiles() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.06 });

  return (
    <section id="profiles" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 section-glow-right pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-label mx-auto mb-5 w-fit">// Online Presence</div>
          <h2 className="font-clash text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Find Me <span className="grad-text">Online</span>
          </h2>
          <p className="text-ghost mt-3 max-w-md mx-auto text-sm sm:text-base">
            Where I code, compete, and contribute
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {codingProfiles.map((p, i) => (
            <motion.a key={i}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-3xl p-6 card-lift group text-center block"
              style={{ border: '1px solid rgba(255,255,255,0.07)' }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center font-clash font-bold text-lg"
                style={{
                  background: `${p.color}15`,
                  border: `1px solid ${p.color}30`,
                  color: p.color,
                  boxShadow: `0 0 20px ${p.color}20`,
                }}>
                {p.icon}
              </div>

              <h3 className="font-clash font-bold text-white text-lg mb-0.5">{p.name}</h3>
              <p className="font-mono-jb text-xs mb-4" style={{ color: p.color }}>@{p.handle}</p>

              <div className="space-y-1.5">
                <div className="font-medium text-white text-sm">{p.stats}</div>
                <span className="inline-block font-mono-jb text-[11px] px-2.5 py-1 rounded-lg"
                  style={{ background: `${p.color}15`, color: p.color, border: `1px solid ${p.color}25` }}>
                  {p.badge}
                </span>
              </div>

              <div className="mt-4 flex justify-center">
                <FiExternalLink size={14} className="text-ghost/40 group-hover:text-ghost transition-colors" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Marquee */}
        <Marquee />
      </div>
    </section>
  );
}
