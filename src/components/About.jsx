import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiMail, FiPhone, FiGlobe, FiGithub, FiExternalLink } from 'react-icons/fi';
import { personal } from '../data/data';

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
});

const currently = [
  { icon: '🧠', text: 'Building with Generative Adversarial Networks (GANs) for image synthesis' },
  { icon: '👁️', text: 'Deepening expertise in CNNs for computer vision tasks' },
  { icon: '🔐', text: 'Studying network security, web vulnerabilities & ethical hacking' },
  { icon: '🤝', text: 'Open to collabs on full-stack apps, AI tools, or security projects' },
];

const contactItems = [
  { icon: <FiMapPin size={15} />, label: 'Location', value: 'Patna, Bihar, India', href: null },
  { icon: <FiMail size={15} />, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
  { icon: <FiPhone size={15} />, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
  { icon: <FiGlobe size={15} />, label: 'Portfolio', value: 'raviranjankumar12.netlify.app', href: personal.portfolio },
  { icon: <FiGithub size={15} />, label: 'GitHub', value: 'github.com/RKNITH', href: personal.github },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section id="about" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 section-glow-right pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div variants={fadeUp()} initial="hidden" animate={inView ? 'show' : 'hidden'}
          className="mb-16 text-center">
          <div className="section-label mx-auto mb-5 w-fit">// About Me</div>
          <h2 className="font-clash text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Who <span className="grad-text">I Am</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Left — Bio + Currently */}
          <motion.div variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'show' : 'hidden'} className="space-y-6">
            <div className="glass-card rounded-3xl p-8" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
              <p className="text-white/90 text-lg leading-[1.8] font-light mb-4">{personal.bio}</p>
              <p className="text-ghost text-sm leading-relaxed">
                I care about clean code, real-world impact, and continuously levelling up across the stack.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-7" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
              <h3 className="font-clash font-semibold text-white text-xl mb-5 flex items-center gap-2">
                <span className="text-cyan-DEFAULT font-mono-jb text-sm">→</span> Currently focused on
              </h3>
              <div className="space-y-3">
                {currently.map((c, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: -16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.25 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="flex gap-3 p-3.5 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    <span className="text-xl flex-shrink-0 mt-0.5">{c.icon}</span>
                    <span className="text-ghost text-sm leading-relaxed">{c.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Contact + Quick Facts */}
          <motion.div variants={fadeUp(0.2)} initial="hidden" animate={inView ? 'show' : 'hidden'} className="space-y-6">
            <div className="glass-card rounded-3xl p-8" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
              <h3 className="font-clash font-semibold text-white text-xl mb-6">Contact & Links</h3>
              <div className="space-y-4">
                {contactItems.map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-cyan-DEFAULT"
                      style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)' }}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-mono-jb text-[10px] text-ghost/60 uppercase tracking-widest mb-0.5">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noreferrer"
                          className="text-white/85 text-sm hover:text-cyan-DEFAULT transition-colors font-medium flex items-center gap-1 group">
                          {item.value}
                          <FiExternalLink size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      ) : (
                        <span className="text-white/85 text-sm">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick facts */}
            <div className="glass-card rounded-3xl p-7" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
              <h3 className="font-clash font-semibold text-white text-xl mb-5">Quick Facts</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Degree', value: 'B.Tech CSE' },
                  { label: 'Institute', value: 'NIT Jamshedpur' },
                  { label: 'Graduation', value: '2025' },
                  { label: 'Speciality', value: 'MERN + AI/ML' },
                  { label: 'Experience', value: '2+ Years' },
                  { label: 'Status', value: 'Open to Work' },
                ].map((f) => (
                  <div key={f.label} className="p-3 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="font-mono-jb text-[10px] text-ghost/60 uppercase tracking-widest mb-1">{f.label}</div>
                    <div className="text-white font-semibold text-sm">{f.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
