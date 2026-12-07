import 'dotenv/config';
import crypto from 'node:crypto';
import express, { type Request, type Response, type NextFunction } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

// Salted scrypt digest of the configured teacher passcode (plaintext is never stored in source).
const INITIAL_HASH =
  'dbk_sidoarjo_porong_v1_salt_9f4c:07d59d01d546f818329c82ecc35d7a98a4b751c410ff31f06f1f712f13caecd5ebd4b76f0ca800b73af8a4ba86a716cff373f086c4bdabcb3327c0e031ccd66f';

let runtimeCustomHash: string | null = null;

// In-memory teacher session tokens (cleared on restart; never stored in localStorage on client).
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;
const sessions = new Map<string, { expiresAt: number }>();

// Simple per-IP brute-force protection for teacher login.
const RATE_WINDOW_MS = 5 * 60 * 1000;
const MAX_ATTEMPTS = 8;
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function hashPassword(password: string, salt?: string): string {
  const usedSalt = salt ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, usedSalt, 64).toString('hex');
  return `${usedSalt}:${derived}`;
}

function verifyAgainstHash(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(keyHex, 'hex');
  if (derivedBuf.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derivedBuf, storedBuf);
}

function verifyTeacherPassword(candidate: string): boolean {
  const envPass = process.env.TEACHER_PASSWORD?.trim();
  if (envPass && envPass.length > 0) {
    const a = crypto.createHash('sha256').update(candidate).digest();
    const b = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(a, b);
  }
  if (runtimeCustomHash) {
    return verifyAgainstHash(candidate, runtimeCustomHash);
  }
  return verifyAgainstHash(candidate, INITIAL_HASH);
}

function extractBearer(req: Request): string | null {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return null;
  const token = auth.slice(7).trim();
  return token.length > 0 ? token : null;
}

function isValidSession(token: string | null): boolean {
  if (!token) return false;
  const entry = sessions.get(token);
  if (!entry) return false;
  if (Date.now() > entry.expiresAt) {
    sessions.delete(token);
    return false;
  }
  return true;
}

