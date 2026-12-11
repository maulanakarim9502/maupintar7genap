import 'dotenv/config';
import crypto from 'node:crypto';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

// Salted scrypt digest of the configured teacher passcode (plaintext is never stored in source).
const INITIAL_HASH =
  'dbk_sidoarjo_porong_v1_salt_9f4c:07d59d01d546f818329c82ecc35d7a98a4b751c410ff31f06f1f712f13caecd5ebd4b76f0ca800b73af8a4ba86a716cff373f086c4bdabcb3327c0e031ccd66f';

const SESSION_TTL_MS = 2 * 60 * 60 * 1000;
const RATE_WINDOW_MS = 5 * 60 * 1000;
const MAX_ATTEMPTS = 8;

// Signing secret for stateless HMAC session tokens (uses env var when configured, random fallback in memory).
const SESSION_SECRET =
  process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

let runtimeCustomHash: string | null = null;
const revokedJtis = new Map<string, number>();
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function pruneExpiredMaps(): void {
  const now = Date.now();
  for (const [jti, exp] of revokedJtis.entries()) {
    if (now > exp) revokedJtis.delete(jti);
  }
  for (const [ip, rec] of loginAttempts.entries()) {
    if (now > rec.resetAt) loginAttempts.delete(ip);
  }
}

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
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

function signSessionToken(expiresAt: number): string {
  const payload = Buffer.from(
    JSON.stringify({
      jti: crypto.randomBytes(16).toString('hex'),
      exp: expiresAt,
    }),
    'utf8'
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function parseAndVerifySessionToken(token: string | null): { jti: string; exp: number } | null {
  if (!token) return null;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;
  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!payload || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      jti?: unknown;
      exp?: unknown;
    };
    if (typeof decoded.jti !== 'string' || typeof decoded.exp !== 'number') return null;
    if (Date.now() > decoded.exp) return null;
    if (revokedJtis.has(decoded.jti)) return null;
    return { jti: decoded.jti, exp: decoded.exp };
  } catch {
    return null;
  }
}

function extractBearer(req: Request): string | null {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return null;
  const token = auth.slice(7).trim();
  return token.length > 0 ? token : null;
}

function requireTeacher(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearer(req);
  if (!parseAndVerifySessionToken(token)) {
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

export function createApiApp(): Express {
  const app = express();
  app.disable('x-powered-by');

  // Reconstruct /api/<route> when invoked through Vercel rewrite (/api/index?__route=...)
  app.use((req, _res, next) => {
    try {
      const parsed = new URL(req.url || '/', 'http://localhost');
      const routeParam = parsed.searchParams.get('__route');
      if (routeParam !== null) {
        parsed.searchParams.delete('__route');
        const cleanRoute = routeParam.replace(/^\/+/, '');
        const qs = parsed.searchParams.toString();
        req.url = `/api${cleanRoute ? `/${cleanRoute}` : ''}${qs ? `?${qs}` : ''}`;
      }
    } catch {
      // ignore malformed URL
    }
    next();
  });

  app.use(express.json({ limit: '100kb' }));

  app.get(['/api', '/api/index', '/api/health'], (_req, res) => {
    res.json({
      ok: true,
      runtime: process.env.VERCEL ? 'vercel-serverless' : 'node-server',
      aiConfigured: Boolean(getGeminiClient()),
    });
  });

  app.get('/api/auth/teacher/status', (req, res) => {
    pruneExpiredMaps();
    const token = extractBearer(req);
    res.json({ authenticated: Boolean(parseAndVerifySessionToken(token)) });
  });

  app.post('/api/auth/teacher', (req, res) => {
    pruneExpiredMaps();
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
    const expiresAt = now + SESSION_TTL_MS;
    const token = signSessionToken(expiresAt);
    res.json({ authenticated: true, token, expiresAt });
  });

  app.post('/api/auth/teacher/logout', (req, res) => {
    pruneExpiredMaps();
    const parsed = parseAndVerifySessionToken(extractBearer(req));
    if (parsed) {
      revokedJtis.set(parsed.jti, parsed.exp);
    }
    res.json({ authenticated: false });
  });

  app.post('/api/auth/teacher/change-password', requireTeacher, (req, res) => {
    if (process.env.TEACHER_PASSWORD?.trim()) {
      res.status(400).json({
        error:
          'Sandi guru sedang dikelola melalui variabel lingkungan server (Settings > Secrets / Environment Variables).',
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
    const note = process.env.VERCEL
      ? 'Sandi guru diperbarui sementara di sesi ini. Untuk perubahan permanen di Vercel, atur TEACHER_PASSWORD pada Environment Variables.'
      : 'Sandi guru berhasil diperbarui untuk sesi server ini.';
    res.json({ ok: true, message: note });
  });

  // Real-time AI Cheat Detection & Behavioral Integrity Analysis (server-side Gemini API)
  app.post('/api/ai/proctor', async (req, res) => {
    const body = req.body ?? {};
    const subject = typeof body.subject === 'string' ? body.subject.slice(0, 80) : 'Umum';
    const subBab = typeof body.subBab === 'string' ? body.subBab.slice(0, 120) : '';
    const elapsedSec = Number.isFinite(Number(body.elapsedSec))
      ? Math.max(0, Number(body.elapsedSec))
      : 0;
    const answeredCount = Number.isFinite(Number(body.answeredCount))
      ? Math.max(0, Number(body.answeredCount))
      : 0;
    const totalQuestions = Number.isFinite(Number(body.totalQuestions))
      ? Math.max(1, Number(body.totalQuestions))
      : 20;
    const avgAnswerSec = Number.isFinite(Number(body.avgAnswerSec))
      ? Math.max(0, Number(body.avgAnswerSec))
      : 0;
    const rapidClicks = Number.isFinite(Number(body.rapidClicks))
      ? Math.max(0, Number(body.rapidClicks))
      : 0;
    const shortcutAttempts = Number.isFinite(Number(body.shortcutAttempts))
      ? Math.max(0, Number(body.shortcutAttempts))
      : 0;
    const pasteAttempts = Number.isFinite(Number(body.pasteAttempts))
      ? Math.max(0, Number(body.pasteAttempts))
      : 0;
    const resizeEvents = Number.isFinite(Number(body.resizeEvents))
      ? Math.max(0, Number(body.resizeEvents))
      : 0;
    const mouseLeaveCount = Number.isFinite(Number(body.mouseLeaveCount))
      ? Math.max(0, Number(body.mouseLeaveCount))
      : 0;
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
        error:
          'Layanan AI proctor belum aktif karena GEMINI_API_KEY belum terkonfigurasi di server.',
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

  // Always respond with JSON for unmatched /api/* routes (never HTML)
  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'Endpoint API tidak ditemukan.' });
  });

  // JSON error handler for /api/* errors (including malformed JSON payloads)
  app.use('/api', (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const status =
      typeof (err as { status?: unknown })?.status === 'number'
        ? (err as { status: number }).status
        : 500;
    const message =
      status === 400
        ? 'Format permintaan JSON tidak valid.'
        : 'Terjadi gangguan pada server API.';
    res.status(status).json({ error: message });
  });

  return app;
}

const serverlessApp = createApiApp();

export default function handler(req: Request, res: Response) {
  return serverlessApp(req, res);
}
