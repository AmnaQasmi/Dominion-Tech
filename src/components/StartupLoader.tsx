import { Shield } from 'lucide-react';
import { useState } from 'react';
import { Quantum } from 'ldrs/react';
import 'ldrs/react/Quantum.css';

type StartupLoaderProps = {
  fading?: boolean;
};

export default function StartupLoader({ fading = false }: StartupLoaderProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0d1117] px-6 transition-opacity duration-[600ms] ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading Dominion Tech"
      aria-hidden={fading}
    >
      <div className="flex flex-col items-center text-center animate-[loader-fade-in_0.5s_ease-out]">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#111827] ring-1 ring-green-500/30 shadow-lg shadow-green-900/20">
          {!logoError ? (
            <img
              src="/dominiontech.png"
              alt="Dominion Tech"
              width={56}
              height={56}
              className="h-14 w-14 object-contain rounded-lg"
              onError={() => setLogoError(true)}
            />
          ) : (
            <Shield size={40} className="text-green-500" strokeWidth={1.75} />
          )}
        </div>

        <h1 className="text-xl font-bold tracking-[0.2em] text-white sm:text-2xl">
          DOMINION TECH
        </h1>
        <p className="mt-2 max-w-xs text-xs tracking-wide text-gray-400 sm:text-sm">
          Keeping Your Business Protected 24/7
        </p>

        <div className="mt-10 flex flex-col items-center gap-3">
          <Quantum size="60" speed="1.75" color="#22c55e" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-green-500/80">
            Loading
          </span>
        </div>
      </div>
    </div>
  );
}
