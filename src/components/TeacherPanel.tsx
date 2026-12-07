import { useState, type FormEvent } from 'react';
import {
  Lock,
  LogOut,
  Download,
  Printer,
  Trash2,
  ShieldCheck,
  KeyRound,
  Smartphone,
  AlertTriangle,
  Brain,
} from 'lucide-react';
import type { AppSettings, ExamSessionRecord } from '../types/curriculum';
import { clearExamResults, exportResultsToCsv } from '../utils/storage';
import { APP_BRAND_ORG, APP_NAME, LOGO_PATH } from '../config/appConfig';
import { stopSpeaking } from '../utils/audio';

interface TeacherPanelProps {
  teacherToken: string | null;
  results: ExamSessionRecord[];
  settings: AppSettings;
  onUpdateSettings: (next: AppSettings) => void;
  onClearResults: () => void;
  onRequestAuth: () => void;
  onLogout: () => void;
  onGoToPrint: () => void;
}

export function TeacherPanel({
  teacherToken,
  results,
  settings,
  onUpdateSettings,
  onClearResults,
  onRequestAuth,
  onLogout,
  onGoToPrint,
}: TeacherPanelProps) {
  const [curPass, setCurPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  if (!teacherToken) {
    return (
      <div className="no-print max-w-xl mx-auto py-12 text-center">
        <div className="bg-white dark:bg-slate-900 block-card rounded-2xl p-8 space-y-4">
          <div className="w-14 h-14 mx-auto rounded-xl bg-slate-900 text-white flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="font-pixel text-xl text-slate-900 dark:text-white">
            Ruang Guru Terkunci
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Halaman ini berisi laporan nilai ujian siswa, log pelanggaran &amp; analisis AI proctor, pengaturan tingkat lockdown, kunci jawaban uraian, dan akses pusat cetak A4.
          </p>
          <button
            type="button"
            onClick={onRequestAuth}
            className="btn-block px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            Masuk dengan Sandi Guru
          </button>
        </div>
      </div>
    );
  }

  async function handleChangePassword(e: FormEvent) {
    e.preventDefault();
    setPassMsg(null);
    if (newPass.length < 6) {
      setPassMsg({ ok: false, text: 'Sandi baru minimal 6 karakter.' });
      return;
    }
    try {
      const res = await fetch('/api/auth/teacher/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${teacherToken}`,
        },
        body: JSON.stringify({ currentPassword: curPass, newPassword: newPass }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPassMsg({ ok: false, text: data.error || 'Gagal mengganti sandi.' });
        return;
      }
      setCurPass('');
      setNewPass('');
      setPassMsg({ ok: true, text: data.message || 'Sandi berhasil diperbarui.' });
    } catch {
      setPassMsg({ ok: false, text: 'Gagal terhubung ke server.' });
    }
  }

  const totalViolations = results.reduce((sum, r) => sum + r.violationCount, 0);
  const avgScore =
    results.length > 0
      ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length)
      : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="no-print bg-white dark:bg-slate-900 block-card rounded-xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-pixel text-lg sm:text-xl text-slate-900 dark:text-white">
              Panel Mode Guru
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Sesi terverifikasi · Kunci jawaban uraian &amp; pusat cetak A4 terbuka sementara
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onGoToPrint}
            className="px-4 py-2 rounded-lg border-2 border-slate-300 dark:border-slate-600 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Buka Pusat Cetak
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-700 text-white text-sm font-semibold hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Kunci Kembali
          </button>
        </div>
      </div>

      {/* Summary metrics */}
      <div className="no-print grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Total Sesi Ujian</div>
          <div className="font-mono-num text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {results.length}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Rata-rata Nilai</div>
          <div className="font-mono-num text-2xl font-bold text-emerald-700 dark:text-emerald-400 mt-1">
            {avgScore}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Total Pelanggaran</div>
          <div className="font-mono-num text-2xl font-bold text-rose-600 dark:text-rose-400 mt-1">
            {totalViolations}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Mode Penguncian</div>
          <div className="text-sm font-bold text-slate-900 dark:text-white mt-1.5">
            {settings.strictModeImmediateLock ? 'Instan (1× langsung kunci)' : `Bertingkat (${settings.maxViolationsBeforeSubmit}×)`}
          </div>
        </div>
      </div>

      {/* Exam Results Table (Also printable as A4 TNR 11!) */}
      <section className="bg-white dark:bg-slate-900 block-card rounded-xl p-5 sm:p-6 space-y-4 print-sheet-frame">
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Laporan Ujian Siswa &amp; Analisis AI Proctor
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={results.length === 0}
              onClick={() => exportResultsToCsv(results)}
              className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Ekspor CSV
            </button>
            <button
              type="button"
              disabled={results.length === 0}
              onClick={() => {
                stopSpeaking();
                window.print();
              }}
              className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Cetak A4
            </button>
            {results.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="px-3.5 py-2 rounded-lg border border-rose-300 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Hapus Riwayat
              </button>
            )}
            {confirmClear && (
              <button
                type="button"
                onClick={() => {
                  clearExamResults();
                  onClearResults();
                  setConfirmClear(false);
                }}
                className="px-3.5 py-2 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                Konfirmasi Hapus Semua
              </button>
            )}
          </div>
        </div>

        {/* Print-only header */}
        <div className="hidden print-only print-document mb-4">
          <div className="flex items-center gap-3 border-b-2 border-black pb-2">
            <img src={LOGO_PATH} alt="" className="w-12 h-12 object-contain" />
            <div>
              <h1>LAPORAN HASIL UJIAN AMAN — {APP_NAME.toUpperCase()}</h1>
              <p style={{ fontSize: '9.5pt', margin: 0 }}>
                {APP_BRAND_ORG} · SMP/MTs Kelas VII Semester Genap · Dicetak: {new Date().toLocaleString('id-ID')}
              </p>
            </div>
          </div>
        </div>

        {results.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
            Belum ada sesi ujian yang tersimpan di perangkat ini.
          </p>
        ) : (
          <div className="overflow-x-auto print-document">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-slate-300 dark:border-slate-700">
                  <th className="py-2.5 px-3 text-left">Siswa / Waktu</th>
                  <th className="py-2.5 px-3 text-left">Mapel &amp; Sub Bab</th>
                  <th className="py-2.5 px-3 text-right">Skor</th>
                  <th className="py-2.5 px-3 text-center">Pelanggaran</th>
                  <th className="py-2.5 px-3 text-left">Status &amp; AI Proctor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {results.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 px-3 align-top">
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {r.studentName} ({r.studentClass})
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono-num">
                        {new Date(r.finishedAt).toLocaleString('id-ID')}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 align-top">
                      <div className="font-medium text-slate-800 dark:text-slate-200">
                        {r.mapelNama} · {r.babLabel}
                      </div>
                      <div className="text-xs text-slate-500">{r.subBabJudul}</div>
                    </td>
                    <td className="py-2.5 px-3 text-right align-top font-mono-num">
                      <div className="font-bold text-base text-emerald-700 dark:text-emerald-400">
                        {r.score}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {r.correct}/{r.total} · {r.avgAnswerSec.toFixed(1)} dtk/soal
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-center align-top font-mono-num">
                      <span
                        className={`font-bold ${
                          r.violationCount > 0 ? 'text-rose-600' : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {r.violationCount}×
                      </span>
                      {r.reshuffleCount > 0 && (
                        <div className="text-[11px] text-slate-500">Acak {r.reshuffleCount}×</div>
                      )}
                    </td>
                    <td className="py-2.5 px-3 align-top text-xs">
                      <div className="font-semibold text-slate-800 dark:text-slate-100">
                        {r.status === 'selesai' ? 'Selesai normal' : 'Dihentikan (pelanggaran)'}
                      </div>
                      {r.aiReport && (
                        <div className="mt-1 text-slate-600 dark:text-slate-300 flex items-start gap-1">
                          <Brain className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5 no-print" />
                          <span>
                            Risiko <strong>{r.aiReport.riskLevel}</strong> ({r.aiReport.integrityScore}/100): {r.aiReport.summary}
                          </span>
                        </div>
                      )}
                      {r.suspiciousFlags.length > 0 && (
                        <div className="text-[11px] text-rose-700 dark:text-rose-300 mt-0.5">
                          {r.suspiciousFlags.join(' · ')}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Lockdown Settings + Password Management */}
      <div className="no-print grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-slate-900 block-card rounded-xl p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            Pengaturan Keamanan Ujian
          </h2>

          <label className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.strictModeImmediateLock}
              onChange={(e) =>
                onUpdateSettings({ ...settings, strictModeImmediateLock: e.target.checked })
              }
              className="mt-1 w-4 h-4 accent-emerald-600"
            />
            <span>
              <strong>Kunci otomatis langsung pada pelanggaran pertama</strong> (Disarankan). Jika dimatikan, siswa mendapat peringatan bertingkat sebelum terkunci.
            </span>
          </label>

          {!settings.strictModeImmediateLock && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Batas Pelanggaran Sebelum Terkunci Otomatis
              </label>
              <input
                type="number"
                min={1}
                max={5}
                value={settings.maxViolationsBeforeSubmit}
                onChange={(e) =>
                  onUpdateSettings({
                    ...settings,
                    maxViolationsBeforeSubmit: Math.max(1, Math.min(5, Number(e.target.value) || 3)),
                  })
                }
                className="w-28 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 font-mono-num text-sm"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Durasi Ujian (menit)
              </label>
              <input
                type="number"
                min={10}
                max={90}
                value={settings.examDurationMin}
                onChange={(e) =>
                  onUpdateSettings({
                    ...settings,
                    examDurationMin: Math.max(10, Math.min(90, Number(e.target.value) || 30)),
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 font-mono-num text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Kelas Default
              </label>
              <input
                type="text"
                maxLength={16}
                value={settings.defaultClass}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, defaultClass: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-sm"
              />
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 block-card rounded-xl p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-emerald-600" />
            Ubah Sandi Guru (Server-Side)
          </h2>
          <form onSubmit={handleChangePassword} className="space-y-3">
            <input
              type="password"
              required
              autoComplete="off"
              value={curPass}
              onChange={(e) => setCurPass(e.target.value)}
              placeholder="Sandi guru saat ini..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-sm"
            />
            <input
              type="password"
              required
              minLength={6}
              autoComplete="off"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="Sandi baru (min. 6 karakter)..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-sm"
            />
            {passMsg && (
              <p className={`text-xs ${passMsg.ok ? 'text-emerald-600' : 'text-rose-600'}`}>
                {passMsg.text}
              </p>
            )}
            <button
              type="submit"
              className="btn-block px-4 py-2 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              Simpan Sandi Baru
            </button>
          </form>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Untuk perubahan permanen lintas restart server, atur variabel <code className="font-mono-num">TEACHER_PASSWORD</code> pada panel <strong>Settings &gt; Secrets</strong>.
          </p>
        </section>
      </div>

      {/* Honest OS-Level Device Lockdown Guide */}
      <section className="no-print bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-5 sm:p-6 space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-sky-600" />
          Panduan Penguncian Tingkat Perangkat (Batas Teknis Browser)
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Secara transparan, aplikasi web di browser tidak diizinkan sistem operasi untuk memblokir tombol Home, tombol Power, notifikasi sistem Android/iOS, atau kamera perangkat lain. Agar seluruh fungsi HP dan notifikasi benar-benar terkunci saat ujian di kelas, padukan aplikasi ini dengan fitur bawaan perangkat berikut:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-700 dark:text-slate-300">
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
            <div className="font-bold text-slate-900 dark:text-white">Android (Screen Pinning)</div>
            <p>Buka Setelan → Keamanan → Penyematan Aplikasi (App Pinning) → Aktifkan + wajibkan PIN. Aktifkan juga mode <em>Jangan Ganggu (DND)</em> sebelum menyematkan browser ujian.</p>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
            <div className="font-bold text-slate-900 dark:text-white">iPhone / iPad (Guided Access)</div>
            <p>Buka Settings → Accessibility → Guided Access → Nyalakan + atur Passcode guru. Tekan tombol samping 3× saat layar ujian terbuka untuk mengunci total.</p>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
            <div className="font-bold text-slate-900 dark:text-white">Laptop / Chromebook</div>
            <p>Gunakan <strong>Safe Exam Browser (SEB)</strong> di Windows/Mac atau <strong>Chrome Kiosk Mode</strong> di Chromebook agar siswa tidak bisa membuka aplikasi lain.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
