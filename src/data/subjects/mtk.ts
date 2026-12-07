import type { MapelData } from '../../types/curriculum';
import { buildSubBab } from '../questionBuilder';

const BUKU = {
  bukuJudul: 'Matematika untuk SMP/MTs Kelas VII',
  bukuPenulis: 'Dicky Susanto, Savitri Sihombing, dkk.',
  bukuTahun: 2022,
};

export const MTK_DATA: MapelData = {
  id: 'mtk',
  nama: 'Matematika',
  singkatan: 'MTK',
  accentHex: '#4f46e5',
  blockTone: 'indigo',
  deskripsi:
    'Kesebangunan (hubungan antar sudut dan segitiga sebangun), data dan diagram statistika, serta aritmetika sosial & bangun datar (pengayaan lokal).',
  bukuUtama: `${BUKU.bukuJudul} (Kemendikbudristek, ${BUKU.bukuTahun})`,
  kurikulum: 'Kurikulum Merdeka Fase D · Semester Genap',
  verifikasi: true,
  babs: [
    {
      id: 'mtk-bab-5',
      no: 5,
      label: 'Bab 5',
      judul: 'Kesebangunan',
      ringkas: 'Hubungan antar sudut pada garis sejajar, arti kesebangunan, dan menghitung panjang sisi pada segitiga sebangun.',
      iconKey: 'triangle',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'mtk-5-1',
          mapelId: 'mtk',
          mapelNama: 'Matematika',
          babNo: 5,
          babLabel: 'Bab 5',
          babJudul: 'Kesebangunan',
          subBabNo: 1,
          subBabJudul: 'Hubungan Antar Sudut pada Garis Berpotongan & Sejajar',
          ...BUKU,
          halamanBuku: 'hlm. 163–178',
          cp: 'Menggunakan hubungan antar sudut yang terbentuk oleh dua garis berpotongan dan sejajar yang dipotong garis transversal.',
          atp: 'Menentukan besar sudut berpelurus, berpenyiku, bertolak belakang, sehadap, dan berseberangan.',
          pemantik: [
            'Perhatikan rel kereta api di Porong yang dipotong jalan raya. Sudut mana saja yang besarnya sama?',
            'Jika dua sudut saling berpelurus dan satu sudutnya 65°, berapa besar sudut satunya?',
          ],
          pengertian:
            'Hubungan antar sudut adalah keterkaitan besar dua sudut yang terbentuk ketika garis-garis saling berpotongan atau ketika dua garis sejajar dipotong oleh sebuah garis lain (garis transversal).',
          contoh: [
            'Sudut berpenyiku (komplemen): 35° dan 55° karena 35° + 55° = 90°.',
            'Sudut berpelurus (suplemen): 110° dan 70° karena 110° + 70° = 180°.',
            'Persimpangan rel kereta api Porong dengan jalan lurus membentuk pasangan sudut bertolak belakang yang sama besar.',
          ],
          penerapan:
            'Digunakan oleh arsitek dan tukang kayu saat membuat rangka atap rumah, jembatan, dan pola keramik agar presisi.',
          penjelasan: [
            {
              subjudul: '1. Berpenyiku, Berpelurus, dan Bertolak Belakang',
              paragraf:
                'Dua sudut berpenyiku berjumlah 90°. Dua sudut berpelurus berjumlah 180°. Dua sudut yang bertolak belakang selalu memiliki besar yang sama.',
            },
            {
              subjudul: '2. Dua Garis Sejajar Dipotong Transversal',
              paragraf:
                'Pasangan sudut sehadap, dalam berseberangan, dan luar berseberangan memiliki besar SAMA. Sedangkan pasangan sudut dalam sepihak dan luar sepihak berjumlah 180°.',
            },
          ],
          rumus: {
            judul: 'Rumus Cepat Hubungan Antar Sudut',
            isi: 'Berpenyiku: α + β = 90°  |  Berpelurus: α + β = 180°  |  Jumlah sudut segitiga = 180°',
            keterangan: 'Sudut sehadap, dalam berseberangan, luar berseberangan, dan bertolak belakang selalu sama besar (α = β).',
          },
          tabel: {
            judul: 'Jenis Hubungan Antar Sudut',
            headers: ['Jenis Pasangan Sudut', 'Sifat Besar Sudut', 'Contoh Nilai'],
            rows: [
              ['Berpenyiku (Komplemen)', 'Jumlahnya 90°', '40° dan 50°'],
              ['Berpelurus (Suplemen)', 'Jumlahnya 180°', '125° dan 55°'],
              ['Bertolak Belakang', 'Sama besar', '72° dan 72°'],
              ['Sehadap / Berseberangan', 'Sama besar (garis sejajar)', '105° dan 105°'],
              ['Dalam Sepihak', 'Jumlahnya 180°', '105° dan 75°'],
            ],
          },
          hafalkan: [
            'Sudut lancip: 0° < x < 90°; siku-siku: 90°; tumpul: 90° < x < 180°; lurus: 180°.',
            'Dua sudut saling berpenyiku berjumlah tepat 90°.',
            'Dua sudut saling berpelurus berjumlah tepat 180°.',
            'Dua sudut saling bertolak belakang selalu sama besar.',
            'Pada garis sejajar: sehadap, dalam berseberangan, dan luar berseberangan SAMA BESAR.',
            'Pada garis sejajar: sudut dalam sepihak dan luar sepihak berjumlah 180°.',
            'Jumlah ketiga sudut dalam segitiga selalu tepat 180°.',
          ],
          kosakata: [
            { istilah: 'Transversal', arti: 'Garis yang memotong dua garis atau lebih', contohKalimat: 'Garis t menjadi transversal bagi dua garis sejajar.' },
            { istilah: 'Berpenyiku', arti: 'Dua sudut yang jumlah besarnya 90°', contohKalimat: 'Penyiku sudut 30° adalah 60°.' },
            { istilah: 'Berpelurus', arti: 'Dua sudut yang jumlah besarnya 180°', contohKalimat: 'Pelurus sudut 120° adalah 60°.' },
            { istilah: 'Sehadap', arti: 'Dua sudut yang menghadap arah yang sama pada garis sejajar', contohKalimat: 'Sudut sehadap memiliki besar yang sama.' },
            { istilah: 'Derajat (°)', arti: 'Satuan baku untuk mengukur besar sudut', contohKalimat: 'Satu putaran penuh besarnya 360 derajat.' },
          ],
          tahukahKamu:
            'Pembagian satu lingkaran menjadi 360 derajat berasal dari peradaban Babilonia kuno yang memakai sistem bilangan basis 60.',
          rangkuman: [
            'Berpenyiku = 90°, berpelurus = 180°, putaran penuh = 360°.',
            'Sehadap, bertolak belakang, dan berseberangan selalu sama besar.',
            'Dalam sepihak dan luar sepihak berjumlah 180°.',
          ],
          gambarCaption: 'Diagram HTML/SVG garis sejajar dipotong garis transversal (bukan gambar AI agar akurat).',
          gambarPrompt: 'Diagram garis sejajar dipotong transversal (gunakan SVG matematis)',
          diagramType: 'sudut',
          corePilgan: [
            {
              soal: 'Jika sudut A dan sudut B saling berpenyiku, dan besar ∠A = 38°, maka besar ∠B adalah ....',
              benar: '52°',
              salah: ['42°', '62°', '142°'],
              pembahasan: 'Sudut berpenyiku berjumlah 90°. Maka ∠B = 90° - 38° = 52°.',
              level: 'mudah',
            },
            {
              soal: 'Pelurus dari sudut 115° adalah ....',
              benar: '65°',
              salah: ['55°', '75°', '25°'],
              pembahasan: 'Sudut berpelurus berjumlah 180°. Maka 180° - 115° = 65°.',
              level: 'mudah',
            },
            {
              soal: 'Dua sudut saling berpelurus memiliki besar (2x + 10)° dan (3x + 20)°. Nilai x adalah ....',
              benar: '30',
              salah: ['20', '25', '35'],
              pembahasan: '(2x + 10) + (3x + 20) = 180 → 5x + 30 = 180 → 5x = 150 → x = 30.',
              level: 'sulit',
            },
            {
              soal: 'Dua garis sejajar dipotong garis transversal. Jika sudut P = 108°, maka besar sudut dalam sepihak dengan sudut P adalah ....',
              benar: '72°',
              salah: ['108°', '82°', '18°'],
              pembahasan: 'Sudut dalam sepihak berjumlah 180°. Maka 180° - 108° = 72°.',
              level: 'sedang',
            },
            {
              soal: 'Sebuah segitiga memiliki dua sudut 45° dan 75°. Besar sudut ketiganya adalah ....',
              benar: '60°',
              salah: ['50°', '65°', '70°'],
              pembahasan: 'Jumlah sudut segitiga 180°. Maka 180° - (45° + 75°) = 180° - 120° = 60°.',
              level: 'sedang',
            },
          ],
          coreUraian: [
            {
              soal: 'Hitunglah nilai x dan besar masing-masing sudut jika dua sudut saling berpenyiku besarnya (2x)° dan (x + 15)°!',
              kunci: '2x + x + 15 = 90 → 3x = 75 → x = 25. Sudut pertama = 2(25) = 50°, sudut kedua = 25 + 15 = 40°.',
              pedoman: 'Persamaan benar (3), nilai x = 25 (3), kedua sudut 50° dan 40° benar (4).',
              baris: 4,
              tipeTulisUlang: false,
            },
          ],
        }),
        buildSubBab({
          id: 'mtk-5-2',
          mapelId: 'mtk',
          mapelNama: 'Matematika',
          babNo: 5,
          babLabel: 'Bab 5',
          babJudul: 'Kesebangunan',
          subBabNo: 2,
          subBabJudul: 'Arti Kesebangunan dan Segitiga Sebangun',
          ...BUKU,
          halamanBuku: 'hlm. 179–196',
          cp: 'Menjelaskan dan menggunakan syarat kesebangunan pada bangun datar serta segitiga untuk menyelesaikan masalah nyata.',
          atp: 'Menghitung panjang sisi yang belum diketahui atau tinggi objek (misalnya tiang bendera) memakai perbandingan segitiga sebangun.',
          pemantik: [
            'Bagaimana cara mengukur tinggi tiang bendera sekolah atau Candi Pari hanya dengan memanfaatkan panjang bayangan?',
            'Apakah foto ukuran 3×4 cm dan 6×8 cm sebangun?',
          ],
          pengertian:
            'Dua bangun datar dikatakan sebangun (~) jika bentuknya sama persis (meski ukurannya boleh berbeda), dengan syarat: sudut-sudut yang bersesuaian sama besar dan sisi-sisi yang bersesuaian memiliki perbandingan yang sama (sebanding).',
          contoh: [
            'Foto berukuran 4 cm × 6 cm sebangun dengan poster 40 cm × 60 cm (skala 1 : 10).',
            'Peta Kabupaten Sidoarjo sebangun dengan bentuk wilayah aslinya.',
            'Bayangan siswa dan bayangan tiang bendera pada jam yang sama membentuk dua segitiga siku-siku sebangun.',
          ],
          penerapan:
            'Membantu memperbesar/memperkecil foto tanpa gepeng, membuat maket bangunan, dan memperkirakan tinggi pohon atau menara menggunakan bayangan.',
          penjelasan: [
            {
              subjudul: '1. Syarat Kesebangunan vs Kekongruenan',
              paragraf:
                'Bangun yang sebangun (~) memiliki bentuk sama namun ukuran bisa berbeda. Jika bentuk DAN ukurannya sama persis, disebut kongruen (≅).',
            },
            {
              subjudul: '2. Langkah Menghitung dengan Segitiga Sebangun',
              paragraf:
                'Pasangkan sisi yang bersesuaian (depan sudut yang sama), tulis perbandingan a/p = b/q, lalu lakukan perkalian silang untuk mencari panjang sisi yang ditanyakan.',
            },
          ],
          rumus: {
            judul: 'Perbandingan Segitiga Sebangun & Bayangan',
            isi: 'AB / DE = BC / EF = AC / DF    |    Tinggi Benda / Bayangan Benda = Tinggi Siswa / Bayangan Siswa',
            keterangan: 'Berlaku bila sudut bersesuaian sama besar (diukur pada waktu/cahaya matahari yang sama).',
          },
          tabel: {
            judul: 'Contoh Pasangan Bangun Sebangun dan Tidak Sebangun',
            headers: ['Pasangan Bangun', 'Perbandingan Sisi', 'Status Kesebangunan'],
            rows: [
              ['Persegi panjang 3×4 dan 6×8', '3/6 = 4/8 = 1/2', 'Sebangun (skala 1 : 2)'],
              ['Semua persegi (mis. 4×4 & 10×10)', 'Selalu sama & sudut 90°', 'Selalu sebangun'],
              ['Semua lingkaran', 'Bentuk bulat seragam', 'Selalu sebangun'],
              ['Persegi panjang 2×4 dan 4×6', '2/4 ≠ 4/6', 'Tidak sebangun'],
            ],
          },
          hafalkan: [
            'Simbol kesebangunan adalah "~" (dibaca: sebangun dengan).',
            'Syarat sebangun: (1) sudut bersesuaian sama besar, (2) sisi bersesuaian sebanding.',
            'Semua persegi, semua segitiga sama sisi, dan semua lingkaran PASTI sebangun.',
            'Dua segitiga cukup memiliki 2 pasang sudut sama besar untuk dipastikan sebangun (SD-SD).',
            'Rumus bayangan: Tinggi 1 / Bayangan 1 = Tinggi 2 / Bayangan 2.',
            'Kongruen berarti bentuk DAN ukuran sama persis (perbandingan sisi 1 : 1).',
          ],
          kosakata: [
            { istilah: 'Sebangun', arti: 'Memiliki bentuk sama dengan perbandingan sisi tetap', contohKalimat: 'Foto 3×4 dan 6×8 adalah bangun sebangun.' },
            { istilah: 'Kongruen', arti: 'Memiliki bentuk dan ukuran yang sama persis', contohKalimat: 'Dua lembar kertas A4 baru bersifat kongruen.' },
            { istilah: 'Faktor Skala', arti: 'Nilai perbandingan tetap antar sisi yang bersesuaian', contohKalimat: 'Maket dibuat dengan faktor skala 1 : 100.' },
            { istilah: 'Bersesuaian', arti: 'Memiliki posisi atau sudut yang saling berpasangan', contohKalimat: 'Bandingkan panjang sisi-sisi yang bersesuaian.' },
            { istilah: 'Proporsi', arti: 'Persamaan dua rasio atau perbandingan senilai', contohKalimat: 'Gunakan proporsi untuk menghitung tinggi pohon.' },
          ],
          tahukahKamu:
            'Matematikawan Yunani kuno bernama Thales mengukur tinggi Piramida Mesir hanya dengan membandingkan panjang bayangan tongkatnya.',
          rangkuman: [
            'Sebangun = sudut sama besar + sisi sebanding.',
            'Segitiga sebangun memudahkan pengukuran tinggi objek secara tidak langsung.',
            'Gunakan perkalian silang secara teliti saat menyelesaikan soal perbandingan.',
          ],
          gambarCaption: 'Skema perbandingan segitiga sebangun menggunakan bayangan matahari.',
          gambarPrompt: 'Skema segitiga sebangun (gunakan diagram matematis SVG)',
          diagramType: 'sudut',
          corePilgan: [
            {
              soal: 'Sebuah foto berukuran 4 cm × 6 cm diperbesar sehingga lebarnya menjadi 12 cm. Jika sebangun, panjang foto setelah diperbesar adalah ....',
              benar: '18 cm',
              salah: ['14 cm', '16 cm', '20 cm'],
              pembahasan: 'Faktor skala = 12 / 4 = 3. Maka panjang baru = 6 × 3 = 18 cm.',
              level: 'mudah',
            },
            {
              soal: 'Tinggi Rian 150 cm dengan bayangan 100 cm. Pada saat yang sama, bayangan tiang bendera di sekolah sepanjang 600 cm. Tinggi tiang bendera adalah ....',
              benar: '9 meter (900 cm)',
              salah: ['4 meter (400 cm)', '6 meter (600 cm)', '12 meter (1200 cm)'],
              pembahasan: 'T / 600 = 150 / 100 → T = 600 × 1,5 = 900 cm = 9 m.',
              level: 'sulit',
            },
            {
              soal: 'Pasangan bangun datar berikut yang PASTI sebangun adalah ....',
              benar: 'Dua buah persegi',
              salah: ['Dua buah persegi panjang sembarang', 'Dua buah segitiga siku-siku sembarang', 'Dua buah belah ketupat sembarang'],
              pembahasan: 'Semua persegi memiliki 4 sudut 90° dan keempat sisinya sama panjang sehingga selalu sebanding.',
              level: 'sedang',
            },
          ],
          coreUraian: [
            {
              soal: 'Sebuah tongkat setinggi 2 meter memiliki bayangan 1,5 meter. Pada waktu sama, bayangan pohon mangga di halaman rumah panjangnya 6 meter. Hitunglah tinggi pohon mangga tersebut!',
              kunci: 'T / 6 = 2 / 1,5 → 1,5T = 12 → T = 8 meter.',
              pedoman: 'Tulis rumus perbandingan (3), substitusi angka benar (3), hasil akhir 8 meter dengan satuan (4).',
              baris: 4,
              tipeTulisUlang: false,
            },
          ],
        }),
      ],
    },
    {
      id: 'mtk-bab-6',
      no: 6,
      label: 'Bab 6',
      judul: 'Data dan Diagram',
      ringkas: 'Investigasi statistika, jenis data (numerik & kategorik), diagram batang, diagram garis, dan diagram lingkaran.',
      iconKey: 'chart',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'mtk-6-1',
          mapelId: 'mtk',
          mapelNama: 'Matematika',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Data dan Diagram',
          subBabNo: 1,
          subBabJudul: 'Investigasi Statistika dan Jenis-Jenis Data',
          ...BUKU,
          halamanBuku: 'hlm. 201–215',
          cp: 'Merumuskan pertanyaan, mengumpulkan, mengelompokkan, dan mengolah data kategorik serta numerik.',
          atp: 'Membedakan data numerik dan kategorik serta menyusun tabel frekuensi sederhana.',
          pemantik: [
            'Jika kamu ingin tahu jajanan favorit siswa kelas VII-A, cara apa yang paling tepat untuk mengumpulkan datanya?',
            'Apa bedanya data "tinggi badan" dengan data "warna kesukaan"?',
          ],
          pengertian:
            'Data adalah kumpulan fakta, keterangan, atau angka yang diperoleh dari pengamatan, wawancara, atau survei. Data dibagi menjadi data numerik (berupa angka hasil ukur/hitung) dan data kategorik (berupa kelompok/sifat).',
          contoh: [
            'Data numerik: tinggi badan siswa (152 cm), berat panen bandeng Sidoarjo (450 kg), nilai ujian (90).',
            'Data kategorik: hobi siswa (sepak bola, membaca), golongan darah (A, B, AB, O), jenis kendaraan ke sekolah.',
            'Empat langkah investigasi: Merumuskan pertanyaan > Mengumpulkan data > Mengolah/menyajikan > Menjawab pertanyaan.',
          ],
          penerapan:
            'Membantu panitia OSIS menentukan kegiatan favorit, mencatat hasil penjualan bazar kelas, dan membaca laporan berita secara kritis.',
          penjelasan: [
            {
              subjudul: '1. Cara Pengumpulan Data',
              paragraf:
                'Data primer dapat dikumpulkan langsung lewat wawancara, angket/kuesioner, atau observasi/pengukuran. Data sekunder diperoleh dari sumber yang sudah ada (misalnya data BPS Sidoarjo).',
            },
            {
              subjudul: '2. Tabel Frekuensi dan Turus',
              paragraf:
                'Frekuensi adalah banyaknya kemunculan suatu data. Saat menghitung manual, gunakan turus (tally mark) berkelompok lima agar tidak salah hitung.',
            },
          ],
          tabel: {
            judul: 'Perbandingan Data Numerik dan Data Kategorik',
            headers: ['Jenis Data', 'Ciri Utama', 'Contoh Nyata'],
            rows: [
              ['Numerik', 'Berbentuk angka yang bisa dihitung rata-ratanya', 'Usia, nilai ulangan, suhu ruangan, berat kg'],
              ['Kategorik', 'Berbentuk label, kata, atau kategori', 'Agama, hobi, kota asal, makanan favorit'],
              ['Data Primer', 'Dikumpulkan langsung oleh peneliti', 'Survei angket teman sekelas'],
              ['Data Sekunder', 'Diambil dari catatan/instansi resmi', 'Data jumlah penduduk dari BPS'],
            ],
          },
          hafalkan: [
            'Statistika adalah ilmu tentang pengumpulan, pengolahan, penyajian, dan penafsiran data.',
            'Data numerik berbentuk angka hasil perhitungan atau pengukuran.',
            'Data kategorik berbentuk kelompok/sifat (bukan angka ukur).',
            'Frekuensi adalah banyaknya kemunculan suatu nilai atau kategori data.',
            'Nomor sepatu/berat badan adalah numerik; warna favorit/golongan darah adalah kategorik.',
            'Tahap investigasi statistika: Tanya → Kumpul → Olah/Sajikan → Simpulkan.',
          ],
          kosakata: [
            { istilah: 'Statistika', arti: 'Ilmu yang mempelajari cara mengelola dan menafsirkan data', contohKalimat: 'Statistika digunakan untuk membaca hasil survei.' },
            { istilah: 'Frekuensi', arti: 'Jumlah kemunculan suatu data', contohKalimat: 'Frekuensi nilai 90 di kelas VII-A ada 6 siswa.' },
            { istilah: 'Kuesioner', arti: 'Daftar pertanyaan tertulis untuk mengumpulkan data', contohKalimat: 'Kami menyebar kuesioner tentang hobi membaca.' },
            { istilah: 'Populasi', arti: 'Seluruh objek yang menjadi sasaran pengamatan', contohKalimat: 'Seluruh siswa SMP di Porong merupakan populasi.' },
            { istilah: 'Sampel', arti: 'Sebagian kecil dari populasi yang diambil untuk diamati', contohKalimat: 'Diambil 30 siswa sebagai sampel penelitian.' },
          ],
          tahukahKamu:
            'Badan Pusat Statistik (BPS) melaksanakan Sensus Penduduk Indonesia setiap 10 tahun sekali pada tahun berakhiran nol (2010, 2020, 2030).',
          rangkuman: [
            'Data dibedakan menjadi data numerik dan data kategorik.',
            'Tabel frekuensi dengan turus menjaga ketelitian penghitungan.',
            'Investigasi statistika dilakukan melalui empat langkah berurutan.',
          ],
          gambarCaption: 'Diagram batang contoh distribusi data frekuensi siswa.',
          gambarPrompt: 'Diagram batang statistika (gunakan SVG matematis)',
          diagramType: 'statistika',
          corePilgan: [
            {
              soal: 'Di antara data berikut, yang termasuk data KATEGORIK adalah ....',
              benar: 'Jenis olahraga kesukaan siswa kelas VII',
              salah: ['Tinggi badan siswa dalam cm', 'Berat hasil panen ikan bandeng (kg)', 'Suhu udara siang hari di Porong (°C)'],
              pembahasan: 'Olahraga kesukaan berupa label/kategori kata (basket, futsal, renang), bukan angka pengukuran.',
              level: 'mudah',
            },
            {
              soal: 'Dalam survei 40 siswa, tercatat: 12 suka Matematika, 10 suka IPA, 8 suka B. Inggris, dan sisanya suka Seni. Frekuensi siswa yang suka Seni adalah ....',
              benar: '10 siswa',
              salah: ['8 siswa', '12 siswa', '14 siswa'],
              pembahasan: '40 - (12 + 10 + 8) = 40 - 30 = 10 siswa.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'mtk-6-2',
          mapelId: 'mtk',
          mapelNama: 'Matematika',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Data dan Diagram',
          subBabNo: 2,
          subBabJudul: 'Diagram Batang, Diagram Garis, dan Diagram Lingkaran',
          ...BUKU,
          halamanBuku: 'hlm. 216–236',
          cp: 'Menyajikan dan menafsirkan data menggunakan diagram batang, diagram garis, dan diagram lingkaran.',
          atp: 'Menghitung persen dan besar sudut pusat pada diagram lingkaran serta memilih diagram yang tepat.',
          pemantik: [
            'Diagram apa yang paling cocok untuk melihat kenaikan suhu tubuh pasien dari jam ke jam?',
            'Jika 25% siswa berangkat naik sepeda, berapa derajat besar juringnya pada diagram lingkaran?',
          ],
          pengertian:
            'Diagram adalah penyajian data secara visual agar pola, perbandingan, dan persentase cepat dipahami. Tiga diagram utama di kelas 7 adalah diagram batang, diagram garis, dan diagram lingkaran.',
          contoh: [
            'Diagram batang: membandingkan jumlah buku tiap mata pelajaran di perpustakaan.',
            'Diagram garis: menampilkan perkembangan penjualan kerupuk udang dari Januari hingga Juni.',
            'Diagram lingkaran: menampilkan persentase transportasi siswa (jalan kaki, sepeda, diantar).',
          ],
          penerapan:
            'Membaca grafik cuaca, laporan keuangan koperasi, dan infografik berita secara akurat.',
          penjelasan: [
            {
              subjudul: '1. Menghitung Diagram Lingkaran',
              paragraf:
                'Satu lingkaran penuh bernilai 100% atau 360°. Untuk mencari persentase: (frekuensi / total) × 100%. Untuk mencari besar sudut: (frekuensi / total) × 360°.',
            },
            {
              subjudul: '2. Memilih Diagram yang Tepat',
              paragraf:
                'Gunakan diagram batang untuk membandingkan kategori, diagram garis untuk perubahan data terhadap waktu, dan diagram lingkaran untuk melihat proporsi/bagian terhadap keseluruhan.',
            },
          ],
          rumus: {
            judul: 'Rumus Diagram Lingkaran',
            isi: 'Persen = (f / N) × 100%    |    Sudut = (f / N) × 360°',
            keterangan: 'f = frekuensi kategori tertentu, N = jumlah seluruh data.',
          },
          tabel: {
            judul: 'Panduan Memilih Jenis Diagram',
            headers: ['Jenis Diagram', 'Kegunaan Terbaik', 'Contoh Kasus'],
            rows: [
              ['Diagram Batang', 'Membandingkan jumlah antar kategori', 'Jumlah siswa di kelas VII-A, B, C, D'],
              ['Diagram Garis', 'Melihat tren/perubahan dari waktu ke waktu', 'Curah hujan Sidoarjo per bulan'],
              ['Diagram Lingkaran', 'Melihat persentase bagian dari total', 'Persentase pilihan ekstrakurikuler'],
              ['Diagram Batang Ganda', 'Membandingkan dua kelompok sekaligus', 'Siswa laki-laki vs perempuan per ekskul'],
            ],
          },
          hafalkan: [
            'Satu lingkaran penuh pada diagram lingkaran = 100% = 360°.',
            'Rumus persen juring: (f / total) × 100%.',
            'Rumus sudut juring: (f / total) × 360°.',
            '50% = 180° (setengah lingkaran); 25% = 90° (seperempat lingkaran); 10% = 36°.',
            'Diagram garis paling cocok untuk data berkala (berdasarkan urutan waktu).',
            'Diagram batang paling cocok untuk membandingkan frekuensi tiap kategori.',
          ],
          kosakata: [
            { istilah: 'Juring', arti: 'Potongan berbentuk irisan kue pada diagram lingkaran', contohKalimat: 'Besar juring 25% adalah 90 derajat.' },
            { istilah: 'Sumbu Horizontal', arti: 'Garis mendatar (sumbu-x) pada diagram batang/garis', contohKalimat: 'Nama bulan diletakkan di sumbu horizontal.' },
            { istilah: 'Sumbu Vertikal', arti: 'Garis tegak (sumbu-y) yang menunjukkan frekuensi', contohKalimat: 'Sumbu vertikal harus dimulai dari nol agar adil.' },
            { istilah: 'Tren Data', arti: 'Arah kecenderungan data (naik, turun, atau stabil)', contohKalimat: 'Diagram garis menunjukkan tren nilai yang meningkat.' },
            { istilah: 'Persentase', arti: 'Perbandingan per seratus (%)', contohKalimat: 'Total seluruh persentase selalu 100%.' },
          ],
          tahukahKamu:
            'Florence Nightingale (1820–1910), pelopor perawat modern, juga terkenal sebagai ahli statistika yang memakai diagram lingkaran untuk menyelamatkan nyawa pasien.',
          rangkuman: [
            'Batang untuk perbandingan, garis untuk waktu, lingkaran untuk proporsi.',
            '100% setara 360°, sehingga 1% = 3,6°.',
            'Skala sumbu diagram harus rapi dan konsisten agar tidak menyesatkan.',
          ],
          gambarCaption: 'Diagram batang & garis statistika bersih (SVG matematis).',
          gambarPrompt: 'Diagram batang dan lingkaran (SVG matematis)',
          diagramType: 'statistika',
          corePilgan: [
            {
              soal: 'Dari 40 siswa kelas VII-B, sebanyak 10 siswa memilih ekstrakurikuler Pramuka. Besar sudut juring Pramuka pada diagram lingkaran adalah ....',
              benar: '90°',
              salah: ['45°', '60°', '120°'],
              pembahasan: 'Sudut = (10 / 40) × 360° = 1/4 × 360° = 90°.',
              level: 'sedang',
            },
            {
              soal: 'Persentase 15% pada diagram lingkaran memiliki besar sudut pusat ....',
              benar: '54°',
              salah: ['36°', '45°', '72°'],
              pembahasan: 'Sudut = 15% × 360° = 0,15 × 360° = 54°.',
              level: 'sedang',
            },
            {
              soal: 'Dalam diagram lingkaran dengan total 60 siswa, juring basket bersudut 120°. Banyak siswa yang gemar basket adalah ....',
              benar: '20 siswa',
              salah: ['15 siswa', '24 siswa', '30 siswa'],
              pembahasan: 'Jumlah = (120° / 360°) × 60 = 1/3 × 60 = 20 siswa.',
              level: 'sulit',
            },
          ],
          coreUraian: [
            {
              soal: 'Hasil survei 50 siswa: 20 naik sepeda, 15 jalan kaki, 15 diantar orang tua. Hitung persentase dan besar sudut juring untuk siswa yang naik sepeda!',
              kunci: 'Persentase = (20/50) × 100% = 40%. Besar sudut = (20/50) × 360° = 144°.',
              pedoman: 'Rumus benar (2), persentase 40% benar (4), sudut 144° benar (4).',
              baris: 4,
              tipeTulisUlang: false,
            },
          ],
        }),
      ],
    },
    {
      id: 'mtk-bab-7',
      no: 7,
      label: 'Bab 7',
      judul: 'Aritmetika Sosial & Bangun Datar (Pengayaan)',
      ringkas: 'Untung, rugi, diskon, bruto-neto-tara, serta keliling dan luas segitiga & segi empat.',
      iconKey: 'calculator',
      verifikasi: true,
      catatanVerifikasi: 'Bab pengayaan sesuai ATP Fase D / modul lokal SMP Jawa Timur.',
      subBabs: [
        buildSubBab({
          id: 'mtk-7-1',
          mapelId: 'mtk',
          mapelNama: 'Matematika',
          babNo: 7,
          babLabel: 'Bab 7',
          babJudul: 'Aritmetika Sosial & Bangun Datar (Pengayaan)',
          subBabNo: 1,
          subBabJudul: 'Untung, Rugi, Diskon, Bruto, Neto, dan Tara',
          ...BUKU,
          halamanBuku: 'Pengayaan ATP Fase D (Ref. Rasio hlm. 85–120)',
          catatanVerifikasi: 'Materi pengayaan aritmetika sosial sering diujikan di modul pendamping semester genap SMP Sidoarjo.',
          cp: 'Menggunakan konsep persen dan rasio untuk menyelesaikan masalah aritmetika sosial.',
          atp: 'Menghitung untung, rugi, persentase keuntungan, harga setelah diskon, serta bruto, neto, dan tara.',
          pemantik: [
            'Seorang pedagang kerupuk udang di Pasar Porong membeli 1 bal Rp100.000 lalu menjualnya Rp125.000. Berapa persen untungnya?',
            'Apa arti tulisan "Netto: 250 g" pada kemasan makanan ringan?',
          ],
          pengertian:
            'Aritmetika sosial adalah penerapan operasi hitung matematika (penjumlahan, pengurangan, perkalian, pembagian, dan persen) dalam kegiatan jual beli, perbankan, dan berat kemasan sehari-hari.',
          contoh: [
            'Untung: beli tas Tanggulangin Rp120.000, dijual Rp150.000 → untung Rp30.000 (25%).',
            'Diskon 20% untuk sepatu Rp200.000 → potongan Rp40.000, bayar Rp160.000.',
            'Sekarung beras memiliki bruto 50 kg dan tara 1 kg, maka neto (isi bersih) = 49 kg.',
          ],
          penerapan:
            'Menjadi pembeli yang cermat saat berbelanja di pasar/toko serta mampu menghitung modal dan laba usaha kecil keluarga.',
          penjelasan: [
            {
              subjudul: '1. Untung, Rugi, dan Diskon',
              paragraf:
                'Untung terjadi jika harga jual > harga beli. Rugi terjadi jika harga jual < harga beli. Persentase untung/rugi selalu dibandingkan terhadap harga beli (modal).',
            },
            {
              subjudul: '2. Bruto, Neto, dan Tara',
              paragraf:
                'Bruto adalah berat kotor (isi + kemasan). Neto adalah berat bersih (isi saja). Tara adalah berat kemasan/wadahnya. Rumusnya: Bruto = Neto + Tara.',
            },
          ],
          rumus: {
            judul: 'Rumus Aritmetika Sosial',
            isi: '%Untung = (Untung / Beli) × 100%  |  Bayar = Harga - Diskon  |  Bruto = Neto + Tara',
            keterangan: 'Untung = Jual − Beli; Rugi = Beli − Jual; Diskon = %Diskon × Harga Awal.',
          },
          tabel: {
            judul: 'Istilah Penting Aritmetika Sosial',
            headers: ['Istilah', 'Arti Singkat', 'Rumus'],
            rows: [
              ['Untung', 'Harga jual lebih tinggi dari modal', 'U = HJ − HB'],
              ['Rugi', 'Harga jual lebih rendah dari modal', 'R = HB − HJ'],
              ['Diskon (Rabat)', 'Potongan harga yang diberikan penjual', 'D = %D × Harga Awal'],
              ['Bruto', 'Berat kotor (isi + kemasan)', 'Bruto = Neto + Tara'],
              ['Neto', 'Berat bersih (isi saja)', 'Neto = Bruto − Tara'],
            ],
          },
          hafalkan: [
            'Untung jika Harga Jual > Harga Beli; Rugi jika Harga Jual < Harga Beli.',
            'Impas terjadi jika Harga Jual sama dengan Harga Beli.',
            'Persentase untung atau rugi selalu dibagi Harga Beli (modal), dikali 100%.',
            'Diskon adalah potongan harga; Harga Bayar = Harga Awal − Diskon.',
            'Bruto = berat kotor (isi + kemasan); Neto = berat bersih (isi); Tara = berat kemasan.',
            'Hubungan berat: Bruto = Neto + Tara.',
          ],
          kosakata: [
            { istilah: 'Modal', arti: 'Harga beli atau biaya awal yang dikeluarkan pedagang', contohKalimat: 'Modal membeli 10 bungkus kerupuk adalah Rp100.000.' },
            { istilah: 'Impas', arti: 'Kondisi tidak untung dan tidak rugi', contohKalimat: 'Penjualan hari ini impas dengan modal.' },
            { istilah: 'Diskon', arti: 'Potongan harga resmi dari penjual', contohKalimat: 'Toko buku memberi diskon 15%.' },
            { istilah: 'Bruto', arti: 'Berat total beserta kemasannya', contohKalimat: 'Bruto sekarung gula pasir adalah 25 kg.' },
            { istilah: 'Tara', arti: 'Berat wadah atau kemasan saja', contohKalimat: 'Tara karung plastik itu 0,5 kg.' },
          ],
          tahukahKamu:
            'Dalam perdagangan grosir, potongan harga dalam jumlah pembelian besar sering disebut "rabat".',
          rangkuman: [
            'Persentase untung/rugi dihitung dari harga beli.',
            'Diskon mengurangi harga awal yang harus dibayar.',
            'Bruto = Neto + Tara.',
          ],
          gambarCaption: 'Ilustrasi konsep Bruto (isi + kotak), Neto (isi), dan Tara (kotak).',
          gambarPrompt: 'Kotak kemasan kerupuk udang dan timbangan sederhana di atas meja putih',
          corePilgan: [
            {
              soal: 'Ibu membeli 1 dus kerupuk udang Sidoarjo seharga Rp80.000 lalu menjualnya kembali seharga Rp100.000. Persentase keuntungannya adalah ....',
              benar: '25%',
              salah: ['20%', '15%', '30%'],
              pembahasan: 'Untung = 100.000 - 80.000 = 20.000. %Untung = (20.000 / 80.000) × 100% = 25%.',
              level: 'sedang',
            },
            {
              soal: 'Sebuah tas Tanggulangin berharga Rp150.000 mendapat diskon 20%. Harga yang harus dibayar pembeli adalah ....',
              benar: 'Rp120.000',
              salah: ['Rp130.000', 'Rp125.000', 'Rp110.000'],
              pembahasan: 'Diskon = 20% × 150.000 = 30.000. Harga bayar = 150.000 - 30.000 = Rp120.000.',
              level: 'mudah',
            },
            {
              soal: 'Sekarung pakan ikan bandeng bertuliskan bruto 40 kg dan tara 2 kg. Berat neto pakan ikan tersebut adalah ....',
              benar: '38 kg',
              salah: ['42 kg', '36 kg', '39 kg'],
              pembahasan: 'Neto = Bruto - Tara = 40 - 2 = 38 kg.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'mtk-7-2',
          mapelId: 'mtk',
          mapelNama: 'Matematika',
          babNo: 7,
          babLabel: 'Bab 7',
          babJudul: 'Aritmetika Sosial & Bangun Datar (Pengayaan)',
          subBabNo: 2,
          subBabJudul: 'Keliling dan Luas Segi Empat serta Segitiga',
          ...BUKU,
          halamanBuku: 'Pengayaan ATP Fase D',
          catatanVerifikasi: 'Penguatan geometri datar Fase D untuk persiapan kelas VIII.',
          cp: 'Menghitung keliling dan luas bangun datar (segitiga dan segi empat) pada masalah kontekstual.',
          atp: 'Menerapkan rumus keliling dan luas persegi, persegi panjang, jajargenjang, trapesium, belah ketupat, layang-layang, dan segitiga.',
          pemantik: [
            'Jika sebuah petak tambak bandeng berbentuk persegi panjang 40 m × 25 m, berapa meter pagar jaring untuk mengelilinginya?',
            'Apa bedanya keliling dan luas suatu bidang tanah?',
          ],
          pengertian:
            'Keliling bangun datar adalah jumlah panjang seluruh sisi terluar bangun tersebut, sedangkan luas adalah ukuran besar daerah permukaan yang dibatasi oleh sisi-sisi bangun datar.',
          contoh: [
            'Tambak persegi panjang 40 m × 25 m: keliling = 2×(40+25) = 130 m; luas = 40×25 = 1.000 m².',
            'Layar segitiga alas 10 m dan tinggi 6 m: luas = ½ × 10 × 6 = 30 m².',
            'Ubin lantai kelas berbentuk persegi sisi 40 cm: luas = 1.600 cm².',
          ],
          penerapan:
            'Digunakan untuk menghitung kebutuhan pagar, jumlah keramik lantai, cat dinding, dan luas lahan pertanian atau tambak.',
          penjelasan: [
            {
              subjudul: '1. Konsep Keliling vs Luas',
              paragraf:
                'Keliling bersatuan panjang (cm, m, km), sedangkan luas bersatuan persegi (cm², m², km²). Untuk bangun gabungan, pecahlah menjadi beberapa bangun sederhana.',
            },
            {
              subjudul: '2. Ragam Segi Empat dan Segitiga',
              paragraf:
                'Perhatikan bahwa tinggi pada segitiga, jajargenjang, dan trapesium SELALU tegak lurus (90°) terhadap alasnya.',
            },
          ],
          rumus: {
            judul: 'Rumus Luas Bangun Datar Utama',
            isi: 'Segitiga = ½×a×t | Trapesium = ½×(a+b)×t | Belah Ketupat / Layang = ½×d₁×d₂',
            keterangan: 'Persegi = s²; Persegi panjang = p × l; Jajargenjang = a × t.',
          },
          tabel: {
            judul: 'Ringkasan Keliling dan Luas Bangun Datar',
            headers: ['Bangun Datar', 'Rumus Keliling', 'Rumus Luas'],
            rows: [
              ['Persegi', '4 × s', 's × s'],
              ['Persegi Panjang', '2 × (p + l)', 'p × l'],
              ['Segitiga', 'a + b + c', '½ × alas × tinggi'],
              ['Jajargenjang', '2 × (a + b)', 'alas × tinggi'],
              ['Trapesium', 'Jumlah 4 sisi', '½ × (a + b) × tinggi'],
              ['Belah Ketupat', '4 × s', '½ × d₁ × d₂'],
            ],
          },
          hafalkan: [
            'Keliling adalah jumlah panjang seluruh sisi luar (satuan: cm, m).',
            'Luas adalah ukuran daerah di dalam bangun (satuan: cm², m²).',
            'Luas segitiga = ½ × alas × tinggi (alas dan tinggi saling tegak lurus).',
            'Luas trapesium = ½ × (jumlah sisi sejajar) × tinggi.',
            'Luas belah ketupat dan layang-layang = ½ × d₁ × d₂.',
            '1 hektare (ha) = 10.000 m².',
          ],
          kosakata: [
            { istilah: 'Keliling', arti: 'Jumlah panjang seluruh sisi tepi bangun datar', contohKalimat: 'Panjang pagar mengikuti keliling kebun.' },
            { istilah: 'Luas', arti: 'Besar daerah permukaan bangun datar', contohKalimat: 'Luas lapangan upacara itu 600 m².' },
            { istilah: 'Diagonal', arti: 'Ruas garis penghubung dua titik sudut berhadapan', contohKalimat: 'Belah ketupat memiliki dua diagonal tegak lurus.' },
            { istilah: 'Tegak Lurus', arti: 'Dua garis yang berpotongan membentuk sudut 90°', contohKalimat: 'Tinggi segitiga selalu tegak lurus alas.' },
            { istilah: 'Sisi Sejajar', arti: 'Dua sisi yang jaraknya selalu sama dan tidak berpotongan', contohKalimat: 'Trapesium memiliki sepasang sisi sejajar.' },
          ],
          tahukahKamu:
            'Sebagian besar tambak bandeng tradisional di Sidoarjo memiliki luas antara 1 hingga 5 hektare (10.000–50.000 m²).',
          rangkuman: [
            'Bedakan satuan keliling (m) dengan satuan luas (m²).',
            'Garis tinggi selalu tegak lurus dengan alas.',
            'Rumus belah ketupat dan layang-layang sama-sama ½ × d₁ × d₂.',
          ],
          gambarCaption: 'Skema bangun datar segitiga dan segi empat.',
          gambarPrompt: 'Skema bangun datar (gunakan SVG matematis)',
          diagramType: 'sudut',
          corePilgan: [
            {
              soal: 'Sebuah segitiga memiliki alas 14 cm dan tinggi 10 cm. Luas segitiga tersebut adalah ....',
              benar: '70 cm²',
              salah: ['140 cm²', '48 cm²', '60 cm²'],
              pembahasan: 'Luas = ½ × 14 × 10 = 70 cm².',
              level: 'mudah',
            },
            {
              soal: 'Sebuah trapesium memiliki sisi sejajar 12 cm dan 18 cm, serta tinggi 8 cm. Luasnya adalah ....',
              benar: '120 cm²',
              salah: ['240 cm²', '96 cm²', '100 cm²'],
              pembahasan: 'Luas = ½ × (12 + 18) × 8 = ½ × 30 × 8 = 120 cm².',
              level: 'sedang',
            },
            {
              soal: 'Belah ketupat dengan panjang diagonal 16 cm dan 12 cm memiliki luas ....',
              benar: '96 cm²',
              salah: ['192 cm²', '56 cm²', '64 cm²'],
              pembahasan: 'Luas = ½ × 16 × 12 = 96 cm².',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
