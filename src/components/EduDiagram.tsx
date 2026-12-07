import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { GambarMeta } from '../types/curriculum';

interface EduDiagramProps {
  meta: GambarMeta;
  printMode?: boolean;
}

const AKSARA_ROWS = [
  ['ha (ꦲ)', 'na (ꦤ)', 'ca (ꦕ)', 'ra (ꦫ)', 'ka (ꦏ)'],
  ['da (ꦢ)', 'ta (ꦠ)', 'sa (ꦱ)', 'wa (ꦮ)', 'la (ꦭ)'],
  ['pa (ꦥ)', 'dha (ꦝ)', 'ja (ꦗ)', 'ya (ꦪ)', 'nya (ꦚ)'],
  ['ma (ꦩ)', 'ga (ꦒ)', 'ba (ꦧ)', 'tha (ꦛ)', 'nga (ꦔ)'],
];

export function EduDiagram({ meta, printMode = false }: EduDiagramProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (meta.file && !imgFailed) {
    return (
      <figure className={printMode ? 'my-3 print-avoid-break' : 'my-5'}>
        <div
          className={
            printMode
              ? 'border border-black overflow-hidden bg-white'
              : 'overflow-hidden rounded-lg border-2 border-slate-300 dark:border-slate-700 bg-white'
          }
        >
          <img
            src={meta.file}
            alt={meta.alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-auto max-h-80 object-cover block"
          />
        </div>
        <figcaption
          className={
            printMode
              ? 'text-[9.5pt] italic mt-1 text-center text-black'
              : 'text-xs text-slate-600 dark:text-slate-400 mt-2 flex flex-wrap items-center justify-between gap-2'
          }
        >
          <span>{meta.caption}</span>
          {!printMode && <span className="font-mono-num text-[11px] text-slate-500">Ilustrasi AI · Nano Banana</span>}
        </figcaption>
      </figure>
    );
  }

  // Verified accurate inline SVG/HTML diagrams for math, stats, nutrition, news pyramid, flowchart, aksara
  if (meta.diagramType === 'sudut') {
    return (
      <figure className="my-4 print-avoid-break">
        <div className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-4 flex justify-center">
          <svg viewBox="0 0 420 150" className="w-full max-w-md h-auto" role="img" aria-label={meta.alt}>
            <line x1="30" y1="45" x2="390" y2="45" stroke="#0f172a" strokeWidth="2.5" />
            <line x1="30" y1="110" x2="390" y2="110" stroke="#0f172a" strokeWidth="2.5" />
            <line x1="120" y1="12" x2="295" y2="142" stroke="#059669" strokeWidth="2.5" />
            <path d="M 164 45 A 22 22 0 0 1 182 58" fill="none" stroke="#dc2626" strokeWidth="2" />
            <path d="M 252 110 A 22 22 0 0 1 270 123" fill="none" stroke="#dc2626" strokeWidth="2" />
            <text x="35" y="38" fontSize="11" fill="#334155">garis k // l</text>
            <text x="190" y="38" fontSize="11" fontWeight="bold" fill="#dc2626">α (sehadap)</text>
            <text x="276" y="104" fontSize="11" fontWeight="bold" fill="#dc2626">α (sehadap)</text>
            <text x="115" y="103" fontSize="11" fill="#0284c7">β (α + β = 180°)</text>
            <text x="300" y="140" fontSize="11" fill="#059669">transversal</text>
          </svg>
        </div>
        <figcaption className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 text-center">
          {meta.caption}
        </figcaption>
      </figure>
    );
  }

  if (meta.diagramType === 'statistika') {
    const bars = [
      { label: 'Pramuka', val: 14, h: 84, color: '#059669' },
      { label: 'Futsal', val: 10, h: 60, color: '#0284c7' },
      { label: 'Tari', val: 8, h: 48, color: '#d97706' },
      { label: 'PMR', val: 6, h: 36, color: '#dc2626' },
      { label: 'Sains', val: 12, h: 72, color: '#4f46e5' },
    ];
    return (
      <figure className="my-4 print-avoid-break">
        <div className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-4 flex justify-center">
          <svg viewBox="0 0 420 145" className="w-full max-w-md h-auto" role="img" aria-label={meta.alt}>
            <line x1="45" y1="15" x2="45" y2="115" stroke="#334155" strokeWidth="2" />
            <line x1="45" y1="115" x2="400" y2="115" stroke="#334155" strokeWidth="2" />
            {bars.map((b, i) => {
              const x = 68 + i * 65;
              return (
                <g key={b.label}>
                  <rect x={x} y={115 - b.h} width="40" height={b.h} fill={printMode ? '#94a3b8' : b.color} stroke="#0f172a" strokeWidth="1" />
                  <text x={x + 20} y={109 - b.h} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">{b.val}</text>
                  <text x={x + 20} y="130" textAnchor="middle" fontSize="10" fill="#334155">{b.label}</text>
                </g>
              );
            })}
            <text x="14" y="68" fontSize="10" fill="#475569" transform="rotate(-90 14 68)">Frekuensi</text>
          </svg>
        </div>
        <figcaption className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 text-center">
          {meta.caption}
        </figcaption>
      </figure>
    );
  }

  if (meta.diagramType === 'piramida') {
    return (
      <figure className="my-4 print-avoid-break">
        <div className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-4 flex justify-center">
          <svg viewBox="0 0 380 150" className="w-full max-w-sm h-auto" role="img" aria-label={meta.alt}>
            <polygon points="20,12 360,12 315,44 65,44" fill={printMode ? '#e2e8f0' : '#0284c7'} stroke="#0f172a" strokeWidth="1.5" />
            <polygon points="65,44 315,44 268,78 112,78" fill={printMode ? '#f1f5f9' : '#0ea5e9'} stroke="#0f172a" strokeWidth="1.5" />
            <polygon points="112,78 268,78 224,112 156,112" fill={printMode ? '#ffffff' : '#38bdf8'} stroke="#0f172a" strokeWidth="1.5" />
            <polygon points="156,112 224,112 190,142" fill={printMode ? '#ffffff' : '#bae6fd'} stroke="#0f172a" strokeWidth="1.5" />
            <text x="190" y="32" textAnchor="middle" fontSize="11" fontWeight="bold" fill={printMode ? '#000' : '#fff'}>JUDUL &amp; TERAS BERITA (PALING PENTING)</text>
            <text x="190" y="65" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={printMode ? '#000' : '#fff'}>TUBUH BERITA (RINCIAN)</text>
            <text x="190" y="99" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">PENJELASAN</text>
            <text x="190" y="128" textAnchor="middle" fontSize="9" fill="#0f172a">EKOR</text>
          </svg>
        </div>
        <figcaption className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 text-center">
          {meta.caption}
        </figcaption>
      </figure>
    );
  }

  if (meta.diagramType === 'gizi') {
    return (
      <figure className="my-4 print-avoid-break">
        <div className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-4 flex justify-center">
          <svg viewBox="0 0 320 140" className="w-full max-w-xs h-auto" role="img" aria-label={meta.alt}>
            <circle cx="90" cy="70" r="56" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M 90 70 L 90 14 A 56 56 0 0 1 138 98 Z" fill={printMode ? '#e5e7eb' : '#16a34a'} stroke="#0f172a" strokeWidth="1.5" />
            <path d="M 90 70 L 138 98 A 56 56 0 0 1 90 126 Z" fill={printMode ? '#f3f4f6' : '#f59e0b'} stroke="#0f172a" strokeWidth="1.5" />
            <path d="M 90 70 L 90 126 A 56 56 0 0 1 42 42 Z" fill={printMode ? '#d1d5db' : '#eab308'} stroke="#0f172a" strokeWidth="1.5" />
            <path d="M 90 70 L 42 42 A 56 56 0 0 1 90 14 Z" fill={printMode ? '#ffffff' : '#ef4444'} stroke="#0f172a" strokeWidth="1.5" />
            <text x="165" y="34" fontSize="11" fontWeight="bold" fill="#0f172a">Panduan Isi Piringku:</text>
            <text x="165" y="54" fontSize="10" fill="#166534">■ 1/3 Sayuran</text>
            <text x="165" y="72" fontSize="10" fill="#b45309">■ 1/6 Buah-buahan</text>
            <text x="165" y="90" fontSize="10" fill="#854d0e">■ 1/3 Makanan Pokok</text>
            <text x="165" y="108" fontSize="10" fill="#991b1b">■ 1/6 Lauk Pauk</text>
          </svg>
        </div>
        <figcaption className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 text-center">
          {meta.caption}
        </figcaption>
      </figure>
    );
  }

  if (meta.diagramType === 'flowchart') {
    return (
      <figure className="my-4 print-avoid-break">
        <div className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-4 flex justify-center">
          <svg viewBox="0 0 420 90" className="w-full max-w-md h-auto" role="img" aria-label={meta.alt}>
            <rect x="8" y="25" width="76" height="36" rx="18" fill={printMode ? '#f1f5f9' : '#059669'} stroke="#0f172a" strokeWidth="1.5" />
            <text x="46" y="47" textAnchor="middle" fontSize="10" fontWeight="bold" fill={printMode ? '#000' : '#fff'}>MULAI</text>
            <line x1="84" y1="43" x2="108" y2="43" stroke="#0f172a" strokeWidth="1.8" />
            <polygon points="118,25 196,25 186,61 108,61" fill={printMode ? '#fff' : '#0284c7'} stroke="#0f172a" strokeWidth="1.5" />
            <text x="152" y="47" textAnchor="middle" fontSize="10" fontWeight="bold" fill={printMode ? '#000' : '#fff'}>INPUT</text>
            <line x1="192" y1="43" x2="216" y2="43" stroke="#0f172a" strokeWidth="1.8" />
            <rect x="216" y="25" width="76" height="36" fill={printMode ? '#fff' : '#d97706'} stroke="#0f172a" strokeWidth="1.5" />
            <text x="254" y="47" textAnchor="middle" fontSize="10" fontWeight="bold" fill={printMode ? '#000' : '#fff'}>PROSES</text>
            <line x1="292" y1="43" x2="316" y2="43" stroke="#0f172a" strokeWidth="1.8" />
            <polygon points="362,14 408,43 362,72 316,43" fill={printMode ? '#e2e8f0' : '#4f46e5'} stroke="#0f172a" strokeWidth="1.5" />
            <text x="362" y="46" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={printMode ? '#000' : '#fff'}>SYARAT?</text>
          </svg>
        </div>
        <figcaption className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 text-center">
          {meta.caption}
        </figcaption>
      </figure>
    );
  }

  if (meta.diagramType === 'aksara') {
    return (
      <figure className="my-4 print-avoid-break">
        <table className="w-full border-collapse text-center text-sm">
          <tbody>
            {AKSARA_ROWS.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell) => (
                  <td
                    key={cell}
                    className="border border-slate-400 dark:border-slate-600 py-2 px-1 bg-amber-50/40 dark:bg-slate-800 font-medium"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <figcaption className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 text-center">
          {meta.caption}
        </figcaption>
      </figure>
    );
  }

  // Clean, subtle fallback card when image is queued for batch script generation (Bagian 6.1 honesty)
  if (printMode) {
    return (
      <div className="my-2 p-2 border border-dashed border-black text-[9.5pt] italic print-avoid-break">
        Catatan Ilustrasi: {meta.caption} (Jalankan scripts/generate-images.mjs untuk menghasilkan gambar cetak tambahan.)
      </div>
    );
  }

  return (
    <figure className="my-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 flex items-start gap-3">
      <div className="w-10 h-10 shrink-0 rounded-md bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300">
        <ImageIcon className="w-5 h-5" />
      </div>
      <div className="text-sm">
        <p className="font-semibold text-slate-800 dark:text-slate-100">{meta.caption}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Prompt ilustrasi tersimpan di data sub bab. Status: siap dibuat massal via <code className="font-mono-num">scripts/generate-images.mjs</code>.
        </p>
      </div>
    </figure>
  );
}
