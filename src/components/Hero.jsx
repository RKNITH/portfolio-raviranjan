import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import CountUp from 'react-countup';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { personal, stats } from '../data/data';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const item = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── BG LAYERS ─────────────────────────────── */}
      <div className="absolute inset-0 grid-bg" style={{ opacity: 0.6 }} />
      <div className="absolute inset-0 hero-glow" />

      {/* Animated blobs */}
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none">
        <div className="blob absolute w-[700px] h-[700px] -top-40 -left-40 opacity-20"
          style={{ background: 'radial-gradient(circle, #2563EB 0%, transparent 70%)' }} />
        <div className="blob absolute w-[600px] h-[600px] -bottom-20 -right-20 opacity-15"
          style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', animationDelay: '4s' }} />
        <div className="blob absolute w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10"
          style={{ background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)', animationDelay: '2s' }} />
      </motion.div>

      {/* Floating particles */}
      {[...Array(18)].map((_, i) => (
        <motion.div key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: ['#2563EB','#7C3AED','#06B6D4'][i % 3],
            opacity: Math.random() * 0.4 + 0.1,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.1, 0.5, 0.1] }}
          transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 3 }}
        />
      ))}

      {/* ── CONTENT ───────────────────────────────── */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full"
      >
        <div className="grid lg:grid-cols-[1fr_420px] gap-12 xl:gap-20 items-center">

          {/* LEFT */}
          <motion.div variants={container} initial="hidden" animate="show">

            <motion.div variants={item} className="mb-6">
              <span className="section-label">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for hire · Open to collaborations
              </span>
            </motion.div>

            <motion.h1 variants={item}
              className="font-clash text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] font-bold leading-[1.04] tracking-tight text-white mb-4">
              Hi, I'm<br />
              <span className="grad-text">Raviranjan</span><br />
              Kumar
            </motion.h1>

            <motion.div variants={item} className="mb-6 h-9 flex items-center">
              <span className="font-mono-jb text-cyan-DEFAULT text-xl sm:text-2xl">
                <TypeAnimation
                  sequence={[
                    'Full Stack Developer', 2200,
                    'MERN Stack Engineer', 2200,
                    'AI / ML Explorer', 2200,
                    'Problem Solver', 2200,
                    'Cybersecurity Learner', 2200,
                  ]}
                  repeat={Infinity}
                  cursor
                  className="text-cyan-DEFAULT"
                />
              </span>
            </motion.div>

            <motion.p variants={item}
              className="text-ghost text-base sm:text-lg leading-relaxed max-w-xl mb-10">
              {personal.bio}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={item} className="flex flex-wrap gap-3 mb-10">
              <a href="#projects" className="btn-primary">
                View My Work <FiArrowRight size={16} />
              </a>
              <a href="#contact" className="btn-ghost">
                <FiMail size={16} /> Contact Me
              </a>
              <a href="https://drive.google.com/file/d/1m3EWmWf3FHnPmjGdNXp6mXHKr7DKGEKf/view"
                target="_blank" rel="noreferrer" className="btn-ghost">
                <FiDownload size={16} /> Resume
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div variants={item} className="flex gap-3">
              {[
                { icon: <FiGithub size={18} />, url: personal.github, label: 'GitHub' },
                { icon: <FiLinkedin size={18} />, url: personal.linkedin, label: 'LinkedIn' },
                { icon: <SiLeetcode size={18} />, url: personal.leetcode, label: 'LeetCode' },
                { icon: <FiMail size={18} />, url: `mailto:${personal.email}`, label: 'Email' },
              ].map(s => (
                <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}
                  className="w-11 h-11 glass rounded-xl flex items-center justify-center text-ghost hover:text-white transition-all hover:scale-110 hover:border-cyan-DEFAULT/40"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                  {s.icon}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px]">
              {/* Orbital rings */}
              <div className="absolute inset-0 rounded-full border border-blue-DEFAULT/20 animate-spin-slow" />
              <div className="absolute inset-6 rounded-full border border-violet-DEFAULT/15 animate-spin-reverse" />

              {/* Glow ring */}
              <div className="absolute inset-3 rounded-full"
                style={{ background: 'conic-gradient(from 0deg, #2563EB, #7C3AED, #06B6D4, #2563EB)', opacity: 0.3, filter: 'blur(20px)' }} />

              {/* Photo */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-5 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl"
                style={{ boxShadow: '0 0 60px rgba(37,99,235,0.3), 0 0 120px rgba(124,58,237,0.15)' }}
              >
                <img
                  src="https://github.com/RKNITH.png"
                  alt="Raviranjan Kumar"
                  className="w-full h-full object-cover"
                  onError={e => { e.target.src = 'https://ui-avatars.com/api/?name=Raviranjan+Kumar&background=2563EB&color=fff&size=400&bold=true'; }}
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 60%, rgba(3,7,18,0.4) 100%)' }} />
              </motion.div>

              {/* Floating chips */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -right-6 top-8 glass-card rounded-2xl px-4 py-2.5 shadow-xl"
                style={{ border: '1px solid rgba(37,99,235,0.3)' }}
              >
                <div className="text-xs font-mono-jb text-ghost">LeetCode</div>
                <div className="font-clash font-bold text-white">2992+ <span className="text-blue-DEFAULT text-sm">solved</span></div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0], rotate: [0, -2, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute -left-6 bottom-10 glass-card rounded-2xl px-4 py-2.5 shadow-xl"
                style={{ border: '1px solid rgba(6,182,212,0.25)' }}
              >
                <div className="text-xs font-mono-jb text-ghost">GitHub</div>
                <div className="font-clash font-bold text-white">778 <span className="text-cyan-DEFAULT text-sm">repos</span></div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ── STATS BAR ─────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((s, i) => (
            <div key={i} className="glass-card rounded-2xl p-5 sm:p-6 text-center card-lift"
              style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="font-clash font-bold text-3xl sm:text-4xl mb-1" style={{ color: s.color }}>
                <CountUp end={s.value} duration={2.5} separator="," enableScrollSpy scrollSpyOnce />
                {s.suffix}
              </div>
              <div className="text-ghost text-xs sm:text-sm font-medium">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono-jb text-[11px] text-ghost/50 tracking-widest uppercase">scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-DEFAULT/60 to-transparent" />
      </motion.div>
    </section>
  );
}
