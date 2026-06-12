import { motion } from 'framer-motion';
import { FadeUp, SlideIn } from '../ui/AnimatedText.jsx';
import { personalInfo } from '../../data/resume.js';

const highlights = [
  { icon: '⚡', title: 'Fast & Efficient', desc: 'Optimized solutions that perform at 60fps, always.' },
  { icon: '♻️', title: 'Clean Code', desc: 'Modular, maintainable architecture built to scale.' },
  { icon: '🎨', title: 'Design-Aware', desc: 'UI built with both aesthetics and usability in mind.' },
  { icon: '🤝', title: 'Collaborative', desc: 'Agile teamwork, clear communication, reliable delivery.' },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>

          {/* Left: Text */}
          <div>
            <FadeUp>
              <div className="section-label">About Me</div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="section-title">
                Building the web,<br />
                <span className="gradient-text">one line at a time</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 20, fontSize: 15 }}>
                I'm a Full Stack Developer from Noida with a B.Tech in Computer Science and 8 months of hands-on professional experience building production-grade MERN applications.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32, fontSize: 15 }}>
                I've worked with early-stage startups and enterprise teams, leading end-to-end UI/UX development and writing clean, scalable backend code. I believe great software is both technically sound and a delight to use.
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                {[personalInfo.location, 'B.Tech CSE (8.1 CGPA)', 'MERN Stack'].map((item, i) => (
                  <div key={i} style={{
                    padding: '7px 14px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 100,
                    fontSize: 13,
                    color: 'var(--text-secondary)',
                    fontFamily: 'var(--font-mono)',
                  }}>
                    {item}
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Right: Highlight grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, borderColor: 'rgba(167,139,250,0.3)' }}
                style={{
                  padding: '24px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 20,
                  transition: 'border-color 0.3s',
                  cursor: 'default',
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 12 }}>{h.icon}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-primary)', marginBottom: 6 }}>
                  {h.title}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {h.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media(max-width:768px){
          #about .container > div { grid-template-columns: 1fr !important; gap: 48px !important; }
          #about .container > div > div:last-child { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
