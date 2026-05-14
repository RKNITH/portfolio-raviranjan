import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Profiles', href: '#profiles' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('');

  useEffect(() => {
    const fn = () => {
      const el = document.documentElement;
      const pct = (window.scrollY / (el.scrollHeight - el.clientHeight)) * 100;
      setScrolled(window.scrollY > 60);
      setProgress(pct);
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[200] h-[2px] bg-transparent">
        <motion.div
          style={{ width: `${progress}%` }}
          className="h-full"
          css={{ background: 'linear-gradient(90deg, #2563EB, #7C3AED, #06B6D4)' }}
        >
          <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, #2563EB, #7C3AED, #06B6D4)' }} />
        </motion.div>
      </div>

      {/* Actual progress bar without framer-motion css issue */}
      <div className="fixed top-0 left-0 right-0 z-[200] h-[2px]">
        <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, #2563EB, #7C3AED, #06B6D4)', transition: 'width 0.1s' }} />
      </div>

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 left-0 right-0 z-[100] flex justify-center px-4"
      >
        <nav className={`w-full max-w-5xl px-5 py-3 rounded-2xl flex items-center justify-between transition-all duration-500 ${
          scrolled ? 'glass-strong shadow-2xl' : 'glass'
        }`}>
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 rounded-xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-DEFAULT via-violet-DEFAULT to-cyan-DEFAULT opacity-90" />
              <div className="absolute inset-0 flex items-center justify-center text-white font-clash font-bold text-sm tracking-tight">RK</div>
            </div>
            <span className="font-clash font-semibold text-white text-lg tracking-tight hidden sm:block">
              Raviranjan<span className="grad-text">.</span>
            </span>
          </a>

          {/* Links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <a key={l.label} href={l.href}
                className="nav-item px-3 py-1.5 text-sm font-medium text-ghost hover:text-white transition-colors rounded-lg hover:bg-white/5">
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <a href="mailto:rr8422617@gmail.com"
              className="btn-primary text-sm !py-2 !px-5">
              Hire Me ↗
            </a>
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-xl text-ghost hover:text-white transition-colors">
            {open ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-4 right-4 z-[90] glass-strong rounded-2xl p-4 shadow-2xl md:hidden"
          >
            {links.map((l, i) => (
              <motion.a key={l.label} href={l.href} onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="block px-4 py-3 rounded-xl text-ghost hover:text-white hover:bg-white/6 transition-all font-medium text-sm">
                {l.label}
              </motion.a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/8">
              <a href="mailto:rr8422617@gmail.com" className="btn-primary w-full justify-center text-sm">Hire Me ↗</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
