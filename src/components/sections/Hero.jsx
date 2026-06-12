import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { personalInfo, stats } from '../../data/resume.js';
import MagneticButton from '../ui/MagneticButton.jsx';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setMousePos({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } }
  };
  const item = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section ref={ref} id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: 72 }}>
      {/* Animated background */}
      <motion.div style={{ position: 'absolute', inset: 0, y }}>
        {/* Gradient orbs */}
        <motion.div
          animate={{ x: mousePos.x * -30, y: mousePos.y * -30 }}
          transition={{ type: 'spring', stiffness: 50, damping: 20 }}
          style={{
            position: 'absolute', top: '20%', left: '10%',
            width: 500, height: 500,
            background: 'radial-gradient(circle, rgba(167,139,250,0.12) 0%, transparent 70%)',
            borderRadius: '50%', filter: 'blur(40px)',
          }}
        />
        <motion.div
          animate={{ x: mousePos.x * 30, y: mousePos.y * 30 }}
          transition={{ type: 'spring', stiffness: 50, damping: 20 }}
          style={{
            position: 'absolute', bottom: '20%', right: '10%',
            width: 400, height: 400,
            background: 'radial-gradient(circle, rgba(56,189,248,0.1) 0%, transparent 70%)',
            borderRadius: '50%', filter: 'blur(40px)',
          }}
        />

        {/* Grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 80%)',
        }} />

        {/* Floating dots */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3 + i * 0.7, repeat: Infinity, delay: i * 0.5, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              width: 4 + i % 3 * 2, height: 4 + i % 3 * 2,
              borderRadius: '50%',
              background: i % 2 === 0 ? '#a78bfa' : '#38bdf8',
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
              filter: 'blur(1px)',
            }}
          />
        ))}
      </motion.div>

      <motion.div
  className="container"
  style={{
    opacity,
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
    position: 'relative',
    zIndex: 2,
  }}
>
        <motion.div variants={container} initial="hidden" animate="show">

          {/* Status badge */}
          <motion.div variants={item} style={{ marginBottom: 32 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(167,139,250,0.08)', border: '1px solid rgba(167,139,250,0.2)',
              borderRadius: 100, padding: '8px 16px',
            }}>
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ width: 7, height: 7, borderRadius: '50%', background: '#a78bfa' }}
              />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent-violet)', letterSpacing: '0.1em' }}>
                Available for opportunities
              </span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.div variants={item} style={{ marginBottom: 8 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-secondary)', letterSpacing: '0.2em' }}>
              Hello, I'm
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(52px, 8vw, 96px)',
              fontWeight: 800,
              lineHeight: 1.0,
              marginBottom: 20,
              letterSpacing: '-0.02em',
            }}
          >
            <span style={{ display: 'block', color: 'var(--text-primary)' }}>{personalInfo.name.split(' ')[0]}</span>
            <span style={{ display: 'block', background: 'linear-gradient(135deg, #a78bfa 0%, #38bdf8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              {personalInfo.name.split(' ')[1]}
            </span>
          </motion.h1>

          {/* Animated role */}
          <motion.div variants={item} style={{ marginBottom: 28, height: 44, display: 'flex', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(18px, 3vw, 28px)', fontWeight: 600, color: 'var(--text-secondary)' }}>
              <TypeAnimation
                sequence={[
                  'Full Stack Developer', 2000,
                  'MERN Stack Engineer', 2000,
                  'React.js Developer', 2000,
                  'Node.js Backend Dev', 2000,
                  'UI/UX Enthusiast', 2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </motion.div>

          {/* Summary */}
          <motion.p variants={item} style={{
            maxWidth: 560, fontSize: 16, lineHeight: 1.8,
            color: 'var(--text-secondary)', marginBottom: 40,
          }}>
            Versatile Full Stack Developer specializing in the MERN stack — building responsive frontends, scalable backends, and elegant digital experiences that leave an impression.
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={item} style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 64 }}>
            <MagneticButton>
              <a href="#projects" className="btn-primary" style={{ textDecoration: 'none' }}>
                <span>View Projects</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </a>
            </MagneticButton>
            <MagneticButton>
              <a href="#contact" className="btn-outline" style={{ textDecoration: 'none' }}>
                Get in touch
              </a>
            </MagneticButton>
          </motion.div>

          {/* Stats */}
          <motion.div variants={item} style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + i * 0.1, duration: 0.5 }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, background: 'linear-gradient(135deg, #a78bfa, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  {stat.value}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 2 }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        style={{
          position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(167,139,250,0.8), transparent)' }}
        />
      </motion.div>
    </section>
  );
}
