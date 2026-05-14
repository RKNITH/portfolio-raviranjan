import { FiGithub, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi';
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';
import { personal } from '../data/data';

const links = ['About', 'Skills', 'Projects', 'Journey', 'Profiles', 'Contact'];

export default function Footer() {
  return (
    <footer className="relative py-12 overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="absolute inset-0 hero-glow opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center font-clash font-bold text-white text-sm"
              style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}>
              RK
            </div>
            <div>
              <div className="font-clash font-bold text-white">Raviranjan Kumar</div>
              <div className="font-mono-jb text-[11px] text-ghost/60">Full Stack Engineer</div>
            </div>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-1 justify-center">
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`}
                className="font-mono-jb text-xs text-ghost/60 hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>

          {/* Socials */}
          <div className="flex gap-2.5">
            {[
              { icon: <FiGithub size={16} />, url: personal.github },
              { icon: <FiLinkedin size={16} />, url: personal.linkedin },
              { icon: <SiLeetcode size={16} />, url: personal.leetcode },
              { icon: <SiGeeksforgeeks size={14} />, url: personal.gfg },
              { icon: <FiTwitter size={16} />, url: personal.twitter },
              { icon: <FiMail size={16} />, url: `mailto:${personal.email}` },
            ].map((s, i) => (
              <a key={i} href={s.url} target="_blank" rel="noreferrer"
                className="w-8 h-8 glass rounded-lg flex items-center justify-center text-ghost/50 hover:text-white transition-all hover:scale-110"
                style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="divider my-7" />

        <p className="text-center font-mono-jb text-[11px] text-ghost/35">
          © {new Date().getFullYear()} Raviranjan Kumar · Built with React + Vite + Framer Motion · Designed with ♥
        </p>
      </div>
    </footer>
  );
}
