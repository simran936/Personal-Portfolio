import { motion } from 'framer-motion';
import { FadeUp } from '../ui/AnimatedText.jsx';
import { education, certifications } from '../../data/resume.js';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <FadeUp>
          <div className="section-label">Background</div>
          <h2 className="section-title">Education & <span className="gradient-text">Certifications</span></h2>
        </FadeUp>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 48 }}>
          {/* Education */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--accent-blue)', textTransform: 'uppercase', marginBottom: 24 }}>
              Academic
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {education.map((ed, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  whileHover={{ borderColor: 'rgba(56,189,248,0.3)', y: -2 }}
                  style={{
                    padding: '24px',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 16,
                    transition: 'border-color 0.3s, transform 0.3s',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, flexWrap: 'wrap', gap: 8 }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--text-primary)' }}>{ed.degree}</h3>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>{ed.duration}</span>
                  </div>
                  <div style={{ color: 'var(--accent-blue)', fontSize: 14, marginBottom: 6, fontWeight: 500 }}>{ed.institution}</div>
                  <span className="tag" style={{ borderColor: 'rgba(56,189,248,0.2)', background: 'rgba(56,189,248,0.08)', color: 'var(--accent-blue)' }}>{ed.score}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--accent-violet)', textTransform: 'uppercase', marginBottom: 24 }}>
              Certifications
            </div>
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                whileHover={{ borderColor: 'rgba(167,139,250,0.3)', y: -2 }}
                style={{
                  padding: '28px',
                  background: 'rgba(167,139,250,0.04)',
                  border: '1px solid rgba(167,139,250,0.15)',
                  borderRadius: 20,
                  transition: 'border-color 0.3s, transform 0.3s',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{
                  position: 'absolute', top: 0, right: 0,
                  width: 80, height: 80,
                  background: 'radial-gradient(circle, rgba(167,139,250,0.15), transparent 70%)',
                  borderRadius: '0 20px 0 80px',
                }} />
                <div style={{ fontSize: 32, marginBottom: 12 }}>🏆</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent-violet)', letterSpacing: '0.1em', marginBottom: 8 }}>
                  {cert.program}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--text-primary)', marginBottom: 6 }}>
                  {cert.title}
                </h3>
                <div style={{ color: 'var(--accent-violet)', fontSize: 13, fontWeight: 500, marginBottom: 12 }}>
                  {cert.issuer}
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {cert.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media(max-width:768px){
          #education .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
