import { useMemo } from 'react';

export default function SpaceBackground() {
  const stars = useMemo(
    () =>
      Array.from({ length: 75 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 13) % 100}%`,
        top: `${(i * 53 + 7) % 100}%`,
        size: i % 11 === 0 ? 3.5 : i % 4 === 0 ? 2.2 : 1.3,
        delay: `${(i % 9) * 0.55}s`,
        duration: `${2.5 + (i % 5) * 0.8}s`,
        color:
          i % 7 === 0
            ? 'rgba(186, 230, 253, 0.95)'
            : i % 5 === 0
            ? 'rgba(199, 210, 254, 0.85)'
            : 'rgba(255, 255, 255, 0.78)',
      })),
    []
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Rich multi-layer nebula */}
      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-sky-500/12 blur-[120px]" />
      <div className="absolute right-[-10rem] top-[18%] h-[30rem] w-[30rem] rounded-full bg-indigo-500/12 blur-[120px]" />
      <div className="absolute -bottom-44 left-[22%] h-[32rem] w-[32rem] rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-violet-500/10 blur-[110px]" />

      {/* Planet 1: Ringed ice planet (top-right) */}
      <div className="absolute right-[6%] top-[12%] hidden opacity-45 lg:block">
        <div className="relative h-28 w-28 rounded-full bg-gradient-to-br from-sky-300/45 via-indigo-900/60 to-slate-950 shadow-[inset_-14px_-10px_28px_rgba(2,6,23,0.95),0_0_45px_rgba(56,189,248,0.22)]">
          <div className="absolute left-1/2 top-1/2 h-9 w-52 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-full border border-sky-300/40 bg-gradient-to-r from-transparent via-sky-300/12 to-transparent" />
        </div>
      </div>

      {/* Planet 2: Violet gas giant (bottom-left) */}
      <div className="absolute bottom-[10%] left-[4%] hidden opacity-35 md:block">
        <div className="relative h-36 w-36 rounded-full bg-gradient-to-tr from-slate-950 via-purple-900/60 to-indigo-400/40 shadow-[inset_-18px_-14px_34px_rgba(2,6,23,0.95),0_0_55px_rgba(129,140,248,0.2)]">
          <div className="absolute left-0 right-0 top-[34%] h-2.5 rounded-full bg-violet-300/10 blur-[2px]" />
          <div className="absolute left-0 right-0 top-[52%] h-1.5 rounded-full bg-sky-200/10 blur-[2px]" />
        </div>
      </div>

      {/* Planet 3: Small glowing cyan moon (top-left) */}
      <div className="absolute left-[8%] top-[24%] hidden opacity-40 lg:block">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cyan-200/70 via-sky-600/50 to-slate-950 shadow-[inset_-6px_-5px_12px_rgba(2,6,23,0.9),0_0_24px_rgba(56,189,248,0.3)]" />
      </div>

      {/* Planet 4: Distant warm amber planet (bottom-right) */}
      <div className="absolute bottom-[22%] right-[8%] hidden opacity-35 lg:block">
        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-amber-300/50 via-rose-800/45 to-slate-950 shadow-[inset_-8px_-6px_16px_rgba(2,6,23,0.95),0_0_30px_rgba(251,146,60,0.22)]" />
      </div>

      {/* Twinkling starfield */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="animate-twinkle absolute rounded-full"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            boxShadow: star.size > 2.5 ? '0 0 8px rgba(125, 211, 252, 0.8)' : 'none',
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}

      {/* Only 2 staggered luminous comets */}
      <span className="comet comet-1" />
      <span className="comet comet-2" />
    </div>
  );
}
