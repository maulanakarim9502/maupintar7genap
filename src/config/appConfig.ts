import type { AppSettings } from '../types/curriculum';

export const APP_NAME = 'Dunia Belajar Kotak';
export const APP_BRAND_ORG = 'Mau Pintar Bimbingan Belajar';
export const APP_TAGLINE = 'Tak Perlu Ragu · Prestasi Menunggu';
export const APP_LEVEL = 'SMP/MTs Kelas 7 · Semester Genap';
export const APP_REGION = 'Kecamatan Porong, Kabupaten Sidoarjo';
export const KURIKULUM_REF = 'Kurikulum Merdeka Fase D (Keputusan Kepala BSKAP No. 032/H/KR/2024)';
export const NAMA_PEMANDU = 'MauPintar';
export const LOGO_PATH = '/assets/aistudio/logo_maupintar_282e2273.png';

export const GAYA_GAMBAR_BAKU =
  'Ilustrasi flat vector edukatif ramah siswa SMP kelas 7, warna cerah natural, garis jelas, latar putih bersih hemat tinta untuk cetak A4, tanpa teks, tanpa huruf, tanpa angka.';

export const GENERATED_IMAGES = {
  ipaEkosistem: '/src/assets/images/ipa_ekosistem_sidoarjo_1796646728209.jpg',
  ipaTataSurya: '/src/assets/images/ipa_tata_surya_1796646729631.jpg',
  ipsPorong: '/src/assets/images/ips_budaya_porong_1796646730344.jpg',
  infoAlgoritma: '/src/assets/images/informatika_algoritma_1796646734695.jpg',
} as const;

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  fontSize: 'normal',
  voiceEnabled: true,
  voiceRate: 'normal',
  sfxEnabled: true,
  strictModeImmediateLock: true,
  maxViolationsBeforeSubmit: 3,
  examDurationMin: 30,
  defaultClass: 'VII-A',
};

export const STORAGE_KEYS = {
  settings: 'dbk7_settings_v1',
  results: 'dbk7_exam_results_v1',
  activeExam: 'dbk7_active_exam_lock_v1',
  readSubBabs: 'dbk7_read_subbabs_v1',
  studentProfile: 'dbk7_student_profile_v1',
  welcomed: 'dbk7_welcomed_session_v1',
} as const;
