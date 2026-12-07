export type ChoiceKey = 'A' | 'B' | 'C' | 'D';
export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';

export interface SumberRujukan {
  jenis: 'buku' | 'cp-atp' | 'artikel' | 'modul-lokal';
  judul: string;
  penulis?: string;
  penerbit: string;
  tahun: number;
  halaman: string;
  url?: string;
}

export interface KosakataItem {
  istilah: string;
  arti: string;
  contohKalimat: string;
}

export interface TabelData {
  judul: string;
  headers: string[];
  rows: string[][];
}

export interface GambarMeta {
  file: string | null;
  caption: string;
  alt: string;
  prompt: string;
  model: string;
  dibuatAI: boolean;
  statusCek: 'ok' | 'perlu-cek-guru' | 'diagram-html';
  diagramType?: 'sudut' | 'statistika' | 'ekosistem' | 'flowchart' | 'pancasila' | 'aksara' | 'gizi' | 'piramida';
}

export interface SoalPilgan {
  id: string;
  indikator: string;
  soal: string;
  pilihan: Record<ChoiceKey, string>;
  kunci: ChoiceKey;
  pembahasan: string;
  level: DifficultyLevel;
}

export interface SoalUraian {
  id: string;
  indikator: string;
  soal: string;
  skor: number;
  baris: number;
  tipeTulisUlang: boolean;
  kunci: string;
  pedoman: string;
}

export interface SubBabData {
  id: string;
  mapelId: string;
  mapelNama: string;
  babNo: number;
  babLabel: string;
  babJudul: string;
  subBabNo: number;
  subBabJudul: string;
  verifikasi: boolean;
  catatanVerifikasi?: string;
  cp: string[];
  atp: string[];
  halamanBuku: string;
  modulPorong: string;
  pemantik: string[];
  pengertian: string;
  contoh: string[];
  penerapan: string;
  penjelasan: { subjudul: string; paragraf: string; poin?: string[] }[];
  tabel: TabelData;
  rumus?: { judul: string; isi: string; keterangan: string };
  hafalkan: string[];
  kosakata: KosakataItem[];
  tahukahKamu: string;
  rangkuman: string[];
  gambar: GambarMeta[];
  sumber: SumberRujukan[];
  naskahSuara: string;
  pilgan: SoalPilgan[];
  uraian: SoalUraian[];
}

export interface BabData {
  id: string;
  no: number;
  label: string;
  judul: string;
  ringkas: string;
  iconKey: string;
  verifikasi: boolean;
  catatanVerifikasi?: string;
  subBabs: SubBabData[];
}

export interface MapelData {
  id: string;
  nama: string;
  singkatan: string;
  opsional?: boolean;
  agamaDefault?: string;
  agamaLainTersedia?: string[];
  accentHex: string;
  blockTone: 'emerald' | 'sky' | 'amber' | 'rose' | 'indigo' | 'teal' | 'orange' | 'slate';
  deskripsi: string;
  bukuUtama: string;
  kurikulum: string;
  verifikasi: boolean;
  babs: BabData[];
}

export interface ViolationEvent {
  id: string;
  time: string;
  type:
    | 'exit-fullscreen'
    | 'tab-switch'
    | 'window-blur'
    | 'split-screen'
    | 'shortcut-blocked'
    | 'copy-attempt'
    | 'back-attempt'
    | 'page-reload'
    | 'print-screen'
    | 'rapid-clicking';
  detail: string;
}

export interface AIProctorReport {
  riskLevel: 'rendah' | 'sedang' | 'tinggi';
  integrityScore: number;
  flags: string[];
  summary: string;
  recommendedAction: string;
  analyzedAt: string;
  model: string;
}

export interface ExamSessionRecord {
  id: string;
  studentName: string;
  studentClass: string;
  mapelId: string;
  mapelNama: string;
  babLabel: string;
  subBabId: string;
  subBabJudul: string;
  startedAt: string;
  finishedAt: string;
  durationSec: number;
  score: number;
  correct: number;
  total: number;
  stars: number;
  status: 'selesai' | 'dihentikan-pelanggaran' | 'dihentikan-guru';
  violationCount: number;
  violations: ViolationEvent[];
  reshuffleCount: number;
  avgAnswerSec: number;
  suspiciousFlags: string[];
  aiReport?: AIProctorReport;
}

export interface ActiveExamLockState {
  sessionId: string;
  studentName: string;
  studentClass: string;
  mapelId: string;
  subBabId: string;
  startedAtMs: number;
  durationSec: number;
  currentIndex: number;
  questionOrder: string[];
  optionOrders: Record<string, ChoiceKey[]>;
  answers: Record<string, ChoiceKey>;
  answerTimesMs: number[];
  lastActionMs: number;
  violations: ViolationEvent[];
  locked: boolean;
  lockReason: string;
  reshuffleSeed: number;
  rapidClicks: number;
  shortcutAttempts: number;
  pasteAttempts: number;
  resizeEvents: number;
  mouseLeaveCount: number;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  fontSize: 'normal' | 'large' | 'xlarge';
  voiceEnabled: boolean;
  voiceRate: 'normal' | 'slow';
  sfxEnabled: boolean;
  strictModeImmediateLock: boolean;
  maxViolationsBeforeSubmit: number;
  examDurationMin: number;
  defaultClass: string;
}
