import TbcLogo from './TbcLogo';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800/80 bg-slate-950/90 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p className="text-sm font-semibold text-slate-200">
            FuturePath <span className="text-sky-400">AI</span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            ციფრული პროფესიები და მომავლის ტექნოლოგიები · Full Stack ფინალური პროექტი
          </p>
        </div>
        <div className="flex flex-col items-center gap-2 sm:items-end">
          <TbcLogo />
          <a
            href="https://www.tbceducation.ge/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-400 transition hover:text-tbc"
          >
            tbceducation.ge
          </a>
        </div>
      </div>
    </footer>
  );
}
