import { Volume2, VolumeX, RotateCcw, SkipForward, Pause, Play } from 'lucide-react';
import { LOGO_PATH, NAMA_PEMANDU } from '../config/appConfig';

interface VoiceGuideBarProps {
  subtitle: string;
  isSpeaking: boolean;
  voiceEnabled: boolean;
  voiceRate: 'normal' | 'slow';
  hidden?: boolean;
  onReplay: () => void;
  onStop: () => void;
  onToggleVoice: () => void;
  onToggleRate: () => void;
}

export function VoiceGuideBar({
  subtitle,
  isSpeaking,
  voiceEnabled,
  voiceRate,
  hidden = false,
  onReplay,
  onStop,
  onToggleVoice,
  onToggleRate,
}: VoiceGuideBarProps) {
  if (hidden || !subtitle) return null;

  return (
    <div
      className="no-print fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-4xl bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-500 shadow-[0_4px_0_#0f172a] dark:shadow-[0_4px_0_#020617] rounded-lg px-3 py-2 flex items-center gap-3"
      role="region"
      aria-label={`Pemandu suara ${NAMA_PEMANDU}`}
    >
      <img
        src={LOGO_PATH}
        alt={NAMA_PEMANDU}
        className="w-9 h-9 rounded-md object-contain bg-amber-50 border border-amber-300 shrink-0"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
          <span className="font-pixel tracking-normal">{NAMA_PEMANDU}</span>
          <span aria-hidden="true">·</span>
          <span className="text-slate-500 dark:text-slate-400 font-sans font-normal">
            {isSpeaking ? 'Sedang berbicara' : voiceEnabled ? 'Siap memandu' : 'Suara nonaktif'}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 line-clamp-2 leading-snug">
          {subtitle}
        </p>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={isSpeaking ? onStop : onReplay}
          title={isSpeaking ? 'Jeda / Hentikan' : 'Putar suara'}
          className="p-2 rounded border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 min-w-[36px] min-h-[36px] flex items-center justify-center"
        >
          {isSpeaking ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={onReplay}
          title="Ulangi"
          className="hidden sm:flex p-2 rounded border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 min-w-[36px] min-h-[36px] items-center justify-center"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onToggleRate}
          title="Ubah kecepatan suara"
          className="hidden md:flex px-2 py-1.5 text-xs font-mono-num rounded border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 whitespace-nowrap"
        >
          {voiceRate === 'slow' ? '0.8x' : '1.0x'}
        </button>
        <button
          type="button"
          onClick={onToggleVoice}
          title={voiceEnabled ? 'Matikan suara' : 'Hidupkan suara'}
          className="p-2 rounded border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 min-w-[36px] min-h-[36px] flex items-center justify-center"
        >
          {voiceEnabled ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
        </button>
        {isSpeaking && (
          <button
            type="button"
            onClick={onStop}
            title="Lewati"
            className="hidden sm:flex p-2 rounded border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 min-w-[36px] min-h-[36px] items-center justify-center"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
