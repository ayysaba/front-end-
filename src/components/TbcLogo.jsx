import { useState } from 'react';

export default function TbcLogo({ compact = false }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href="https://www.tbceducation.ge/"
      target="_blank"
      rel="noopener noreferrer"
      title="თიბისის განათლება"
      className="inline-flex items-center gap-2 rounded-lg transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-tbc/60"
    >
      {!imgError ? (
        <img
          src="/tbc-logo.png"
          alt="TBC Education"
          onError={() => setImgError(true)}
          className={compact ? 'h-7 w-auto object-contain' : 'h-9 w-auto object-contain'}
        />
      ) : (
        <span className="inline-flex items-center gap-2 rounded-lg border border-tbc/40 bg-tbc/10 px-2.5 py-1 text-tbc">
          <svg
            viewBox="0 0 36 36"
            className={compact ? 'h-5 w-5' : 'h-6 w-6'}
            fill="none"
            aria-hidden="true"
          >
            <rect width="36" height="36" rx="8" fill="#00A3E0" />
            <path
              d="M11 14h14M18 14v11"
              stroke="white"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-xs font-bold tracking-wide text-white">
            თიბისი <span className="text-tbc">განათლება</span>
          </span>
        </span>
      )}
    </a>
  );
}
