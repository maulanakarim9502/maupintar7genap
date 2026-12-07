import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Compass,
  Award,
  Printer,
  ShieldCheck,
  Settings,
  Info,
  Search,
  ChevronLeft,
  ChevronRight,
  Star,
  Volume2,
  Lock,
  Unlock,
  CheckCircle2,
  FileText,
  PenTool,
  Sun,
  Moon,
  Sparkles,
  BookMarked,
  Calculator,
  FlaskConical,
  Globe,
  Languages,
  Activity,
  Cpu,
  Palette,
  Hammer,
  ScrollText,
  Scale,
  AlertTriangle,
  Play,
  ArrowRight,
  X,
} from 'lucide-react';
import {
  ALL_MAPEL,
  getBabById,
  getCurriculumStats,
  getMapelById,
  getSubBabById,
  searchCurriculum,
  type SearchHit,
} from './data/kurikulum';
import { SUARA_SCRIPTS } from './data/suara';
import {
  APP_BRAND_ORG,
  APP_LEVEL,
  APP_NAME,
  APP_REGION,
  APP_TAGLINE,
  KURIKULUM_REF,
  LOGO_PATH,
  NAMA_PEMANDU,
  STORAGE_KEYS,
} from './config/appConfig';
import type {
  ActiveExamLockState,
  AppSettings,
  ExamSessionRecord,
  MapelData,
  SubBabData,
} from './types/curriculum';
import {
  loadActiveExam,
  loadExamResults,
  loadReadSubBabs,
  loadSettings,
  markSubBabRead,
  saveExamResult,
  saveSettings,
} from './utils/storage';
import { playClickSfx, speakIndonesian, stopSpeaking } from './utils/audio';
import { WelcomeSplash } from './components/WelcomeSplash';
import { VoiceGuideBar } from './components/VoiceGuideBar';
import { TeacherAuthModal } from './components/TeacherAuthModal';
import { EduDiagram } from './components/EduDiagram';
import { SecureExamMode } from './components/SecureExamMode';
import { PrintCenter, type PrintDocType } from './components/PrintCenter';
import { TeacherPanel } from './components/TeacherPanel';
import { AboutView } from './components/AboutView';

type AppView =
  | 'home'
  | 'subjects'
  | 'chapters'
  | 'chapter-detail'
  | 'progress'
  | 'print'
  | 'teacher'
  | 'settings'
  | 'about';

type ChapterTab = 'materi' | 'uraian';

const TONE_STYLES: Record<
  MapelData['blockTone'],
  { bg: string; top: string; text: string; border: string }
> = {
  emerald: {
    bg: 'bg-emerald-600',
    top: 'bg-emerald-500',
    text: 'text-emerald-700 dark:text-emerald-300',
    border: 'border-emerald-700',
  },
  sky: {
    bg: 'bg-sky-600',
    top: 'bg-sky-500',
    text: 'text-sky-700 dark:text-sky-300',
    border: 'border-sky-700',
  },
  amber: {
    bg: 'bg-amber-600',
    top: 'bg-amber-500',
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-700',
  },
  rose: {
    bg: 'bg-rose-600',
    top: 'bg-rose-500',
    text: 'text-rose-700 dark:text-rose-300',
    border: 'border-rose-700',
  },
  indigo: {
    bg: 'bg-indigo-600',
    top: 'bg-indigo-500',
    text: 'text-indigo-700 dark:text-indigo-300',
    border: 'border-indigo-700',
  },
  teal: {
    bg: 'bg-teal-600',
    top: 'bg-teal-500',
    text: 'text-teal-700 dark:text-teal-300',
    border: 'border-teal-700',
  },
  orange: {
    bg: 'bg-orange-600',
    top: 'bg-orange-500',
    text: 'text-orange-700 dark:text-orange-300',
    border: 'border-orange-700',
  },
  slate: {
    bg: 'bg-slate-600',
    top: 'bg-slate-500',
    text: 'text-slate-700 dark:text-slate-300',
    border: 'border-slate-700',
  },
};

function MapelIcon({ mapelId, className = 'w-6 h-6' }: { mapelId: string; className?: string }) {
  switch (mapelId) {
    case 'pai':
      return <BookMarked className={className} />;
    case 'pancasila':
      return <Scale className={className} />;
    case 'bindo':
      return <BookOpen className={className} />;
    case 'mtk':
      return <Calculator className={className} />;
    case 'ipa':
      return <FlaskConical className={className} />;
    case 'ips':
      return <Globe className={className} />;
    case 'bing':
      return <Languages className={className} />;
    case 'pjok':
      return <Activity className={className} />;
    case 'informatika':
      return <Cpu className={className} />;
    case 'seni':
      return <Palette className={className} />;
    case 'prakarya':
      return <Hammer className={className} />;
    case 'bjawa':
      return <ScrollText className={className} />;
    default:
      return <BookOpen className={className} />;
  }
}

