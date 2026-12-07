import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  Maximize2,
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Star,
  RotateCcw,
  ArrowLeft,
  Brain,
  BellOff,
  AlertTriangle,
  Shuffle,
} from 'lucide-react';
import type {
  ActiveExamLockState,
  AIProctorReport,
  AppSettings,
  ChoiceKey,
  ExamSessionRecord,
  SubBabData,
  ViolationEvent,
} from '../types/curriculum';
import {
  computeStars,
  loadStudentProfile,
  saveActiveExam,
  saveStudentProfile,
} from '../utils/storage';
import { playAlertSfx, playClickSfx, playSuccessSfx } from '../utils/audio';

interface SecureExamModeProps {
  subBab: SubBabData;
  settings: AppSettings;
  resumedState?: ActiveExamLockState | null;
  onSpeakCue: (cueId: string) => void;
  onExamFinished: (record: ExamSessionRecord) => void;
  onExit: () => void;
}

function seededShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = (seed || 1) >>> 0;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = Math.floor((s / 4294967296) * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createOrderAndOptions(subBab: SubBabData, seed: number) {
  const questionOrder = seededShuffle(
    subBab.pilgan.map((q) => q.id),
    seed
  );
  const optionOrders: Record<string, ChoiceKey[]> = {};
  subBab.pilgan.forEach((q, idx) => {
    optionOrders[q.id] = seededShuffle<ChoiceKey>(['A', 'B', 'C', 'D'], seed + idx * 31 + 7);
  });
  return { questionOrder, optionOrders };
}

function formatTimer(sec: number): string {
  const clamped = Math.max(0, sec);
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function SecureExamMode({
  subBab,
  settings,
  resumedState,
  onSpeakCue,
  onExamFinished,
  onExit,
}: SecureExamModeProps) {
  const savedProfile = useMemo(() => loadStudentProfile(), []);
  const [studentName, setStudentName] = useState(resumedState?.studentName || savedProfile.name);
  const [studentClass, setStudentClass] = useState(
    resumedState?.studentClass || savedProfile.studentClass || settings.defaultClass
  );
  const [rulesAccepted, setRulesAccepted] = useState(false);

  const [examState, setExamState] = useState<ActiveExamLockState | null>(() => {
    if (resumedState && resumedState.subBabId === subBab.id) {
      // Reloading during an active exam counts as a violation and triggers lock if strict
      const reloadEvent: ViolationEvent = {
        id: `v-${Date.now()}`,
        time: new Date().toLocaleTimeString('id-ID'),
        type: 'page-reload',
        detail: 'Halaman dimuat ulang / dibuka kembali saat ujian berlangsung',
      };
      const updated: ActiveExamLockState = {
        ...resumedState,
        violations: [...resumedState.violations, reloadEvent],
        locked: true,
        lockReason: 'Terdeteksi muat ulang halaman (refresh) saat ujian belum selesai.',
      };
      saveActiveExam(updated);
      return updated;
    }
    return null;
  });

  const [remainingSec, setRemainingSec] = useState<number>(() => {
    if (resumedState) {
      const elapsed = Math.floor((Date.now() - resumedState.startedAtMs) / 1000);
      return Math.max(0, resumedState.durationSec - elapsed);
    }
    return settings.examDurationMin * 60;
  });

  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [warningBanner, setWarningBanner] = useState<string>('');
  const [finishedRecord, setFinishedRecord] = useState<ExamSessionRecord | null>(null);
  const [finalAnswers, setFinalAnswers] = useState<Record<string, ChoiceKey>>({});
  const [aiStatus, setAiStatus] = useState<'idle' | 'analyzing' | 'done' | 'error'>('idle');
  const [aiErrorMsg, setAiErrorMsg] = useState('');
  const [liveAiReport, setLiveAiReport] = useState<AIProctorReport | null>(null);

  // Teacher unlock form state (never displays or stores password)
  const [unlockPass, setUnlockPass] = useState('');
  const [unlockError, setUnlockError] = useState('');
  const [unlockBusy, setUnlockBusy] = useState(false);
  const [teacherVerifiedForLock, setTeacherVerifiedForLock] = useState(false);

  const baselineSizeRef = useRef<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 1200,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  });
  const ignoreBlurUntilRef = useRef<number>(0);
  const wakeLockRef = useRef<{ release?: () => Promise<void> } | null>(null);
  const lastViolationMsRef = useRef<number>(0);

  // Play exam intro voice once on setup screen
  useEffect(() => {
    if (!examState && !finishedRecord) {
      onSpeakCue('examIntro');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const enterLockdownBrowserApis = useCallback(async () => {
    ignoreBlurUntilRef.current = Date.now() + 1800;
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Browser iframe or mobile Safari may block fullscreen silently
    }
    try {
      const nav = navigator as unknown as {
        wakeLock?: { request: (t: string) => Promise<{ release: () => Promise<void> }> };
        keyboard?: { lock?: (keys?: string[]) => Promise<void> };
      };
      if (nav.wakeLock?.request) {
        wakeLockRef.current = await nav.wakeLock.request('screen');
      }
      if (nav.keyboard?.lock) {
        await nav.keyboard.lock(['Escape', 'Tab']);
      }
    } catch {
      // Optional enhancement APIs
    }
    baselineSizeRef.current = { w: window.innerWidth, h: window.innerHeight };
  }, []);

  const releaseLockdownBrowserApis = useCallback(() => {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      wakeLockRef.current?.release?.().catch(() => {});
      const nav = navigator as unknown as { keyboard?: { unlock?: () => void } };
      nav.keyboard?.unlock?.();
    } catch {
      // ignore
    }
  }, []);

  const runAiProctorAnalysis = useCallback(
    async (state: ActiveExamLockState): Promise<AIProctorReport | undefined> => {
      setAiStatus('analyzing');
      setAiErrorMsg('');
      const elapsedSec = Math.max(1, Math.floor((Date.now() - state.startedAtMs) / 1000));
      const avgAnswerSec =
        state.answerTimesMs.length > 0
          ? state.answerTimesMs.reduce((a, b) => a + b, 0) / state.answerTimesMs.length / 1000
          : elapsedSec / Math.max(1, Object.keys(state.answers).length);

      try {
        const res = await fetch('/api/ai/proctor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subject: subBab.mapelNama,
            subBab: subBab.subBabJudul,
            elapsedSec,
            answeredCount: Object.keys(state.answers).length,
            totalQuestions: subBab.pilgan.length,
            avgAnswerSec,
            rapidClicks: state.rapidClicks,
            shortcutAttempts: state.shortcutAttempts,
            pasteAttempts: state.pasteAttempts,
            resizeEvents: state.resizeEvents,
            mouseLeaveCount: state.mouseLeaveCount,
            violations: state.violations.map((v) => ({ type: v.type, time: v.time })),
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setAiStatus('error');
          setAiErrorMsg(data.error || 'Analisis AI tidak tersedia saat ini.');
          return undefined;
        }
        const report = data as AIProctorReport;
        setLiveAiReport(report);
        setAiStatus('done');
        return report;
      } catch {
        setAiStatus('error');
        setAiErrorMsg('Koneksi ke server AI proctor gagal.');
        return undefined;
      }
    },
    [subBab.mapelNama, subBab.pilgan.length, subBab.subBabJudul]
  );

  const finalizeExam = useCallback(
    async (
      state: ActiveExamLockState,
      status: ExamSessionRecord['status']
    ) => {
      releaseLockdownBrowserApis();
      saveActiveExam(null);

      // Grade answers ONLY at submission time (keys never displayed during exam)
      let correct = 0;
      for (const q of subBab.pilgan) {
        if (state.answers[q.id] === q.kunci) {
          correct++;
        }
      }
      const total = subBab.pilgan.length;
      const score = Math.round((correct / total) * 100);
      const durationSec = Math.max(1, Math.floor((Date.now() - state.startedAtMs) / 1000));
      const avgAnswerSec =
        state.answerTimesMs.length > 0
          ? state.answerTimesMs.reduce((a, b) => a + b, 0) / state.answerTimesMs.length / 1000
          : durationSec / Math.max(1, Object.keys(state.answers).length);

      const suspiciousFlags: string[] = [];
      if (state.rapidClicks >= 4) suspiciousFlags.push(`Menjawab sangat cepat (${state.rapidClicks}× < 1,8 dtk)`);
      if (state.shortcutAttempts > 0) suspiciousFlags.push(`Percobaan pintasan terlarang (${state.shortcutAttempts}×)`);
      if (state.pasteAttempts > 0) suspiciousFlags.push(`Percobaan salin/tempel (${state.pasteAttempts}×)`);
      if (state.resizeEvents > 0) suspiciousFlags.push(`Perubahan ukuran layar / split-screen (${state.resizeEvents}×)`);
      if (state.violations.length > 0) suspiciousFlags.push(`Total pelanggaran fokus/layar: ${state.violations.length}`);

      const baseRecord: ExamSessionRecord = {
        id: state.sessionId,
        studentName: state.studentName,
        studentClass: state.studentClass,
        mapelId: subBab.mapelId,
        mapelNama: subBab.mapelNama,
        babLabel: subBab.babLabel,
        subBabId: subBab.id,
        subBabJudul: subBab.subBabJudul,
        startedAt: new Date(state.startedAtMs).toISOString(),
        finishedAt: new Date().toISOString(),
        durationSec,
        score,
        correct,
        total,
        stars: computeStars(score),
        status,
        violationCount: state.violations.length,
        violations: state.violations,
        reshuffleCount: Math.max(0, state.reshuffleSeed - 1),
        avgAnswerSec,
        suspiciousFlags,
      };

      setFinalAnswers({ ...state.answers });
      setExamState(null);
      setConfirmSubmitOpen(false);
      setFinishedRecord(baseRecord);

      playSuccessSfx(settings.sfxEnabled);
      if (score >= 85) onSpeakCue('resultHigh');
      else if (score >= 65) onSpeakCue('resultMid');
      else onSpeakCue('resultLow');

      // Run real-time Gemini AI proctor summary in background and persist
      const aiReport = await runAiProctorAnalysis(state);
      const enriched: ExamSessionRecord = aiReport ? { ...baseRecord, aiReport } : baseRecord;
      setFinishedRecord(enriched);
      onExamFinished(enriched);
    },
    [onExamFinished, onSpeakCue, releaseLockdownBrowserApis, runAiProctorAnalysis, settings.sfxEnabled, subBab]
  );

  const registerViolation = useCallback(
    (type: ViolationEvent['type'], detail: string, forceLock = false) => {
      const now = Date.now();
      // Debounce duplicate blur + visibility events firing within 900ms
      if (now - lastViolationMsRef.current < 900) return;
      if (now < ignoreBlurUntilRef.current && (type === 'window-blur' || type === 'split-screen')) {
        return;
      }
      lastViolationMsRef.current = now;

      setExamState((prev) => {
        if (!prev || prev.locked) return prev;
        const ev: ViolationEvent = {
          id: `v-${now}`,
          time: new Date().toLocaleTimeString('id-ID'),
          type,
          detail,
        };
        const nextViolations = [...prev.violations, ev];
        const shouldLock =
          forceLock ||
          settings.strictModeImmediateLock ||
          nextViolations.length >= settings.maxViolationsBeforeSubmit;

        const next: ActiveExamLockState = {
          ...prev,
          violations: nextViolations,
          shortcutAttempts: type === 'shortcut-blocked' ? prev.shortcutAttempts + 1 : prev.shortcutAttempts,
          pasteAttempts: type === 'copy-attempt' ? prev.pasteAttempts + 1 : prev.pasteAttempts,
          resizeEvents: type === 'split-screen' ? prev.resizeEvents + 1 : prev.resizeEvents,
          locked: shouldLock,
          lockReason: shouldLock
            ? `${detail}. Perangkat dikunci otomatis & soal akan diacak ulang untuk pengerjaan selanjutnya.`
            : prev.lockReason,
        };
        saveActiveExam(next);

        if (shouldLock) {
          playAlertSfx(settings.sfxEnabled);
          onSpeakCue('violation');
          setTeacherVerifiedForLock(false);
          // Trigger AI telemetry analysis on lock event
          runAiProctorAnalysis(next).catch(() => {});
        } else {
          playAlertSfx(settings.sfxEnabled);
          setWarningBanner(
            `Peringatan ${nextViolations.length}/${settings.maxViolationsBeforeSubmit}: ${detail}`
          );
        }
        return next;
      });
    },
    [onSpeakCue, runAiProctorAnalysis, settings.maxViolationsBeforeSubmit, settings.sfxEnabled, settings.strictModeImmediateLock]
  );

  // Countdown timer
  useEffect(() => {
    if (!examState) return;
    const id = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - examState.startedAtMs) / 1000);
      const left = Math.max(0, examState.durationSec - elapsed);
      setRemainingSec(left);
      if (left <= 0 && !examState.locked) {
        finalizeExam(examState, 'selesai');
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [examState, finalizeExam]);

  // Strict browser lockdown event listeners
  useEffect(() => {
    if (!examState) return;

    // History trap: block Back button
    window.history.pushState({ examLock: true }, '', window.location.href);
    const onPopState = () => {
      window.history.pushState({ examLock: true }, '', window.location.href);
      registerViolation('back-attempt', 'Percobaan menekan tombol Kembali (Back) saat ujian');
    };

    const onVisibility = () => {
      if (document.hidden) {
        registerViolation('tab-switch', 'Terdeteksi berpindah tab, meminimalkan layar, atau membuka aplikasi lain', true);
      }
    };

    const onBlur = () => {
      registerViolation('window-blur', 'Fokus layar ujian hilang (potensi notifikasi / jendela mengambang / aplikasi lain)', true);
    };

    const onFullscreenChange = () => {
      if (!document.fullscreenElement && Date.now() > ignoreBlurUntilRef.current) {
        registerViolation('exit-fullscreen', 'Siswa keluar dari mode layar penuh (Fullscreen)', true);
      }
    };

    const onResize = () => {
      const bw = baselineSizeRef.current.w;
      const bh = baselineSizeRef.current.h;
      const wDrop = bw > 0 && (bw - window.innerWidth) / bw > 0.22;
      const hDrop = bh > 0 && (bh - window.innerHeight) / bh > 0.28;
      if (wDrop || hDrop) {
        registerViolation('split-screen', 'Ukuran layar menyusut drastis (indikasi split-screen / jendela mengambang)', true);
      }
    };

    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };

    const onContext = (e: MouseEvent) => {
      e.preventDefault();
    };

    const onClipboard = (e: ClipboardEvent) => {
      e.preventDefault();
      registerViolation('copy-attempt', `Percobaan ${e.type} (salin/potong/tempel) diblokir`);
    };

    const onDragStart = (e: DragEvent) => e.preventDefault();

    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 || e.clientX <= 0 || e.clientX >= window.innerWidth) {
        setExamState((prev) => {
          if (!prev || prev.locked) return prev;
          const next = { ...prev, mouseLeaveCount: prev.mouseLeaveCount + 1 };
          saveActiveExam(next);
          return next;
        });
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      if (e.key === 'PrintScreen') {
        e.preventDefault();
        registerViolation('print-screen', 'Percobaan tangkapan layar (PrintScreen) terdeteksi', true);
        return;
      }
      if (
        e.key === 'F12' ||
        e.key === 'F5' ||
        (ctrl && ['c', 'v', 'x', 'a', 'p', 's', 'u', 'f', 'r', 'i', 'j'].includes(k)) ||
        (ctrl && e.shiftKey && ['i', 'j', 'c', 'k'].includes(k))
      ) {
        e.preventDefault();
        e.stopPropagation();
        registerViolation('shortcut-blocked', `Pintasan keyboard terlarang (${e.key}) diblokir`);
      }
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('resize', onResize);
    window.addEventListener('beforeunload', onBeforeUnload);
    document.addEventListener('contextmenu', onContext);
    document.addEventListener('copy', onClipboard);
    document.addEventListener('cut', onClipboard);
    document.addEventListener('paste', onClipboard);
    document.addEventListener('dragstart', onDragStart);
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('keydown', onKeyDown, true);

    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('beforeunload', onBeforeUnload);
      document.removeEventListener('contextmenu', onContext);
      document.removeEventListener('copy', onClipboard);
      document.removeEventListener('cut', onClipboard);
      document.removeEventListener('paste', onClipboard);
      document.removeEventListener('dragstart', onDragStart);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [examState, registerViolation]);

  async function handleStartExam(e: FormEvent) {
    e.preventDefault();
    const cleanName = studentName.trim();
    const cleanClass = studentClass.trim() || settings.defaultClass;
    if (cleanName.length < 2) return;

    saveStudentProfile(cleanName, cleanClass);
    await enterLockdownBrowserApis();

    const seed = Date.now() % 100000;
    const { questionOrder, optionOrders } = createOrderAndOptions(subBab, seed);
    const now = Date.now();
    const initial: ActiveExamLockState = {
      sessionId: `EX-${now.toString(36).toUpperCase()}`,
      studentName: cleanName,
      studentClass: cleanClass,
      mapelId: subBab.mapelId,
      subBabId: subBab.id,
      startedAtMs: now,
      durationSec: settings.examDurationMin * 60,
      currentIndex: 0,
      questionOrder,
      optionOrders,
      answers: {},
      answerTimesMs: [],
      lastActionMs: now,
      violations: [],
      locked: false,
      lockReason: '',
      reshuffleSeed: 1,
      rapidClicks: 0,
      shortcutAttempts: 0,
      pasteAttempts: 0,
      resizeEvents: 0,
      mouseLeaveCount: 0,
    };
    saveActiveExam(initial);
    setExamState(initial);
    setRemainingSec(initial.durationSec);
    setFinishedRecord(null);
    setLiveAiReport(null);
    setWarningBanner('');
    playClickSfx(settings.sfxEnabled);
  }

  function handleSelectAnswer(questionId: string, originalChoice: ChoiceKey) {
    setExamState((prev) => {
      if (!prev || prev.locked) return prev;
      const now = Date.now();
      const delta = now - prev.lastActionMs;
      const isRapid = delta < 1800 && Object.keys(prev.answers).length > 0;
      const next: ActiveExamLockState = {
        ...prev,
        answers: { ...prev.answers, [questionId]: originalChoice },
        answerTimesMs: [...prev.answerTimesMs, Math.min(delta, 180_000)],
        lastActionMs: now,
        rapidClicks: isRapid ? prev.rapidClicks + 1 : prev.rapidClicks,
      };
      saveActiveExam(next);
      return next;
    });
    playClickSfx(settings.sfxEnabled);
  }

  async function handleVerifyTeacherUnlock(e: FormEvent) {
    e.preventDefault();
    if (!unlockPass.trim()) {
      setUnlockError('Masukkan sandi rahasia guru.');
      return;
    }
    setUnlockBusy(true);
    setUnlockError('');
    try {
      const res = await fetch('/api/auth/teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: unlockPass }),
      });
      const data = await res.json();
      if (!res.ok || !data.authenticated) {
        setUnlockError(data.error || 'Sandi guru tidak sesuai.');
        setUnlockPass('');
        return;
      }
      setUnlockPass('');
      setTeacherVerifiedForLock(true);
    } catch {
      setUnlockError('Gagal menghubungi server verifikasi.');
    } finally {
      setUnlockBusy(false);
    }
  }

  async function handleTeacherResumeReshuffled(clearAnswers: boolean) {
    if (!examState) return;
    await enterLockdownBrowserApis();
    const nextSeed = examState.reshuffleSeed + 1;
    const { questionOrder, optionOrders } = createOrderAndOptions(
      subBab,
      Date.now() + nextSeed * 97
    );
    const resumed: ActiveExamLockState = {
      ...examState,
      locked: false,
      lockReason: '',
      reshuffleSeed: nextSeed,
      questionOrder,
      optionOrders,
      currentIndex: 0,
      answers: clearAnswers ? {} : examState.answers,
      lastActionMs: Date.now(),
    };
    saveActiveExam(resumed);
    setExamState(resumed);
    setTeacherVerifiedForLock(false);
    setWarningBanner(
      clearAnswers
        ? 'Kunci dibuka guru. Seluruh soal & pilihan telah DIACAK ULANG dari awal.'
        : 'Kunci dibuka guru. Urutan soal & pilihan telah DIACAK ULANG otomatis.'
    );
  }

  // ------------------------------------------------------------------
  // 1. PRE-EXAM LOCKDOWN SETUP SCREEN
  // ------------------------------------------------------------------
  if (!examState && !finishedRecord) {
    return (
      <div className="max-w-3xl mx-auto py-4">
        <button
          type="button"
          onClick={onExit}
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke halaman bab
        </button>

        <div className="bg-white dark:bg-slate-900 block-card rounded-xl overflow-hidden">
          <div className="px-6 py-5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-pixel text-base sm:text-lg leading-tight">
                  Mode Ujian Aman Terkunci
                </h1>
                <p className="text-xs text-slate-300 mt-0.5">
                  {subBab.mapelNama} · {subBab.babLabel} · {subBab.subBabJudul}
                </p>
              </div>
            </div>
            <div className="text-right text-xs font-mono-num text-slate-300">
              <div>20 Soal PG</div>
              <div>Durasi {settings.examDurationMin} menit</div>
            </div>
          </div>

          <form onSubmit={handleStartExam} className="p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="exam-student-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Nama Lengkap Siswa
                </label>
                <input
                  id="exam-student-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Contoh: Ahmad Pratama"
                  className="w-full px-3.5 py-2.5 rounded-lg border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label htmlFor="exam-student-class" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Kelas
                </label>
                <input
                  id="exam-student-class"
                  type="text"
                  required
                  maxLength={20}
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  placeholder="Contoh: VII-A"
                  className="w-full px-3.5 py-2.5 rounded-lg border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2.5">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                Aturan Ketat Lockdown &amp; Deteksi AI
              </h2>
              <ul className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1.5 list-disc pl-5">
                <li>
                  <strong>Layar penuh (Fullscreen) wajib aktif</strong> dan tidak boleh keluar hingga ujian selesai.
                </li>
                <li>
                  <strong>Notifikasi &amp; aplikasi lain:</strong> Aktifkan mode <em>Jangan Ganggu (Do Not Disturb)</em> di HP/laptop sebelum mulai. Notifikasi dalam aplikasi otomatis dinonaktifkan.
                </li>
                <li>
                  <strong>Deteksi kecurangan real-time berbasis AI:</strong> Sistem memantau perpindahan tab, split-screen, pintasan keyboard (Ctrl+C/V/F12/PrintScreen), tombol Back, refresh, dan kecepatan menjawab.
                </li>
                <li>
                  <strong>Kunci otomatis &amp; acak ulang soal:</strong> Jika terjadi pelanggaran, akses perangkat pada aplikasi <strong>langsung dikunci otomatis</strong> dan soal akan <strong>diacak ulang</strong> untuk pengerjaan selanjutnya. Hanya guru yang dapat membuka kunci.
                </li>
                <li>
                  <strong>Kejujuran:</strong> Kunci jawaban tidak dimuat di halaman selama ujian. Nama siswa dan waktu tampil sebagai watermark layar.
                </li>
              </ul>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200 dark:border-slate-700">
                Catatan transparan: Untuk penguncian tombol Home/notifikasi tingkat sistem operasi HP, aktifkan juga <em>Screen Pinning</em> (Android) atau <em>Guided Access</em> (iPhone/iPad).
              </p>
            </div>

            <label className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={rulesAccepted}
                onChange={(e) => setRulesAccepted(e.target.checked)}
                className="mt-1 w-4 h-4 accent-emerald-600"
              />
              <span>
                Saya berjanji mengerjakan ujian ini secara jujur, mandiri, tanpa membuka tab lain, buku, maupun bantuan AI, dan menyetujui pemantauan aktivitas layar ujian.
              </span>
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <BellOff className="w-4 h-4" />
                <span>
                  Mode penguncian: <strong>{settings.strictModeImmediateLock ? 'Kunci Otomatis Instan (Pelanggaran 1)' : `Bertingkat (Maks ${settings.maxViolationsBeforeSubmit} pelanggaran)`}</strong>
                </span>
              </div>
              <button
                type="submit"
                disabled={!rulesAccepted || studentName.trim().length < 2}
                className="btn-block px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
                Saya Siap &amp; Mulai Ujian Aman
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // 2. RESULT SCREEN (Discussion unlocked AFTER submission)
  // ------------------------------------------------------------------
  if (finishedRecord) {
    return (
      <div className="max-w-4xl mx-auto py-4 space-y-6">
        <div className="bg-white dark:bg-slate-900 block-card rounded-xl p-6 sm:p-8 text-center">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {finishedRecord.mapelNama} · {finishedRecord.babLabel} · {finishedRecord.subBabJudul}
          </p>
          <h1 className="font-pixel text-2xl sm:text-3xl text-slate-900 dark:text-white mb-4">
            {finishedRecord.status === 'selesai' ? 'Ujian Selesai!' : 'Ujian Dihentikan'}
          </h1>

          <div className="flex items-center justify-center gap-2 mb-4">
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-10 h-10 ${
                  n <= finishedRecord.stars
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-slate-300 dark:text-slate-700'
                }`}
              />
            ))}
          </div>

          <div className="font-mono-num text-5xl sm:text-6xl font-extrabold text-emerald-700 dark:text-emerald-400 mb-2">
            {finishedRecord.score}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
            {finishedRecord.studentName} ({finishedRecord.studentClass}) · Benar{' '}
            <strong className="font-mono-num">{finishedRecord.correct}/{finishedRecord.total}</strong> · Waktu{' '}
            <span className="font-mono-num">{formatTimer(finishedRecord.durationSec)}</span> · XP{' '}
            <strong className="font-mono-num text-emerald-700 dark:text-emerald-400">+{finishedRecord.correct * 10}</strong>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left mb-6">
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-xs text-slate-500 dark:text-slate-400">Status Integritas</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                {finishedRecord.violationCount === 0
                  ? 'Bersih (0 pelanggaran)'
                  : `${finishedRecord.violationCount} pelanggaran tercatat`}
              </div>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-xs text-slate-500 dark:text-slate-400">Acak Ulang Soal</div>
              <div className="text-sm font-bold font-mono-num text-slate-900 dark:text-white mt-0.5">
                {finishedRecord.reshuffleCount}×
              </div>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-xs text-slate-500 dark:text-slate-400">Analisis AI Proctor</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-emerald-600" />
                {aiStatus === 'analyzing' && 'Menganalisis...'}
                {aiStatus === 'done' && finishedRecord.aiReport
                  ? `Risiko ${finishedRecord.aiReport.riskLevel} (${finishedRecord.aiReport.integrityScore}/100)`
                  : null}
                {aiStatus === 'error' && 'Lokal saja'}
              </div>
            </div>
          </div>

          {finishedRecord.aiReport && (
            <div className="text-left p-4 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 mb-6 text-xs sm:text-sm">
              <div className="font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Ringkasan Pengawas Integritas AI ({finishedRecord.aiReport.model})
              </div>
              <p className="text-slate-700 dark:text-slate-300">{finishedRecord.aiReport.summary}</p>
              <p className="text-slate-500 dark:text-slate-400 mt-1">
                Saran guru: {finishedRecord.aiReport.recommendedAction}
              </p>
            </div>
          )}

          {aiStatus === 'error' && aiErrorMsg && (
            <p className="text-xs text-amber-700 dark:text-amber-300 mb-4">{aiErrorMsg}</p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setFinishedRecord(null);
                setRulesAccepted(false);
              }}
              className="btn-block px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Ulangi (Acak Ulang Soal)
            </button>
            <button
              type="button"
              onClick={onExit}
              className="px-5 py-2.5 rounded-xl border-2 border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-sm cursor-pointer"
            >
              Kembali ke Materi Bab
            </button>
          </div>
        </div>

        {/* Pembahasan 20 soal — dibuka setelah ujian dikumpulkan */}
        <div className="bg-white dark:bg-slate-900 block-card rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Pembahasan 20 Soal Pilihan Ganda
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {subBab.pilgan.map((q, idx) => {
              const chosen = finalAnswers[q.id];
              const isCorrect = chosen === q.kunci;
              return (
                <div key={q.id} className="py-4 space-y-2">
                  <div className="flex items-start gap-2.5">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 text-sm">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {idx + 1}. {q.soal}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Jawabanmu:{' '}
                        <strong className={isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                          {chosen ? `${chosen}. ${q.pilihan[chosen]}` : 'Tidak dijawab'}
                        </strong>
                        {!isCorrect && (
                          <>
                            {' '}· Kunci:{' '}
                            <strong className="text-emerald-700 dark:text-emerald-400">
                              {q.kunci}. {q.pilihan[q.kunci]}
                            </strong>
                          </>
                        )}
                      </p>
                      <p className="text-xs text-slate-700 dark:text-slate-300 mt-1.5 bg-slate-50 dark:bg-slate-800/70 p-2.5 rounded">
                        <strong>Pembahasan:</strong> {q.pembahasan}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // 3. ACTIVE LOCKED EXAM INTERFACE (Full viewport overlay)
  // ------------------------------------------------------------------
  const currentQId = examState!.questionOrder[examState!.currentIndex];
  const currentQ = subBab.pilgan.find((q) => q.id === currentQId) ?? subBab.pilgan[0];
  const optOrder = examState!.optionOrders[currentQ.id] ?? (['A', 'B', 'C', 'D'] as ChoiceKey[]);
  const answeredCount = Object.keys(examState!.answers).length;
  const displayLabels: ChoiceKey[] = ['A', 'B', 'C', 'D'];

  return (
    <div className="exam-locked-surface fixed inset-0 z-[100] bg-slate-100 dark:bg-slate-950 flex flex-col overflow-hidden">
      {/* Subtle diagonal anti-screenshot watermark containing student identity */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden opacity-[0.045] dark:opacity-[0.06] select-none flex flex-wrap gap-16 p-8 -rotate-12 scale-125"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="font-mono-num text-sm font-bold text-slate-900 dark:text-white whitespace-nowrap">
            {examState!.studentName} · {examState!.studentClass} · {examState!.sessionId}
          </span>
        ))}
      </div>

      {/* Top Lockdown Bar */}
      <header className="relative z-20 bg-slate-900 text-white px-4 sm:px-6 py-3 flex items-center justify-between gap-4 border-b-2 border-emerald-600">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">LOCKDOWN AKTIF · {subBab.mapelNama}</span>
          </div>
          <div className="text-xs text-slate-300 truncate">
            {examState!.studentName} ({examState!.studentClass}) · {subBab.subBabJudul}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-300 font-mono-num">
            <Brain className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI Proctor</span>
            <span aria-hidden="true">·</span>
            <span>Pelanggaran: {examState!.violations.length}</span>
          </div>
          <div
            className={`px-3 py-1.5 rounded font-mono-num text-sm font-bold flex items-center gap-1.5 ${
              remainingSec < 300 ? 'bg-rose-600 text-white' : 'bg-slate-800 text-emerald-300'
            }`}
          >
            <Clock className="w-4 h-4" />
            {formatTimer(remainingSec)}
          </div>
          <button
            type="button"
            onClick={() => setConfirmSubmitOpen(true)}
            className="px-3.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
          >
            Selesai ({answeredCount}/{subBab.pilgan.length})
          </button>
        </div>
      </header>

      {warningBanner && !examState!.locked && (
        <div className="relative z-20 bg-amber-100 dark:bg-amber-950 border-b border-amber-400 px-4 py-2 text-xs sm:text-sm text-amber-900 dark:text-amber-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{warningBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setWarningBanner('')}
            className="text-xs underline font-semibold shrink-0"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Main Question Stage */}
      <main className="relative z-20 flex-1 overflow-y-auto p-4 sm:p-8">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-6 items-start">
          {/* Active single question card */}
          <div className="bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 rounded-xl p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono-num font-bold text-slate-900 dark:text-white">
                Soal {examState!.currentIndex + 1} dari {subBab.pilgan.length}
              </span>
              <span className="flex items-center gap-1.5">
                <Shuffle className="w-3.5 h-3.5" />
                Acak #{examState!.reshuffleSeed} · Tingkat: {currentQ.level}
              </span>
            </div>

            <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-white leading-relaxed">
              {currentQ.soal}
            </p>

            <div className="space-y-2.5">
              {optOrder.map((origKey, idx) => {
                const shownLetter = displayLabels[idx];
                const isSelected = examState!.answers[currentQ.id] === origKey;
                return (
                  <button
                    key={origKey}
                    type="button"
                    onClick={() => handleSelectAnswer(currentQ.id, origKey)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-lg border-2 flex items-start gap-3 transition-colors cursor-pointer min-h-[52px] ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-slate-900 dark:text-white'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded font-mono-num text-xs font-bold flex items-center justify-center shrink-0 border ${
                        isSelected
                          ? 'bg-emerald-600 border-emerald-700 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {shownLetter}
                    </span>
                    <span className="text-sm sm:text-base leading-snug pt-0.5">
                      {currentQ.pilihan[origKey]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                disabled={examState!.currentIndex === 0}
                onClick={() =>
                  setExamState((p) => {
                    if (!p) return p;
                    const n = { ...p, currentIndex: Math.max(0, p.currentIndex - 1) };
                    saveActiveExam(n);
                    return n;
                  })
                }
                className="px-4 py-2.5 rounded-lg border-2 border-slate-300 dark:border-slate-600 text-sm font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 flex items-center gap-1.5 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Sebelumnya
              </button>

              {examState!.currentIndex < subBab.pilgan.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setExamState((p) => {
                      if (!p) return p;
                      const n = {
                        ...p,
                        currentIndex: Math.min(subBab.pilgan.length - 1, p.currentIndex + 1),
                      };
                      saveActiveExam(n);
                      return n;
                    })
                  }
                  className="btn-block px-5 py-2.5 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white text-sm font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  Berikutnya
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(true)}
                  className="btn-block px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Kumpulkan Ujian
                </button>
              )}
            </div>
          </div>

          {/* Question Navigator Grid */}
          <aside className="bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 rounded-xl p-4 space-y-3">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-between">
              <span>Nomor Soal</span>
              <span className="font-mono-num text-emerald-700 dark:text-emerald-400">
                {answeredCount}/{subBab.pilgan.length}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {examState!.questionOrder.map((qId, idx) => {
                const answered = Boolean(examState!.answers[qId]);
                const active = idx === examState!.currentIndex;
                return (
                  <button
                    key={qId}
                    type="button"
                    onClick={() =>
                      setExamState((p) => {
                        if (!p) return p;
                        const n = { ...p, currentIndex: idx };
                        saveActiveExam(n);
                        return n;
                      })
                    }
                    className={`h-9 rounded font-mono-num text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900'
                        : answered
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
              <div className="flex items-center justify-between">
                <span>Notifikasi dalam app</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200">Nonaktif</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Status layar</span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">Terpantau</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Klik cepat (&lt;1,8 dtk)</span>
                <span className="font-mono-num">{examState!.rapidClicks}×</span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Confirm Submit Modal */}
      {confirmSubmitOpen && !examState!.locked && (
        <div className="fixed inset-0 z-[130] bg-slate-950/75 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border-2 border-slate-900 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Kumpulkan Jawaban Sekarang?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Kamu telah menjawab <strong className="font-mono-num">{answeredCount}</strong> dari{' '}
              <strong className="font-mono-num">{subBab.pilgan.length}</strong> soal.
              {answeredCount < subBab.pilgan.length && (
                <span className="block text-rose-600 dark:text-rose-400 font-medium mt-1">
                  Masih ada {subBab.pilgan.length - answeredCount} soal yang belum dijawab!
                </span>
              )}
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                onClick={() => finalizeExam(examState!, 'selesai')}
                className="btn-block px-5 py-2 text-sm font-bold rounded-lg bg-emerald-600 text-white cursor-pointer"
              >
                Ya, Kumpulkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          AUTOMATIC LOCKDOWN OVERLAY ON VIOLATION (Only Teacher can unlock)
         ================================================================= */}
      {examState!.locked && (
        <div
          className="fixed inset-0 z-[150] bg-rose-950/95 text-white flex items-center justify-center p-4 overflow-y-auto"
          role="alertdialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg bg-slate-900 border-2 border-rose-500 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center gap-3 text-rose-400">
              <ShieldAlert className="w-10 h-10 shrink-0" />
              <div>
                <h2 className="font-pixel text-lg sm:text-xl text-white">
                  AKSES DIKUNCI OTOMATIS
                </h2>
                <p className="text-xs text-rose-300 mt-0.5">
                  Pelanggaran #{examState!.violations.length} · Soal akan diacak ulang otomatis
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-rose-950/70 border border-rose-700 text-sm text-rose-100 space-y-1">
              <p className="font-semibold">Alasan Penguncian:</p>
              <p>{examState!.lockReason}</p>
            </div>

            {liveAiReport && (
              <div className="p-3.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-200 space-y-1">
                <div className="font-bold text-amber-300 flex items-center gap-1.5">
                  <Brain className="w-4 h-4" />
                  Analisis AI Proctor: Risiko {liveAiReport.riskLevel.toUpperCase()} ({liveAiReport.integrityScore}/100)
                </div>
                <p>{liveAiReport.summary}</p>
              </div>
            )}

            <div className="text-xs text-slate-400 max-h-28 overflow-y-auto space-y-1 border-t border-slate-800 pt-3">
              <div className="font-semibold text-slate-300">Log Pelanggaran Sesi Ini:</div>
              {examState!.violations.map((v, i) => (
                <div key={v.id} className="font-mono-num">
                  {i + 1}. [{v.time}] {v.detail}
                </div>
              ))}
            </div>

            {!teacherVerifiedForLock ? (
              <form onSubmit={handleVerifyTeacherUnlock} className="space-y-3 pt-2 border-t border-slate-700">
                <label htmlFor="unlock-pass" className="block text-xs font-semibold text-slate-200">
                  Buka Kunci — Khusus Guru Pengawas
                </label>
                <input
                  id="unlock-pass"
                  type="password"
                  autoComplete="off"
                  value={unlockPass}
                  onChange={(e) => setUnlockPass(e.target.value)}
                  placeholder="Masukkan sandi rahasia guru..."
                  className="w-full px-3.5 py-2.5 rounded-lg border-2 border-slate-600 bg-slate-950 text-white text-sm focus:outline-none focus:border-emerald-500"
                />
                {unlockError && (
                  <p className="text-xs text-rose-300">{unlockError}</p>
                )}
                <button
                  type="submit"
                  disabled={unlockBusy}
                  className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm cursor-pointer disabled:opacity-60"
                >
                  {unlockBusy ? 'Memverifikasi...' : 'Verifikasi Sandi Guru'}
                </button>
                <p className="text-[11px] text-slate-400 text-center">
                  Siswa tidak dapat keluar, memuat ulang, atau melanjutkan sebelum guru membuka kunci.
                </p>
              </form>
            ) : (
              <div className="space-y-2.5 pt-2 border-t border-emerald-700">
                <p className="text-xs font-semibold text-emerald-400">
                  Sandi guru terverifikasi. Pilih tindakan untuk {examState!.studentName}:
                </p>
                <button
                  type="button"
                  onClick={() => handleTeacherResumeReshuffled(false)}
                  className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" />
                  Lanjutkan &amp; Acak Ulang Urutan Soal
                </button>
                <button
                  type="button"
                  onClick={() => handleTeacherResumeReshuffled(true)}
                  className="w-full py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Jawaban &amp; Acak Ulang dari Awal
                </button>
                <button
                  type="button"
                  onClick={() => finalizeExam(examState!, 'dihentikan-pelanggaran')}
                  className="w-full py-2.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white font-bold text-sm cursor-pointer"
                >
                  Hentikan &amp; Kumpulkan Paksa (Tandai Pelanggaran)
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
