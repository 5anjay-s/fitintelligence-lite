import { useEffect, useRef } from 'react';

/**
 * Subtle interactive background: renders a dot grid with a soft radial glow
 * that follows the mouse pointer. Minimal and performant — uses CSS only,
 * no canvas/animation loops.
 */
export default function InteractiveBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function handleMove(e) {
      el.style.setProperty('--mouse-x', `${e.clientX}px`);
      el.style.setProperty('--mouse-y', `${e.clientY}px`);
    }

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div ref={ref} className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
      {/* Dot grid */}
      <div className="absolute inset-0 bg-dots bg-dots-fade opacity-60" />
      
      {/* Mouse-following radial glow */}
      <div
        className="absolute inset-0 opacity-30 transition-opacity duration-700"
        style={{
          background: 'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(59, 130, 246, 0.06), transparent 40%)',
        }}
      />
    </div>
  );
}
