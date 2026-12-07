import type { BabData, MapelData, SubBabData } from '../types/curriculum';
import { PAI_DATA } from './subjects/pai';
import { PANCASILA_DATA } from './subjects/pancasila';
import { BINDO_DATA } from './subjects/bindo';
import { MTK_DATA } from './subjects/mtk';
import { IPA_DATA } from './subjects/ipa';
import { IPS_DATA } from './subjects/ips';
import { BING_DATA } from './subjects/bing';
import { PJOK_DATA } from './subjects/pjok';
import { INFORMATIKA_DATA } from './subjects/informatika';
import { SENI_DATA } from './subjects/seni';
import { PRAKARYA_DATA } from './subjects/prakarya';
import { BJAWA_DATA } from './subjects/bjawa';

export const ALL_MAPEL: MapelData[] = [
  PAI_DATA,
  PANCASILA_DATA,
  BINDO_DATA,
  MTK_DATA,
  IPA_DATA,
  IPS_DATA,
  BING_DATA,
  PJOK_DATA,
  INFORMATIKA_DATA,
  SENI_DATA,
  PRAKARYA_DATA,
  BJAWA_DATA,
];

export function getMapelById(id: string): MapelData | undefined {
  return ALL_MAPEL.find((m) => m.id === id);
}

export function getBabById(mapelId: string, babId: string): BabData | undefined {
  return getMapelById(mapelId)?.babs.find((b) => b.id === babId);
}

export function getAllSubBabs(): SubBabData[] {
  const out: SubBabData[] = [];
  for (const m of ALL_MAPEL) {
    for (const b of m.babs) {
      for (const s of b.subBabs) {
        out.push(s);
      }
    }
  }
  return out;
}

export function getSubBabById(subBabId: string): {
  mapel: MapelData;
  bab: BabData;
  subBab: SubBabData;
} | undefined {
  for (const mapel of ALL_MAPEL) {
    for (const bab of mapel.babs) {
      const subBab = bab.subBabs.find((s) => s.id === subBabId);
      if (subBab) return { mapel, bab, subBab };
    }
  }
  return undefined;
}

export interface CurriculumStats {
  totalMapel: number;
  totalBab: number;
  totalSubBab: number;
  totalPilgan: number;
  totalUraian: number;
  totalGambarAI: number;
}

export function getCurriculumStats(): CurriculumStats {
  let totalBab = 0;
  let totalSubBab = 0;
  let totalPilgan = 0;
  let totalUraian = 0;
  let totalGambarAI = 0;

  for (const m of ALL_MAPEL) {
    totalBab += m.babs.length;
    for (const b of m.babs) {
      totalSubBab += b.subBabs.length;
      for (const s of b.subBabs) {
        totalPilgan += s.pilgan.length;
        totalUraian += s.uraian.length;
        totalGambarAI += s.gambar.filter((g) => g.dibuatAI && g.file).length;
      }
    }
  }

  return {
    totalMapel: ALL_MAPEL.length,
    totalBab,
    totalSubBab,
    totalPilgan,
    totalUraian,
    totalGambarAI,
  };
}

export interface SearchHit {
  type: 'subbab' | 'kosakata' | 'hafalkan';
  mapelId: string;
  mapelNama: string;
  babId: string;
  babLabel: string;
  subBabId: string;
  subBabJudul: string;
  title: string;
  snippet: string;
}

export function searchCurriculum(query: string, limit = 24): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const hits: SearchHit[] = [];

  for (const m of ALL_MAPEL) {
    for (const b of m.babs) {
      for (const s of b.subBabs) {
        if (
          s.subBabJudul.toLowerCase().includes(q) ||
          s.babJudul.toLowerCase().includes(q) ||
          s.pengertian.toLowerCase().includes(q)
        ) {
          hits.push({
            type: 'subbab',
            mapelId: m.id,
            mapelNama: m.singkatan,
            babId: b.id,
            babLabel: b.label,
            subBabId: s.id,
            subBabJudul: s.subBabJudul,
            title: s.subBabJudul,
            snippet: s.pengertian.slice(0, 140),
          });
        }
        for (const k of s.kosakata) {
          if (k.istilah.toLowerCase().includes(q) || k.arti.toLowerCase().includes(q)) {
            hits.push({
              type: 'kosakata',
              mapelId: m.id,
              mapelNama: m.singkatan,
              babId: b.id,
              babLabel: b.label,
              subBabId: s.id,
              subBabJudul: s.subBabJudul,
              title: `${k.istilah} — Kosakata`,
              snippet: k.arti,
            });
          }
        }
        if (hits.length >= limit) return hits.slice(0, limit);
      }
    }
  }
  return hits.slice(0, limit);
}
