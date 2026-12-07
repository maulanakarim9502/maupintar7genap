import { Volume2, ShieldCheck, BookOpen, Image as ImageIcon } from 'lucide-react';
import {
  APP_BRAND_ORG,
  APP_LEVEL,
  APP_NAME,
  APP_REGION,
  KURIKULUM_REF,
  NAMA_PEMANDU,
} from '../config/appConfig';
import { ALL_MAPEL, getCurriculumStats } from '../data/kurikulum';

interface AboutViewProps {
  onSpeakCaraBelajar: () => void;
}

export function AboutView({ onSpeakCaraBelajar }: AboutViewProps) {
  const stats = getCurriculumStats();

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <section className="bg-white dark:bg-slate-900 block-card rounded-xl p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-pixel text-xl text-slate-900 dark:text-white">
              Tentang {APP_NAME}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              {APP_BRAND_ORG} · {APP_LEVEL} · {APP_REGION}
            </p>
          </div>
          <button
            type="button"
            onClick={onSpeakCaraBelajar}
            className="btn-block px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            Dengarkan Cara Belajar ({NAMA_PEMANDU})
          </button>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          Aplikasi ini dirancang mendukung metode belajar <strong>menghafal lalu menulis ulang</strong>. Total konten siap pakai saat ini:{' '}
          <strong className="font-mono-num">{stats.totalMapel}</strong> mata pelajaran,{' '}
          <strong className="font-mono-num">{stats.totalBab}</strong> bab,{' '}
          <strong className="font-mono-num">{stats.totalSubBab}</strong> sub bab,{' '}
          <strong className="font-mono-num">{stats.totalPilgan.toLocaleString('id-ID')}</strong> soal pilihan ganda, dan{' '}
          <strong className="font-mono-num">{stats.totalUraian.toLocaleString('id-ID')}</strong> soal uraian.
        </p>

        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
          {[
            '1. Baca materi pelan-pelan dan dengarkan penjelasan MauPintar.',
            '2. Hafalkan kotak "Hafalkan" sedikit demi sedikit.',
            '3. Tutup materi, lalu tulis ulang dengan kata-katamu di 10 soal uraian.',
            '4. Cocokkan kembali dengan materi dan perbaiki bagian yang lupa.',
            '5. Kerjakan 20 soal pilihan ganda dengan jujur tanpa AI atau buku.',
            '6. Ulangi sampai meraih 3 bintang dan benar-benar percaya diri!',
          ].map((step) => (
            <div
              key={step}
              className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
            >
              {step}
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum & Verification Matrix */}
      <section className="bg-white dark:bg-slate-900 block-card rounded-xl p-6 space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-emerald-600" />
          Sumber Buku &amp; Status Verifikasi Kurikulum
        </h2>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Acuan utama: {KURIKULUM_REF} &amp; buku siswa SIBI Kemendikbudristek. Catatan: <em>Modul pendamping siswa khusus Kecamatan Porong belum diunggah</em>, sehingga urutan bab memakai buku resmi nasional/Jawa Timur.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800 border-b border-slate-300 dark:border-slate-700">
                <th className="py-2 px-2.5 text-left">Mata Pelajaran</th>
                <th className="py-2 px-2.5 text-center">Bab</th>
                <th className="py-2 px-2.5 text-center">Sub Bab</th>
                <th className="py-2 px-2.5 text-center">PG</th>
                <th className="py-2 px-2.5 text-center">Uraian</th>
                <th className="py-2 px-2.5 text-left">Status Buku / Verifikasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {ALL_MAPEL.map((m) => {
                const subCount = m.babs.reduce((a, b) => a + b.subBabs.length, 0);
                return (
                  <tr key={m.id}>
                    <td className="py-2 px-2.5 font-semibold text-slate-900 dark:text-white">
                      {m.nama}
                    </td>
                    <td className="py-2 px-2.5 text-center font-mono-num">{m.babs.length}</td>
                    <td className="py-2 px-2.5 text-center font-mono-num">{subCount}</td>
                    <td className="py-2 px-2.5 text-center font-mono-num">{subCount * 20}</td>
                    <td className="py-2 px-2.5 text-center font-mono-num">{subCount * 10}</td>
                    <td className="py-2 px-2.5 text-slate-600 dark:text-slate-300">
                      {m.verifikasi ? 'Sesuai SIBI Kemendikbud' : 'Perlu cek urutan buku Mulok guru'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* About Images & Exam Security Transparency */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-5 space-y-2.5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-sky-600" />
            Tentang Gambar &amp; Ilustrasi AI
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Ilustrasi visual materi (ekosistem tambak Sidoarjo, Tata Surya 8 planet, candi bata merah &amp; budaya Porong, serta diagram algoritma) dibuat dengan <strong>Gemini Nano Banana</strong> tanpa teks di dalam gambar agar bebas salah eja.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Untuk topik yang menuntut presisi tinggi (sudut &amp; kesebangunan Matematika, grafik statistika, Isi Piringku, piramida berita, flowchart, dan 20 Aksara Jawa Nglegena), aplikasi memakai diagram vektor SVG/HTML akurat.
          </p>
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-5 space-y-2.5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Tentang Mode Ujian Aman &amp; Privasi Anak
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Aplikasi ini bebas iklan, tidak mengumpulkan data pribadi ke pihak ketiga, dan menyimpan progres secara lokal di perangkat. Pemantauan ujian hanya memeriksa aktivitas di dalam halaman aplikasi dengan persetujuan siswa.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Sandi rahasia guru diverifikasi di server menggunakan hash aman (<em>scrypt</em>) dan tidak pernah ditampilkan di antarmuka.
          </p>
        </section>
      </div>
    </div>
  );
}
