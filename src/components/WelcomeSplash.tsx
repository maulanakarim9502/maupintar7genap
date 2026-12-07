import { Play, Volume2 } from 'lucide-react';
import {
  APP_BRAND_ORG,
  APP_LEVEL,
  APP_NAME,
  APP_REGION,
  APP_TAGLINE,
  LOGO_PATH,
  NAMA_PEMANDU,
} from '../config/appConfig';

interface WelcomeSplashProps {
  onStart: (withVoice: boolean) => void;
}

export function WelcomeSplash({ onStart }: WelcomeSplashProps) {
  return (
    <div className="no-print min-h-screen bg-sky-world bg-pixel-grid flex flex-col">
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-500 shadow-[0_8px_0_#0f172a] rounded-2xl p-6 sm:p-10 text-center">
          <img
            src={LOGO_PATH}
            alt={APP_BRAND_ORG}
            className="w-28 h-28 sm:w-36 sm:h-36 mx-auto object-contain mb-4 drop-shadow-sm"
          />

          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
            {APP_BRAND_ORG} · {APP_TAGLINE}
          </p>

          <h1 className="font-pixel text-2xl sm:text-4xl text-slate-900 dark:text-white leading-tight mb-3 text-balance">
            {APP_NAME}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-2">
            {APP_LEVEL} · Kurikulum Merdeka Fase D
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-7">
            Konteks lokal {APP_REGION} · 12 Mata Pelajaran · Mode Ujian Aman Terkunci
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onStart(true)}
              className="btn-block w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              Ketuk untuk Mulai Petualangan
            </button>
            <button
              type="button"
              onClick={() => onStart(false)}
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-sm cursor-pointer"
            >
              Masuk Tanpa Suara
            </button>
          </div>

          <p className="mt-6 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>
              Browser memerlukan ketukan pertama untuk mengaktifkan pemandu suara <strong>{NAMA_PEMANDU}</strong>.
            </span>
          </p>
        </div>
      </div>
      <div className="grass-strip" />
      <div className="h-5 bg-[#7c5838] dark:bg-[#2a1d13]" />
    </div>
  );
}