function requireTeacher(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearer(req);
  if (!isValidSession(token)) {
    res.status(401).json({ error: 'Akses ditolak. Silakan masuk sebagai guru terlebih dahulu.' });
    return;
  }
  next();
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));

  // Clean up expired sessions periodically
  setInterval(() => {
    const now = Date.now();
    for (const [k, v] of sessions.entries()) {
      if (now > v.expiresAt) sessions.delete(k);
    }
    for (const [ip, rec] of loginAttempts.entries()) {
      if (now > rec.resetAt) loginAttempts.delete(ip);
    }
  }, 60_000).unref();

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/auth/teacher/status', (req, res) => {
    const token = extractBearer(req);
    res.json({ authenticated: isValidSession(token) });
  });

  app.post('/api/auth/teacher', (req, res) => {
    const ip = getClientIp(req);
    const now = Date.now();
    const record = loginAttempts.get(ip);
    if (record && now < record.resetAt && record.count >= MAX_ATTEMPTS) {
      const waitSec = Math.ceil((record.resetAt - now) / 1000);
      res.status(429).json({
        error: `Terlalu banyak percobaan sandi salah. Coba lagi dalam ${waitSec} detik.`,
      });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length === 0 || password.length > 128) {
      res.status(400).json({ error: 'Sandi guru wajib diisi.' });
      return;
    }

    if (!verifyTeacherPassword(password)) {
      const nextCount = record && now < record.resetAt ? record.count + 1 : 1;
      loginAttempts.set(ip, {
        count: nextCount,
        resetAt: record && now < record.resetAt ? record.resetAt : now + RATE_WINDOW_MS,
      });
      res.status(401).json({ error: 'Sandi guru tidak sesuai.' });
      return;
    }

    loginAttempts.delete(ip);
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = now + SESSION_TTL_MS;
    sessions.set(token, { expiresAt });
    res.json({ authenticated: true, token, expiresAt });
  });

  app.post('/api/auth/teacher/logout', (req, res) => {
    const token = extractBearer(req);
    if (token) sessions.delete(token);
    res.json({ authenticated: false });
  });

  app.post('/api/auth/teacher/change-password', requireTeacher, (req, res) => {
    if (process.env.TEACHER_PASSWORD?.trim()) {
      res.status(400).json({
        error: 'Sandi guru sedang dikelola melalui variabel lingkungan server (Settings > Secrets).',
      });
      return;
    }
    const currentPassword =
      typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
    if (newPassword.length < 6 || newPassword.length > 64) {
      res.status(400).json({ error: 'Sandi baru harus terdiri dari 6 sampai 64 karakter.' });
      return;
    }
    if (!verifyTeacherPassword(currentPassword)) {
      res.status(401).json({ error: 'Sandi saat ini tidak sesuai.' });
      return;
    }
    runtimeCustomHash = hashPassword(newPassword);
    res.json({ ok: true, message: 'Sandi guru berhasil diperbarui untuk sesi server ini.' });
  });

  // Real-time AI Cheat Detection & Behavioral Integrity Analysis (server-side Gemini API)
  app.post('/api/ai/proctor', async (req, res) => {
    const body = req.body ?? {};
    const subject = typeof body.subject === 'string' ? body.subject.slice(0, 80) : 'Umum';
    const subBab = typeof body.subBab === 'string' ? body.subBab.slice(0, 120) : '';
    const elapsedSec = Number.isFinite(Number(body.elapsedSec)) ? Math.max(0, Number(body.elapsedSec)) : 0;
    const answeredCount = Number.isFinite(Number(body.answeredCount)) ? Math.max(0, Number(body.answeredCount)) : 0;
    const totalQuestions = Number.isFinite(Number(body.totalQuestions)) ? Math.max(1, Number(body.totalQuestions)) : 20;
    const avgAnswerSec = Number.isFinite(Number(body.avgAnswerSec)) ? Math.max(0, Number(body.avgAnswerSec)) : 0;
    const rapidClicks = Number.isFinite(Number(body.rapidClicks)) ? Math.max(0, Number(body.rapidClicks)) : 0;
    const shortcutAttempts = Number.isFinite(Number(body.shortcutAttempts)) ? Math.max(0, Number(body.shortcutAttempts)) : 0;
    const pasteAttempts = Number.isFinite(Number(body.pasteAttempts)) ? Math.max(0, Number(body.pasteAttempts)) : 0;
    const resizeEvents = Number.isFinite(Number(body.resizeEvents)) ? Math.max(0, Number(body.resizeEvents)) : 0;
    const mouseLeaveCount = Number.isFinite(Number(body.mouseLeaveCount)) ? Math.max(0, Number(body.mouseLeaveCount)) : 0;
    const rawViolations = Array.isArray(body.violations) ? body.violations.slice(0, 20) : [];
    const violationList = rawViolations.map((v: unknown) => {
      if (v && typeof v === 'object') {
        const o = v as Record<string, unknown>;
        return `${String(o.type ?? 'unknown').slice(0, 40)} (${String(o.time ?? '').slice(0, 25)})`;
      }
      return String(v).slice(0, 60);
    });

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Layanan AI proctor belum aktif karena GEMINI_API_KEY belum terkonfigurasi di server.',
      });
      return;
    }

    try {
      const prompt = `Analisis telemetri perilaku ujian siswa SMP kelas 7 secara objektif dan adil (tanpa menuduh langsung, gunakan bahasa evaluatif untuk guru dalam Bahasa Indonesia):
- Mapel: ${subject} (${subBab})
- Durasi berjalan: ${elapsedSec} detik
- Soal terjawab: ${answeredCount} dari ${totalQuestions}
- Rata-rata waktu per jawaban: ${avgAnswerSec.toFixed(1)} detik
- Klik cepat tidak wajar (<1.8 dtk): ${rapidClicks}
- Percobaan pintasan terlarang (Ctrl+C/F12/dll): ${shortcutAttempts}
- Percobaan salin/tempel: ${pasteAttempts}
- Perubahan ukuran jendela (potensi split-screen): ${resizeEvents}
- Kursor keluar area ujian: ${mouseLeaveCount}
- Daftar pelanggaran tercatat (${violationList.length}): ${violationList.length > 0 ? violationList.join('; ') : 'Tidak ada'}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            'Kamu adalah sistem pengawas integritas ujian pendidikan SMP yang objektif, tenang, dan membantu guru. Jangan pernah menuduh siswa secara kasar; catat indikator risiko perilaku layar secara faktual dalam Bahasa Indonesia singkat.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              riskLevel: {
                type: Type.STRING,
                description: 'Salah satu: rendah, sedang, tinggi',
              },
              integrityScore: {
                type: Type.INTEGER,
                description: 'Skor integritas 0 sampai 100',
              },
              flags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Daftar singkat indikator perilaku yang terdeteksi (maks 4 butir)',
              },
              summary: {
                type: Type.STRING,
                description: 'Ringkasan 1-2 kalimat netral untuk laporan guru',
              },
              recommendedAction: {
                type: Type.STRING,
                description: 'Saran tindak lanjut singkat bagi guru',
              },
            },
            required: ['riskLevel', 'integrityScore', 'flags', 'summary', 'recommendedAction'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      const parsed = JSON.parse(rawText);
      const level = ['rendah', 'sedang', 'tinggi'].includes(parsed.riskLevel)
        ? parsed.riskLevel
        : 'rendah';
      const score = Math.max(0, Math.min(100, Math.round(Number(parsed.integrityScore) || 100)));

      res.json({
        riskLevel: level,
        integrityScore: score,
        flags: Array.isArray(parsed.flags) ? parsed.flags.slice(0, 5).map(String) : [],
        summary: String(parsed.summary || 'Aktivitas ujian terpantau normal.'),
        recommendedAction: String(parsed.recommendedAction || 'Lanjutkan pemantauan standar.'),
        analyzedAt: new Date().toISOString(),
        model: 'gemini-4-hydrogen',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menghubungi layanan AI proctor.';
      res.status(502).json({ error: msg });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dunia Belajar Kotak server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
