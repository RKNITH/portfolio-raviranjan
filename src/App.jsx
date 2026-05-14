import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Achievements from './components/Achievements';
import Profiles from './components/Profiles';
import Contact from './components/Contact';
import Footer from './components/Footer';

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  let raf;

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const move = (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      raf = requestAnimationFrame(loop);
    };

    const big = () => { ring.style.width = '60px'; ring.style.height = '60px'; ring.style.borderColor = 'rgba(6,182,212,0.7)'; };
    const small = () => { ring.style.width = '36px'; ring.style.height = '36px'; ring.style.borderColor = 'rgba(6,182,212,0.4)'; };

    document.addEventListener('mousemove', move, { passive: true });
    document.querySelectorAll('a, button, [role="button"]').forEach(el => {
      el.addEventListener('mouseenter', big);
      el.addEventListener('mouseleave', small);
    });
    loop();

    return () => {
      document.removeEventListener('mousemove', move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" style={{ transition: 'width 0.2s, height 0.2s, border-color 0.2s' }} />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen noise" style={{ background: 'var(--void)' }}>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Achievements />
        <Profiles />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
