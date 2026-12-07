import { useMemo, useState } from 'react';
import { Printer, Lock, FileText, CheckSquare, Square, BookOpen } from 'lucide-react';
import { ALL_MAPEL } from '../data/kurikulum';
import type { ChoiceKey, SubBabData } from '../types/curriculum';
import { APP_BRAND_ORG, APP_NAME, APP_REGION, LOGO_PATH } from '../config/appConfig';
import { EduDiagram } from './EduDiagram';
import { stopSpeaking } from '../utils/audio';

export type PrintDocType = 'materi' | 'pilgan' | 'uraian' | 'paket-hafalan';

interface PrintCenterProps {
  teacherToken: string | null;
  initialMapelId?: string;
  initialSubBabId?: string;
  initialType?: PrintDocType;
  onRequestTeacherAuth: () => void;
}

export function PrintCenter({
  teacherToken,
  initialMapelId,
  initialSubBabId,
  initialType = 'paket-hafalan',
  onRequestTeacherAuth,
}: PrintCenterProps) {
  const [selectedMapelId, setSelectedMapelId] = useState(initialMapelId || ALL_MAPEL[0].id);
  const currentMapel = useMemo(
    () => ALL_MAPEL.find((m) => m.id === selectedMapelId) ?? ALL_MAPEL[0],
    [selectedMapelId]
  );

  const [selectedSubIds, setSelectedSubIds] = useState<string[]>(() => {
    if (initialSubBabId) return [initialSubBabId];
    return [currentMapel.babs[0].subBabs[0].id];
  });
  const [docType, setDocType] = useState<PrintDocType>(initialType);
  const [includeKeys, setIncludeKeys] = useState(false);
  const [includeRewriteSheet, setIncludeRewriteSheet] = useState(true);
  const [includeCover, setIncludeCover] = useState(true);

  if (!teacherToken) {
    return (
      <div className="no-print max-w-xl mx-auto py-12 text-center">
        <div className="bg-white dark:bg-slate-900 block-card rounded-2xl p-8 space-y-4">
          <div className="w-14 h-14 mx-auto rounded-xl bg-slate-900 text-white flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="font-pixel text-xl text-slate-900 dark:text-white">
            Pusat Cetak Terkunci
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Akses pencetakan A4 (Materi Lengkap, Soal Pilihan Ganda, Soal Uraian, Kunci Jawaban, dan Paket Belajar Hafalan) dilindungi sandi rahasia khusus guru agar soal dan kunci tidak disalahgunakan siswa.
          </p>
          <button
            type="button"
            onClick={onRequestTeacherAuth}
            className="btn-block px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            Masuk dengan Sandi Guru
          </button>
        </div>
      </div>
    );
  }

  const allSubBabsOfMapel: SubBabData[] = currentMapel.babs.flatMap((b) => b.subBabs);
  const chosenSubBabs = allSubBabsOfMapel.filter((s) => selectedSubIds.includes(s.id));

  function handleChangeMapel(newId: string) {
    setSelectedMapelId(newId);
    const m = ALL_MAPEL.find((x) => x.id === newId);
    if (m && m.babs[0]?.subBabs[0]) {
      setSelectedSubIds([m.babs[0].subBabs[0].id]);
    } else {
      setSelectedSubIds([]);
    }
  }

  function toggleSub(id: string) {
    setSelectedSubIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function selectAllInMapel() {
    setSelectedSubIds(allSubBabsOfMapel.map((s) => s.id));
  }

  function selectBab(babId: string) {
    const bab = currentMapel.babs.find((b) => b.id === babId);
    if (!bab) return;
    const ids = bab.subBabs.map((s) => s.id);
    const allSelected = ids.every((i) => selectedSubIds.includes(i));
    if (allSelected) {
      setSelectedSubIds((prev) => prev.filter((x) => !ids.includes(x)));
    } else {
      setSelectedSubIds((prev) => Array.from(new Set([...prev, ...ids])));
    }
  }

  function handlePrint() {
    stopSpeaking();
    window.print();
  }

  const choices: ChoiceKey[] = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-6">
      {/* Control Panel (hidden during print) */}
      <section className="no-print bg-white dark:bg-slate-900 block-card rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h1 className="font-pixel text-lg sm:text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <Printer className="w-5 h-5 text-emerald-600" />
              Pusat Cetak A4 (TNR 11 pt)
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Otomatis mematikan tema game: kertas A4 potret, latar putih polos, font Times New Roman 11 pt, hemat tinta.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={chosenSubBabs.length === 0}
              onClick={handlePrint}
              className="btn-block px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm disabled:opacity-50 flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Cetak / Simpan PDF ({chosenSubBabs.length} sub bab)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Step 1: Subject */}
          <div className="space-y-2">
            <label htmlFor="print-mapel" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              1. Pilih Mata Pelajaran
            </label>
            <select
              id="print-mapel"
              value={selectedMapelId}
              onChange={(e) => handleChangeMapel(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm"
            >
              {ALL_MAPEL.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nama} ({m.babs.length} bab)
                </option>
              ))}
            </select>

            <div className="pt-2 space-y-2">
              <span className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                2. Jenis Dokumen
              </span>
              {(
                [
                  { id: 'paket-hafalan', label: 'Paket Belajar Hafalan (Materi + Uraian)' },
                  { id: 'materi', label: 'Materi Lengkap Saja' },
                  { id: 'pilgan', label: 'Soal Pilihan Ganda (20 / sub bab)' },
                  { id: 'uraian', label: 'Soal Uraian (10 / sub bab + garis)' },
                ] as { id: PrintDocType; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDocType(opt.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg border text-xs sm:text-sm font-medium flex items-center gap-2 cursor-pointer ${
                    docType === opt.id
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.id === 'paket-hafalan' ? (
                    <BookOpen className="w-4 h-4 shrink-0" />
                  ) : (
                    <FileText className="w-4 h-4 shrink-0" />
                  )}
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Bab & Sub Bab selector */}
          <div className="space-y-2 lg:col-span-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                3. Pilih Bab / Sub Bab (bisa lebih dari satu)
              </span>
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={selectAllInMapel}
                  className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline cursor-pointer"
                >
                  Pilih semua ({allSubBabsOfMapel.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSubIds([])}
                  className="text-slate-500 hover:underline cursor-pointer"
                >
                  Kosongkan
                </button>
              </div>
            </div>

            <div className="max-h-60 overflow-y-auto border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
              {currentMapel.babs.map((bab) => {
                const allBabChecked = bab.subBabs.every((s) => selectedSubIds.includes(s.id));
                return (
                  <div key={bab.id} className="p-3 bg-slate-50/70 dark:bg-slate-800/40 space-y-2">
                    <button
                      type="button"
                      onClick={() => selectBab(bab.id)}
                      className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-white cursor-pointer"
                    >
                      {allBabChecked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span>
                        {bab.label}: {bab.judul}
                      </span>
                    </button>
                    <div className="pl-6 space-y-1.5">
                      {bab.subBabs.map((s) => {
                        const checked = selectedSubIds.includes(s.id);
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => toggleSub(s.id)}
                            className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                          >
                            {checked ? (
                              <CheckSquare className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            ) : (
                              <Square className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            )}
                            <span>
                              Sub Bab {s.subBabNo}: {s.subBabJudul}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              {docType !== 'materi' && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeKeys}
                    onChange={(e) => setIncludeKeys(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600"
                  />
                  <span>Sertakan Kunci Jawaban Guru (halaman akhir terpisah)</span>
                </label>
              )}
              {docType === 'paket-hafalan' && (
                <>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeCover}
                      onChange={(e) => setIncludeCover(e.target.checked)}
                      className="w-4 h-4 accent-emerald-600"
                    />
                    <span>Sampul &amp; Peta Bab</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeRewriteSheet}
                      onChange={(e) => setIncludeRewriteSheet(e.target.checked)}
                      className="w-4 h-4 accent-emerald-600"
                    />
                    <span>Lembar "Tulis Ulang Materi" (bergaris)</span>
                  </label>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          LIVE A4 PREVIEW & ACTUAL PRINT DOCUMENT (Times New Roman 11 pt)
         ================================================================= */}
      {chosenSubBabs.length === 0 ? (
        <div className="no-print text-center py-12 text-sm text-slate-500">
          Pilih minimal satu sub bab di atas untuk melihat pratinjau cetak A4.
        </div>
      ) : (
        <div className="print-sheet-frame mx-auto max-w-[210mm] bg-white border border-slate-300 shadow-md p-[15mm] sm:p-[18mm] print-document">
          {/* Optional Cover + Peta Bab for Paket Belajar Hafalan */}
          {docType === 'paket-hafalan' && includeCover && (
            <div className="mb-6">
              <div className="flex items-center gap-4 border-b-2 border-black pb-3 mb-6">
                <img src={LOGO_PATH} alt={APP_BRAND_ORG} className="w-16 h-16 object-contain" />
                <div>
                  <div style={{ fontSize: '13pt', fontWeight: 700 }}>{APP_BRAND_ORG.toUpperCase()}</div>
                  <div style={{ fontSize: '11pt' }}>{APP_NAME} · SMP/MTs Kelas VII Semester Genap</div>
                  <div style={{ fontSize: '9.5pt' }}>Kurikulum Merdeka Fase D · {APP_REGION}</div>
                </div>
              </div>

              <div className="text-center py-10 border border-black px-6 mb-6">
                <p style={{ textAlign: 'center', fontWeight: 700, fontSize: '12pt' }}>
                  PAKET BELAJAR HAFALAN &amp; LATIHAN TULIS ULANG
                </p>
                <h1 style={{ fontSize: '15pt', marginTop: '8pt' }}>{currentMapel.nama.toUpperCase()}</h1>
                <p style={{ textAlign: 'center', marginTop: '6pt' }}>
                  SMP/MTs Kelas VII · Semester Genap · {chosenSubBabs.length} Sub Bab
                </p>
                <div className="mt-8 text-left max-w-sm mx-auto space-y-2" style={{ fontSize: '11pt' }}>
                  <div>Nama Siswa : ........................................................</div>
                  <div>Kelas / No.  : ........................................................</div>
                  <div>Tanggal      : ........................................................</div>
                </div>
              </div>

              <h2>Peta Bab &amp; Tujuan Pembelajaran</h2>
              <table>
                <thead>
                  <tr>
                    <th>Bab / Sub Bab</th>
                    <th>Capaian / Tujuan Pembelajaran</th>
                    <th>Halaman Buku</th>
                  </tr>
                </thead>
                <tbody>
                  {chosenSubBabs.map((s) => (
                    <tr key={s.id}>
                      <td>
                        <strong>{s.babLabel}</strong> — {s.subBabJudul}
                      </td>
                      <td>{s.atp[0]}</td>
                      <td>{s.halamanBuku}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p style={{ fontSize: '10pt', marginTop: '8pt' }}>
                <strong>Petunjuk Belajar:</strong> (1) Baca materi dengan tenang, (2) Hafalkan kotak <em>Hafalkan</em>, (3) Tutup materi lalu kerjakan 10 soal uraian dengan menulis ulang menggunakan bahasamu sendiri, (4) Cocokkan kembali dengan materi.
              </p>
            </div>
          )}

          {/* Render each selected sub bab */}
          {chosenSubBabs.map((sub, sIdx) => {
            const needBreak =
              (docType === 'paket-hafalan' && includeCover) || sIdx > 0;
            return (
              <article key={sub.id} className={needBreak ? 'print-page-break' : ''}>
                {/* Clean document header + student identity */}
                <div className="flex items-center justify-between border-b border-black pb-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <img src={LOGO_PATH} alt="" className="w-9 h-9 object-contain" />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '11pt' }}>
                        {sub.mapelNama} — {sub.babLabel}: {sub.babJudul}
                      </div>
                      <div style={{ fontSize: '9.5pt' }}>
                        {APP_NAME} · Kelas VII Semester Genap · {APP_REGION}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: '9pt', textAlign: 'right' }}>
                    {docType === 'materi' && 'MATERI LENGKAP'}
                    {docType === 'pilgan' && 'SOAL PILIHAN GANDA'}
                    {docType === 'uraian' && 'SOAL URAIAN'}
                    {docType === 'paket-hafalan' && 'PAKET HAFALAN'}
                  </div>
                </div>

                {(docType === 'pilgan' || docType === 'uraian') && (
                  <table style={{ marginBottom: '10pt' }}>
                    <tbody>
                      <tr>
                        <td style={{ width: '55%' }}>Nama : ..................................................</td>
                        <td style={{ width: '22%' }}>Kelas : ..............</td>
                        <td style={{ width: '23%' }}>Nilai : ..............</td>
                      </tr>
                      <tr>
                        <td>Sub Bab : {sub.subBabJudul}</td>
                        <td colSpan={2}>Tanggal : ............................</td>
                      </tr>
                    </tbody>
                  </table>
                )}

                <h1>
                  Sub Bab {sub.subBabNo}. {sub.subBabJudul}
                </h1>

                {/* MATERI SECTION */}
                {(docType === 'materi' || docType === 'paket-hafalan') && (
                  <div>
                    <div className="border border-black p-2.5 my-2 print-avoid-break">
                      <p style={{ marginBottom: '3pt' }}>
                        <strong>Pengertian:</strong> {sub.pengertian}
                      </p>
                      <p style={{ marginBottom: '2pt' }}>
                        <strong>Contoh Nyata:</strong>
                      </p>
                      <ol className="list-decimal pl-5 my-1" style={{ fontSize: '11pt' }}>
                        {sub.contoh.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ol>
                      <p style={{ marginBottom: 0 }}>
                        <strong>Penerapan:</strong> {sub.penerapan}
                      </p>
                    </div>

                    {sub.penjelasan.map((sec, idx) => (
                      <div key={idx} className="my-2">
                        <h3>{sec.subjudul}</h3>
                        <p>{sec.paragraf}</p>
                        {sec.poin && (
                          <ul className="list-disc pl-5 my-1">
                            {sec.poin.map((p, i) => (
                              <li key={i}>{p}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}

                    {sub.rumus && (
                      <div className="border border-black p-2 my-2 text-center print-avoid-break">
                        <div style={{ fontWeight: 700 }}>{sub.rumus.judul}</div>
                        <div style={{ fontFamily: 'Courier New, monospace', fontSize: '10.5pt', margin: '3pt 0' }}>
                          {sub.rumus.isi}
                        </div>
                        <div style={{ fontSize: '9.5pt' }}>{sub.rumus.keterangan}</div>
                      </div>
                    )}

                    <h3>{sub.tabel.judul}</h3>
                    <table>
                      <thead>
                        <tr>
                          {sub.tabel.headers.map((h, i) => (
                            <th key={i}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sub.tabel.rows.map((r, rIdx) => (
                          <tr key={rIdx}>
                            {r.map((cell, cIdx) => (
                              <td key={cIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {sub.gambar[0] && <EduDiagram meta={sub.gambar[0]} printMode />}

                    <div className="border-2 border-black p-2.5 my-3 print-avoid-break">
                      <h3 style={{ marginTop: 0 }}>HAFALKAN (Poin Inti untuk Ditulis Ulang)</h3>
                      <ol className="list-decimal pl-5 my-1">
                        {sub.hafalkan.map((h, i) => (
                          <li key={i} style={{ marginBottom: '2pt' }}>{h}</li>
                        ))}
                      </ol>
                    </div>

                    <h3>Kosakata Kunci</h3>
                    <table>
                      <thead>
                        <tr>
                          <th style={{ width: '22%' }}>Istilah</th>
                          <th style={{ width: '38%' }}>Arti Sederhana</th>
                          <th style={{ width: '40%' }}>Contoh Kalimat</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sub.kosakata.map((k, i) => (
                          <tr key={i}>
                            <td><strong>{k.istilah}</strong></td>
                            <td>{k.arti}</td>
                            <td>{k.contohKalimat}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <p><strong>Tahukah Kamu?</strong> {sub.tahukahKamu}</p>

                    <h3>Rangkuman</h3>
                    <ul className="list-disc pl-5 my-1">
                      {sub.rangkuman.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>

                    <p style={{ fontSize: '9.5pt', marginTop: '6pt', borderTop: '1px solid #000', paddingTop: '3pt' }}>
                      <strong>Sumber:</strong> {sub.sumber[0]?.judul} ({sub.sumber[0]?.tahun}, {sub.halamanBuku}). {sub.modulPorong}.
                    </p>
                  </div>
                )}

                {/* PILIHAN GANDA SECTION (20 soal, 1 baris per pilihan) */}
                {docType === 'pilgan' && (
                  <div className="space-y-2.5 mt-2">
                    <p style={{ fontStyle: 'italic', fontSize: '10pt' }}>
                      Pilihlah satu jawaban yang paling tepat (A, B, C, atau D)!
                    </p>
                    {sub.pilgan.map((q, idx) => (
                      <div key={q.id} className="print-avoid-break" style={{ marginBottom: '7pt' }}>
                        <p style={{ marginBottom: '2pt' }}>
                          <strong>{idx + 1}.</strong> {q.soal}
                        </p>
                        <div className="pl-5" style={{ fontSize: '10.5pt' }}>
                          {choices.map((c) => (
                            <div key={c}>
                              {c}. {q.pilihan[c]}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* URAIAN SECTION (10 soal + garis jawaban) */}
                {(docType === 'uraian' || docType === 'paket-hafalan') && (
                  <div className={docType === 'paket-hafalan' ? 'print-page-break' : ''}>
                    <h2>
                      Soal Uraian — Sub Bab {sub.subBabNo}: {sub.subBabJudul} (Total Skor: 100)
                    </h2>
                    <p style={{ fontStyle: 'italic', fontSize: '10pt' }}>
                      Tutup bagian materi terlebih dahulu, lalu tuliskan kembali jawaban dengan bahasamu sendiri secara jelas dan rapi!
                    </p>
                    {sub.uraian.map((u, idx) => (
                      <div key={u.id} className="print-avoid-break" style={{ marginBottom: '9pt' }}>
                        <p style={{ marginBottom: '2pt' }}>
                          <strong>{idx + 1}.</strong> {u.soal} <span>(Skor: {u.skor})</span>
                        </p>
                        {Array.from({ length: u.baris }).map((_, lIdx) => (
                          <div key={lIdx} className="print-answer-line" />
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                {/* OPTIONAL LEMBAR TULIS ULANG MATERI */}
                {docType === 'paket-hafalan' && includeRewriteSheet && (
                  <div className="print-page-break">
                    <h2>Lembar Tulis Ulang Materi — {sub.subBabJudul}</h2>
                    <p style={{ fontSize: '10pt' }}>
                      <strong>Kata Kunci Panduan:</strong>{' '}
                      {sub.kosakata.map((k) => k.istilah).join(' · ')}
                    </p>
                    <p style={{ fontSize: '9.5pt', fontStyle: 'italic', marginBottom: '8pt' }}>
                      Tuliskan kembali pengertian, contoh, dan poin-poin hafalan yang kamu ingat tanpa membuka buku materi:
                    </p>
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div key={i} className="print-answer-line" />
                    ))}
                  </div>
                )}
              </article>
            );
          })}

          {/* SEPARATE TEACHER ANSWER KEY PAGE */}
          {includeKeys && docType !== 'materi' && (
            <section className="print-page-break">
              <h1>KUNCI JAWABAN &amp; PEDOMAN PENSKORAN (KHUSUS GURU)</h1>
              <p style={{ fontSize: '10pt', fontStyle: 'italic' }}>
                {currentMapel.nama} · SMP/MTs Kelas VII Semester Genap · Rahasia Guru
              </p>

              {chosenSubBabs.map((sub) => (
                <div key={sub.id} className="my-4">
                  <h2>
                    {sub.babLabel} — Sub Bab {sub.subBabNo}: {sub.subBabJudul}
                  </h2>

                  {docType === 'pilgan' && (
                    <table>
                      <thead>
                        <tr>
                          <th style={{ width: '8%' }}>No</th>
                          <th style={{ width: '10%' }}>Kunci</th>
                          <th style={{ width: '12%' }}>Level</th>
                          <th>Pembahasan Singkat</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sub.pilgan.map((q, idx) => (
                          <tr key={q.id}>
                            <td>{idx + 1}</td>
                            <td><strong>{q.kunci}</strong></td>
                            <td>{q.level}</td>
                            <td>{q.pembahasan}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {(docType === 'uraian' || docType === 'paket-hafalan') && (
                    <table>
                      <thead>
                        <tr>
                          <th style={{ width: '6%' }}>No</th>
                          <th style={{ width: '8%' }}>Skor</th>
                          <th style={{ width: '48%' }}>Kunci Jawaban</th>
                          <th style={{ width: '38%' }}>Pedoman Penskoran</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sub.uraian.map((u, idx) => (
                          <tr key={u.id}>
                            <td>{idx + 1}</td>
                            <td>{u.skor}</td>
                            <td>{u.kunci}</td>
                            <td>{u.pedoman}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
