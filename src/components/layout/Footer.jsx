import { motion } from 'framer-motion';
import { personalInfo } from '../../data/resume.js';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '40px 24px',
      position: 'relative',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} Simran Sahani. Built with React & Framer Motion.
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          {[
            { href: personalInfo.github, label: 'GitHub' },
            { href: personalInfo.linkedin, label: 'LinkedIn' },
            { href: `mailto:${personalInfo.email}`, label: 'Email' },
          ].map((link, i) => (
            <motion.a
              key={i}
              href={link.href}
              whileHover={{ color: 'var(--accent-violet)', y: -2 }}
              style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'none', fontFamily: 'var(--font-mono)', cursor: 'none', transition: 'color 0.2s' }}
            >
              {link.label}
            </motion.a>
          ))}
        </div>
      </div>

      {/* Glow */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: 200, height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(167,139,250,0.4), transparent)',
      }} />
    </footer>
  );
}
