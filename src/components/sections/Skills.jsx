import { motion } from 'framer-motion';
import { FadeUp } from '../ui/AnimatedText.jsx';
import { skills } from '../../data/resume.js';

const skillCategories = [
  { label: 'Languages', items: skills.languages, color: '#a78bfa' },
  { label: 'Frontend', items: skills.frontend, color: '#38bdf8' },
  { label: 'Backend & DB', items: skills.backend, color: '#f472b6' },
  { label: 'AI & DevTools', items: skills.tools, color: '#fb923c' },
];

const proficiencies = [
  { name: 'React.js', level: 90, color: '#38bdf8' },
  { name: 'Node.js / Express', level: 82, color: '#a78bfa' },
  { name: 'MongoDB', level: 78, color: '#f472b6' },
  { name: 'JavaScript (ES6+)', level: 88, color: '#fb923c' },
  { name: 'Next.js', level: 70, color: '#38bdf8' },
  { name: 'Tailwind CSS', level: 85, color: '#a78bfa' },
];

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ background: 'linear-gradient(to bottom, transparent, rgba(56,189,248,0.02), transparent)' }}>
      <div className="container">
        <FadeUp>
          <div className="section-label">Capabilities</div>
          <h2 className="section-title">Skills & <span className="gradient-text">Technologies</span></h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 480, marginBottom: 64, fontSize: 15 }}>
            A broad toolkit spanning frontend, backend, and AI-enhanced development workflows.
          </p>
        </FadeUp>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
          {/* Left: Skill tags */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {skillCategories.map((cat, ci) => (
              <motion.div
                key={ci}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: cat.color, marginBottom: 12 }}>
                  {cat.label}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {cat.items.map((skill, si) => (
                    <motion.span
                      key={si}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: ci * 0.1 + si * 0.05 }}
                      whileHover={{ scale: 1.05, borderColor: cat.color }}
                      style={{
                        fontFamily: 'var(--font-mono)', fontSize: 12,
                        padding: '6px 12px', borderRadius: 100,
                        background: `${cat.color}10`,
                        border: `1px solid ${cat.color}20`,
                        color: 'var(--text-secondary)',
                        transition: 'border-color 0.2s, color 0.2s',
                        cursor: 'default',
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Proficiency bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>
              Core Proficiencies
            </div>
            {proficiencies.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 14, color: 'var(--text-primary)', fontWeight: 500 }}>{p.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{p.level}%</span>
                </div>
                <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 4, overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${p.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      height: '100%',
                      background: `linear-gradient(90deg, ${p.color}, ${p.color}aa)`,
                      borderRadius: 4,
                      boxShadow: `0 0 8px ${p.color}50`,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media(max-width:768px){
          #skills .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
