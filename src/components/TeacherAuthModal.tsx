import { useState, type FormEvent } from 'react';
import { Lock, X, ShieldCheck, AlertCircle } from 'lucide-react';

interface TeacherAuthModalProps {
  open: boolean;
  title?: string;
  description?: string;
  onClose: () => void;
  onSuccess: (token: string) => void;
}

export function TeacherAuthModal({
  open,
  title = 'Akses Terkunci — Khusus Guru',
  description = 'Masukkan sandi rahasia guru untuk membuka kunci jawaban, laporan ujian, atau pusat cetak A4.',
  onClose,
  onSuccess,
}: TeacherAuthModalProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!password.trim()) {
      setError('Masukkan sandi guru terlebih dahulu.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setError(data.error || 'Sandi guru tidak sesuai.');
        setPassword('');
        return;
      }
      setPassword('');
      onSuccess(data.token);
    } catch {
      setError('Gagal terhubung ke server verifikasi. Coba lagi.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="no-print fixed inset-0 z-[120] bg-slate-950/75 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-auth-title"
    >
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-500 shadow-[0_6px_0_#0f172a] rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-slate-800 dark:text-slate-100" />
            <h2 id="teacher-auth-title" className="font-bold text-base text-slate-900 dark:text-white">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setPassword('');
              setError('');
              onClose();
            }}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {description}
          </p>

          <div>
            <label
              htmlFor="teacher-pass-input"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Sandi Rahasia Guru
            </label>
            <input
              id="teacher-pass-input"
              type="password"
              autoFocus
              autoComplete="off"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ketik sandi guru..."
              className="w-full px-3.5 py-2.5 rounded-lg border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-600 text-sm"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setPassword('');
                setError('');
                onClose();
              }}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-block px-5 py-2 text-sm font-bold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-60 flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              {loading ? 'Memeriksa...' : 'Verifikasi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
