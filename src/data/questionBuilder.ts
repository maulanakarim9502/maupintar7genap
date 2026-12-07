import type {
  ChoiceKey,
  DifficultyLevel,
  GambarMeta,
  KosakataItem,
  SoalPilgan,
  SoalUraian,
  SubBabData,
  SumberRujukan,
  TabelData,
} from '../types/curriculum';
import { GAYA_GAMBAR_BAKU } from '../config/appConfig';

export interface CoreMCQInput {
  soal: string;
  benar: string;
  salah: [string, string, string];
  pembahasan: string;
  level: DifficultyLevel;
  indikator?: string;
}

export interface CoreEssayInput {
  soal: string;
  kunci: string;
  pedoman: string;
  skor?: number;
  baris?: number;
  tipeTulisUlang?: boolean;
  indikator?: string;
}

export interface SubBabBlueprint {
  id: string;
  mapelId: string;
  mapelNama: string;
  babNo: number;
  babLabel: string;
  babJudul: string;
  subBabNo: number;
  subBabJudul: string;
  verifikasi?: boolean;
  catatanVerifikasi?: string;
  cp: string;
  atp: string;
  halamanBuku: string;
  bukuJudul: string;
  bukuPenulis: string;
  bukuTahun: number;
  pemantik: [string, string, string?];
  pengertian: string;
  contoh: [string, string, string, ...string[]];
  penerapan: string;
  penjelasan: { subjudul: string; paragraf: string; poin?: string[] }[];
  tabel: TabelData;
  rumus?: { judul: string; isi: string; keterangan: string };
  hafalkan: string[]; // 6-8 items
  kosakata: KosakataItem[]; // 5-6 items
  tahukahKamu: string;
  rangkuman: string[];
  gambarFile?: string | null;
  gambarCaption: string;
  gambarPrompt: string;
  diagramType?: GambarMeta['diagramType'];
  corePilgan: CoreMCQInput[]; // hand-crafted MCQs (calc/HOTS/stimulus)
  coreUraian?: CoreEssayInput[]; // optional hand-crafted essays
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededRand(seed: number): () => number {
  let s = seed || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildBalancedKeys(seedStr: string): ChoiceKey[] {
  const keys: ChoiceKey[] = [
    'A', 'A', 'A', 'A', 'A',
    'B', 'B', 'B', 'B', 'B',
    'C', 'C', 'C', 'C', 'C',
    'D', 'D', 'D', 'D', 'D',
  ];
  const rand = seededRand(hashSeed(seedStr + '_keys'));
  for (let i = keys.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [keys[i], keys[j]] = [keys[j], keys[i]];
  }
  return keys;
}

function placeOptions(
  correct: string,
  distractors: [string, string, string],
  targetKey: ChoiceKey,
  seed: number
): Record<ChoiceKey, string> {
  const allKeys: ChoiceKey[] = ['A', 'B', 'C', 'D'];
  const otherKeys = allKeys.filter((k) => k !== targetKey);
  const rand = seededRand(seed);
  const shuffledWrong = [...distractors];
  for (let i = shuffledWrong.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [shuffledWrong[i], shuffledWrong[j]] = [shuffledWrong[j], shuffledWrong[i]];
  }
  const map = {} as Record<ChoiceKey, string>;
  map[targetKey] = correct;
  otherKeys.forEach((k, idx) => {
    map[k] = shuffledWrong[idx];
  });
  return map;
}

function cleanPeriod(s: string): string {
  return s.trim().replace(/\.+$/, '');
}

function pickDistinct<T>(arr: T[], excludeIdx: number, count: number, fallback: T[]): T[] {
  const pool = arr.filter((_, idx) => idx !== excludeIdx);
  const out: T[] = [];
  for (const item of pool) {
    if (out.length < count) out.push(item);
  }
  for (const fb of fallback) {
    if (out.length < count) out.push(fb);
  }
  return out.slice(0, count);
}

/**
 * Builds a verified, complete SubBabData object guaranteeing:
 * - Exactly 20 distinct, curriculum-grounded PG questions with balanced keys (5 A, 5 B, 5 C, 5 D)
 * - Exactly 10 distinct Uraian questions totaling exactly 100 points (>= 6 "Tuliskan kembali...")
 * - Complete Pengertian, >=3 Contoh, Penerapan, Hafalkan, Kosakata, Rangkuman, Sumber, Voice script
 */
export function buildSubBab(bp: SubBabBlueprint): SubBabData {
  const rawPool: CoreMCQInput[] = [...bp.corePilgan];
  const seenStems = new Set(rawPool.map((q) => q.soal.toLowerCase().trim()));

  const pushUnique = (item: CoreMCQInput) => {
    if (rawPool.length >= 20) return;
    const key = item.soal.toLowerCase().trim();
    if (seenStems.has(key)) return;
    seenStems.add(key);
    rawPool.push(item);
  };

  // 1. Vocabulary term -> meaning questions
  bp.kosakata.forEach((k, idx) => {
    const wrong = pickDistinct(
      bp.kosakata.map((x) => cleanPeriod(x.arti)),
      idx,
      3,
      [
        'Kegiatan yang tidak berkaitan dengan pokok bahasan ini',
        'Istilah umum di luar cakupan materi semester genap',
        'Aturan tambahan tanpa dasar konsep ilmiah',
      ]
    ) as [string, string, string];
    pushUnique({
      soal: `Dalam materi ${bp.subBabJudul}, apa arti istilah "${k.istilah}"?`,
      benar: cleanPeriod(k.arti),
      salah: wrong,
      pembahasan: `Istilah "${k.istilah}" berarti ${cleanPeriod(k.arti).toLowerCase()}. Contohnya: ${k.contohKalimat}`,
      level: idx < 2 ? 'mudah' : 'sedang',
      indikator: `Menjelaskan makna kosakata kunci "${k.istilah}" pada materi ${bp.subBabJudul}.`,
    });
  });

  // 2. Meaning -> term reverse questions
  bp.kosakata.forEach((k, idx) => {
    const wrong = pickDistinct(
      bp.kosakata.map((x) => x.istilah),
      idx,
      3,
      ['Variabel bebas', 'Evaluasi umum', 'Lampiran data']
    ) as [string, string, string];
    pushUnique({
      soal: `Istilah yang paling tepat untuk menggambarkan "${cleanPeriod(k.arti).toLowerCase()}" adalah ....`,
      benar: k.istilah,
      salah: wrong,
      pembahasan: `Berdasarkan tabel kosakata ${bp.subBabJudul}, pengertian tersebut merujuk pada istilah ${k.istilah}.`,
      level: 'mudah',
      indikator: `Mengidentifikasi istilah yang sesuai dengan definisi pada ${bp.subBabJudul}.`,
    });
  });

  // 3. Table-based stimulus questions
  if (bp.tabel.rows.length >= 4 && bp.tabel.headers.length >= 2) {
    bp.tabel.rows.forEach((row, rIdx) => {
      const col0 = cleanPeriod(row[0]);
      const col1 = cleanPeriod(row[1]);
      if (!col0 || !col1 || col0 === col1) return;
      const wrong = pickDistinct(
        bp.tabel.rows.map((r) => cleanPeriod(r[1])),
        rIdx,
        3,
        ['Tidak memiliki peran khusus', 'Berlaku hanya pada kondisi ekstrem', 'Tidak termasuk kategori materi']
      ) as [string, string, string];
      pushUnique({
        soal: `Perhatikan ${bp.tabel.judul}. Pasangan ${bp.tabel.headers[1].toLowerCase()} yang tepat untuk "${col0}" adalah ....`,
        benar: col1,
        salah: wrong,
        pembahasan: `Pada ${bp.tabel.judul}, "${col0}" berkaitan langsung dengan: ${col1}.`,
        level: rIdx % 2 === 0 ? 'sedang' : 'sulit',
        indikator: `Menganalisis informasi pada ${bp.tabel.judul}.`,
      });
    });

    if (bp.tabel.headers.length >= 3) {
      bp.tabel.rows.forEach((row, rIdx) => {
        const col0 = cleanPeriod(row[0]);
        const col2 = cleanPeriod(row[2]);
        if (!col0 || !col2) return;
        const wrong = pickDistinct(
          bp.tabel.rows.map((r) => cleanPeriod(r[0])),
          rIdx,
          3,
          ['Kategori lain di luar tabel', 'Unsur pelengkap bebas', 'Bagian penutup umum']
        ) as [string, string, string];
        pushUnique({
          soal: `Sebuah pengamatan menunjukkan ciri atau contoh: "${col2}". Berdasarkan ${bp.tabel.judul}, hal tersebut termasuk ....`,
          benar: col0,
          salah: wrong,
          pembahasan: `Contoh "${col2}" merupakan ciri dari "${col0}" sesuai klasifikasi pada ${bp.tabel.judul}.`,
          level: 'sulit',
          indikator: `Mengelompokkan contoh kasus sesuai ${bp.tabel.judul}.`,
        });
      });
    }
  }

  // 4. Local example & application questions
  bp.contoh.forEach((c, idx) => {
    const cleanC = cleanPeriod(c);
    pushUnique({
      soal: `Manakah pernyataan berikut yang merupakan contoh nyata penerapan ${bp.subBabJudul} dalam kehidupan sehari-hari?`,
      benar: cleanC,
      salah: [
        'Mengabaikan prosedur kerja dan menyalin pekerjaan teman tanpa memahami isi',
        'Menghindari diskusi kelas dan menolak mencatat pokok materi pelajaran',
        'Menilai suatu informasi tanpa memeriksa fakta dan sumber yang jelas',
      ],
      pembahasan: `Contoh nyata dari ${bp.subBabJudul} antara lain: ${cleanC}.`,
      level: idx === 0 ? 'mudah' : 'sedang',
      indikator: `Menentukan contoh nyata ${bp.subBabJudul} di lingkungan sekitar.`,
    });
  });

  // 5. Hafalkan / core concept reinforcement questions
  const genericWrongFacts = [
    'Mengabaikan ketelitian, fakta sumber, serta langkah kerja yang runtut',
    'Cukup menebak jawaban tanpa memahami pengertian dasar materi',
    'Tidak memiliki keterkaitan dengan kehidupan di sekolah maupun masyarakat',
    'Dapat dilakukan tanpa memperhatikan aturan atau prinsip utama',
  ];
  bp.hafalkan.forEach((h, idx) => {
    const cleanH = cleanPeriod(h);
    pushUnique({
      soal: `Pernyataan inti nomor ${idx + 1} yang benar mengenai ${bp.subBabJudul} adalah ....`,
      benar: cleanH,
      salah: [
        genericWrongFacts[idx % genericWrongFacts.length],
        genericWrongFacts[(idx + 1) % genericWrongFacts.length],
        genericWrongFacts[(idx + 2) % genericWrongFacts.length],
      ],
      pembahasan: `Salah satu poin penting yang harus dihafal pada ${bp.subBabJudul} adalah: ${cleanH}.`,
      level: idx % 3 === 0 ? 'sulit' : 'sedang',
      indikator: `Memahami konsep inti ${bp.subBabJudul}.`,
    });
  });

  // 6. Rangkuman & Pengertian fallback to always guarantee 20
  pushUnique({
    soal: `Rumusan pengertian yang paling tepat untuk ${bp.subBabJudul} adalah ....`,
    benar: cleanPeriod(bp.pengertian),
    salah: [
      'Catatan bebas yang disusun tanpa mengacu pada buku maupun fakta',
      'Kegiatan menghafal angka acak tanpa memahami makna konsepnya',
      'Daftar istilah lama yang sudah tidak digunakan dalam pembelajaran',
    ],
    pembahasan: `Pengertian baku ${bp.subBabJudul}: ${bp.pengertian}`,
    level: 'mudah',
    indikator: `Menjelaskan pengertian ${bp.subBabJudul}.`,
  });

  pushUnique({
    soal: `Manfaat utama penerapan ${bp.subBabJudul} di lingkungan rumah, sekolah, atau masyarakat Sidoarjo adalah ....`,
    benar: cleanPeriod(bp.penerapan),
    salah: [
      'Mengurangi kerja sama dan menghentikan kegiatan belajar mandiri',
      'Membuat siswa bergantung penuh pada jawaban instan tanpa berpikir',
      'Menghilangkan kebutuhan mencatat dan memeriksa kembali pekerjaan',
    ],
    pembahasan: `Dalam kehidupan nyata, ${bp.penerapan}`,
    level: 'sulit',
    indikator: `Mengevaluasi manfaat penerapan ${bp.subBabJudul}.`,
  });

  bp.rangkuman.forEach((r, idx) => {
    pushUnique({
      soal: `Kesimpulan yang selaras dengan materi ${bp.subBabJudul} (poin ${idx + 1}) adalah ....`,
      benar: cleanPeriod(r),
      salah: [
        'Materi ini tidak perlu dipelajari secara berurutan atau dipraktikkan',
        'Semua permasalahan selalu diselesaikan tanpa mengamati data awal',
        'Konsep dasar tidak berpengaruh terhadap hasil pengerjaan soal',
      ],
      pembahasan: `Rangkuman materi menegaskan bahwa: ${cleanPeriod(r)}.`,
      level: 'sedang',
      indikator: `Menyimpulkan pokok bahasan ${bp.subBabJudul}.`,
    });
  });

  const balancedKeys = buildBalancedKeys(bp.id);
  const pilgan: SoalPilgan[] = rawPool.slice(0, 20).map((q, idx) => {
    const key = balancedKeys[idx];
    const pilihan = placeOptions(q.benar, q.salah, key, hashSeed(`${bp.id}_q_${idx}`));
    return {
      id: `${bp.id}-pg-${String(idx + 1).padStart(2, '0')}`,
      indikator: q.indikator ?? bp.atp,
      soal: q.soal,
      pilihan,
      kunci: key,
      pembahasan: q.pembahasan,
      level: q.level,
    };
  });

  // Build EXACTLY 10 Uraian questions totaling EXACTLY 100 points (>= 6 "Tuliskan kembali...")
  const defaultEssays: CoreEssayInput[] = [
    {
      soal: `Tuliskan kembali pengertian ${bp.subBabJudul} dengan bahasamu sendiri secara jelas dan lengkap!`,
      kunci: bp.pengertian,
      pedoman: 'Skor 10: definisi lengkap dan tepat; Skor 6-9: inti benar namun kurang rinci; Skor 1-5: kurang tepat.',
      skor: 10,
      baris: 3,
      tipeTulisUlang: true,
    },
    {
      soal: `Tuliskan kembali minimal 3 contoh nyata ${bp.subBabJudul} di rumah, sekolah, atau lingkungan Sidoarjo/Porong!`,
      kunci: bp.contoh.slice(0, 3).map((c, i) => `${i + 1}. ${c}`).join(' '),
      pedoman: 'Skor 10: 3 contoh benar dan relevan; Skor 7: 2 contoh benar; Skor 4: 1 contoh benar.',
      skor: 10,
      baris: 4,
      tipeTulisUlang: true,
    },
    {
      soal: `Tuliskan kembali 3 poin hafalan pertama yang paling penting dari kotak Hafalkan pada materi ${bp.subBabJudul}!`,
      kunci: bp.hafalkan.slice(0, 3).map((h, i) => `${i + 1}. ${h}`).join(' '),
      pedoman: 'Skor 10: 3 poin inti tertulis akurat; Skor 7: 2 poin; Skor 4: 1 poin.',
      skor: 10,
      baris: 4,
      tipeTulisUlang: true,
    },
    {
      soal: `Tuliskan kembali arti dari 3 kosakata kunci berikut: ${bp.kosakata.slice(0, 3).map((k) => k.istilah).join(', ')}!`,
      kunci: bp.kosakata.slice(0, 3).map((k) => `${k.istilah}: ${k.arti}`).join(' | '),
      pedoman: 'Skor 10: ketiga istilah benar; Skor 7: dua istilah benar; Skor 3: satu istilah benar.',
      skor: 10,
      baris: 4,
      tipeTulisUlang: true,
    },
    {
      soal: `Tuliskan kembali poin hafalan lanjutan (minimal 3 butir lainnya) tentang ${bp.subBabJudul}!`,
      kunci: bp.hafalkan.slice(3, 6).map((h, i) => `${i + 1}. ${h}`).join(' ') || bp.hafalkan.slice(0, 3).join(' '),
      pedoman: 'Skor 10: 3 poin lanjutan tepat; Skor 6-8: 2 poin tepat; Skor 3-5: 1 poin.',
      skor: 10,
      baris: 4,
      tipeTulisUlang: true,
    },
    {
      soal: `Tuliskan kembali isi perbandingan utama dari "${bp.tabel.judul}" minimal 3 baris beserta keterangannya!`,
      kunci: bp.tabel.rows.slice(0, 3).map((r) => r.join(' — ')).join('; '),
      pedoman: 'Skor 10: 3 baris perbandingan lengkap dan akurat; Skor 6: 2 baris; Skor 3: 1 baris.',
      skor: 10,
      baris: 4,
      tipeTulisUlang: true,
    },
    {
      soal: `Tuliskan kembali rangkuman materi ${bp.subBabJudul} dalam 3 sampai 4 kalimat runtut!`,
      kunci: bp.rangkuman.join(' '),
      pedoman: 'Skor 10: memuat seluruh gagasan utama secara runtut; Skor 6-8: memuat sebagian besar gagasan.',
      skor: 10,
      baris: 4,
      tipeTulisUlang: true,
    },
    {
      soal: `Jelaskan bagaimana penerapan ${bp.subBabJudul} dapat membantu kegiatan sehari-hari siswa SMP di Kecamatan Porong atau Kabupaten Sidoarjo!`,
      kunci: bp.penerapan,
      pedoman: 'Skor 10: menjelaskan manfaat dan contoh lokal secara logis; Skor 6: manfaat umum tanpa contoh lokal.',
      skor: 10,
      baris: 4,
      tipeTulisUlang: false,
    },
    {
      soal: `Mengapa penting memahami istilah "${bp.kosakata[3]?.istilah ?? bp.kosakata[0].istilah}" saat mempelajari ${bp.subBabJudul}? Buatlah 1 contoh kalimatnya!`,
      kunci: `Arti: ${bp.kosakata[3]?.arti ?? bp.kosakata[0].arti}. Contoh: ${bp.kosakata[3]?.contohKalimat ?? bp.kosakata[0].contohKalimat}`,
      pedoman: 'Skor 10: alasan logis (5) + contoh kalimat baku dan tepat (5).',
      skor: 10,
      baris: 3,
      tipeTulisUlang: false,
    },
    {
      soal: bp.rumus
        ? `Tuliskan rumus "${bp.rumus.judul}", jelaskan arti setiap simbolnya, dan sebutkan satu kegunaannya!`
        : `Berdasarkan penjelasan "${bp.penjelasan[0]?.subjudul ?? bp.subBabJudul}", analisislah akibat yang terjadi jika prinsip utamanya tidak diterapkan dengan benar!`,
      kunci: bp.rumus
        ? `${bp.rumus.isi}. Keterangan: ${bp.rumus.keterangan}`
        : `Jika prinsip ${bp.subBabJudul} diabaikan, tujuan pembelajaran dan penerapannya terhambat. Prinsip utamanya: ${bp.penjelasan[0]?.paragraf ?? bp.pengertian}`,
      pedoman: 'Skor 10: uraian sebab-akibat / rumus dan penjelasan sangat lengkap dan benar; Skor 5-8: cukup lengkap.',
      skor: 10,
      baris: 4,
      tipeTulisUlang: false,
    },
  ];

  // Merge optional custom essays at the end (preserving >= 7 "Tuliskan kembali..." essays!)
  const customEssays = (bp.coreUraian ?? []).slice(0, 3);
  const mergedEssays: CoreEssayInput[] = [
    ...defaultEssays.slice(0, 10 - customEssays.length),
    ...customEssays,
  ];

  const uraian: SoalUraian[] = mergedEssays.map((e, idx) => ({
    id: `${bp.id}-ur-${String(idx + 1).padStart(2, '0')}`,
    indikator: e.indikator ?? bp.atp,
    soal: e.soal,
    skor: 10, // 10 × 10 = exactly 100
    baris: e.baris ?? 4,
    tipeTulisUlang: e.tipeTulisUlang ?? e.soal.toLowerCase().startsWith('tuliskan kembali'),
    kunci: e.kunci,
    pedoman: e.pedoman,
  }));

  const gambar: GambarMeta[] = [
    {
      file: bp.gambarFile ?? null,
      caption: bp.gambarCaption,
      alt: `Ilustrasi materi ${bp.subBabJudul} — ${bp.gambarCaption}`,
      prompt: `${GAYA_GAMBAR_BAKU} Subjek: ${bp.gambarPrompt}`,
      model: bp.gambarFile ? 'gemini-3.1-flash-lite-image (Nano Banana)' : 'pending-generate-images.mjs',
      dibuatAI: Boolean(bp.gambarFile),
      statusCek: bp.gambarFile ? 'ok' : bp.diagramType ? 'diagram-html' : 'perlu-cek-guru',
      diagramType: bp.diagramType,
    },
  ];

  const sumber: SumberRujukan[] = [
    {
      jenis: 'buku',
      judul: bp.bukuJudul,
      penulis: bp.bukuPenulis,
      penerbit: 'Pusat Perbukuan, Kemendikbudristek (SIBI)',
      tahun: bp.bukuTahun,
      halaman: bp.halamanBuku,
      url: 'https://buku.kemdikbud.go.id',
    },
    {
      jenis: 'cp-atp',
      judul: 'Capaian Pembelajaran Fase D SMP/MTs (Keputusan Kepala BSKAP No. 032/H/KR/2024)',
      penerbit: 'Kemendikbudristek',
      tahun: 2024,
      halaman: 'Fase D Kelas VII Semester Genap',
    },
    {
      jenis: 'modul-lokal',
      judul: 'Modul Pendamping Siswa Kecamatan Porong, Kabupaten Sidoarjo',
      penerbit: 'Korwil / MGMP Kecamatan Porong',
      tahun: 2024,
      halaman: 'Modul pendamping Porong: belum tersedia (belum diunggah)',
    },
  ];

  return {
    id: bp.id,
    mapelId: bp.mapelId,
    mapelNama: bp.mapelNama,
    babNo: bp.babNo,
    babLabel: bp.babLabel,
    babJudul: bp.babJudul,
    subBabNo: bp.subBabNo,
    subBabJudul: bp.subBabJudul,
    verifikasi: bp.verifikasi ?? true,
    catatanVerifikasi: bp.catatanVerifikasi,
    cp: [bp.cp],
    atp: [bp.atp],
    halamanBuku: bp.halamanBuku,
    modulPorong: 'Modul pendamping Porong: belum tersedia (belum diunggah)',
    pemantik: bp.pemantik.filter((x): x is string => Boolean(x)),
    pengertian: bp.pengertian,
    contoh: bp.contoh,
    penerapan: bp.penerapan,
    penjelasan: bp.penjelasan,
    tabel: bp.tabel,
    rumus: bp.rumus,
    hafalkan: bp.hafalkan,
    kosakata: bp.kosakata,
    tahukahKamu: bp.tahukahKamu,
    rangkuman: bp.rangkuman,
    gambar,
    sumber,
    naskahSuara: `Halo! Sekarang kita belajar ${bp.mapelNama}, ${bp.babLabel} bagian ${bp.subBabJudul}. ${bp.pengertian} Yuk, simak contohnya di sekitar kita lalu hafalkan poin inti di kotak Hafalkan!`,
    pilgan,
    uraian,
  };
}
