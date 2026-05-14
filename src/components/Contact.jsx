import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiMapPin, FiPhone, FiSend, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { SiLeetcode, SiGeeksforgeeks, SiHackerrank } from 'react-icons/si';
import { personal } from '../data/data';

const socials = [
  { icon: <FiGithub size={18} />, url: personal.github, label: 'GitHub', color: '#f0f6fc' },
  { icon: <FiLinkedin size={18} />, url: personal.linkedin, label: 'LinkedIn', color: '#0a66c2' },
  { icon: <SiLeetcode size={18} />, url: personal.leetcode, label: 'LeetCode', color: '#ffa116' },
  { icon: <SiGeeksforgeeks size={16} />, url: personal.gfg, label: 'GFG', color: '#2f8d46' },
  { icon: <SiHackerrank size={18} />, url: personal.hackerrank, label: 'HackerRank', color: '#00ea64' },
  { icon: <FiTwitter size={18} />, url: personal.twitter, label: 'Twitter', color: '#1d9bf0' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 section-glow-center pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-label mx-auto mb-5 w-fit">// Get In Touch</div>
          <h2 className="font-clash text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Let's <span className="grad-text">Connect</span>
          </h2>
          <p className="text-ghost mt-3 max-w-lg mx-auto text-sm sm:text-base">
            Open to new opportunities, collaborations, and great conversations
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[380px_1fr] gap-10 items-start">

          {/* Left panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            {/* CTA Card */}
            <div className="rounded-3xl p-7 relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(37,99,235,0.2), rgba(124,58,237,0.15))',
                border: '1px solid rgba(37,99,235,0.25)',
              }}>
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.15), transparent 70%)' }} />
              <div className="text-3xl mb-3">👋</div>
              <h3 className="font-clash font-bold text-white text-xl mb-2">Open to Work</h3>
              <p className="text-ghost text-sm leading-relaxed">
                Looking for full-stack or backend roles. Also open to freelance projects and collaborations.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono-jb text-xs text-emerald-400">Available Now</span>
              </div>
            </div>

            {/* Contact Info */}
            <div className="glass-card rounded-3xl p-6" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="space-y-4">
                {[
                  { icon: <FiMail size={15} />, label: 'Email', val: personal.email, href: `mailto:${personal.email}` },
                  { icon: <FiPhone size={15} />, label: 'Phone', val: personal.phone, href: `tel:${personal.phone}` },
                  { icon: <FiMapPin size={15} />, label: 'Location', val: 'Patna, Bihar, India', href: null },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-cyan-DEFAULT"
                      style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)' }}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-mono-jb text-[10px] text-ghost/50 uppercase tracking-widest">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} className="text-white/85 text-sm hover:text-cyan-DEFAULT transition-colors font-medium">{item.val}</a>
                      ) : (
                        <span className="text-white/85 text-sm">{item.val}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div className="glass-card rounded-3xl p-5" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
              <p className="font-mono-jb text-[10px] text-ghost/50 uppercase tracking-widest mb-3">Follow me on</p>
              <div className="flex flex-wrap gap-2">
                {socials.map(s => (
                  <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}
                    className="w-10 h-10 glass rounded-xl flex items-center justify-center text-ghost transition-all hover:scale-110"
                    style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                    onMouseEnter={e => { e.currentTarget.style.color = s.color; e.currentTarget.style.borderColor = s.color + '40'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = '#94A3B8'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 space-y-5"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-jb text-[10px] text-ghost/60 uppercase tracking-widest mb-2">Name *</label>
                  <input type="text" required placeholder="Your full name"
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    className="form-input" />
                </div>
                <div>
                  <label className="block font-mono-jb text-[10px] text-ghost/60 uppercase tracking-widest mb-2">Email *</label>
                  <input type="email" required placeholder="your@email.com"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    className="form-input" />
                </div>
              </div>
              <div>
                <label className="block font-mono-jb text-[10px] text-ghost/60 uppercase tracking-widest mb-2">Subject</label>
                <input type="text" placeholder="What's this about?"
                  value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                  className="form-input" />
              </div>
              <div>
                <label className="block font-mono-jb text-[10px] text-ghost/60 uppercase tracking-widest mb-2">Message *</label>
                <textarea required rows={6} placeholder="Tell me about your project or idea..."
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  className="form-input resize-none" />
              </div>
              <button type="submit" className="btn-primary w-full justify-center text-base py-4">
                {sent
                  ? <><span>✓</span> Message Sent!</>
                  : <><FiSend size={16} /> Send Message</>
                }
              </button>
              <p className="text-center font-mono-jb text-[11px] text-ghost/40">
                Or email me directly at{' '}
                <a href={`mailto:${personal.email}`} className="text-cyan-DEFAULT hover:underline">{personal.email}</a>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
