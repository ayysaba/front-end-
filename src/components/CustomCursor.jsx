import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (coarse) {
      setIsTouch(true);
      return;
    }

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target;
      const isInteractive = target?.closest(
        'a, button, input, textarea, select, [role="button"]'
      );
      setHovering(!!isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (isTouch || !visible) return null;

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-50 transition-transform duration-75 ease-out"
      style={{
        transform: `translate(${pos.x - 12}px, ${pos.y - 12}px) rotate(-32deg) scale(${
          hovering ? 1.2 : 1
        })`,
        filter: hovering
          ? 'drop-shadow(0 0 12px rgba(56, 189, 248, 0.95))'
          : 'drop-shadow(0 0 6px rgba(56, 189, 248, 0.6))',
      }}
      aria-hidden="true"
    >
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        {/* Engine flame */}
        <path
          d="M16 25 L12.5 31 L16 28.5 L19.5 31 Z"
          fill={hovering ? '#38bdf8' : '#0ea5e9'}
          className="animate-pulse"
        />
        {/* Wings */}
        <path d="M16 14 L5 24 L11 22 L16 18 Z" fill="#0284c7" />
        <path d="M16 14 L27 24 L21 22 L16 18 Z" fill="#0284c7" />
        {/* Main ship body */}
        <path
          d="M16 2 C19.5 8 21 15 21 21 L16 25 L11 21 C11 15 12.5 8 16 2 Z"
          fill="#e0f2fe"
          stroke="#38bdf8"
          strokeWidth="1.2"
        />
        {/* Cockpit window */}
        <ellipse cx="16" cy="13" rx="2.3" ry="3.5" fill="#0369a1" />
      </svg>
    </div>
  );
}