const SIX_STEPS = [
  { no: '01', title: 'Baca & Dengarkan', desc: 'Pahami Pengertian, Contoh, dan Penerapan dengan tombol suara MauPintar.' },
  { no: '02', title: 'Hafalkan Inti', desc: 'Kuasai poin penting di kotak Hafalkan dan tabel Kosakata sedikit demi sedikit.' },
  { no: '03', title: 'Tutup & Tulis Ulang', desc: 'Kerjakan 10 soal uraian di buku tulis tanpa mengintip materi.' },
  { no: '04', title: 'Cocokkan Mandiri', desc: 'Bandingkan tulisanmu dengan materi asli dan perbaiki bagian yang lupa.' },
  { no: '05', title: 'Ujian PG Jujur', desc: 'Masuk Mode Ujian Aman (20 PG terkunci) tanpa bantuan AI atau catatan.' },
  { no: '06', title: 'Ulangi Hingga Mantap', desc: 'Kejar 3 bintang di setiap sub bab dengan konsisten.' },
];

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [results, setResults] = useState<ExamSessionRecord[]>(() => loadExamResults());
  const [readSubBabs, setReadSubBabs] = useState<string[]>(() => loadReadSubBabs());

  // Teacher auth token lives STRICTLY in React memory (never localStorage/sessionStorage)
  const [teacherToken, setTeacherToken] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTitle, setAuthModalTitle] = useState('Akses Terkunci — Khusus Guru');
  const [authModalDesc, setAuthModalDesc] = useState(
    'Masukkan sandi rahasia guru untuk membuka kunci jawaban, laporan ujian, atau pusat cetak A4.'
  );
  const [pendingAfterAuth, setPendingAfterAuth] = useState<(() => void) | null>(null);

  // Active exam recovery on mount (refresh-proof lockdown)
  const [resumedExamState, setResumedExamState] = useState<ActiveExamLockState | null>(() => {
    const saved = loadActiveExam();
    if (saved && getSubBabById(saved.subBabId)) return saved;
    return null;
  });
  const [activeExamSubBab, setActiveExamSubBab] = useState<SubBabData | null>(() => {
    const saved = loadActiveExam();
    if (saved) {
      return getSubBabById(saved.subBabId)?.subBab ?? null;
    }
    return null;
  });

  // Welcome splash bypassed if an active locked exam is recovering
  const [started, setStarted] = useState<boolean>(() => {
    if (loadActiveExam()) return true;
    try {
      return sessionStorage.getItem(STORAGE_KEYS.welcomed) === '1';
    } catch {
      return false;
    }
  });

  // Navigation state
  const [view, setView] = useState<AppView>('home');
  const [selectedMapelId, setSelectedMapelId] = useState<string>(ALL_MAPEL[0].id);
  const [selectedBabId, setSelectedBabId] = useState<string>(ALL_MAPEL[0].babs[0].id);
  const [selectedSubBabId, setSelectedSubBabId] = useState<string>(
    ALL_MAPEL[0].babs[0].subBabs[0].id
  );
  const [chapterTab, setChapterTab] = useState<ChapterTab>('materi');
  const [printPreset, setPrintPreset] = useState<{
    mapelId?: string;
    subBabId?: string;
    type?: PrintDocType;
  }>({});

  // Quick search
  const [searchQuery, setSearchQuery] = useState('');
  const searchHits: SearchHit[] = useMemo(() => searchCurriculum(searchQuery, 12), [searchQuery]);

  // MauPintar Voice Guide state
  const [subtitle, setSubtitle] = useState('');
  const [lastSpokenText, setLastSpokenText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const stats = useMemo(() => getCurriculumStats(), []);

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
  }, [settings.theme]);

  // Stop speech when printing
  useEffect(() => {
    const handleBeforePrint = () => {
      stopSpeaking();
      setIsSpeaking(false);
    };
    window.addEventListener('beforeprint', handleBeforePrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      stopSpeaking();
    };
  }, []);

  const updateSettings = useCallback((next: AppSettings) => {
    setSettings(next);
    saveSettings(next);
  }, []);

  const speakText = useCallback(
    (text: string, force = false) => {
      setSubtitle(text);
      setLastSpokenText(text);
      if (!settings.voiceEnabled && !force) {
        stopSpeaking();
        setIsSpeaking(false);
        return;
      }
      speakIndonesian(
        text,
        settings.voiceRate,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false)
      );
    },
    [settings.voiceEnabled, settings.voiceRate]
  );

  const speakCue = useCallback(
    (cueId: string, force = false) => {
      const cue = SUARA_SCRIPTS[cueId];
      if (!cue) return;
      speakText(cue.text, force);
    },
    [speakText]
  );

  const handleStopVoice = useCallback(() => {
    stopSpeaking();
    setIsSpeaking(false);
  }, []);

  const handleReplayVoice = useCallback(() => {
    if (!lastSpokenText) return;
    playClickSfx(settings.sfxEnabled);
    speakText(lastSpokenText, true);
  }, [lastSpokenText, settings.sfxEnabled, speakText]);

  const handleStartFromSplash = useCallback(() => {
    playClickSfx(settings.sfxEnabled);
    setStarted(true);
    try {
      sessionStorage.setItem(STORAGE_KEYS.welcomed, '1');
    } catch {
      // ignore storage errors
    }
    speakCue('sambutan');
  }, [settings.sfxEnabled, speakCue]);

  const requestTeacherAuth = useCallback(
    (title: string, description: string, onAuthorized?: () => void) => {
      if (teacherToken) {
        onAuthorized?.();
        return;
      }
      setAuthModalTitle(title);
      setAuthModalDesc(description);
      setPendingAfterAuth(() => onAuthorized || null);
      setAuthModalOpen(true);
    },
    [teacherToken]
  );

  const handleTeacherAuthSuccess = useCallback(
    (token: string) => {
      setTeacherToken(token);
      setAuthModalOpen(false);
      if (pendingAfterAuth) {
        const fn = pendingAfterAuth;
        setPendingAfterAuth(null);
        fn();
      }
    },
    [pendingAfterAuth]
  );

  const handleTeacherLogout = useCallback(async () => {
    if (teacherToken) {
      try {
        await fetch('/api/auth/teacher/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${teacherToken}` },
        });
      } catch {
        // ignore network errors on logout
      }
    }
    setTeacherToken(null);
    playClickSfx(settings.sfxEnabled);
  }, [teacherToken, settings.sfxEnabled]);

  const goToView = useCallback(
    (next: AppView, cueId?: string) => {
      playClickSfx(settings.sfxEnabled);
      setView(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (cueId) speakCue(cueId);
    },
    [settings.sfxEnabled, speakCue]
  );

  const openPrintWithPreset = useCallback(
    (mapelId?: string, subBabId?: string, type: PrintDocType = 'paket-hafalan') => {
      playClickSfx(settings.sfxEnabled);
      setPrintPreset({ mapelId, subBabId, type });
      if (teacherToken) {
        setView('print');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        requestTeacherAuth(
          'Pusat Cetak A4 — Khusus Guru',
          'Masukkan sandi rahasia guru untuk membuka dan mencetak dokumen A4.',
          () => {
            setView('print');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        );
      }
    },
    [settings.sfxEnabled, teacherToken, requestTeacherAuth]
  );

  const openMapel = useCallback(
    (mapelId: string) => {
      const m = getMapelById(mapelId);
      if (!m) return;
      playClickSfx(settings.sfxEnabled);
      setSelectedMapelId(m.id);
      setSelectedBabId(m.babs[0].id);
      setSelectedSubBabId(m.babs[0].subBabs[0].id);
      setView('chapters');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      speakCue('chapters');
    },
    [settings.sfxEnabled, speakCue]
  );

  const openBab = useCallback(
    (mapelId: string, babId: string, subBabId?: string, tab: ChapterTab = 'materi') => {
      const bab = getBabById(mapelId, babId);
      if (!bab) return;
      const targetSub = subBabId
        ? bab.subBabs.find((s) => s.id === subBabId) ?? bab.subBabs[0]
        : bab.subBabs[0];
      playClickSfx(settings.sfxEnabled);
      setSelectedMapelId(mapelId);
      setSelectedBabId(bab.id);
      setSelectedSubBabId(targetSub.id);
      setChapterTab(tab);
      setView('chapter-detail');
      setReadSubBabs(markSubBabRead(targetSub.id));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      speakCue(tab === 'uraian' ? 'uraian' : 'materi');
    },
    [settings.sfxEnabled, speakCue]
  );

  const selectSubBab = useCallback(
    (subBabId: string) => {
      playClickSfx(settings.sfxEnabled);
      setSelectedSubBabId(subBabId);
      setReadSubBabs(markSubBabRead(subBabId));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [settings.sfxEnabled]
  );

  const launchExam = useCallback(
    (subBab: SubBabData) => {
      playClickSfx(settings.sfxEnabled);
      stopSpeaking();
      setIsSpeaking(false);
      setResumedExamState(null);
      setActiveExamSubBab(subBab);
      speakCue('examIntro');
    },
    [settings.sfxEnabled, speakCue]
  );

  const handleExamFinished = useCallback(
    (record: ExamSessionRecord) => {
      const updated = saveExamResult(record);
      setResults(updated);
      setReadSubBabs(markSubBabRead(record.subBabId));
    },
    []
  );

  const handleExitExam = useCallback(() => {
    setActiveExamSubBab(null);
    setResumedExamState(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Best stars per sub bab from exam records
  const bestStarsBySubBab = useMemo(() => {
    const map: Record<string, number> = {};
    for (const r of results) {
      map[r.subBabId] = Math.max(map[r.subBabId] ?? 0, r.stars);
    }
    return map;
  }, [results]);

  const totalStars = useMemo(
    () => Object.values(bestStarsBySubBab).reduce((acc, s) => acc + s, 0),
    [bestStarsBySubBab]
  );
  const maxPossibleStars = stats.totalSubBab * 3;
  const totalXP = useMemo(() => readSubBabs.length * 25 + totalStars * 50, [readSubBabs.length, totalStars]);

  const getMapelProgress = useCallback(
    (m: MapelData) => {
      const subIds = m.babs.flatMap((b) => b.subBabs.map((s) => s.id));
      const readCount = subIds.filter((id) => readSubBabs.includes(id)).length;
      const earnedStars = subIds.reduce((sum, id) => sum + (bestStarsBySubBab[id] ?? 0), 0);
      const maxStars = subIds.length * 3;
      const pct = subIds.length > 0 ? Math.round(((readCount + earnedStars) / (subIds.length + maxStars)) * 100) : 0;
      return { totalSub: subIds.length, readCount, earnedStars, maxStars, pct };
    },
    [readSubBabs, bestStarsBySubBab]
  );

  const currentMapel = useMemo(
    () => getMapelById(selectedMapelId) ?? ALL_MAPEL[0],
    [selectedMapelId]
  );
  const currentBab = useMemo(
    () => getBabById(currentMapel.id, selectedBabId) ?? currentMapel.babs[0],
    [currentMapel, selectedBabId]
  );
  const currentSubBab = useMemo(
    () => currentBab.subBabs.find((s) => s.id === selectedSubBabId) ?? currentBab.subBabs[0],
    [currentBab, selectedSubBabId]
  );

  const readingFontClass =
    settings.fontSize === 'xlarge'
      ? 'text-[19px] leading-relaxed'
      : settings.fontSize === 'large'
        ? 'text-[17px] leading-relaxed'
        : 'text-[15.5px] leading-relaxed';

  // 1. LOCKED EXAM MODE (Highest priority — refresh-proof full takeover)
  if (activeExamSubBab) {
    return (
      <SecureExamMode
        subBab={activeExamSubBab}
        settings={settings}
        resumedState={resumedExamState}
        onSpeakCue={(cueId) => speakCue(cueId)}
        onExamFinished={handleExamFinished}
        onExit={handleExitExam}
      />
    );
  }

  // 2. WELCOME SPLASH (First tap unlocks MauPintar voice)
  if (!started) {
    return <WelcomeSplash onStart={handleStartFromSplash} />;
  }

  return (
    <div className="min-h-screen bg-sky-world text-slate-900 dark:text-slate-100 flex flex-col">
      {/* 3-ZONE TOP NAVIGATION BAR */}
      <header className="no-print sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b-2 border-slate-900 dark:border-slate-700">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          {/* Zone 1: Brand */}
          <button
            type="button"
            onClick={() => goToView('home', 'home')}
            className="flex items-center gap-2.5 text-left shrink-0 focus:outline-none"
          >
            <img
              src={LOGO_PATH}
              alt={APP_BRAND_ORG}
              className="w-10 h-10 object-contain shrink-0"
            />
            <div className="leading-tight">
              <div className="font-pixel text-xs sm:text-sm text-slate-900 dark:text-white tracking-tight">
                {APP_NAME}
              </div>
              <div className="text-[11px] font-medium text-slate-600 dark:text-slate-400 hidden sm:block">
                Kelas 7 Genap · Porong
              </div>
            </div>
          </button>

          {/* Zone 2: 4 single-line nav links */}
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
            {[
              { id: 'subjects' as AppView, label: 'Belajar', active: view === 'subjects' || view === 'chapters' || view === 'chapter-detail' },
              { id: 'progress' as AppView, label: 'Progres', active: view === 'progress' },
              { id: 'print' as AppView, label: 'Cetak', active: view === 'print', locked: !teacherToken },
              { id: 'teacher' as AppView, label: 'Guru', active: view === 'teacher', locked: !teacherToken },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'print') {
                    openPrintWithPreset();
                  } else if (item.id === 'teacher') {
                    if (teacherToken) {
                      goToView('teacher');
                    } else {
                      requestTeacherAuth(
                        'Mode Guru — Terkunci',
                        'Masukkan sandi rahasia guru untuk membuka laporan ujian, pengaturan lockdown, dan kunci jawaban.',
                        () => goToView('teacher')
                      );
                    }
                  } else {
                    goToView(item.id, item.id === 'subjects' ? 'subjects' : undefined);
                  }
                }}
                className={`px-3.5 py-2 text-sm font-semibold border-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  item.active
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-emerald-600 dark:border-emerald-500'
                    : 'bg-transparent text-slate-700 dark:text-slate-200 border-transparent hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                {item.label}
                {item.locked && <Lock className="w-3.5 h-3.5 opacity-60" />}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => goToView('subjects', 'subjects')}
              className="btn-block bg-emerald-600 hover:bg-emerald-500 text-white font-pixel text-[11px] sm:text-xs px-3.5 py-2 flex items-center gap-1.5 whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Mulai</span>
            </button>
          </div>
        </div>

        {/* Mobile compact nav row */}
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 grid grid-cols-4 gap-1 bg-slate-50 dark:bg-slate-900">
          {[
            { id: 'subjects' as AppView, label: 'Belajar', icon: Compass },
            { id: 'progress' as AppView, label: 'Progres', icon: Award },
            { id: 'print' as AppView, label: 'Cetak', icon: Printer },
            { id: 'teacher' as AppView, label: 'Guru', icon: ShieldCheck },
          ].map((item) => {
            const Icon = item.icon;
            const active =
              item.id === 'subjects'
                ? view === 'subjects' || view === 'chapters' || view === 'chapter-detail'
                : view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'print') openPrintWithPreset();
                  else if (item.id === 'teacher') {
                    if (teacherToken) goToView('teacher');
                    else
                      requestTeacherAuth(
                        'Mode Guru — Terkunci',
                        'Masukkan sandi rahasia guru untuk membuka ruang guru.',
                        () => goToView('teacher')
                      );
                  } else goToView(item.id, item.id === 'subjects' ? 'subjects' : undefined);
                }}
                className={`py-1.5 px-1 text-[11px] font-semibold flex flex-col items-center justify-center gap-0.5 border ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-emerald-600 dark:border-emerald-500'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
        <div className="grass-strip w-full" />
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-6 pb-28 print:p-0 print:max-w-none">
        {/* ================= HOME VIEW ================= */}
        {view === 'home' && (
          <div className="space-y-8">
            {/* Hero Panel */}
            <section className="block-card bg-white dark:bg-slate-900 p-6 sm:p-8 bg-pixel-grid">
              <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-28 h-28 sm:w-36 sm:h-36 bg-amber-50 dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-600 p-2 flex items-center justify-center shadow-[0_4px_0_#0f172a] dark:shadow-[0_4px_0_#020617]">
                    <img
                      src={LOGO_PATH}
                      alt={APP_BRAND_ORG}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="mt-2 text-[11px] font-semibold text-slate-600 dark:text-slate-400 text-center">
                    {APP_TAGLINE}
                  </p>
                </div>

                <div className="flex-1 text-center md:text-left space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    {APP_LEVEL} · {APP_REGION}
                  </p>
                  <h1 className="font-pixel text-2xl sm:text-3xl lg:text-4xl text-slate-900 dark:text-white leading-tight">
                    {APP_NAME}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 max-w-2xl">
                    Portal belajar lengkap seluruh 12 mata pelajaran Semester Genap {KURIKULUM_REF}.
                    Dirancang untuk menghafal, menulis ulang, cetak A4 siap pakai, dan latihan pilihan ganda dengan{' '}
                    <strong className="text-slate-900 dark:text-white">Mode Ujian Aman terkunci + Deteksi Kecurangan AI</strong>.
                  </p>

                  {/* Plain stat row (no pills) */}
                  <div className="pt-2 grid grid-cols-2 sm:grid-cols-5 gap-3 border-t border-slate-200 dark:border-slate-700">
                    {[
                      { val: stats.totalMapel, lbl: 'Mapel' },
                      { val: stats.totalBab, lbl: 'Bab' },
                      { val: stats.totalSubBab, lbl: 'Sub Bab' },
                      { val: stats.totalPilgan.toLocaleString('id-ID'), lbl: 'Soal PG' },
                      { val: stats.totalUraian.toLocaleString('id-ID'), lbl: 'Soal Uraian' },
                    ].map((s) => (
                      <div key={s.lbl} className="text-center md:text-left">
                        <div className="font-mono-num text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                          {s.val}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">{s.lbl}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Primary Blocky Menu Buttons */}
              <div className="mt-6 pt-6 border-t-2 border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => goToView('subjects', 'subjects')}
                  className="btn-block bg-emerald-600 hover:bg-emerald-500 text-white p-4 text-left flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-pixel text-sm">Mulai Belajar</div>
                    <div className="text-xs text-emerald-50 mt-0.5">Buka 12 dunia mata pelajaran</div>
                  </div>
                  <Compass className="w-6 h-6 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => goToView('progress')}
                  className="btn-block bg-amber-500 hover:bg-amber-400 text-slate-950 p-4 text-left flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-pixel text-sm">Dunia Saya</div>
                    <div className="text-xs text-slate-900 mt-0.5 font-mono-num">
                      {totalXP} XP · {totalStars}/{maxPossibleStars} Bintang
                    </div>
                  </div>
                  <Award className="w-6 h-6 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => openPrintWithPreset()}
                  className="btn-block bg-sky-600 hover:bg-sky-500 text-white p-4 text-left flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-pixel text-sm flex items-center gap-1.5">
                      <span>Cetak A4</span>
                      {!teacherToken && <Lock className="w-3.5 h-3.5" />}
                    </div>
                    <div className="text-xs text-sky-50 mt-0.5">Materi, PG, Uraian & Hafalan</div>
                  </div>
                  <Printer className="w-6 h-6 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (teacherToken) goToView('teacher');
                    else
                      requestTeacherAuth(
                        'Ruang Guru — Terkunci',
                        'Masukkan sandi rahasia guru untuk membuka laporan ujian, deteksi AI, dan pengaturan lockdown.',
                        () => goToView('teacher')
                      );
                  }}
                  className="btn-block bg-slate-800 hover:bg-slate-700 text-white p-4 text-left flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-pixel text-sm flex items-center gap-1.5">
                      <span>Ruang Guru</span>
                      {teacherToken ? (
                        <Unlock className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-amber-300" />
                      )}
                    </div>
                    <div className="text-xs text-slate-300 mt-0.5">Laporan, Kunci & Lockdown</div>
                  </div>
                  <ShieldCheck className="w-6 h-6 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => goToView('settings')}
                  className="btn-block bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white p-4 text-left flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-pixel text-sm">Pengaturan</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      Tema, Ukuran Huruf & Suara
                    </div>
                  </div>
                  <Settings className="w-6 h-6 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => goToView('about')}
                  className="btn-block bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white p-4 text-left flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-pixel text-sm">Tentang & Sumber</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      Panduan, CP/ATP & Keamanan
                    </div>
                  </div>
                  <Info className="w-6 h-6 shrink-0" />
                </button>
              </div>
            </section>

            {/* Quick Curriculum Search */}
            <section className="block-card bg-white dark:bg-slate-900 p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <h2 className="font-pixel text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Search className="w-4 h-4 text-emerald-600" />
                  <span>Cari Materi atau Kosakata</span>
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Contoh: ekosistem, sudut, teks berita, algoritma, aksara
                </span>
              </div>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Ketik minimal 2 huruf untuk mencari di seluruh ${stats.totalSubBab} sub bab...`}
                  className="w-full px-4 py-2.5 pr-10 border-2 border-slate-900 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {searchQuery.trim().length >= 2 && (
                <div className="mt-3 divide-y divide-slate-200 dark:divide-slate-700 border border-slate-200 dark:border-slate-700">
                  {searchHits.length === 0 ? (
                    <p className="p-3 text-sm text-slate-500 dark:text-slate-400">
                      Tidak ditemukan hasil untuk &ldquo;{searchQuery}&rdquo;.
                    </p>
                  ) : (
                    searchHits.map((hit, idx) => (
                      <button
                        key={`${hit.subBabId}-${idx}`}
                        type="button"
                        onClick={() => openBab(hit.mapelId, hit.babId, hit.subBabId, 'materi')}
                        className="w-full p-3 text-left hover:bg-emerald-50 dark:hover:bg-slate-800 flex items-start justify-between gap-3 transition-colors"
                      >
                        <div>
                          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                            {hit.mapelNama} · {hit.babLabel}
                          </div>
                          <div className="text-sm font-semibold text-slate-900 dark:text-white">
                            {hit.title}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 mt-0.5">
                            {hit.snippet}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 shrink-0 mt-1 text-slate-400" />
                      </button>
                    ))
                  )}
                </div>
              )}
            </section>

            {/* 6-Step Study Guide */}
            <section className="block-card bg-white dark:bg-slate-900 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-pixel text-sm sm:text-base text-slate-900 dark:text-white">
                    6 Langkah Cara Belajar Efektif
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Ikuti urutan ini agar hafalan melekat kuat dan siap menghadapi ujian jujur.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakCue('caraBelajar', true)}
                  className="btn-block bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3.5 py-2 flex items-center gap-1.5 self-start sm:self-auto"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Dengarkan {NAMA_PEMANDU}</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {SIX_STEPS.map((st) => (
                  <div
                    key={st.no}
                    className="p-3.5 border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60"
                  >
                    <div className="font-mono-num text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      LANGKAH {st.no}
                    </div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">
                      {st.title}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ================= SUBJECTS VIEW (PILIH DUNIA) ================= */}
        {view === 'subjects' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <button
                  type="button"
                  onClick={() => goToView('home')}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 mb-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Kembali ke Beranda</span>
                </button>
                <h1 className="font-pixel text-xl sm:text-2xl text-slate-900 dark:text-white">
                  Pilih Dunia Mata Pelajaran
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Semua 12 mata pelajaran SMP/MTs Kelas 7 Semester Genap siap dipelajari.
                </p>
              </div>
              <div className="text-xs font-mono-num font-semibold text-slate-700 dark:text-slate-300">
                Total Progres: {readSubBabs.length}/{stats.totalSubBab} Sub Bab dibaca · {totalStars} Bintang
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ALL_MAPEL.map((m) => {
                const tone = TONE_STYLES[m.blockTone];
                const prog = getMapelProgress(m);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => openMapel(m.id)}
                    className="block-card bg-white dark:bg-slate-900 text-left flex flex-col overflow-hidden hover:-translate-y-0.5 transition-transform focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <div className={`h-2.5 w-full ${tone.bg}`} />
                    <div className="p-4 flex-1 flex flex-col gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-11 h-11 shrink-0 ${tone.bg} text-white border-2 border-slate-900 dark:border-slate-600 flex items-center justify-center`}
                        >
                          <MapelIcon mapelId={m.id} className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className={`text-[11px] font-bold uppercase tracking-wider ${tone.text}`}>
                              {m.singkatan}
                            </span>
                            {m.opsional && (
                              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                Pilihan Sekolah
                              </span>
                            )}
                            {!m.verifikasi && (
                              <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                                Mulok · Cek Guru
                              </span>
                            )}
                          </div>
                          <h2 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                            {m.nama}
                          </h2>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                        {m.deskripsi}
                      </p>

                      <div className="mt-auto pt-2 space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-mono-num text-slate-600 dark:text-slate-400">
                          <span>
                            {m.babs.length} Bab · {prog.totalSub} Sub Bab
                          </span>
                          <span className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                            <Star className="w-3.5 h-3.5 fill-current" />
                            {prog.earnedStars}/{prog.maxStars}
                          </span>
                        </div>
                        <div className="xp-track h-2.5 w-full overflow-hidden">
                          <div
                            className={`h-full ${tone.top} transition-all`}
                            style={{ width: `${prog.pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= CHAPTERS VIEW (PILIH BAB) ================= */}
        {view === 'chapters' && (
          <div className="space-y-6">
            <div>
              <button
                type="button"
                onClick={() => goToView('subjects')}
                className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 mb-2"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Kembali ke 12 Mapel</span>
              </button>

              <div className="block-card bg-white dark:bg-slate-900 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-14 h-14 shrink-0 ${TONE_STYLES[currentMapel.blockTone].bg} text-white border-2 border-slate-900 dark:border-slate-600 flex items-center justify-center`}
                  >
                    <MapelIcon mapelId={currentMapel.id} className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {currentMapel.singkatan} · Semester Genap
                    </p>
                    <h1 className="font-pixel text-lg sm:text-2xl text-slate-900 dark:text-white mt-0.5">
                      {currentMapel.nama}
                    </h1>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                      Rujukan Utama: {currentMapel.bukuUtama}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openPrintWithPreset(currentMapel.id, currentMapel.babs[0].subBabs[0].id)}
                  className="btn-block bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold px-3.5 py-2.5 flex items-center gap-1.5 self-start sm:self-auto shrink-0"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak A4 Mapel</span>
                  {!teacherToken && <Lock className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {!currentMapel.verifikasi && (
              <div className="p-4 border-2 border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 text-xs sm:text-sm flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                <div>
                  <strong>Catatan Verifikasi Muatan Lokal:</strong> Urutan dan rincian wulangan
                  Bahasa Jawa Jawa Timur (<em>Kirtya Basa VII</em>) bertanda{' '}
                  <code>verifikasi: perlu cek guru</code>. Sesuaikan dengan buku cetak sekolah di
                  Kecamatan Porong.
                </div>
              </div>
            )}

            <div className="space-y-4">
              {currentMapel.babs.map((bab) => {
                const babStars = bab.subBabs.reduce(
                  (sum, s) => sum + (bestStarsBySubBab[s.id] ?? 0),
                  0
                );
                const babMaxStars = bab.subBabs.length * 3;
                return (
                  <div
                    key={bab.id}
                    className="block-card bg-white dark:bg-slate-900 p-5 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-700">
                      <div>
                        <span className="font-mono-num text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
                          {bab.label}
                        </span>
                        <h2 className="font-bold text-lg text-slate-900 dark:text-white">
                          {bab.judul}
                        </h2>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                          {bab.ringkas}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 font-mono-num text-sm font-bold text-amber-600 dark:text-amber-400 shrink-0">
                        <Star className="w-4 h-4 fill-current" />
                        <span>
                          {babStars}/{babMaxStars}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {bab.subBabs.map((sb) => {
                        const isRead = readSubBabs.includes(sb.id);
                        const stars = bestStarsBySubBab[sb.id] ?? 0;
                        return (
                          <div
                            key={sb.id}
                            className="p-4 border-2 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex flex-col justify-between gap-3"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 text-xs">
                                <span className="font-mono-num font-bold text-slate-500 dark:text-slate-400">
                                  Sub Bab {sb.subBabNo}
                                </span>
                                <div className="flex items-center gap-2">
                                  {isRead && (
                                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                      Dibaca
                                    </span>
                                  )}
                                  <span className="flex items-center gap-0.5 text-amber-500">
                                    {[1, 2, 3].map((n) => (
                                      <Star
                                        key={n}
                                        className={`w-3.5 h-3.5 ${
                                          n <= stars ? 'fill-current' : 'opacity-25'
                                        }`}
                                      />
                                    ))}
                                  </span>
                                </div>
                              </div>
                              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-1">
                                {sb.subBabJudul}
                              </h3>
                              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono-num">
                                20 PG · 10 Uraian (Skor 100) · {sb.halamanBuku}
                              </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => openBab(currentMapel.id, bab.id, sb.id, 'materi')}
                                className="btn-block bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3 py-1.5 flex items-center gap-1"
                              >
                                <BookOpen className="w-3.5 h-3.5" />
                                <span>Materi</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => openBab(currentMapel.id, bab.id, sb.id, 'uraian')}
                                className="btn-block bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-900 dark:text-white text-xs font-semibold px-3 py-1.5 flex items-center gap-1"
                              >
                                <PenTool className="w-3.5 h-3.5" />
                                <span>Uraian</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => launchExam(sb)}
                                className="btn-block bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-semibold px-3 py-1.5 flex items-center gap-1"
                              >
                                <ShieldCheck className="w-3.5 h-3.5" />
                                <span>Ujian PG</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= CHAPTER DETAIL VIEW (HALAMAN BAB) ================= */}
        {view === 'chapter-detail' && (
          <div className="space-y-5">
            {/* Breadcrumb & Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => goToView('chapters')}
                className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>
                  Kembali ke {currentMapel.singkatan} · {currentBab.label}
                </span>
              </button>
              <span className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
                {currentSubBab.halamanBuku}
              </span>
            </div>

            {/* Sub Bab Hotbar */}
            <div className="block-card bg-white dark:bg-slate-900 p-4 space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {currentMapel.nama} · {currentBab.label}: {currentBab.judul}
                </p>
                <h1 className="font-pixel text-lg sm:text-2xl text-slate-900 dark:text-white mt-1">
                  {currentSubBab.subBabNo}. {currentSubBab.subBabJudul}
                </h1>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih Sub Bab">
                {currentBab.subBabs.map((sb) => {
                  const active = sb.id === currentSubBab.id;
                  return (
                    <button
                      key={sb.id}
                      type="button"
                      onClick={() => selectSubBab(sb.id)}
                      className={`px-3 py-2 text-xs font-semibold border-2 transition-colors text-left ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900 dark:bg-emerald-600 dark:border-emerald-400'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      Sub Bab {sb.subBabNo}: {sb.subBabJudul}
                    </button>
                  );
                })}
              </div>

              {/* 4 Mode Actions */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-700 grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playClickSfx(settings.sfxEnabled);
                    setChapterTab('materi');
                  }}
                  className={`py-2.5 px-3 text-xs font-bold border-2 flex items-center justify-center gap-1.5 ${
                    chapterTab === 'materi'
                      ? 'bg-emerald-600 text-white border-slate-900 dark:border-emerald-400'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Materi</span>
                </button>
                <button
                  type="button"
                  onClick={() => launchExam(currentSubBab)}
                  className="py-2.5 px-3 text-xs font-bold border-2 bg-amber-500 hover:bg-amber-400 text-slate-950 border-slate-900 flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Ujian PG (20)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClickSfx(settings.sfxEnabled);
                    setChapterTab('uraian');
                    speakCue('uraian');
                  }}
                  className={`py-2.5 px-3 text-xs font-bold border-2 flex items-center justify-center gap-1.5 ${
                    chapterTab === 'uraian'
                      ? 'bg-emerald-600 text-white border-slate-900 dark:border-emerald-400'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <PenTool className="w-4 h-4" />
                  <span>Uraian (10)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openPrintWithPreset(currentMapel.id, currentSubBab.id, 'paket-hafalan')
                  }
                  className="py-2.5 px-3 text-xs font-bold border-2 bg-sky-600 hover:bg-sky-500 text-white border-slate-900 flex items-center justify-center gap-1.5"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak A4</span>
                  {!teacherToken && <Lock className="w-3 h-3" />}
                </button>
              </div>
            </div>

            {/* TAB 1: MATERI */}
            {chapterTab === 'materi' && (
              <article className={`space-y-5 max-w-4xl ${readingFontClass}`}>
                {currentSubBab.catatanVerifikasi && (
                  <div className="p-3.5 border-2 border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 text-xs flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                    <span>{currentSubBab.catatanVerifikasi}</span>
                  </div>
                )}

                {/* Read aloud button */}
                <div className="flex flex-wrap items-center justify-between gap-3 block-card bg-emerald-50 dark:bg-emerald-950/30 p-4">
                  <div className="text-sm font-semibold text-emerald-950 dark:text-emerald-100">
                    Butuh penjelasan suara santai? {NAMA_PEMANDU} siap membacakan rangkuman sub bab ini.
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(currentSubBab.naskahSuara, true)}
                    className="btn-block bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 flex items-center gap-1.5 shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Bacakan Materi ({NAMA_PEMANDU})</span>
                  </button>
                </div>

                {/* Pemantik */}
                {currentSubBab.pemantik.length > 0 && (
                  <section className="block-card bg-white dark:bg-slate-900 p-5">
                    <h2 className="font-pixel text-sm text-sky-700 dark:text-sky-400 mb-2">
                      Pertanyaan Pemantik
                    </h2>
                    <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-200">
                      {currentSubBab.pemantik.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Pengertian, Contoh, Penerapan */}
                <section className="block-card bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
                  <div>
                    <h2 className="font-pixel text-sm text-emerald-700 dark:text-emerald-400 mb-1.5">
                      Pengertian
                    </h2>
                    <p className="text-slate-800 dark:text-slate-100">{currentSubBab.pengertian}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-700">
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1.5">
                      Contoh Nyata
                    </h3>
                    <ol className="list-decimal pl-5 space-y-1.5 text-slate-700 dark:text-slate-200">
                      {currentSubBab.contoh.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-700">
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1.5">
                      Penerapan di Sekitar Kita (Porong & Sidoarjo)
                    </h3>
                    <p className="text-slate-700 dark:text-slate-200">{currentSubBab.penerapan}</p>
                  </div>
                </section>

                {/* Diagram / Ilustrasi */}
                {currentSubBab.gambar.length > 0 && (
                  <section className="space-y-4">
                    {currentSubBab.gambar.map((g, i) => (
                      <div key={i} className="block-card bg-white dark:bg-slate-900 p-4">
                        <EduDiagram meta={g} />
                      </div>
                    ))}
                  </section>
                )}

                {/* Penjelasan Terstruktur */}
                <section className="block-card bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
                  <h2 className="font-pixel text-sm text-slate-900 dark:text-white">
                    Penjelasan Materi
                  </h2>
                  {currentSubBab.penjelasan.map((sec, i) => (
                    <div
                      key={i}
                      className={i > 0 ? 'pt-4 border-t border-slate-200 dark:border-slate-700' : ''}
                    >
                      <h3 className="font-bold text-slate-900 dark:text-white mb-1.5">
                        {sec.subjudul}
                      </h3>
                      <p className="text-slate-700 dark:text-slate-200">{sec.paragraf}</p>
                      {sec.poin && sec.poin.length > 0 && (
                        <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-700 dark:text-slate-200">
                          {sec.poin.map((pt, j) => (
                            <li key={j}>{pt}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </section>

                {/* Rumus (Optional) */}
                {currentSubBab.rumus && (
                  <section className="block-card bg-slate-900 text-white p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Rumus Penting · {currentSubBab.rumus.judul}
                    </div>
                    <div className="font-mono-num text-lg sm:text-xl font-bold mt-2 p-3 bg-slate-800 border border-slate-600">
                      {currentSubBab.rumus.isi}
                    </div>
                    <p className="text-xs text-slate-300 mt-2">{currentSubBab.rumus.keterangan}</p>
                  </section>
                )}

                {/* Tabel Ringkas */}
                <section className="block-card bg-white dark:bg-slate-900 p-5 overflow-x-auto">
                  <h2 className="font-pixel text-sm text-slate-900 dark:text-white mb-3">
                    {currentSubBab.tabel.judul}
                  </h2>
                  <table className="w-full text-sm border-collapse border-2 border-slate-900 dark:border-slate-600">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800">
                        {currentSubBab.tabel.headers.map((h, i) => (
                          <th
                            key={i}
                            className="border border-slate-400 dark:border-slate-600 px-3 py-2 text-left font-bold text-slate-900 dark:text-white"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {currentSubBab.tabel.rows.map((row, ri) => (
                        <tr
                          key={ri}
                          className="odd:bg-white even:bg-slate-50 dark:odd:bg-slate-900 dark:even:bg-slate-800/40"
                        >
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-700 dark:text-slate-200 align-top"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>

                {/* Kotak HAFALKAN */}
                <section className="border-2 border-amber-600 bg-amber-50 dark:bg-amber-950/30 p-5 sm:p-6 shadow-[0_3px_0_#d97706]">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    <h2 className="font-pixel text-sm text-amber-900 dark:text-amber-200">
                      Kotak HAFALKAN (Wajib Dikuasai)
                    </h2>
                  </div>
                  <ol className="list-decimal pl-5 space-y-2 text-slate-900 dark:text-amber-50 font-medium">
                    {currentSubBab.hafalkan.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ol>
                </section>

                {/* Kosakata */}
                <section className="block-card bg-white dark:bg-slate-900 p-5 overflow-x-auto">
                  <h2 className="font-pixel text-sm text-slate-900 dark:text-white mb-3">
                    Kosakata Penting
                  </h2>
                  <table className="w-full text-sm border-collapse border-2 border-slate-300 dark:border-slate-700">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800">
                        <th className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-left font-bold">
                          Istilah
                        </th>
                        <th className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-left font-bold">
                          Arti
                        </th>
                        <th className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-left font-bold">
                          Contoh Kalimat
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentSubBab.kosakata.map((k, i) => (
                        <tr key={i}>
                          <td className="border border-slate-300 dark:border-slate-700 px-3 py-2 font-bold text-slate-900 dark:text-white">
                            {k.istilah}
                          </td>
                          <td className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-700 dark:text-slate-200">
                            {k.arti}
                          </td>
                          <td className="border border-slate-300 dark:border-slate-700 px-3 py-2 italic text-slate-600 dark:text-slate-300">
                            {k.contohKalimat}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>

                {/* Tahukah Kamu */}
                <section className="block-card bg-sky-50 dark:bg-sky-950/30 p-5">
                  <h2 className="font-pixel text-xs uppercase text-sky-800 dark:text-sky-300 mb-1.5">
                    Tahukah Kamu?
                  </h2>
                  <p className="text-slate-800 dark:text-slate-100 text-sm sm:text-base">
                    {currentSubBab.tahukahKamu}
                  </p>
                </section>

                {/* Rangkuman */}
                <section className="block-card bg-white dark:bg-slate-900 p-5">
                  <h2 className="font-pixel text-sm text-slate-900 dark:text-white mb-2">
                    Rangkuman Sub Bab
                  </h2>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-700 dark:text-slate-200">
                    {currentSubBab.rangkuman.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </section>

                {/* Sumber & Rujukan */}
                <section className="block-card bg-slate-50 dark:bg-slate-800/70 p-5 text-xs space-y-2 text-slate-600 dark:text-slate-300">
                  <h2 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    CP / ATP & Sumber Rujukan
                  </h2>
                  <div>
                    <strong>CP:</strong> {currentSubBab.cp.join(' ')}
                  </div>
                  <div>
                    <strong>ATP:</strong> {currentSubBab.atp.join(' · ')}
                  </div>
                  <ul className="list-disc pl-5 space-y-1 pt-1">
                    {currentSubBab.sumber.map((src, i) => (
                      <li key={i}>
                        {src.penulis ? `${src.penulis}. ` : ''}
                        <em>{src.judul}</em> ({src.penerbit}, {src.tahun}) — {src.halaman}.
                      </li>
                    ))}
                  </ul>
                  <div className="pt-1 font-mono-num text-slate-500 dark:text-slate-400">
                    {currentSubBab.modulPorong}
                  </div>
                </section>

                {/* Bottom Quick Actions */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setChapterTab('uraian');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      speakCue('uraian');
                    }}
                    className="btn-block bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-bold px-4 py-3 flex items-center gap-2"
                  >
                    <PenTool className="w-4 h-4" />
                    <span>Lanjut ke 10 Soal Uraian</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => launchExam(currentSubBab)}
                    className="btn-block bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-3 flex items-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Mulai Ujian Aman (20 PG)</span>
                  </button>
                </div>
              </article>
            )}

            {/* TAB 2: SOAL URAIAN (10 soal, total 100 pts; kunci HIDDEN unless teacherToken) */}
            {chapterTab === 'uraian' && (
              <section className="space-y-4 max-w-4xl">
                <div className="block-card bg-white dark:bg-slate-900 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-pixel text-sm sm:text-base text-slate-900 dark:text-white">
                      10 Soal Uraian & Latihan Tulis Ulang
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Total skor maksimal 100. Kerjakan di buku tulismu tanpa mengintip materi agar
                      hafalan melekat kuat.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    {!teacherToken ? (
                      <button
                        type="button"
                        onClick={() =>
                          requestTeacherAuth(
                            'Buka Kunci Uraian — Khusus Guru',
                            'Kunci jawaban dan pedoman penskoran hanya dapat dilihat oleh guru.'
                          )
                        }
                        className="btn-block bg-slate-900 text-white text-xs font-semibold px-3 py-2 flex items-center gap-1.5"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Buka Kunci (Guru)</span>
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1 px-2 py-1 border border-emerald-500">
                        <Unlock className="w-3.5 h-3.5" />
                        <span>Kunci Terbuka (Mode Guru)</span>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        openPrintWithPreset(currentMapel.id, currentSubBab.id, 'uraian')
                      }
                      className="btn-block bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold px-3 py-2 flex items-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Cetak Lembar Uraian</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {currentSubBab.uraian.map((u, idx) => (
                    <div
                      key={u.id}
                      className="block-card bg-white dark:bg-slate-900 p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono-num font-bold text-slate-900 dark:text-white">
                          Soal {idx + 1}
                          {u.tipeTulisUlang && (
                            <span className="ml-2 text-emerald-700 dark:text-emerald-400 font-sans font-semibold">
                              · Latihan Tulis Ulang
                            </span>
                          )}
                        </span>
                        <span className="font-mono-num font-bold text-slate-600 dark:text-slate-300">
                          Skor maks: {u.skor}
                        </span>
                      </div>
                      <p className={`text-slate-900 dark:text-slate-100 ${readingFontClass}`}>
                        {u.soal}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Indikator: {u.indikator} · Siapkan ±{u.baris} baris jawaban di buku tulis.
                      </p>

                      {teacherToken && (
                        <div className="mt-3 pt-3 border-t-2 border-dashed border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 text-xs space-y-1">
                          <div className="font-bold text-emerald-900 dark:text-emerald-200">
                            Kunci Jawaban (Guru):
                          </div>
                          <p className="text-slate-800 dark:text-slate-100">{u.kunci}</p>
                          <div className="text-slate-600 dark:text-slate-300 pt-1">
                            <strong>Pedoman Penskoran:</strong> {u.pedoman}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* ================= PROGRESS VIEW (DUNIA SAYA) ================= */}
        {view === 'progress' && (
          <div className="space-y-6">
            <div>
              <h1 className="font-pixel text-xl sm:text-2xl text-slate-900 dark:text-white">
                Dunia Saya · Progres Belajar
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Rekap lokal di perangkat ini. Kumpulkan XP dari membaca materi (+25 XP) dan bintang
                ujian (+50 XP/bintang).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="block-card bg-white dark:bg-slate-900 p-5">
                <div className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                  Total XP
                </div>
                <div className="font-mono-num text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                  {totalXP.toLocaleString('id-ID')}
                </div>
              </div>
              <div className="block-card bg-white dark:bg-slate-900 p-5">
                <div className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                  Bintang Diraih
                </div>
                <div className="font-mono-num text-3xl font-bold text-amber-500 mt-1 flex items-center gap-2">
                  <Star className="w-7 h-7 fill-current" />
                  <span>
                    {totalStars}/{maxPossibleStars}
                  </span>
                </div>
              </div>
              <div className="block-card bg-white dark:bg-slate-900 p-5">
                <div className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                  Sub Bab Dibaca
                </div>
                <div className="font-mono-num text-3xl font-bold text-sky-600 dark:text-sky-400 mt-1">
                  {readSubBabs.length}/{stats.totalSubBab}
                </div>
              </div>
            </div>

            <section className="block-card bg-white dark:bg-slate-900 p-5 space-y-3">
              <h2 className="font-pixel text-sm text-slate-900 dark:text-white">
                Progres per Mata Pelajaran
              </h2>
              <div className="space-y-3">
                {ALL_MAPEL.map((m) => {
                  const prog = getMapelProgress(m);
                  const tone = TONE_STYLES[m.blockTone];
                  return (
                    <div key={m.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <button
                          type="button"
                          onClick={() => openMapel(m.id)}
                          className="font-semibold text-slate-900 dark:text-white hover:underline text-left"
                        >
                          {m.nama}
                        </button>
                        <span className="font-mono-num text-xs text-slate-600 dark:text-slate-400">
                          {prog.readCount}/{prog.totalSub} dibaca · {prog.earnedStars}/{prog.maxStars}{' '}
                          bintang ({prog.pct}%)
                        </span>
                      </div>
                      <div className="xp-track h-2.5 w-full overflow-hidden">
                        <div
                          className={`h-full ${tone.top} transition-all`}
                          style={{ width: `${prog.pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="block-card bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-pixel text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  <span>Riwayat Ujian PG Terbaru</span>
                </h2>
                <span className="text-xs font-mono-num text-slate-500">
                  {results.length} sesi
                </span>
              </div>
              {results.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400 py-4">
                  Belum ada riwayat ujian. Pilih salah satu mata pelajaran dan coba Mode Ujian Aman!
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs sm:text-sm border-collapse border border-slate-300 dark:border-slate-700">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800">
                        <th className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-left">
                          Tanggal
                        </th>
                        <th className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-left">
                          Siswa
                        </th>
                        <th className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-left">
                          Materi
                        </th>
                        <th className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-center">
                          Nilai
                        </th>
                        <th className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-center">
                          Bintang
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.slice(0, 15).map((r) => (
                        <tr key={r.id}>
                          <td className="border border-slate-300 dark:border-slate-700 px-3 py-2 font-mono-num whitespace-nowrap">
                            {new Date(r.finishedAt).toLocaleDateString('id-ID')}
                          </td>
                          <td className="border border-slate-300 dark:border-slate-700 px-3 py-2">
                            {r.studentName} ({r.studentClass})
                          </td>
                          <td className="border border-slate-300 dark:border-slate-700 px-3 py-2">
                            {r.mapelNama} · {r.subBabJudul}
                          </td>
                          <td className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-center font-mono-num font-bold">
                            {r.score}
                          </td>
                          <td className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-center text-amber-500 font-mono-num">
                            {'★'.repeat(r.stars)}
                            {'☆'.repeat(3 - r.stars)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}

        {/* ================= PRINT CENTER (TEACHER LOCKED) ================= */}
        {view === 'print' && (
          <PrintCenter
            key={`${printPreset.mapelId ?? 'all'}-${printPreset.subBabId ?? 'first'}-${printPreset.type ?? 'paket-hafalan'}`}
            teacherToken={teacherToken}
            initialMapelId={printPreset.mapelId}
            initialSubBabId={printPreset.subBabId}
            initialType={printPreset.type}
            onRequestTeacherAuth={() =>
              requestTeacherAuth(
                'Pusat Cetak A4 — Khusus Guru',
                'Masukkan sandi rahasia guru untuk mengakses pusat cetak A4.'
              )
            }
          />
        )}

        {/* ================= TEACHER PANEL (TEACHER LOCKED) ================= */}
        {view === 'teacher' && (
          <TeacherPanel
            teacherToken={teacherToken}
            results={results}
            settings={settings}
            onUpdateSettings={updateSettings}
            onClearResults={() => setResults([])}
            onRequestAuth={() =>
              requestTeacherAuth(
                'Ruang Guru — Terkunci',
                'Masukkan sandi rahasia guru untuk membuka laporan ujian dan pengaturan lockdown.'
              )
            }
            onLogout={handleTeacherLogout}
            onGoToPrint={() => openPrintWithPreset()}
          />
        )}

        {/* ================= SETTINGS VIEW ================= */}
        {view === 'settings' && (
          <div className="max-w-2xl space-y-5">
            <div>
              <h1 className="font-pixel text-xl sm:text-2xl text-slate-900 dark:text-white">
                Pengaturan Tampilan & Suara
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Pengaturan ukuran huruf hanya berlaku di layar. Cetak A4 selalu baku Times New Roman
                11 pt.
              </p>
            </div>

            <div className="block-card bg-white dark:bg-slate-900 p-5 space-y-5">
              {/* Theme */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">Tema Layar</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Pilih tampilan terang (siang) atau gelap (nyaman malam).
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => updateSettings({ ...settings, theme: 'light' })}
                    className={`px-3 py-2 text-xs font-bold border-2 flex items-center gap-1.5 ${
                      settings.theme === 'light'
                        ? 'bg-emerald-600 text-white border-slate-900'
                        : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    <Sun className="w-4 h-4" />
                    <span>Terang</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => updateSettings({ ...settings, theme: 'dark' })}
                    className={`px-3 py-2 text-xs font-bold border-2 flex items-center gap-1.5 ${
                      settings.theme === 'dark'
                        ? 'bg-emerald-600 text-white border-slate-900'
                        : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    <Moon className="w-4 h-4" />
                    <span>Gelap</span>
                  </button>
                </div>
              </div>

              {/* Font size */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    Ukuran Huruf Bacaan
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Memudahkan membaca materi di HP maupun laptop.
                  </div>
                </div>
                <div className="flex gap-2">
                  {(
                    [
                      { id: 'normal', label: 'Normal' },
                      { id: 'large', label: 'Besar' },
                      { id: 'xlarge', label: 'Ekstra' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateSettings({ ...settings, fontSize: opt.id })}
                      className={`px-3 py-2 text-xs font-bold border-2 ${
                        settings.fontSize === opt.id
                          ? 'bg-emerald-600 text-white border-slate-900'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Voice guide */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    Suara Pemandu ({NAMA_PEMANDU})
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Otomatis membisukan diri saat mencetak atau di tengah ujian.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = !settings.voiceEnabled;
                    if (!nextVal) handleStopVoice();
                    updateSettings({ ...settings, voiceEnabled: nextVal });
                  }}
                  className={`px-4 py-2 text-xs font-bold border-2 ${
                    settings.voiceEnabled
                      ? 'bg-emerald-600 text-white border-slate-900'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-400'
                  }`}
                >
                  {settings.voiceEnabled ? 'Aktif' : 'Nonaktif'}
                </button>
              </div>

              {/* Voice speed */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    Kecepatan Suara
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Pilih pelan untuk membantu menghafal kosakata.
                  </div>
                </div>
                <div className="flex gap-2">
                  {(
                    [
                      { id: 'normal', label: 'Normal' },
                      { id: 'slow', label: 'Pelan' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateSettings({ ...settings, voiceRate: opt.id })}
                      className={`px-3 py-2 text-xs font-bold border-2 ${
                        settings.voiceRate === opt.id
                          ? 'bg-emerald-600 text-white border-slate-900'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* SFX */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    Efek Suara Tombol (SFX)
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Bunyi klik blok halus dan notifikasi penyelesaian.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => updateSettings({ ...settings, sfxEnabled: !settings.sfxEnabled })}
                  className={`px-4 py-2 text-xs font-bold border-2 ${
                    settings.sfxEnabled
                      ? 'bg-emerald-600 text-white border-slate-900'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-400'
                  }`}
                >
                  {settings.sfxEnabled ? 'Aktif' : 'Nonaktif'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= ABOUT VIEW ================= */}
        {view === 'about' && (
          <AboutView onSpeakCaraBelajar={() => speakCue('caraBelajar', true)} />
        )}
      </main>

      {/* FOOTER */}
      <footer className="no-print border-t-2 border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 py-5 px-4 text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <img src={LOGO_PATH} alt={APP_BRAND_ORG} className="w-6 h-6 object-contain" />
            <span>
              <strong className="text-slate-900 dark:text-white">{APP_BRAND_ORG}</strong> ·{' '}
              {APP_REGION}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => goToView('settings')}
              className="hover:text-slate-900 dark:hover:text-white font-medium"
            >
              Pengaturan
            </button>
            <button
              type="button"
              onClick={() => goToView('about')}
              className="hover:text-slate-900 dark:hover:text-white font-medium"
            >
              Tentang & Sumber
            </button>
          </div>
        </div>
      </footer>

      {/* BOTTOM VOICE GUIDE SUBTITLE BAR */}
      <VoiceGuideBar
        subtitle={subtitle}
        isSpeaking={isSpeaking}
        voiceEnabled={settings.voiceEnabled}
        voiceRate={settings.voiceRate}
        hidden={Boolean(activeExamSubBab)}
        onReplay={handleReplayVoice}
        onStop={handleStopVoice}
        onToggleVoice={() => {
          const nextVal = !settings.voiceEnabled;
          if (!nextVal) handleStopVoice();
          updateSettings({ ...settings, voiceEnabled: nextVal });
        }}
        onToggleRate={() =>
          updateSettings({
            ...settings,
            voiceRate: settings.voiceRate === 'normal' ? 'slow' : 'normal',
          })
        }
      />

      {/* TEACHER AUTH MODAL (ZERO PASSWORD HINTS) */}
      <TeacherAuthModal
        open={authModalOpen}
        title={authModalTitle}
        description={authModalDesc}
        onClose={() => {
          setAuthModalOpen(false);
          setPendingAfterAuth(null);
        }}
        onSuccess={handleTeacherAuthSuccess}
      />
    </div>
  );
}
