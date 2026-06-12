import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const trailRef = useRef(null);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const cursorX = useSpring(mouseX, { damping: 25, stiffness: 300, mass: 0.5 });
  const cursorY = useSpring(mouseY, { damping: 25, stiffness: 300, mass: 0.5 });
  const trailX = useSpring(mouseX, { damping: 30, stiffness: 150, mass: 0.8 });
  const trailY = useSpring(mouseY, { damping: 30, stiffness: 150, mass: 0.8 });

  useEffect(() => {
    const moveCursor = (e) => { mouseX.set(e.clientX); mouseY.set(e.clientY); };
    window.addEventListener('mousemove', moveCursor);

    const observer = new MutationObserver(() => {
      document.querySelectorAll('a, button, [data-cursor="hover"]').forEach(el => {
        el.addEventListener('mouseenter', () => trailRef.current?.classList.add('hovering'));
        el.addEventListener('mouseleave', () => trailRef.current?.classList.remove('hovering'));
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => { window.removeEventListener('mousemove', moveCursor); observer.disconnect(); };
  }, [mouseX, mouseY]);

  return (
    <>
      <style>{`
        .cursor-dot { position:fixed; top:0; left:0; width:8px; height:8px; background:#a78bfa; border-radius:50%; pointer-events:none; z-index:9999; transform:translate(-50%,-50%); }
        .cursor-trail { position:fixed; top:0; left:0; width:32px; height:32px; border:1px solid rgba(167,139,250,0.5); border-radius:50%; pointer-events:none; z-index:9998; transform:translate(-50%,-50%); transition:width 0.2s,height 0.2s,background 0.2s,border-color 0.2s; }
        .cursor-trail.hovering { width:48px; height:48px; border-color:rgba(167,139,250,0.8); background:rgba(167,139,250,0.06); }
        @media(max-width:768px){ .cursor-dot,.cursor-trail{display:none;} body{cursor:auto;} }
      `}</style>
      <motion.div className="cursor-dot" style={{ x: cursorX, y: cursorY }} />
      <motion.div ref={trailRef} className="cursor-trail" style={{ x: trailX, y: trailY }} />
    </>
  );
}
