import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => { setDone(true); setTimeout(onComplete, 600); }, 200);
          return 100;
        }
        return p + Math.random() * 12 + 4;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: '#080810',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: 40,
          }}
        >
          {/* Animated logo */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              style={{
                width: 60, height: 60, borderRadius: 16,
                background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, fontFamily: 'var(--font-display)', fontWeight: 800, color: 'white',
              }}
            >
              S
            </motion.div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.3em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Loading portfolio
            </div>
          </motion.div>

          {/* Progress bar */}
          <div style={{ width: 240, position: 'relative' }}>
            <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', borderRadius: 2 }}>
              <motion.div
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #a78bfa, #38bdf8)',
                  borderRadius: 2,
                  boxShadow: '0 0 8px rgba(167,139,250,0.6)',
                }}
              />
            </div>
            <div style={{
              marginTop: 12, textAlign: 'right',
              fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)',
            }}>
              {Math.min(Math.round(progress), 100)}%
            </div>
          </div>

          {/* Background glow */}
          <div style={{
            position: 'absolute', width: 400, height: 400,
            background: 'radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)',
            borderRadius: '50%', pointerEvents: 'none',
          }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
