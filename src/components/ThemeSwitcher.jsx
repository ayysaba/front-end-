import { useState, useEffect } from 'react';
import { Palette } from 'lucide-react';

export default function ThemeSwitcher() {
  const [isPurple, setIsPurple] = useState(
    () => localStorage.getItem('fp_theme') === 'purple'
  );

  useEffect(() => {
    const theme = isPurple ? 'purple' : 'black';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('fp_theme', theme);
  }, [isPurple]);

  return (
    <button
      type="button"
      onClick={() => setIsPurple((prev) => !prev)}
      title={isPurple ? 'საბაზისო თემაზე დაბრუნება' : 'იასამნისფერი თემა'}
      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
        isPurple
          ? 'border-purple-400/60 bg-purple-600/25 text-purple-200 hover:bg-purple-600/35'
          : 'border-slate-700/80 bg-slate-900/70 text-slate-200 hover:border-purple-500/60 hover:text-purple-300'
      }`}
    >
      <Palette className="h-3.5 w-3.5" />
      <span className="hidden lg:inline">{isPurple ? 'იასამნისფერი' : 'თემა'}</span>
    </button>
  );
}
