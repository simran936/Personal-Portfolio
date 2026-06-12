import { motion } from 'framer-motion';
import { FadeUp } from '../ui/AnimatedText.jsx';
import { projects } from '../../data/resume.js';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <FadeUp>
          <div className="section-label">Work</div>
          <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 480, marginBottom: 64, fontSize: 15 }}>
            A selection of full-stack projects built with attention to performance, UX, and clean architecture.
          </p>
        </FadeUp>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
      <style>{`
        @media(max-width:768px){
          #projects .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      style={{
        position: 'relative',
        padding: '32px',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 24,
        overflow: 'hidden',
        cursor: 'default',
        transition: 'border-color 0.3s',
        group: true,
      }}
      onHoverStart={e => { e.target.closest('.project-card-inner') }}
    >
      {/* Glow on hover */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(circle at 50% 0%, ${project.color}12 0%, transparent 70%)`,
          pointerEvents: 'none',
          transition: 'opacity 0.3s',
        }}
      />

      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <motion.div
          whileHover={{ rotate: 10, scale: 1.1 }}
          style={{
            width: 52, height: 52,
            borderRadius: 14,
            background: `linear-gradient(135deg, ${project.color}22, ${project.accent}33)`,
            border: `1px solid ${project.color}30`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, color: project.color,
          }}
        >
          {project.icon}
        </motion.div>

        <div style={{ display: 'flex', gap: 8 }}>
          <a href={project.github} style={{ textDecoration: 'none', cursor: 'none' }}>
            <motion.div
              whileHover={{ scale: 1.1, color: 'var(--text-primary)' }}
              style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-secondary)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </motion.div>
          </a>
          <a href={project.live} style={{ textDecoration: 'none', cursor: 'none' }}>
            <motion.div
              whileHover={{ scale: 1.1, color: project.color }}
              style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-secondary)',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </motion.div>
          </a>
        </div>
      </div>

      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--text-primary)', marginBottom: 10 }}>
        {project.title}
      </h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>
        {project.description}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {project.tech.map((t, i) => (
          <span
            key={i}
            style={{
              fontFamily: 'var(--font-mono)', fontSize: 11, padding: '4px 10px',
              borderRadius: 100,
              background: `${project.color}12`,
              border: `1px solid ${project.color}25`,
              color: project.color,
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
