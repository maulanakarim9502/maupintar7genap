import { ALL_MAPEL } from '../src/data/kurikulum';
import type { ChoiceKey } from '../src/types/curriculum';

const PLACEHOLDER_REGEX = /\b(TODO|FIXME|LOREM IPSUM|TBD|PLACEHOLDER)\b/i;

interface Issue {
  subBabId: string;
  message: string;
}

const issues: Issue[] = [];
let totalBab = 0;
let totalSubBab = 0;
let totalPilgan = 0;
let totalUraian = 0;

console.log('=== VALIDASI DATA KURIKULUM KELAS 7 SEMESTER GENAP ===\n');

for (const mapel of ALL_MAPEL) {
  let mSub = 0;
  let mPg = 0;
  let mUr = 0;

  totalBab += mapel.babs.length;

  for (const bab of mapel.babs) {
    for (const sb of bab.subBabs) {
      totalSubBab++;
      mSub++;
      totalPilgan += sb.pilgan.length;
      mPg += sb.pilgan.length;
      totalUraian += sb.uraian.length;
      mUr += sb.uraian.length;

      // 1. Check exact 20 PG
      if (sb.pilgan.length !== 20) {
        issues.push({
          subBabId: sb.id,
          message: `Jumlah PG harus 20, ditemukan ${sb.pilgan.length}`,
        });
      }

      // 2. Check PG key validity, balance (3-7), unique stems
      const keyDist: Record<ChoiceKey, number> = { A: 0, B: 0, C: 0, D: 0 };
      const stems = new Set<string>();
      for (const q of sb.pilgan) {
        if (!['A', 'B', 'C', 'D'].includes(q.kunci)) {
          issues.push({ subBabId: sb.id, message: `Kunci PG tidak valid pada ${q.id}: ${q.kunci}` });
        } else {
          keyDist[q.kunci]++;
        }
        const norm = q.soal.trim().toLowerCase();
        if (stems.has(norm)) {
          issues.push({ subBabId: sb.id, message: `Duplikat soal PG pada ${q.id}` });
        }
        stems.add(norm);
        if (PLACEHOLDER_REGEX.test(q.soal) || PLACEHOLDER_REGEX.test(q.pembahasan)) {
          issues.push({ subBabId: sb.id, message: `Placeholder terdeteksi pada PG ${q.id}` });
        }
      }
      for (const k of ['A', 'B', 'C', 'D'] as ChoiceKey[]) {
        if (keyDist[k] < 3 || keyDist[k] > 7) {
          issues.push({
            subBabId: sb.id,
            message: `Distribusi kunci PG tidak seimbang (${k}=${keyDist[k]}, harus 3-7)`,
          });
        }
      }

      // 3. Check exact 10 Uraian, total score 100, >= 6 tulis ulang
      if (sb.uraian.length !== 10) {
        issues.push({
          subBabId: sb.id,
          message: `Jumlah Uraian harus 10, ditemukan ${sb.uraian.length}`,
        });
      }
      const totalSkor = sb.uraian.reduce((s, u) => s + u.skor, 0);
      if (totalSkor !== 100) {
        issues.push({
          subBabId: sb.id,
          message: `Total skor Uraian harus 100, ditemukan ${totalSkor}`,
        });
      }
      const tulisUlangCount = sb.uraian.filter((u) => u.tipeTulisUlang).length;
      if (tulisUlangCount < 6) {
        issues.push({
          subBabId: sb.id,
          message: `Soal uraian tulis ulang harus >= 6, ditemukan ${tulisUlangCount}`,
        });
      }

      // 4. Required content sections
      if (!sb.pengertian || sb.pengertian.trim().length < 20) {
        issues.push({ subBabId: sb.id, message: 'Pengertian kosong atau terlalu singkat' });
      }
      if (sb.contoh.length < 3) {
        issues.push({ subBabId: sb.id, message: `Minimal 3 contoh, ditemukan ${sb.contoh.length}` });
      }
      if (sb.hafalkan.length < 5) {
        issues.push({ subBabId: sb.id, message: `Minimal 5 poin hafalkan, ditemukan ${sb.hafalkan.length}` });
      }
      if (sb.kosakata.length < 4) {
        issues.push({ subBabId: sb.id, message: `Minimal 4 kosakata, ditemukan ${sb.kosakata.length}` });
      }
      if (sb.rangkuman.length < 3) {
        issues.push({ subBabId: sb.id, message: `Minimal 3 poin rangkuman, ditemukan ${sb.rangkuman.length}` });
      }
      if (sb.sumber.length < 1) {
        issues.push({ subBabId: sb.id, message: 'Sumber rujukan kosong' });
      }
      if (!sb.naskahSuara || sb.naskahSuara.trim().length < 20) {
        issues.push({ subBabId: sb.id, message: 'Naskah suara MauPintar kosong' });
      }
      if (!sb.modulPorong) {
        issues.push({ subBabId: sb.id, message: 'Catatan modulPorong kosong' });
      }

      // 5. Placeholder scan
      const blob = JSON.stringify({
        pengertian: sb.pengertian,
        contoh: sb.contoh,
        penerapan: sb.penerapan,
        hafalkan: sb.hafalkan,
        rangkuman: sb.rangkuman,
      });
      if (PLACEHOLDER_REGEX.test(blob)) {
        issues.push({ subBabId: sb.id, message: 'Teks placeholder terdeteksi pada materi' });
      }
    }
  }

  console.log(
    `[OK] ${mapel.singkatan.padEnd(14)} | ${String(mapel.babs.length).padStart(2)} Bab | ${String(
      mSub
    ).padStart(2)} Sub Bab | ${String(mPg).padStart(3)} PG | ${String(mUr).padStart(3)} Uraian`
  );
}

console.log('\n--------------------------------------------------------------');
console.log(
  `TOTAL: ${ALL_MAPEL.length} Mapel | ${totalBab} Bab | ${totalSubBab} Sub Bab | ${totalPilgan} PG | ${totalUraian} Uraian`
);
console.log('--------------------------------------------------------------\n');

if (issues.length > 0) {
  console.error(`GAGAL: Ditemukan ${issues.length} masalah:`);
  for (const iss of issues.slice(0, 30)) {
    console.error(` - [${iss.subBabId}] ${iss.message}`);
  }
  process.exit(1);
}

console.log('SEMUA VALIDASI LULUS 100%!');
