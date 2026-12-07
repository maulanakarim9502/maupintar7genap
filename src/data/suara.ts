import { NAMA_PEMANDU } from '../config/appConfig';

export interface VoiceCue {
  id: string;
  emotion: 'ceria' | 'tenang' | 'semangat' | 'peringatan' | 'penasaran';
  text: string;
  audioFile?: string;
}

export const SUARA_SCRIPTS: Record<string, VoiceCue> = {
  sambutan: {
    id: 'sambutan',
    emotion: 'ceria',
    text: `Halo teman-teman! Aku ${NAMA_PEMANDU}, pemandu belajarmu di Dunia Belajar Kotak! Ayo kita taklukkan seluruh pelajaran kelas tujuh semester genap dengan cara menghafal, menulis ulang, dan latihan jujur. Kamu pasti bisa!`,
    audioFile: '/audio/sambutan.mp3',
  },
  caraBelajar: {
    id: 'caraBelajar',
    emotion: 'tenang',
    text: `Begini enam langkah jitu cara belajar kita. Pertama, baca materi pelan-pelan dan dengarkan penjelasan. Kedua, hafalkan kotak Hafalkan sedikit demi sedikit. Ketiga, tutup materi lalu tulis ulang dengan kata-katamu di soal uraian. Keempat, cocokkan dengan materi dan perbaiki bagian yang lupa. Kelima, kerjakan pilihan ganda dengan jujur tanpa bantuan AI atau buku. Keenam, ulangi sampai kamu benar-benar percaya diri. Semangat!`,
    audioFile: '/audio/cara-belajar.mp3',
  },
  home: {
    id: 'home',
    emotion: 'ceria',
    text: `Selamat datang di markas utama! Pilih Mulai Belajar untuk membuka dua belas mata pelajaran, atau lihat progres bintang dan XP kamu di menu Dunia Saya.`,
  },
  subjects: {
    id: 'subjects',
    emotion: 'penasaran',
    text: `Wah, semua dua belas dunia mata pelajaran sudah siap! Pilih salah satu mapel yang ingin kamu pelajari hari ini.`,
  },
  chapters: {
    id: 'chapters',
    emotion: 'semangat',
    text: `Keren! Sekarang pilih bab semester genap di peta level. Kumpulkan tiga bintang di setiap sub bab!`,
  },
  materi: {
    id: 'materi',
    emotion: 'tenang',
    text: `Fokus ya! Baca bagian Pengertian dan Contoh dengan teliti, lalu hafalkan poin inti di kotak Hafalkan sebelum mencoba soal uraian.`,
  },
  uraian: {
    id: 'uraian',
    emotion: 'semangat',
    text: `Saatnya latihan menulis ulang! Coba jawab sepuluh soal uraian di buku tulismu tanpa mengintip materi agar hafalanmu makin kuat.`,
  },
  examIntro: {
    id: 'examIntro',
    emotion: 'tenang',
    text: `Perhatian! Kamu akan masuk Mode Ujian Aman terkunci. Selama ujian berlangsung, layar wajib penuh, dilarang berpindah tab, dilarang menyalin soal, dan aktivitas layar dipantau sistem integritas AI. Jika terjadi pelanggaran, akses langsung terkunci otomatis dan soal akan diacak ulang! Kerjakan dengan jujur ya.`,
  },
  violation: {
    id: 'violation',
    emotion: 'peringatan',
    text: `Ups! Sistem mendeteksi pelanggaran aturan ujian. Akses ujian dikunci otomatis untuk menjaga kejujuran. Silakan lapor kepada guru untuk membuka kunci.`,
  },
  resultHigh: {
    id: 'resultHigh',
    emotion: 'semangat',
    text: `Wah, hebat sekali! Nilaimu sangat memuaskan dan kamu meraih bintang penuh! Pertahankan kebiasaan belajar jujur dan menghafal seperti ini ya!`,
  },
  resultMid: {
    id: 'resultMid',
    emotion: 'ceria',
    text: `Bagus, usaha kamu sudah keren! Coba baca lagi pembahasan soal yang masih keliru dan ulangi kotak Hafalkan supaya nilaimu makin tinggi.`,
  },
  resultLow: {
    id: 'resultLow',
    emotion: 'tenang',
    text: `Tidak apa-apa, belajar memang butuh proses. Ayo baca kembali materi pelan-pelan, tulis ulang poin hafalan, lalu coba lagi dengan semangat baru!`,
  },
};
