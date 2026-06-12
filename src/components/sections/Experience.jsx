import { motion } from 'framer-motion';
import { FadeUp } from '../ui/AnimatedText.jsx';
import { experience } from '../../data/resume.js';

export default function Experience() {
  return (
    <section id="experience" className="section" style={{ background: 'linear-gradient(to bottom, transparent, rgba(167,139,250,0.02), transparent)' }}>
      <div className="container">
        <FadeUp>
          <div className="section-label">Career</div>
          <h2 className="section-title">Work <span className="gradient-text">Experience</span></h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 480, marginBottom: 64, fontSize: 15 }}>
            From apprenticeships to internships — building production-ready code with real teams.
          </p>
        </FadeUp>

        <div style={{ position: 'relative' }}>
          {/* Timeline line */}
          <div style={{
            position: 'absolute', left: 19, top: 0, bottom: 0, width: 1,
            background: 'linear-gradient(to bottom, transparent, rgba(167,139,250,0.3), transparent)',
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'flex', gap: 32 }}
              >
                {/* Dot */}
                <div style={{ flexShrink: 0, marginTop: 6 }}>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 + 0.3, type: 'spring' }}
                    style={{
                      width: 40, height: 40, borderRadius: '50%',
                      background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 16, fontWeight: 700, color: 'white',
                      fontFamily: 'var(--font-display)',
                      boxShadow: '0 0 20px rgba(167,139,250,0.3)',
                    }}
                  >
                    {i + 1}
                  </motion.div>
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -4, borderColor: 'rgba(167,139,250,0.3)' }}
                  style={{
                    flex: 1,
                    padding: '28px 32px',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 20,
                    transition: 'border-color 0.3s, transform 0.3s',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--text-primary)', marginBottom: 4 }}>
                        {exp.role}
                      </h3>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                        <span style={{ background: 'linear-gradient(135deg, #a78bfa, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontWeight: 600, fontSize: 15 }}>
                          {exp.company}
                        </span>
                        <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>·</span>
                        <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{exp.location}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{exp.duration}</span>
                      <span className="tag">{exp.type}</span>
                    </div>
                  </div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {exp.points.map((pt, j) => (
                      <li key={j} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                        <span style={{ color: 'var(--accent-violet)', marginTop: 6, flexShrink: 0, fontSize: 8 }}>◆</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
