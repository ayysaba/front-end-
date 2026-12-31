import { useState, useEffect } from 'react';
import { Timer, Play, Pause, RotateCcw } from 'lucide-react';

export default function FocusTimer() {
  const [mode, setMode] = useState('focus'); // 'focus' | 'break'
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [running]);

  const switchMode = (newMode) => {
    setRunning(false);
    setMode(newMode);
    setSecondsLeft(newMode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const reset = () => {
    setRunning(false);
    setSecondsLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 print:hidden">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white">
          <Timer className="h-5 w-5 text-sky-400" />
          ფოკუს-ტაიმერი (Pomodoro)
        </h2>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => switchMode('focus')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
              mode === 'focus'
                ? 'bg-sky-500 text-white'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            25 წთ
          </button>
          <button
            type="button"
            onClick={() => switchMode('break')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
              mode === 'break'
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            5 წთ შესვენება
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center rounded-2xl border border-slate-800 bg-slate-950/70 py-6">
        <div className="font-mono text-5xl font-extrabold tracking-widest text-white">
          {minutes}:{seconds}
        </div>
        <p className="mt-2 text-xs text-slate-400">
          {secondsLeft === 0
            ? 'დრო ამოიწურა! შესანიშნავი მუშაობა 🎉'
            : mode === 'focus'
            ? 'ფოკუსირდი ერთ Roadmap ნაბიჯზე'
            : 'მცირე შესვენება და დასვენება'}
        </p>
        <div className="mt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setRunning((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-400"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? 'პაუზა' : 'დაწყება'}
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 px-4 py-2.5 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white"
            title="თავიდან დაწყება"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
