import { DEFAULT_SETTINGS, STORAGE_KEYS } from '../config/appConfig';
import type {
  ActiveExamLockState,
  AppSettings,
  ExamSessionRecord,
} from '../types/curriculum';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadSettings(): AppSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  const parsed = safeParse<Partial<AppSettings>>(
    window.localStorage.getItem(STORAGE_KEYS.settings),
    {}
  );
  return { ...DEFAULT_SETTINGS, ...parsed };
}

export function saveSettings(settings: AppSettings): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
}

export function loadExamResults(): ExamSessionRecord[] {
  if (typeof window === 'undefined') return [];
  const data = safeParse<ExamSessionRecord[]>(
    window.localStorage.getItem(STORAGE_KEYS.results),
    []
  );
  return Array.isArray(data) ? data : [];
}

export function saveExamResult(record: ExamSessionRecord): ExamSessionRecord[] {
  const list = [record, ...loadExamResults()];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEYS.results, JSON.stringify(list));
  }
  return list;
}

export function clearExamResults(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEYS.results);
}

export function loadActiveExam(): ActiveExamLockState | null {
  if (typeof window === 'undefined') return null;
  return safeParse<ActiveExamLockState | null>(
    window.localStorage.getItem(STORAGE_KEYS.activeExam),
    null
  );
}

export function saveActiveExam(state: ActiveExamLockState | null): void {
  if (typeof window === 'undefined') return;
  if (!state) {
    window.localStorage.removeItem(STORAGE_KEYS.activeExam);
  } else {
    window.localStorage.setItem(STORAGE_KEYS.activeExam, JSON.stringify(state));
  }
}

export function loadReadSubBabs(): string[] {
  if (typeof window === 'undefined') return [];
  const data = safeParse<string[]>(
    window.localStorage.getItem(STORAGE_KEYS.readSubBabs),
    []
  );
  return Array.isArray(data) ? data : [];
}

export function markSubBabRead(subBabId: string): string[] {
  const prev = loadReadSubBabs();
  if (prev.includes(subBabId)) return prev;
  const next = [...prev, subBabId];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEYS.readSubBabs, JSON.stringify(next));
  }
  return next;
}

export function loadStudentProfile(): { name: string; studentClass: string } {
  if (typeof window === 'undefined') return { name: '', studentClass: 'VII-A' };
  return safeParse(window.localStorage.getItem(STORAGE_KEYS.studentProfile), {
    name: '',
    studentClass: 'VII-A',
  });
}

export function saveStudentProfile(name: string, studentClass: string): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(
    STORAGE_KEYS.studentProfile,
    JSON.stringify({ name, studentClass })
  );
}

export function computeStars(score: number): number {
  if (score >= 85) return 3;
  if (score >= 70) return 2;
  if (score >= 50) return 1;
  return 0;
}

export function exportResultsToCsv(records: ExamSessionRecord[]): void {
  const headers = [
    'Waktu Selesai',
    'Nama Siswa',
    'Kelas',
    'Mapel',
    'Bab',
    'Sub Bab',
    'Skor',
    'Benar',
    'Total',
    'Status',
    'Pelanggaran',
    'Acak Ulang',
    'Rata-rata Jawab (dtk)',
    'Risiko AI',
    'Skor Integritas AI',
    'Detail Pelanggaran',
  ];

  const escapeCsv = (val: string | number) => {
    const str = String(val ?? '');
    return `"${str.replace(/"/g, '""')}"`;
  };

  const rows = records.map((r) => [
    new Date(r.finishedAt).toLocaleString('id-ID'),
    r.studentName,
    r.studentClass,
    r.mapelNama,
    r.babLabel,
    r.subBabJudul,
    r.score,
    r.correct,
    r.total,
    r.status,
    r.violationCount,
    r.reshuffleCount,
    r.avgAnswerSec.toFixed(1),
    r.aiReport?.riskLevel ?? '-',
    r.aiReport?.integrityScore ?? '-',
    r.violations.map((v) => `${v.type} (${v.time})`).join('; '),
  ]);

  const csv = [headers.map(escapeCsv).join(','), ...rows.map((r) => r.map(escapeCsv).join(','))].join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `laporan-ujian-kelas7-genap-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
