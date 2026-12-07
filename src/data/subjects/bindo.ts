import type { MapelData } from '../../types/curriculum';
import { buildSubBab } from '../questionBuilder';

const BUKU = {
  bukuJudul: 'Bahasa Indonesia untuk SMP Kelas VII',
  bukuPenulis: 'Rakhma Subarna, Sofie Dewayani, & C. Erni Setyowati',
  bukuTahun: 2021,
};

export const BINDO_DATA: MapelData = {
  id: 'bindo',
  nama: 'Bahasa Indonesia',
  singkatan: 'B. Indo',
  accentHex: '#0284c7',
  blockTone: 'sky',
  deskripsi:
    'Teks berita (Aksi Nyata Para Pelindung Bumi), menelaah buku fiksi dan nonfiksi (Membuka Gerbang Dunia), serta menulis surat pribadi dan surat dinas.',
  bukuUtama: `${BUKU.bukuJudul} (Kemendikbudristek, ${BUKU.bukuTahun})`,
  kurikulum: 'Kurikulum Merdeka Fase D · Semester Genap',
  verifikasi: true,
  babs: [
    {
      id: 'bindo-bab-4',
      no: 4,
      label: 'Bab 4',
      judul: 'Aksi Nyata Para Pelindung Bumi (Teks Berita)',
      ringkas: 'Unsur berita (ADIKSIMBA), struktur piramida terbalik, membedakan berita cetak/daring/audiovisual, dan kaidah kebahasaan.',
      iconKey: 'newspaper',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'bindo-4-1',
          mapelId: 'bindo',
          mapelNama: 'Bahasa Indonesia',
          babNo: 4,
          babLabel: 'Bab 4',
          babJudul: 'Aksi Nyata Para Pelindung Bumi (Teks Berita)',
          subBabNo: 1,
          subBabJudul: 'Unsur dan Struktur Teks Berita',
          ...BUKU,
          halamanBuku: 'hlm. 103–118',
          cp: 'Menganalisis informasi faktual, unsur, dan struktur teks berita cetak, daring, maupun audiovisual.',
          atp: 'Mengidentifikasi unsur ADIKSIMBA (5W+1H) serta struktur piramida terbalik pada teks berita.',
          pemantik: [
            'Dari mana kamu biasa mengetahui peristiwa penting yang terjadi di Kabupaten Sidoarjo?',
            'Mengapa bagian paling penting dalam berita selalu diletakkan di paragraf pertama?',
          ],
          pengertian:
            'Teks berita adalah teks yang menyampaikan informasi mengenai suatu peristiwa nyata (faktual) dan terbaru (aktual) kepada masyarakat secara objektif dan berimbang.',
          contoh: [
            'Berita aksi siswa SMP di Porong menanam 200 bibit pohon di sepanjang bantaran sungai.',
            'Berita festival lelang bandeng tahunan di Alun-Alun Kabupaten Sidoarjo.',
            'Berita cetak (koran), berita daring (portal berita internet), dan berita audiovisual (televisi/video).',
          ],
          penerapan:
            'Membedakan berita resmi yang berisi fakta dari kabar bohong (hoaks), serta mampu meringkas informasi penting menggunakan rumus ADIKSIMBA.',
          penjelasan: [
            {
              subjudul: '1. Unsur Berita: ADIKSIMBA (5W + 1H)',
              paragraf:
                'Berita yang lengkap menjawab enam pertanyaan pokok: Apa (What), Di mana (Where), Kapan (When), Siapa (Who), Mengapa (Why), dan Bagaimana (How).',
            },
            {
              subjudul: '2. Struktur Piramida Terbalik',
              paragraf:
                'Berita disusun mulai dari informasi paling penting ke informasi tambahan: Judul berita, Teras berita (lead) di paragraf awal, Tubuh berita (rincian), dan Ekor/kaki berita (informasi pelengkap).',
            },
          ],
          tabel: {
            judul: 'Unsur ADIKSIMBA pada Teks Berita',
            headers: ['Unsur', 'Padanan (5W+1H)', 'Contoh Pertanyaan Berita'],
            rows: [
              ['Apa', 'What', 'Peristiwa apa yang terjadi? (Penanaman mangrove Sidoarjo)'],
              ['Di mana', 'Where', 'Di mana lokasi kejadiannya? (Pesisir timur Sidoarjo)'],
              ['Kapan', 'When', 'Kapan waktunya? (Sabtu, 14 Februari 2026)'],
              ['Siapa', 'Who', 'Siapa yang terlibat? (Pelajar SMP dan warga setempat)'],
              ['Mengapa', 'Why', 'Mengapa dilakukan? (Mencegah abrasi pantai)'],
              ['Bagaimana', 'How', 'Bagaimana prosesnya? (Dimulai pukul 07.00 secara bergotong royong)'],
            ],
          },
          hafalkan: [
            'Syarat utama berita: faktual (nyata), aktual (terbaru), objektif (tidak memihak), dan jelas.',
            'Rumus unsur berita: ADIKSIMBA (Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana).',
            'Struktur teks berita: Judul, Teras Berita (Lead), Tubuh Berita, dan Ekor Berita.',
            'Berita disusun dengan pola piramida terbalik (paling penting di awal).',
            'Teras berita biasanya memuat unsur Apa, Siapa, Di mana, dan Kapan.',
            'Media berita terdiri atas cetak, daring (online), dan audiovisual.',
          ],
          kosakata: [
            { istilah: 'Faktual', arti: 'Berdasarkan kenyataan dan dapat dibuktikan kebenarannya', contohKalimat: 'Wartawan hanya menulis laporan yang faktual.' },
            { istilah: 'Aktual', arti: 'Sedang hangat terjadi atau masih baru', contohKalimat: 'Berita aktual menarik perhatian pembaca.' },
            { istilah: 'Teras Berita', arti: 'Paragraf pertama berita yang memuat inti peristiwa', contohKalimat: 'Pembaca sibuk cukup membaca teras berita untuk tahu intinya.' },
            { istilah: 'Objektif', arti: 'Apa adanya sesuai fakta tanpa pendapat pribadi berlebihan', contohKalimat: 'Penyajian berita harus objektif dan berimbang.' },
            { istilah: 'Narasumber', arti: 'Orang yang memberi keterangan atau informasi kepada wartawan', contohKalimat: 'Kepala sekolah menjadi narasumber berita penghijauan.' },
          ],
          tahukahKamu:
            'Pola piramida terbalik muncul sejak abad ke-19 ketika wartawan mengirim berita lewat telegraf agar jika sambungan terputus, inti berita tetap sampai lebih dulu.',
          rangkuman: [
            'Teks berita menyajikan peristiwa faktual, aktual, dan objektif.',
            'Unsur lengkap berita mencakup ADIKSIMBA (5W+1H).',
            'Struktur piramida terbalik memudahkan pembaca menangkap inti di paragraf awal.',
          ],
          gambarCaption: 'Skema piramida terbalik struktur teks berita (Judul, Teras, Tubuh, Ekor).',
          gambarPrompt: 'Diagram piramida terbalik berwarna biru dan abu bersih di atas kertas putih',
          diagramType: 'piramida',
          corePilgan: [
            {
              soal: 'Paragraf pertama pada teks berita yang memuat inti pokok peristiwa (biasanya Apa, Siapa, Di mana, Kapan) disebut ....',
              benar: 'Teras berita (lead)',
              salah: ['Ekor berita', 'Kaki halaman', 'Daftar pustaka'],
              pembahasan: 'Teras berita (lead) terletak di awal teks berita untuk menyampaikan informasi paling penting.',
              level: 'mudah',
            },
            {
              soal: 'Bacalah kutipan: "Sebanyak 120 siswa SMP di Porong mengikuti kerja bakti membersihkan Sungai Ketapang pada Minggu pagi untuk mencegah genangan." Unsur "Mengapa" pada kutipan tersebut adalah ....',
              benar: 'Untuk mencegah genangan',
              salah: ['Sebanyak 120 siswa SMP', 'Pada Minggu pagi', 'Di Sungai Ketapang'],
              pembahasan: 'Unsur Mengapa (Why) menjelaskan tujuan atau alasan terjadinya peristiwa, yaitu untuk mencegah genangan.',
              level: 'sedang',
            },
          ],
        }),
        buildSubBab({
          id: 'bindo-4-2',
          mapelId: 'bindo',
          mapelNama: 'Bahasa Indonesia',
          babNo: 4,
          babLabel: 'Bab 4',
          babJudul: 'Aksi Nyata Para Pelindung Bumi (Teks Berita)',
          subBabNo: 2,
          subBabJudul: 'Kaidah Kebahasaan dan Menulis Teks Berita',
          ...BUKU,
          halamanBuku: 'hlm. 119–134',
          cp: 'Menelaah kaidah kebahasaan serta menulis dan menyajikan teks berita secara runtut.',
          atp: 'Menggunakan kalimat tunggal, kalimat majemuk, konjungsi kronologis/kausalitas, dan kata ganti dalam teks berita.',
          pemantik: [
            'Apa perbedaan kalimat tunggal dan kalimat majemuk dalam laporan berita?',
            'Bagaimana cara membedakan kalimat langsung dan tidak langsung dari wawancara narasumber?',
          ],
          pengertian:
            'Kaidah kebahasaan teks berita adalah ciri bahasa baku yang digunakan dalam berita, mencakup kalimat tunggal dan majemuk, konjungsi kronologis dan kausalitas, kata ganti (pronomina), serta kalimat langsung/tidak langsung.',
          contoh: [
            'Kalimat tunggal: "Siswa menanam mangrove."',
            'Kalimat majemuk: "Siswa menanam mangrove agar pesisir Sidoarjo terhindar dari abrasi."',
            'Kalimat langsung: "Kegiatan ini rutin setiap bulan," ujar ketua OSIS.',
          ],
          penerapan:
            'Menulis laporan kegiatan sekolah untuk majalah dinding (mading) dengan ejaan baku (EYD V) dan kalimat efektif.',
          penjelasan: [
            {
              subjudul: '1. Konjungsi Kronologis dan Kausalitas',
              paragraf:
                'Konjungsi kronologis menyatakan urutan waktu (kemudian, lalu, setelah itu, sejak). Konjungsi kausalitas menyatakan sebab-akibat (karena, sebab, sehingga, akibatnya).',
            },
            {
              subjudul: '2. Langkah Menulis Berita',
              paragraf:
                'Tentukan peristiwa faktual, kumpulkan data lewat pengamatan atau wawancara, catat ADIKSIMBA, susun draf piramida terbalik, lalu sunting ejaan dan tanda baca.',
            },
          ],
          tabel: {
            judul: 'Kaidah Kebahasaan Teks Berita',
            headers: ['Kaidah Bahasa', 'Ciri / Kata Kunci', 'Contoh dalam Kalimat'],
            rows: [
              ['Kalimat Tunggal', 'Memiliki 1 klausa (1 predikat)', 'Bupati membuka pameran UMKM Sidoarjo.'],
              ['Kalimat Majemuk', 'Memiliki 2 klausa atau lebih', 'Hujan turun deras, sehingga jalan tergenang.'],
              ['Konjungsi Kronologis', 'kemudian, lalu, setelah itu', 'Bibit dicuci, kemudian ditanam di pot.'],
              ['Konjungsi Kausalitas', 'karena, sebab, sehingga', 'Sungai bersih karena warga disiplin.'],
            ],
          },
          hafalkan: [
            'Berita wajib memakai bahasa Indonesia yang baku, singkat, padat, dan jelas.',
            'Kalimat tunggal hanya memiliki satu klausa (satu subjek dan satu predikat utama).',
            'Kalimat majemuk memiliki dua klausa atau lebih yang dihubungkan konjungsi.',
            'Konjungsi kronologis menunjukkan waktu: kemudian, lalu, awalnya, akhirnya.',
            'Konjungsi kausalitas menunjukkan sebab-akibat: karena, sebab, sehingga, oleh karena itu.',
            'Kalimat langsung kutipan narasumber selalu diapit tanda petik ganda ("...").',
          ],
          kosakata: [
            { istilah: 'Konjungsi', arti: 'Kata penghubung antarkata, antarklausa, atau antarkalimat', contohKalimat: 'Kata "sehingga" termasuk konjungsi kausalitas.' },
            { istilah: 'Klausa', arti: 'Satuan gramatikal yang sekurang-kurangnya terdiri atas subjek dan predikat', contohKalimat: 'Kalimat majemuk memiliki lebih dari satu klausa.' },
            { istilah: 'Pronomina', arti: 'Kata ganti orang atau benda (ia, mereka, itu)', contohKalimat: 'Pronomina "ia" merujuk pada narasumber.' },
            { istilah: 'Menyunting', arti: 'Memeriksa dan memperbaiki naskah sebelum diterbitkan', contohKalimat: 'Editor menyunting ejaan berita sebelum dicetak.' },
            { istilah: 'Hoaks', arti: 'Informasi bohong yang tidak dapat dipertanggungjawabkan', contohKalimat: 'Berita baku selalu menjauhi hoaks.' },
          ],
          tahukahKamu:
            'Penulisan tanda petik pada kalimat langsung diikuti tanda koma sebelum penutup petik jika pengiring berada di belakang, misalnya: "Kami siap," kata Rina.',
          rangkuman: [
            'Teks berita memakai kalimat tunggal/majemuk dan kata baku.',
            'Konjungsi kronologis (waktu) dan kausalitas (sebab-akibat) membuat alur jelas.',
            'Tahap akhir menulis berita adalah menyunting fakta dan ejaan.',
          ],
          gambarCaption: 'Ilustrasi jurnalis muda mencatat wawancara untuk mading sekolah.',
          gambarPrompt: 'Buku catatan wawancara dengan pensil, mikrofon kecil, dan koran rapi di atas meja',
          corePilgan: [
            {
              soal: 'Kalimat "Saluran air menjadi lancar karena warga rutin membersihkannya" menggunakan konjungsi ....',
              benar: 'Kausalitas (sebab-akibat)',
              salah: ['Kronologis (waktu)', 'Pertentangan', 'Pilihan'],
              pembahasan: 'Kata hubung "karena" menyatakan hubungan sebab-akibat (kausalitas).',
              level: 'mudah',
            },
            {
              soal: 'Manakah penulisan kalimat langsung yang tepat sesuai EYD V?',
              benar: '"Kita harus menjaga kebersihan kelas," ujar ketua OSIS.',
              salah: ['"Kita harus menjaga kebersihan kelas", ujar ketua OSIS.', 'Kita harus menjaga kebersihan kelas, ujar "ketua OSIS."', '"Kita harus menjaga kebersihan kelas." ujar ketua OSIS'],
              pembahasan: 'Tanda koma diletakkan di dalam tanda petik ganda sebelum kata pengiring.',
              level: 'sulit',
            },
          ],
        }),
      ],
    },
    {
      id: 'bindo-bab-5',
      no: 5,
      label: 'Bab 5',
      judul: 'Membuka Gerbang Dunia (Buku Fiksi dan Nonfiksi)',
      ringkas: 'Mengenal bagian-bagian buku, membedakan fiksi dan nonfiksi, peta pikiran, serta menulis tanggapan buku.',
      iconKey: 'book',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'bindo-5-1',
          mapelId: 'bindo',
          mapelNama: 'Bahasa Indonesia',
          babNo: 5,
          babLabel: 'Bab 5',
          babJudul: 'Membuka Gerbang Dunia (Buku Fiksi dan Nonfiksi)',
          subBabNo: 1,
          subBabJudul: 'Mengenal Bagian Buku serta Perbedaan Fiksi & Nonfiksi',
          ...BUKU,
          halamanBuku: 'hlm. 139–154',
          cp: 'Membandingkan unsur buku fiksi dan nonfiksi serta bagian fisik buku.',
          atp: 'Mengidentifikasi bagian sampul, daftar isi, glosarium, indeks, dan membedakan buku fiksi dengan nonfiksi.',
          pemantik: [
            'Apa perbedaan novel petualangan dengan buku pelajaran IPA kelas 7?',
            'Di bagian mana kamu mencari arti kata sulit pada buku nonfiksi?',
          ],
          pengertian:
            'Buku fiksi adalah buku berisi cerita rekaan atau imajinasi pengarang (seperti novel, cerpen, dongeng), sedangkan buku nonfiksi adalah buku berisi fakta, ilmu pengetahuan, atau data nyata (seperti buku pelajaran, biografi, ensiklopedia).',
          contoh: [
            'Buku fiksi: kumpulan cerita rakyat Jawa Timur, novel petualangan remaja, komik cerita.',
            'Buku nonfiksi: buku IPA Kelas VII Kemendikbud, buku budidaya bandeng Sidoarjo, biografi pahlawan.',
            'Bagian buku: sampul depan, punggung buku, halaman hak cipta, daftar isi, isi, glosarium, daftar pustaka.',
          ],
          penerapan:
            'Memudahkan siswa memilih referensi yang tepat di perpustakaan sekolah maupun perpustakaan daerah Kabupaten Sidoarjo.',
          penjelasan: [
            {
              subjudul: '1. Ciri Buku Fiksi vs Nonfiksi',
              paragraf:
                'Buku fiksi bertujuan menghibur dan menyampaikan pesan moral dengan bahasa ekspresif/konotatif. Buku nonfiksi bertujuan memberi informasi ilmiah dengan bahasa baku dan denotatif (makna sebenarnya).',
            },
            {
              subjudul: '2. Bagian-Bagian Penting Buku',
              paragraf:
                'Pada buku nonfiksi terdapat daftar pustaka (daftar sumber), glosarium (kamus mini istilah sulit), dan indeks (daftar kata beserta nomor halamannya). Pada buku fiksi ada unsur tokoh, alur, latar, tema, dan amanat.',
            },
          ],
          tabel: {
            judul: 'Perbandingan Buku Fiksi dan Buku Nonfiksi',
            headers: ['Aspek', 'Buku Fiksi', 'Buku Nonfiksi'],
            rows: [
              ['Isi', 'Imajinasi / rekaan pengarang', 'Fakta, data, dan hasil penelitian'],
              ['Tujuan', 'Menghibur dan memberi pesan moral', 'Menambah wawasan dan informasi ilmiah'],
              ['Bahasa', 'Konotatif / kiasan / ekspresif', 'Denotatif / lugas / baku'],
              ['Contoh', 'Novel, cerpen, fabel, dongeng', 'Buku pelajaran, kamus, biografi, panduan'],
            ],
          },
          hafalkan: [
            'Buku fiksi bersifat imajinatif (novel, cerpen, dongeng) dengan bahasa konotatif.',
            'Buku nonfiksi bersifat faktual (buku pelajaran, biografi, ensiklopedia) dengan bahasa denotatif.',
            'Glosarium adalah daftar istilah penting beserta artinya di bagian belakang buku.',
            'Daftar pustaka memuat daftar buku atau sumber rujukan yang digunakan penulis.',
            'Indeks adalah daftar kata penting urut abjad beserta nomor halaman kemunculannya.',
            'Punggung buku memuat judul buku, nama penulis, dan logo penerbit agar mudah dicari di rak.',
          ],
          kosakata: [
            { istilah: 'Fiksi', arti: 'Karya tulis berdasarkan khayalan atau rekaan', contohKalimat: 'Novel Laskar Pelangi termasuk karya fiksi.' },
            { istilah: 'Nonfiksi', arti: 'Karya tulis berdasarkan fakta dan kenyataan', contohKalimat: 'Buku resep olahan bandeng termasuk nonfiksi.' },
            { istilah: 'Glosarium', arti: 'Kamus ringkas istilah sulit di akhir buku', contohKalimat: 'Aku mencari arti kata fotosintesis di glosarium.' },
            { istilah: 'Denotatif', arti: 'Makna kata yang sebenarnya atau lugas', contohKalimat: 'Buku sains menggunakan kalimat bermakna denotatif.' },
            { istilah: 'Konotatif', arti: 'Makna kiasan atau bukan makna sebenarnya', contohKalimat: 'Ungkapan "bintang kelas" bermakna konotatif.' },
          ],
          tahukahKamu:
            'Nomor ISBN (International Standard Book Number) di halaman belakang buku adalah kode unik 13 digit pengenal buku di seluruh dunia.',
          rangkuman: [
            'Fiksi berisi cerita rekaan, sedangkan nonfiksi berisi fakta nyata.',
            'Bagian buku seperti daftar isi dan indeks mempercepat pencarian materi.',
            'Memahami struktur buku membuat kegiatan membaca lebih efektif.',
          ],
          gambarCaption: 'Ilustrasi anatomi buku: sampul, punggung buku, daftar isi, dan glosarium.',
          gambarPrompt: 'Buku terbuka rapi di samping buku tertutup menampilkan sampul dan pembatas halaman',
          corePilgan: [
            {
              soal: 'Bagian di belakang buku nonfiksi yang berisi daftar istilah sulit beserta artinya disebut ....',
              benar: 'Glosarium',
              salah: ['Kata pengantar', 'Sinopsis', 'Ilustrasi'],
              pembahasan: 'Glosarium berfungsi sebagai kamus mini untuk menjelaskan istilah teknis di dalam buku.',
              level: 'mudah',
            },
            {
              soal: 'Manakah di bawah ini yang termasuk kelompok buku nonfiksi?',
              benar: 'Biografi B.J. Habibie, kamus, dan buku budidaya tambak bandeng',
              salah: ['Novel petualangan, fabel, dan kumpulan puisi', 'Komik fantasi, dongeng, dan legenda', 'Cerpen remaja, roman, dan hikayat'],
              pembahasan: 'Biografi, kamus, dan buku panduan budidaya berisi data nyata sehingga tergolong nonfiksi.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'bindo-5-2',
          mapelId: 'bindo',
          mapelNama: 'Bahasa Indonesia',
          babNo: 5,
          babLabel: 'Bab 5',
          babJudul: 'Membuka Gerbang Dunia (Buku Fiksi dan Nonfiksi)',
          subBabNo: 2,
          subBabJudul: 'Merangkum dengan Peta Pikiran & Menanggapi Buku',
          ...BUKU,
          halamanBuku: 'hlm. 155–169',
          cp: 'Menyajikan tanggapan (resensi singkat) terhadap buku fiksi dan nonfiksi secara santun.',
          atp: 'Menyusun peta pikiran isi buku dan menulis teks tanggapan lengkap dengan kelebihan serta saran.',
          pemantik: [
            'Bagaimana cara agar kita tetap ingat isi buku yang sudah selesai dibaca?',
            'Mengapa memberi kritik pada sebuah buku harus disampaikan dengan bahasa yang santun?',
          ],
          pengertian:
            'Teks tanggapan buku adalah ulasan berisi penilaian objektif terhadap isi, bahasa, dan tampilan sebuah buku—mencakup identitas buku, ringkasan (sinopsis), kelebihan, kekurangan, serta saran dengan bahasa santun.',
          contoh: [
            'Peta pikiran (mind map) bercabang tentang bab Ekosistem IPA kelas 7.',
            'Menilai kelebihan ilustrasi buku cerita yang penuh warna dan mudah dipahami.',
            'Menyarankan ukuran huruf buku agar lebih besar supaya nyaman dibaca.',
          ],
          penerapan:
            'Membantu teman memilih bacaan bermutu sekaligus melatih kebiasaan menghafal lewat peta pikiran dan menulis ulang.',
          penjelasan: [
            {
              subjudul: '1. Struktur Teks Tanggapan',
              paragraf:
                'Teks tanggapan terdiri atas tiga bagian: Konteks (identitas buku & pengarang), Deskripsi (ringkasan isi buku), dan Penilaian (kelebihan, kekurangan, dan rekomendasi).',
            },
            {
              subjudul: '2. Bahasa Santun dalam Menilai',
              paragraf:
                'Gunakan kata yang sopan dan membangun, misalnya "Akan lebih baik jika...", "Menurut pendapat saya...", tanpa mencela penulis secara pribadi.',
            },
          ],
          tabel: {
            judul: 'Struktur Teks Tanggapan Buku',
            headers: ['Bagian', 'Isi Utama', 'Contoh Kalimat'],
            rows: [
              ['Konteks', 'Judul, penulis, penerbit, tahun, tebal halaman', 'Buku ini ditulis oleh ... dan terbit tahun 2023.'],
              ['Deskripsi', 'Gambaran umum / sinopsis isi buku', 'Bab pertama mengisahkan perjuangan tokoh utama...'],
              ['Penilaian Positif', 'Kelebihan isi, bahasa, atau gambar', 'Bahasa yang digunakan sangat sederhana dan ramah remaja.'],
              ['Penilaian Saran', 'Kekurangan disertai saran membangun', 'Akan lebih menarik jika dilengkapi glosarium istilah.'],
            ],
          },
          hafalkan: [
            'Peta pikiran (mind map) membantu merangkum isi buku secara visual dan mudah dihafal.',
            'Struktur teks tanggapan: Konteks, Deskripsi, dan Penilaian.',
            'Identitas buku meliputi judul, penulis, penerbit, tahun terbit, dan jumlah halaman.',
            'Sinopsis adalah ringkasan singkat alur cerita tanpa membocorkan seluruh akhir cerita.',
            'Tanggapan yang baik harus objektif, disertai alasan, dan berbahasa santun.',
            'Unsur intrinsik fiksi: tema, tokoh, penokohan, latar, alur, sudut pandang, dan amanat.',
          ],
          kosakata: [
            { istilah: 'Resensi', arti: 'Ulasan atau pertimbangan mengenai baik buruknya sebuah buku', contohKalimat: 'Siswa menulis resensi buku favorit di mading.' },
            { istilah: 'Sinopsis', arti: 'Ringkasan cerita singkat dari sebuah karya', contohKalimat: 'Sinopsis biasanya tertera pada sampul belakang buku.' },
            { istilah: 'Peta Pikiran', arti: 'Diagram bercabang untuk memetakan gagasan utama', contohKalimat: 'Peta pikiran memudahkan aku menghafal materi ujian.' },
            { istilah: 'Amanat', arti: 'Pesan moral yang ingin disampaikan penulis', contohKalimat: 'Amanat cerita itu adalah pentingnya kejujuran.' },
            { istilah: 'Rekomendasi', arti: 'Saran apakah buku layak dibaca kalangan tertentu', contohKalimat: 'Buku ini direkomendasikan bagi pelajar SMP.' },
          ],
          tahukahKamu:
            'Metode peta pikiran (mind mapping) dipopulerkan oleh Tony Buzan untuk memanfaatkan ingatan kata sekaligus warna dan cabang visual.',
          rangkuman: [
            'Peta pikiran meringkas ide pokok menjadi cabang yang mudah diingat.',
            'Teks tanggapan memiliki tiga struktur: konteks, deskripsi, dan penilaian.',
            'Penilaian buku wajib berdasar bukti isi buku dan bahasa yang santun.',
          ],
          gambarCaption: 'Ilustrasi peta pikiran bercabang untuk merangkum isi buku.',
          gambarPrompt: 'Diagram peta pikiran warna cerah berbentuk cabang kotak di atas buku catatan putih',
          corePilgan: [
            {
              soal: 'Urutan struktur teks tanggapan buku yang tepat adalah ....',
              benar: 'Konteks – Deskripsi – Penilaian',
              salah: ['Penilaian – Judul – Penutup', 'Teras – Tubuh – Ekor', 'Orientasi – Komplikasi – Koda'],
              pembahasan: 'Struktur baku teks tanggapan buku adalah Konteks, Deskripsi, dan Penilaian.',
              level: 'mudah',
            },
            {
              soal: 'Manakah kalimat kritik yang paling santun untuk kekurangan sebuah buku?',
              benar: 'Materi buku ini sangat bermanfaat, namun akan lebih nyaman dibaca jika beberapa salah ketik diperbaiki.',
              salah: ['Buku ini sangat membosankan dan tidak pantas dibeli siapa pun.', 'Penulisnya pasti malas karena banyak salah ketik.', 'Saya menyesal membaca buku yang jelek ini.'],
              pembahasan: 'Kritik yang santun menghargai kelebihan terlebih dahulu lalu memberi saran perbaikan secara objektif.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'bindo-bab-6',
      no: 6,
      label: 'Bab 6',
      judul: 'Sampaikan Melalui Surat (Surat Pribadi dan Surat Dinas)',
      ringkas: 'Membedakan surat pribadi & surat dinas, unsur-unsurnya, serta menulis surat yang sopan dan baku.',
      iconKey: 'mail',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'bindo-6-1',
          mapelId: 'bindo',
          mapelNama: 'Bahasa Indonesia',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Sampaikan Melalui Surat (Surat Pribadi dan Surat Dinas)',
          subBabNo: 1,
          subBabJudul: 'Mengenal Surat Pribadi dan Surat Dinas',
          ...BUKU,
          halamanBuku: 'hlm. 173–188',
          cp: 'Mengidentifikasi ciri, tujuan, dan unsur-unsur surat pribadi serta surat dinas.',
          atp: 'Membedakan surat pribadi dan surat dinas berdasarkan pengirim, bahasa, dan strukturnya.',
          pemantik: [
            'Apa perbedaan pesan ucapan selamat ulang tahun kepada sahabat dengan surat undangan rapat dari kepala sekolah?',
            'Mengapa surat dinas selalu memiliki kop surat dan nomor surat?',
          ],
          pengertian:
            'Surat pribadi adalah surat untuk keperluan pribadi yang ditulis seseorang kepada keluarga atau sahabat dengan bahasa akrab/sopan. Surat dinas adalah surat resmi yang dikeluarkan lembaga/instansi dengan bahasa baku.',
          contoh: [
            'Surat pribadi: surat kepada nenek di kampung, surat izin tidak masuk sekolah (semi-resmi), email ke sahabat pena.',
            'Surat dinas: surat undangan rapat OSIS SMP di Porong, surat edaran dinas pendidikan Kabupaten Sidoarjo.',
            'Kop surat berisi logo, nama instansi, alamat lengkap, dan kontak resmi.',
          ],
          penerapan:
            'Mampu menulis surat permohonan izin, surat kepanitiaan OSIS, maupun pesan elektronik (email/chat) kepada guru dengan etika bahasa yang tepat.',
          penjelasan: [
            {
              subjudul: '1. Unsur Surat Pribadi',
              paragraf:
                'Memuat tempat dan tanggal surat, alamat tujuan, salam pembuka, paragraf pembuka, isi, penutup, salam penutup, serta nama dan tanda tangan pengirim.',
            },
            {
              subjudul: '2. Unsur Khusus Surat Dinas',
              paragraf:
                'Selain unsur dasar, surat dinas WAJIB memiliki kepala surat (kop surat), nomor surat, lampiran, hal/perihal, jabatan pengirim, dan stempel/cap resmi instansi.',
            },
          ],
          tabel: {
            judul: 'Perbandingan Surat Pribadi dan Surat Dinas',
            headers: ['Pembeda', 'Surat Pribadi', 'Surat Dinas'],
            rows: [
              ['Pengirim', 'Perorangan / individu', 'Instansi / lembaga / organisasi resmi'],
              ['Kop & Nomor Surat', 'Tidak ada', 'Wajib ada'],
              ['Ragam Bahasa', 'Akrab, santai, tetapi tetap sopan', 'Resmi, baku, efektif, dan singkat'],
              ['Stempel / Cap', 'Tidak ada', 'Ada stempel resmi instansi'],
            ],
          },
          hafalkan: [
            'Surat pribadi dikirim perorangan untuk urusan pribadi (keluarga/sahabat).',
            'Surat dinas dikirim instansi/organisasi untuk keperluan resmi.',
            'Ciri khas surat dinas: kop surat, nomor surat, lampiran, perihal, dan stempel.',
            'Surat pribadi memakai bahasa akrab tetapi tetap memperhatikan kesantunan.',
            'Surat dinas wajib memakai bahasa Indonesia baku dan salam pembuka resmi (Dengan hormat,).',
            'Penulisan tanggal yang baku: "Sidoarjo, 15 Maret 2026" (tanpa tanda titik di akhir).',
          ],
          kosakata: [
            { istilah: 'Kop Surat', arti: 'Kepala surat resmi berisi nama, logo, dan alamat instansi', contohKalimat: 'Kop surat terletak di bagian paling atas surat dinas.' },
            { istilah: 'Perihal', arti: 'Pokok atau inti isi surat dinas secara singkat', contohKalimat: 'Perihal surat itu adalah Undangan Rapat OSIS.' },
            { istilah: 'Lampiran', arti: 'Dokumen tambahan yang disertakan bersama surat', contohKalimat: 'Lampiran berisi daftar nama peserta lomba.' },
            { istilah: 'Pronomina Sapaan', arti: 'Kata untuk menyapa penerima surat (Bapak, Ibu, Saudara)', contohKalimat: 'Gunakan huruf kapital untuk kata sapaan Bapak/Ibu.' },
            { istilah: 'Surel', arti: 'Surat elektronik (email) yang dikirim lewat internet', contohKalimat: 'Tugas dikirim melalui surel resmi sekolah.' },
          ],
          tahukahKamu:
            'Pada alamat surat dinas tidak perlu menuliskan kata "Kepada" bersamaan dengan "Yth."—cukup langsung menulis "Yth. Kepala SMP Negeri..." agar kalimat efektif.',
          rangkuman: [
            'Surat pribadi bersifat kekeluargaan; surat dinas bersifat resmi.',
            'Kop surat, nomor, lampiran, dan perihal hanya ada pada surat dinas.',
            'Kesantunan bahasa tetap wajib pada surat kertas maupun pesan digital.',
          ],
          gambarCaption: 'Ilustrasi perbandingan tata letak surat pribadi dan surat dinas.',
          gambarPrompt: 'Dua lembar surat rapi dan amplop putih di atas meja belajar kayu dengan pulpen',
          corePilgan: [
            {
              soal: 'Unsur berikut yang HANYA terdapat pada surat dinas dan tidak ada pada surat pribadi adalah ....',
              benar: 'Kop surat, nomor surat, dan stempel instansi',
              salah: ['Tanggal surat dan salam pembuka', 'Isi surat dan penutup', 'Nama pengirim dan tanda tangan'],
              pembahasan: 'Kop surat, nomor surat, lampiran, perihal, dan stempel merupakan ciri khusus surat dinas.',
              level: 'mudah',
            },
            {
              soal: 'Penulisan tempat dan tanggal surat yang benar sesuai kaidah ejaan adalah ....',
              benar: 'Porong, 10 April 2026',
              salah: ['Porong: 10 April 2026.', 'Porong, 10-April-2026.', 'porong, 10 april 2026'],
              pembahasan: 'Nama kota diawali huruf kapital, diikuti tanda koma, tanggal, bulan (kapital), tahun, tanpa titik di akhir.',
              level: 'sedang',
            },
          ],
        }),
        buildSubBab({
          id: 'bindo-6-2',
          mapelId: 'bindo',
          mapelNama: 'Bahasa Indonesia',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Sampaikan Melalui Surat (Surat Pribadi dan Surat Dinas)',
          subBabNo: 2,
          subBabJudul: 'Kaidah Bahasa Surat & Etika Pesan Digital',
          ...BUKU,
          halamanBuku: 'hlm. 189–202',
          cp: 'Menulis surat pribadi, surat dinas, dan pesan digital dengan kata baku dan sapaan santun.',
          atp: 'Menyunting kesalahan ejaan dalam surat serta menyusun pesan sopan kepada guru melalui aplikasi pesan.',
          pemantik: [
            'Bagaimana cara menyapa guru lewat WhatsApp yang sopan ketika ingin bertanya tentang tugas?',
            'Manakah yang baku: "ijin" atau "izin", "sekedar" atau "sekadar"?',
          ],
          pengertian:
            'Kaidah bahasa surat adalah aturan penulisan ejaan, kata baku, sapaan, dan tanda baca yang tepat agar surat maupun pesan digital mudah dipahami dan mencerminkan kesopanan pengirim.',
          contoh: [
            'Salam resmi: "Dengan hormat," (diakhiri tanda koma, huruf "h" kecil).',
            'Penutup baku: "Atas perhatian Bapak/Ibu, kami mengucapkan terima kasih."',
            'Chat sopan ke guru: salam, perkenalan nama & kelas, keperluan singkat, ucapan terima kasih.',
          ],
          penerapan:
            'Menerapkan etika komunikasi digital setiap kali menghubungi guru, pembina ekstrakurikuler, atau mengirim tugas lewat surel.',
          penjelasan: [
            {
              subjudul: '1. Kata Baku vs Tidak Baku dalam Surat',
              paragraf:
                'Dalam surat dinas, hindari kata tidak baku atau singkatan tidak resmi (yg, dgn, tks). Gunakan bentuk baku sesuai KBBI: izin, jadwal, aktivitas, nasihat, terima kasih, sekadar.',
            },
            {
              subjudul: '2. Etika Mengirim Pesan ke Guru',
              paragraf:
                'Perhatikan jam pengiriman (hindari larut malam), awali dengan salam, sebutkan nama lengkap dan kelas, sampaikan maksud dengan jelas tanpa memaksa, dan tutup dengan terima kasih.',
            },
          ],
          tabel: {
            judul: 'Contoh Kata Baku dan Tidak Baku dalam Surat',
            headers: ['Kata Tidak Baku', 'Kata Baku (KBBI)', 'Contoh Pemakaian'],
            rows: [
              ['ijin', 'izin', 'Saya memohon izin tidak mengikuti pelajaran.'],
              ['jadual', 'jadwal', 'Berikut kami lampirkan jadwal kegiatan.'],
              ['aktifitas', 'aktivitas', 'Seluruh aktivitas lomba dimulai pukul 08.00.'],
              ['sekedar', 'sekadar', 'Surat ini bukan sekadar pemberitahuan biasa.'],
              ['terimakasih', 'terima kasih', 'Atas perhatian Ibu, saya ucapkan terima kasih.'],
            ],
          },
          hafalkan: [
            'Penulisan salam pembuka baku: "Dengan hormat," (huruf h kecil, diikuti koma).',
            'Hindari "Atas perhatiannya" pada surat resmi; gunakan "Atas perhatian Bapak/Ibu".',
            'Kata baku yang benar: izin, jadwal, aktivitas, nasihat, sekadar, terima kasih (dipisah).',
            'Alamat surat dinas yang efektif tidak memakai "Kepada" sebelum "Yth.".',
            'Urutan pesan digital ke guru: salam > identitas (nama & kelas) > maksud > terima kasih.',
            'Jangan mengirim pesan dengan huruf kapital semua karena terkesan membentak.',
          ],
          kosakata: [
            { istilah: 'Kata Baku', arti: 'Kata yang ejaan dan bentuknya sesuai KBBI dan EYD V', contohKalimat: 'Kata "izin" adalah bentuk kata baku.' },
            { istilah: 'Kalimat Efektif', arti: 'Kalimat singkat, jelas, tidak bertele-tele, dan tepat makna', contohKalimat: 'Surat dinas wajib memakai kalimat efektif.' },
            { istilah: 'Netiket', arti: 'Etika atau tata krama berkomunikasi di dunia maya', contohKalimat: 'Menyapa guru dengan sopan termasuk netiket.' },
            { istilah: 'Tembusan', arti: 'Pihak lain yang diberi salinan surat dinas sebagai laporan', contohKalimat: 'Tembusan surat OSIS ditujukan kepada Pembina OSIS.' },
            { istilah: 'KBBI', arti: 'Kamus Besar Bahasa Indonesia sebagai rujukan resmi kata baku', contohKalimat: 'Periksa kebakuan kata di KBBI.' },
          ],
          tahukahKamu:
            'Kata "terima kasih" selalu ditulis terpisah (dua kata), tetapi jika mendapat awalan dan akhiran sekaligus menjadi "berterima kasih" tetap dipisah.',
          rangkuman: [
            'Surat dinas wajib memakai kata baku sesuai KBBI dan kalimat efektif.',
            'Tanda baca koma wajib mengikuti salam pembuka dan salam penutup.',
            'Netiket pesan digital mencerminkan karakter santun seorang pelajar.',
          ],
          gambarCaption: 'Ilustrasi etika menulis surel dan surat resmi dengan bahasa santun.',
          gambarPrompt: 'Amplop surat dengan ikon tanda centang dan buku kamus di atas meja rapi',
          corePilgan: [
            {
              soal: 'Kalimat penutup surat dinas yang paling efektif dan baku adalah ....',
              benar: 'Atas perhatian Bapak/Ibu, kami mengucapkan terima kasih.',
              salah: ['Atas perhatiannya saya ucapkan banyak-banyak terimakasih.', 'Makasih ya Pak atas perhatiannya.', 'Demikian surat ini, atas segala perhatian-perhatiannya kami haturkan terima kasih.'],
              pembahasan: 'Kata ganti "-nya" kurang santun untuk sapaan resmi; gunakan "Bapak/Ibu" dan "terima kasih" ditulis terpisah.',
              level: 'sedang',
            },
            {
              soal: 'Penulisan salam pembuka surat dinas yang benar adalah ....',
              benar: 'Dengan hormat,',
              salah: ['Dengan Hormat.', 'dengan hormat:', 'Dengan Hormat!'],
              pembahasan: 'Hanya huruf awal "D" yang kapital dan diakhiri tanda koma.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
