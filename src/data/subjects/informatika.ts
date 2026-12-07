import type { MapelData } from '../../types/curriculum';
import { buildSubBab } from '../questionBuilder';
import { GENERATED_IMAGES } from '../../config/appConfig';

const BUKU = {
  bukuJudul: 'Informatika untuk SMP Kelas VII',
  bukuPenulis: 'Maresha Caroline Wijanto, Irya Wisnubhadra, dkk.',
  bukuTahun: 2021,
};

export const INFORMATIKA_DATA: MapelData = {
  id: 'informatika',
  nama: 'Informatika',
  singkatan: 'TIK',
  accentHex: '#0f766e',
  blockTone: 'teal',
  deskripsi:
    'Analisis data (lembar kerja / spreadsheet), algoritma & pemrograman visual (Scratch/pseudokode), dampak sosial informatika, serta praktika lintas bidang.',
  bukuUtama: `${BUKU.bukuJudul} (Kemendikbudristek, ${BUKU.bukuTahun})`,
  kurikulum: 'Kurikulum Merdeka Fase D · Semester Genap',
  verifikasi: true,
  babs: [
    {
      id: 'inf-bab-6',
      no: 6,
      label: 'Bab 6',
      judul: 'Analisis Data (Lembar Kerja)',
      ringkas: 'Mengenal sel, baris, kolom, fungsi dasar (SUM, AVERAGE, MAX, MIN, COUNT), serta sortir dan filter data.',
      iconKey: 'table',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'inf-6-1',
          mapelId: 'informatika',
          mapelNama: 'Informatika',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Analisis Data (Lembar Kerja)',
          subBabNo: 1,
          subBabJudul: 'Perkakas Pengolah Lembar Kerja & Fungsi Dasar',
          ...BUKU,
          halamanBuku: 'hlm. 129–150',
          cp: 'Mengolah dan menganalisis sekumpulan data menggunakan aplikasi lembar kerja (spreadsheet).',
          atp: 'Menggunakan alamat sel serta rumus =SUM, =AVERAGE, =MAX, =MIN, dan =COUNT secara tepat.',
          pemantik: [
            'Jika bendahara kelas punya 40 catatan kas siswa, mengapa lebih cepat menghitung totalnya dengan spreadsheet daripada kalkulator biasa?',
            'Tanda apa yang wajib diketik paling awal saat menulis rumus di Excel / Google Sheets?',
          ],
          pengertian:
            'Aplikasi lembar kerja (spreadsheet) adalah perangkat lunak untuk menyimpan, menghitung, dan memvisualisasikan data dalam bentuk tabel berisi baris (angka 1, 2, 3...), kolom (huruf A, B, C...), dan sel (pertemuan kolom dan baris, misal B4).',
          contoh: [
            '=SUM(B2:B10) menjumlahkan seluruh angka pada rentang sel B2 sampai B10.',
            '=AVERAGE(C2:C10) menghitung nilai rata-rata ulangan IPA kelas VII.',
            'Mencatat penjualan harian kerupuk udang UMKM Sidoarjo dalam tabel Google Sheets.',
          ],
          penerapan:
            'Membuat rekap nilai rapor, laporan kas kelas transparan, dan jadwal piket otomatis.',
          penjelasan: [
            {
              subjudul: '1. Alamat Sel & Rentang (Range)',
              paragraf:
                'Sel B3 berarti pertemuan kolom B dan baris 3. Kumpulan sel dari A1 sampai C5 disebut range dan ditulis A1:C5. Setiap rumus wajib diawali tanda sama dengan (=).',
            },
            {
              subjudul: '2. Fungsi Dasar Statistika',
              paragraf:
                'SUM (jumlah), AVERAGE (rata-rata), MAX (nilai tertinggi), MIN (nilai terendah), dan COUNT (banyaknya sel berisi angka).',
            },
          ],
          rumus: {
            judul: 'Sintaks Fungsi Dasar Spreadsheet',
            isi: '=SUM(range) | =AVERAGE(range) | =MAX(range) | =MIN(range) | =COUNT(range)',
            keterangan: 'Selalu awali dengan tanda =. Contoh: =AVERAGE(B2:B21).',
          },
          tabel: {
            judul: 'Fungsi Dasar Lembar Kerja (Spreadsheet)',
            headers: ['Fungsi', 'Kegunaan', 'Contoh'],
            rows: [
              ['=SUM(...)', 'Menjumlahkan nilai angka', '=SUM(B2:B6)'],
              ['=AVERAGE(...)', 'Menghitung rata-rata', '=AVERAGE(B2:B6)'],
              ['=MAX(...)', 'Mencari nilai terbesar', '=MAX(B2:B6)'],
              ['=MIN(...)', 'Mencari nilai terkecil', '=MIN(B2:B6)'],
              ['=COUNT(...)', 'Menghitung banyak sel berisi angka', '=COUNT(B2:B6)'],
            ],
          },
          hafalkan: [
            'Setiap rumus (formula) di spreadsheet WAJIB diawali tanda sama dengan (=).',
            'Sel adalah pertemuan antara kolom (huruf) dan baris (angka), contoh: C5.',
            'Range adalah sekumpulan sel yang ditulis dengan tanda titik dua (:), contoh: A1:B10.',
            'SUM = total jumlah; AVERAGE = rata-rata; MAX = tertinggi; MIN = terendah.',
            'Operator hitung: + (tambah), - (kurang), * (kali), / (bagi).',
            'Referensi absolut memakai tanda dolar ($), misal $A$1 agar tidak bergeser saat disalin.',
          ],
          kosakata: [
            { istilah: 'Spreadsheet', arti: 'Aplikasi pengolah angka berbentuk tabel (Excel/Sheets)', contohKalimat: 'Kami mengolah data survei dengan spreadsheet.' },
            { istilah: 'Sel (Cell)', arti: 'Kotak pertemuan kolom dan baris pada lembar kerja', contohKalimat: 'Ketik angka 85 pada sel B2.' },
            { istilah: 'Range', arti: 'Sekumpulan beberapa sel yang dipilih bersamaan', contohKalimat: 'Range B2:B11 memuat sepuluh nilai siswa.' },
            { istilah: 'Workbook', arti: 'Satu berkas lembar kerja yang dapat berisi banyak sheet', contohKalimat: 'Simpan laporan kelas dalam satu workbook.' },
            { istilah: 'Referensi Absolut', arti: 'Alamat sel terkunci dengan simbol $ saat disalin', contohKalimat: 'Gunakan $C$1 untuk mengunci harga satuan.' },
          ],
          tahukahKamu:
            'Microsoft Excel modern memiliki lebih dari 1 juta baris (1.048.576) dan 16.384 kolom dalam satu lembar kerja!',
          rangkuman: [
            'Spreadsheet memudahkan pengolahan data tabel secara cepat dan akurat.',
            'Gunakan =SUM, =AVERAGE, =MAX, =MIN, dan =COUNT untuk analisis dasar.',
            'Simbol * dipakai untuk perkalian dan / untuk pembagian.',
          ],
          gambarCaption: 'Ilustrasi pengelompokan dan analisis data tabel dengan komputer.',
          gambarPrompt: 'Tampilan tabel lembar kerja sederhana dengan grafik batang warna cerah tanpa teks',
          diagramType: 'statistika',
          corePilgan: [
            {
              soal: 'Jika sel B2=80, B3=90, dan B4=100, hasil dari rumus =AVERAGE(B2:B4) adalah ....',
              benar: '90',
              salah: ['270', '80', '100'],
              pembahasan: 'AVERAGE menghitung rata-rata: (80 + 90 + 100) / 3 = 270 / 3 = 90.',
              level: 'mudah',
            },
            {
              soal: 'Simbol operator yang digunakan untuk perkalian pada rumus spreadsheet adalah ....',
              benar: '* (tanda bintang / asterisk)',
              salah: ['x (huruf x)', ': (titik dua)', '# (pagar)'],
              pembahasan: 'Spreadsheet memakai * untuk kali dan / untuk bagi (misal =B2*C2).',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'inf-6-2',
          mapelId: 'informatika',
          mapelNama: 'Informatika',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Analisis Data (Lembar Kerja)',
          subBabNo: 2,
          subBabJudul: 'Pengolahan Data Lanjutan: Sort, Filter, & IF',
          ...BUKU,
          halamanBuku: 'hlm. 151–168',
          cp: 'Mengurutkan, menyaring, dan menerapkan logika sederhana pada sekumpulan data.',
          atp: 'Membedakan fungsi Sort (ascending/descending), Filter, serta logika dasar =IF dan =COUNTIF.',
          pemantik: [
            'Bagaimana cara cepat menampilkan HANYA siswa kelas VII-A yang mendapat nilai di atas 85 dari ratusan baris data?',
            'Apa bedanya mengurutkan (Sort) dan menyaring (Filter)?',
          ],
          pengertian:
            'Pengolahan data lanjutan mencakup Sort (mengurutkan data A–Z atau besar–kecil), Filter (menyembunyikan sementara data yang tidak memenuhi kriteria), dan fungsi bersyarat seperti IF serta COUNTIF.',
          contoh: [
            'Sort Ascending (A–Z / kecil ke besar): mengurutkan daftar nama absensi siswa.',
            'Sort Descending (Z–A / besar ke kecil): mengurutkan peringkat nilai ujian tertinggi.',
            '=IF(B2>=75,"Tuntas","Remidi") menentukan status ketuntasan otomatis.',
          ],
          penerapan:
            'Menyaring data inventaris buku perpustakaan, mengurutkan skor lomba antarkelas, dan validasi data.',
          penjelasan: [
            {
              subjudul: '1. Sort vs Filter',
              paragraf:
                'Sort mengubah urutan baris tanpa menyembunyikan data. Filter hanya menampilkan baris yang sesuai syarat tertentu (data lain tidak terhapus, hanya disembunyikan sementara).',
            },
            {
              subjudul: '2. Fungsi Logika IF dan COUNTIF',
              paragraf:
                'Fungsi IF mengambil keputusan berdasarkan syarat: =IF(syarat, nilai_benar, nilai_salah). COUNTIF menghitung jumlah sel yang memenuhi satu kriteria (misal =COUNTIF(C2:C30,"Lulus")).',
            },
          ],
          tabel: {
            judul: 'Fitur Pengolahan Data Lanjutan',
            headers: ['Fitur / Fungsi', 'Fungsi Utama', 'Contoh Hasil'],
            rows: [
              ['Sort Ascending', 'Urut kecil → besar / A → Z', 'Absen nama Ani, Budi, Citra'],
              ['Sort Descending', 'Urut besar → kecil / Z → A', 'Skor 100, 95, 90, 85'],
              ['Filter', 'Menampilkan baris sesuai syarat', 'Hanya siswa asal Porong'],
              ['=IF(uji, ya, tidak)', 'Keputusan bercabang otomatis', '"Tuntas" jika nilai ≥ 75'],
              ['=COUNTIF(range, syarat)', 'Hitung data sesuai kriteria', 'Jumlah siswa memilih Pramuka'],
            ],
          },
          hafalkan: [
            'Sort mengurutkan data: Ascending (A–Z / naik) dan Descending (Z–A / turun).',
            'Filter menyaring tampilan data sesuai kriteria tanpa menghapus data aslinya.',
            'Struktur rumus IF: =IF(kondisi, hasil_jika_benar, hasil_jika_salah).',
            'Teks di dalam rumus spreadsheet wajib diapit tanda petik ganda ("...").',
            'SUMIF menjumlahkan dengan syarat; COUNTIF menghitung jumlah data dengan syarat.',
            'Data kotor (duplikat/salah ketik) harus dibersihkan dulu sebelum dianalisis.',
          ],
          kosakata: [
            { istilah: 'Ascending', arti: 'Urutan naik dari terkecil ke terbesar atau A ke Z', contohKalimat: 'Daftar absensi diurutkan secara ascending.' },
            { istilah: 'Descending', arti: 'Urutan turun dari terbesar ke terkecil atau Z ke A', contohKalimat: 'Peringkat juara diurutkan descending.' },
            { istilah: 'Filter', arti: 'Penyaringan data sementara berdasarkan kriteria', contohKalimat: 'Aktifkan filter untuk melihat kelas VII-B saja.' },
            { istilah: 'Kriteria', arti: 'Syarat atau patokan untuk menyaring/menghitung data', contohKalimat: 'Kriteria ketuntasan adalah nilai minimal 75.' },
            { istilah: 'Visualisasi Data', arti: 'Menampilkan data menjadi grafik agar mudah dibaca', contohKalimat: 'Grafik batang adalah bentuk visualisasi data.' },
          ],
          tahukahKamu:
            'Pada beberapa pengaturan komputer berbahasa Indonesia, pemisah argumen rumus menggunakan titik koma (;) bukan koma (,).',
          rangkuman: [
            'Sort = mengurutkan; Filter = menyaring sementara tanpa menghapus.',
            'Fungsi IF membuat keputusan otomatis berdasarkan kondisi logis.',
            'COUNTIF menghitung banyak kemunculan kriteria tertentu.',
          ],
          gambarCaption: 'Ilustrasi penyaringan dan pengurutan blok data secara otomatis.',
          gambarPrompt: 'Corong penyaring blok warna mengurutkan bentuk lingkaran segitiga dan kotak rapi',
          diagramType: 'flowchart',
          corePilgan: [
            {
              soal: 'Guru ingin menampilkan daftar peringkat nilai ujian dari yang TERTINGGI ke TERENDAH. Fitur yang tepat adalah ....',
              benar: 'Sort Descending',
              salah: ['Sort Ascending', 'Delete Row', 'Merge Cells'],
              pembahasan: 'Descending mengurutkan angka dari paling besar ke paling kecil.',
              level: 'mudah',
            },
            {
              soal: 'Jika sel B2 bernilai 80, hasil rumus =IF(B2>=75,"Tuntas","Belajar Lagi") adalah ....',
              benar: 'Tuntas',
              salah: ['Belajar Lagi', '80', 'ERROR'],
              pembahasan: 'Karena 80 >= 75 bernilai benar (TRUE), rumus menghasilkan teks pertama yaitu "Tuntas".',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'inf-bab-7',
      no: 7,
      label: 'Bab 7',
      judul: 'Algoritma dan Pemrograman',
      ringkas: 'Pengertian algoritma, diagram alir (flowchart), pemrograman visual blok (Scratch), percabangan, dan perulangan.',
      iconKey: 'code',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'inf-7-1',
          mapelId: 'informatika',
          mapelNama: 'Informatika',
          babNo: 7,
          babLabel: 'Bab 7',
          babJudul: 'Algoritma dan Pemrograman',
          subBabNo: 1,
          subBabJudul: 'Konsep Algoritma, Flowchart, dan Pseudokode',
          ...BUKU,
          halamanBuku: 'hlm. 171–186',
          cp: 'Menjelaskan konsep algoritma sebagai urutan langkah logis untuk menyelesaikan persoalan.',
          atp: 'Membaca dan menyusun algoritma sederhana memakai bahasa alami, pseudokode, serta flowchart.',
          pemantik: [
            'Mengapa resep memasak bandeng presto harus diikuti secara berurutan langkah demi langkah?',
            'Apa yang terjadi jika satu langkah dalam instruksi komputer terbalik urutannya?',
          ],
          pengertian:
            'Algoritma adalah urutan langkah-langkah logis, jelas, terbatas, dan sistematis yang disusun untuk menyelesaikan suatu masalah atau mencapai tujuan tertentu.',
          contoh: [
            'Algoritma membuat teh hangat: panaskan air → masukkan teh & gula → tuang air → aduk → sajikan.',
            'Flowchart (diagram alir): oval (Mulai/Selesai), jajargenjang (Input/Output), persegi panjang (Proses), belah ketupat (Keputusan).',
            'Pseudokode: JIKA nilai >= 75 MAKA tampilkan "Lulus" SELAIN ITU tampilkan "Ulangi".',
          ],
          penerapan:
            'Melatih cara berpikir runtut (computational thinking) saat mengerjakan soal matematika, eksperimen IPA, maupun membuat game edukasi.',
          penjelasan: [
            {
              subjudul: '1. Tiga Cara Menuliskan Algoritma',
              paragraf:
                'Algoritma dapat ditulis dengan: (1) kalimat deskriptif (bahasa sehari-hari), (2) pseudokode (kode semu mirip bahasa pemrograman), dan (3) flowchart (simbol bangun datar yang dihubungkan panah).',
            },
            {
              subjudul: '2. Simbol Dasar Flowchart',
              paragraf:
                'Terminator (oval) menandai Mulai/Selesai; Input/Output (jajargenjang) untuk masukan/tampilan; Proses (persegi panjang) untuk hitungan; Decision (belah ketupat) untuk syarat Ya/Tidak.',
            },
          ],
          tabel: {
            judul: 'Simbol Baku Diagram Alir (Flowchart)',
            headers: ['Simbol', 'Nama Simbol', 'Fungsi'],
            rows: [
              ['Oval (Lonjong)', 'Terminator', 'Menandai awal (Mulai) dan akhir (Selesai)'],
              ['Jajargenjang', 'Input / Output', 'Membaca data masukan atau menampilkan hasil'],
              ['Persegi Panjang', 'Process', 'Langkah pengolahan / perhitungan data'],
              ['Belah Ketupat', 'Decision', 'Percabangan syarat (Ya / Tidak)'],
              ['Panah', 'Flow Line', 'Menunjukkan arah urutan aliran proses'],
            ],
          },
          hafalkan: [
            'Algoritma adalah urutan langkah logis dan sistematis untuk memecahkan masalah.',
            'Kata "algoritma" berasal dari nama ilmuwan muslim Al-Khawarizmi.',
            'Tiga cara menulis algoritma: deskriptif, pseudokode, dan flowchart.',
            'Oval = Mulai/Selesai; Persegi panjang = Proses; Belah ketupat = Keputusan (Ya/Tidak).',
            'Tiga struktur dasar algoritma: runtutan (sequence), percabangan (selection), perulangan (looping).',
            'Bug adalah kesalahan pada program; debugging adalah proses mencari dan memperbaikinya.',
          ],
          kosakata: [
            { istilah: 'Algoritma', arti: 'Urutan langkah logis dan runtut menyelesaikan masalah', contohKalimat: 'Resep masakan mirip dengan sebuah algoritma.' },
            { istilah: 'Flowchart', arti: 'Diagram alir bersimbol untuk menggambarkan algoritma', contohKalimat: 'Belah ketupat pada flowchart menyatakan keputusan.' },
            { istilah: 'Pseudokode', arti: 'Penulisan algoritma menyerupai kode pemrograman yang mudah dibaca', contohKalimat: 'Programmer merancang pseudokode sebelum ngoding.' },
            { istilah: 'Debugging', arti: 'Proses menemukan dan memperbaiki kesalahan (bug) kode', contohKalimat: 'Raka melakukan debugging agar karakter game bisa melompat.' },
            { istilah: 'Variabel', arti: 'Wadah penyimpanan nilai data yang dapat berubah saat program berjalan', contohKalimat: 'Variabel "skor" bertambah 10 tiap jawaban benar.' },
          ],
          tahukahKamu:
            'Istilah "bug" (serangga) populer sejak tahun 1947 ketika tim Grace Hopper menemukan seekor ngengat tersangkut di dalam relai komputer Mark II!',
          rangkuman: [
            'Algoritma harus jelas, urut, logis, dan memiliki akhir.',
            'Flowchart memudahkan visualisasi alur proses dan percabangan.',
            'Tiga pola algoritma: urutan, percabangan, dan perulangan.',
          ],
          gambarFile: GENERATED_IMAGES.infoAlgoritma,
          gambarCaption: 'Ilustrasi alur algoritma, penyortiran blok data, dan logika flowchart (Ilustrasi dibuat dengan AI — Gemini Nano Banana).',
          gambarPrompt: 'Ilustrasi diagram alir blok warna-warni di atas papan kayu tanpa teks',
          corePilgan: [
            {
              soal: 'Simbol diagram alir (flowchart) yang berbentuk BELAH KETUPAT digunakan untuk menyatakan ....',
              benar: 'Keputusan / percabangan kondisi (Ya atau Tidak)',
              salah: ['Awal dan akhir program', 'Tampilan hasil ke layar', 'Menyimpan file ke flashdisk'],
              pembahasan: 'Belah ketupat (decision) menguji suatu kondisi yang bercabang ke Ya (True) atau Tidak (False).',
              level: 'mudah',
            },
            {
              soal: 'Kegiatan mencari dan memperbaiki kesalahan (error/bug) dalam sebuah program disebut ....',
              benar: 'Debugging',
              salah: ['Browsing', 'Scrolling', 'Printing'],
              pembahasan: 'Debugging adalah proses melacak penyebab kesalahan kode dan memperbaikinya.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'inf-7-2',
          mapelId: 'informatika',
          mapelNama: 'Informatika',
          babNo: 7,
          babLabel: 'Bab 7',
          babJudul: 'Algoritma dan Pemrograman',
          subBabNo: 2,
          subBabJudul: 'Pemrograman Visual Blok (Scratch): Loop & Variabel',
          ...BUKU,
          halamanBuku: 'hlm. 187–208',
          cp: 'Mengembangkan program visual sederhana menggunakan blok perintah (Scratch/Blockly).',
          atp: 'Menjelaskan fungsi Motion, Looks, Events, Control (repeat/if), dan Variables pada Scratch.',
          pemantik: [
            'Mengapa lebih ringkas memakai blok "repeat 4" untuk menggambar persegi daripada menulis perintah maju & belok 90° empat kali?',
            'Apa perbedaan sumbu x dan sumbu y saat menggerakkan karakter (sprite) di panggung Scratch?',
          ],
          pengertian:
            'Pemrograman visual adalah cara membuat program dengan menyusun blok-blok perintah seperti puzzle (contohnya Scratch dan Blockly), sehingga pelajar fokus pada logika tanpa terganggu salah ketik tanda baca.',
          contoh: [
            'Sprite: karakter atau objek yang bergerak di atas panggung (Stage) Scratch.',
            'Blok "repeat 4 [move 100 steps, turn 90 degrees]" menggambar bangun persegi.',
            'Variabel "skor" ditambah +5 setiap kali pemain menangkap apel.',
          ],
          penerapan:
            'Membuat animasi cerita rakyat Sidoarjo, simulasi kuis edukasi, dan game tangkap buah sederhana secara kreatif.',
          penjelasan: [
            {
              subjudul: '1. Kategori Blok Penting di Scratch',
              paragraf:
                'Events (bendera hijau pemicu awal), Motion (gerak & koordinat x,y), Looks (tampilan/dialog), Sound (suara), Control (repeat, forever, if-then), Sensing (deteksi sentuhan), dan Variables (menyimpan skor/nyawa).',
            },
            {
              subjudul: '2. Koordinat Stage Scratch',
              paragraf:
                'Titik tengah panggung adalah (x=0, y=0). Ke kanan nilai x bertambah (+), ke kiri x berkurang (−). Ke atas nilai y bertambah (+), ke bawah y berkurang (−).',
            },
          ],
          tabel: {
            judul: 'Kategori Blok Pemrograman Visual (Scratch)',
            headers: ['Kategori Blok', 'Fungsi Utama', 'Contoh Blok'],
            rows: [
              ['Events', 'Memulai jalannya skrip', 'when green flag clicked'],
              ['Motion', 'Menggerakkan posisi & arah sprite', 'move 10 steps, go to x:0 y:0'],
              ['Looks', 'Mengubah kostum & balon bicara', 'say "Halo!" for 2 seconds'],
              ['Control', 'Mengatur perulangan & percabangan', 'repeat 10, forever, if ... then'],
              ['Variables', 'Menyimpan data skor / waktu', 'set skor to 0, change skor by 1'],
            ],
          },
          hafalkan: [
            'Sprite adalah objek/karakter dalam Scratch; Stage adalah panggung latar belakangnya.',
            'Titik tengah Stage berada di koordinat (x = 0, y = 0).',
            'Gerak ke kanan: +x; ke kiri: −x; ke atas: +y; ke bawah: −y.',
            'Blok Events ("when green flag clicked") memicu program mulai berjalan.',
            'Perulangan (loop) menggunakan blok "repeat" (terbatas) atau "forever" (terus-menerus).',
            'Percabangan menggunakan blok "if ... then" atau "if ... then ... else".',
          ],
          kosakata: [
            { istilah: 'Sprite', arti: 'Karakter atau objek yang dapat diprogram di Scratch', contohKalimat: 'Kucing oranye adalah sprite bawaan Scratch.' },
            { istilah: 'Looping', arti: 'Pengulangan perintah secara otomatis hingga syarat terpenuhi', contohKalimat: 'Blok repeat 4 menerapkan konsep looping.' },
            { istilah: 'Koordinat', arti: 'Pasangan angka (x, y) penentu posisi titik pada bidang', contohKalimat: 'Pindahkan sprite ke koordinat x=0, y=0.' },
            { istilah: 'Event', arti: 'Kejadian pemicu seperti klik bendera hijau atau tekan spasi', contohKalimat: 'Tombol spasi menjadi event agar karakter melompat.' },
            { istilah: 'Backdrop', arti: 'Gambar latar belakang panggung (Stage)', contohKalimat: 'Kami mengganti backdrop menjadi suasana pantai.' },
          ],
          tahukahKamu:
            'Scratch dikembangkan oleh tim MIT Media Lab (AS) secara gratis dan telah digunakan oleh jutaan pelajar di lebih dari 150 negara.',
          rangkuman: [
            'Scratch menyusun logika program dengan blok warna-warni yang aman.',
            'Gunakan looping (repeat) untuk menghemat kode yang berulang.',
            'Variabel menyimpan nilai berubah seperti skor dan sisa waktu.',
          ],
          gambarFile: GENERATED_IMAGES.infoAlgoritma,
          gambarCaption: 'Ilustrasi konsep penyusunan blok visual dan perulangan logika (Ilustrasi AI).',
          gambarPrompt: 'Blok puzzle pemrograman visual tersusun rapi',
          corePilgan: [
            {
              soal: 'Agar sprite di Scratch menggambar segitiga sama sisi, sudut belok luar yang dimasukkan pada blok "repeat 3 [move 100, turn ... degrees]" adalah ....',
              benar: '120°',
              salah: ['90°', '60°', '45°'],
              pembahasan: 'Total sudut putar luar bangun tertutup adalah 360°. Untuk 3 sisi: 360° ÷ 3 = 120°.',
              level: 'sulit',
            },
            {
              soal: 'Jika sebuah sprite berada di (0, 0) lalu dijalankan blok "change y by 50", arah perpindahan sprite adalah ....',
              benar: 'Ke atas sejauh 50 satuan',
              salah: ['Ke bawah sejauh 50 satuan', 'Ke kanan sejauh 50 satuan', 'Ke kiri sejauh 50 satuan'],
              pembahasan: 'Sumbu y positif (+y) menggerakkan sprite ke arah atas.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'inf-bab-8',
      no: 8,
      label: 'Bab 8',
      judul: 'Dampak Sosial Informatika',
      ringkas: 'Dampak positif & negatif TIK, keamanan data pribadi, kata sandi kuat, hoaks, dan hak cipta digital.',
      iconKey: 'shield',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'inf-8-1',
          mapelId: 'informatika',
          mapelNama: 'Informatika',
          babNo: 8,
          babLabel: 'Bab 8',
          babJudul: 'Dampak Sosial Informatika',
          subBabNo: 1,
          subBabJudul: 'Perkembangan TIK serta Dampak Positif & Negatifnya',
          ...BUKU,
          halamanBuku: 'hlm. 211–224',
          cp: 'Menyadari dampak positif dan negatif perkembangan teknologi informasi dalam kehidupan sehari-hari.',
          atp: 'Menjelaskan etika digital, hoaks, cyberbullying, dan kolaborasi aman di internet.',
          pemantik: [
            'Bagaimana internet membantu UMKM tas Tanggulangin dan kerupuk Sidoarjo menjangkau pembeli seluruh Indonesia?',
            'Apa risiko jika siswa terlalu lama menatap layar ponsel tanpa jeda?',
          ],
          pengertian:
            'Dampak sosial informatika adalah pengaruh teknologi komputer dan internet terhadap cara manusia belajar, berkomunikasi, bekerja, dan berinteraksi—yang mencakup manfaat positif sekaligus risiko negatif yang harus dikendalikan.',
          contoh: [
            'Positif: pembelajaran daring, transaksi QRIS, promosi produk UMKM Sidoarjo, komunikasi cepat.',
            'Negatif: kecanduan game, mata lelah, penyebaran hoaks, cyberbullying, plagiarisme (menyalin karya orang).',
            'Aturan kesehatan mata 20-20-20: tiap 20 menit, lihat objek sejauh 20 kaki (±6 m) selama 20 detik.',
          ],
          penerapan:
            'Menggunakan gawai secara seimbang, membatasi waktu hiburan, dan memanfaatkan internet untuk mencari sumber belajar terpercaya.',
          penjelasan: [
            {
              subjudul: '1. Etika Bermedia Sosial & Anti-Plagiarisme',
              paragraf:
                'Selalu cantumkan sumber ketika mengutip artikel atau gambar orang lain. Menghormati hak cipta berarti tidak membajak perangkat lunak atau mengaku karya orang sebagai milik sendiri.',
            },
            {
              subjudul: '2. Menjaga Kejujuran di Era AI',
              paragraf:
                'Teknologi kecerdasan buatan (AI) bermanfaat untuk membantu belajar, BUKAN untuk menyontek saat ujian. Menyalin jawaban AI tanpa memahami membuat siswa kehilangan kemampuan berpikir mandiri.',
            },
          ],
          tabel: {
            judul: 'Dampak Positif dan Negatif Teknologi Informasi',
            headers: ['Bidang', 'Dampak Positif', 'Risiko / Dampak Negatif'],
            rows: [
              ['Pendidikan', 'Akses e-book, simulasi interaktif, video belajar', 'Menyontek online & ketergantungan AI'],
              ['Ekonomi', 'Toko online UMKM, pembayaran digital QRIS', 'Penipuan daring (phishing) & belanja impulsif'],
              ['Sosial', 'Mudah terhubung dengan keluarga jauh', 'Cyberbullying, hoaks, kurang tatap muka'],
              ['Kesehatan', 'Aplikasi kebugaran & informasi medis', 'Kurang gerak, gangguan tidur, mata lelah'],
            ],
          },
          hafalkan: [
            'TIK memudahkan pendidikan, ekonomi digital (e-commerce), komunikasi, dan layanan publik.',
            'Risiko TIK: hoaks, cyberbullying, kecanduan gawai, penipuan phishing, dan pelanggaran privasi.',
            'Hak kekayaan intelektual (HKI/hak cipta) melindungi karya penulis, pembuat gambar, dan programmer.',
            'Plagiarisme adalah menyalin karya orang lain dan mengakuinya sebagai karya sendiri.',
            'Aturan mata sehat 20-20-20 mencegah kelelahan mata saat menatap layar.',
            'Jejak digital di internet sangat sulit dihapus; berpikirlah sebelum mengunggah sesuatu.',
          ],
          kosakata: [
            { istilah: 'Cyberbullying', arti: 'Perundungan yang dilakukan melalui media digital/internet', contohKalimat: 'Mengejek teman di kolom komentar termasuk cyberbullying.' },
            { istilah: 'Jejak Digital', arti: 'Rekam jejak aktivitas, foto, dan komentar di internet', contohKalimat: 'Jagalah jejak digital dengan mengunggah hal positif.' },
            { istilah: 'Plagiarisme', arti: 'Menjiplak karya orang lain tanpa izin atau sumber', contohKalimat: 'Siswa wajib mencantumkan sumber agar bebas plagiarisme.' },
            { istilah: 'Lisensi', arti: 'Izin resmi penggunaan perangkat lunak atau karya digital', contohKalimat: 'Creative Commons adalah contoh lisensi berbagi karya.' },
            { istilah: 'E-Commerce', arti: 'Perdagangan barang dan jasa melalui internet', contohKalimat: 'Perajin lokal menjual tas melalui platform e-commerce.' },
          ],
          tahukahKamu:
            'Karya berlisensi Open Source (sumber terbuka) seperti Linux, LibreOffice, dan Scratch boleh dipakai gratis secara legal oleh sekolah!',
          rangkuman: [
            'Teknologi bermanfaat besar bila dipakai secara bijak, jujur, dan seimbang.',
            'Hormati hak cipta dengan selalu menuliskan sumber rujukan.',
            'Lindungi kesehatan mata dan jaga jejak digital yang baik.',
          ],
          gambarCaption: 'Ilustrasi penggunaan teknologi secara aman, jujur, dan seimbang.',
          gambarPrompt: 'Ikon perisai keamanan digital, buku, dan jam pasir keseimbangan di latar putih bersih',
          corePilgan: [
            {
              soal: 'Tindakan menyalin tugas atau artikel dari internet lalu mengakuinya sebagai karya sendiri tanpa mencantumkan sumber disebut ....',
              benar: 'Plagiarisme',
              salah: ['Tabayun', 'Coding', 'Kolaborasi'],
              pembahasan: 'Plagiarisme adalah penjiplakan karya orang lain yang melanggar etika akademik dan hak cipta.',
              level: 'mudah',
            },
            {
              soal: 'Aturan 20-20-20 untuk menjaga kesehatan mata saat belajar di depan layar berarti ....',
              benar: 'Setiap 20 menit, lihat benda berjarak 20 kaki (±6 m) selama 20 detik',
              salah: ['Menatap layar 20 jam lalu tidur 20 menit', 'Memakai kecerahan 20% sepanjang tahun', 'Membaca 20 buku dalam 20 detik'],
              pembahasan: 'Mengalihkan pandangan ke objek jauh secara berkala mengistirahatkan otot lensa mata.',
              level: 'sedang',
            },
          ],
        }),
        buildSubBab({
          id: 'inf-8-2',
          mapelId: 'informatika',
          mapelNama: 'Informatika',
          babNo: 8,
          babLabel: 'Bab 8',
          babJudul: 'Dampak Sosial Informatika',
          subBabNo: 2,
          subBabJudul: 'Privasi, Keamanan Data Pribadi, & Sandi Kuat',
          ...BUKU,
          halamanBuku: 'hlm. 225–236',
          cp: 'Melindungi data pribadi, privasi, dan keamanan akun di ruang digital.',
          atp: 'Membedakan data pribadi sensitif, mengenali phishing, serta membuat kata sandi yang kuat.',
          pemantik: [
            'Mengapa kode OTP (One-Time Password) yang masuk lewat SMS tidak boleh diberikan kepada siapa pun?',
            'Antara "12345678" dan "P0r0ng!Belajar#7", mana kata sandi yang lebih kuat?',
          ],
          pengertian:
            'Keamanan data pribadi adalah upaya melindungi informasi identitas diri (seperti alamat rumah, nomor HP, NIK, foto dokumen, kata sandi, dan kode OTP) agar tidak dicuri atau disalahgunakan di internet.',
          contoh: [
            'Data pribadi yang WAJIB dirahasiakan: kata sandi, kode OTP, PIN ATM, alamat lengkap, NIK/KK.',
            'Ciri phishing: tautan mencurigakan mengaku memberi hadiah/pulsa gratis lalu meminta login/OTP.',
            'Sandi kuat: minimal 8–12 karakter, campuran huruf besar, huruf kecil, angka, dan simbol.',
          ],
          penerapan:
            'Tidak membagikan sandi akun belajar kepada teman, selalu logout di komputer laboratorium sekolah, dan mengaktifkan verifikasi dua langkah (2FA).',
          penjelasan: [
            {
              subjudul: '1. Ciri Kata Sandi (Password) yang Kuat',
              paragraf:
                'Hindari tanggal lahir, nama sendiri, atau urutan "123456". Gunakan frasa sandi unik yang mudah diingat pemiliknya namun sulit ditebak orang lain, dan bedakan sandi untuk tiap akun penting.',
            },
            {
              subjudul: '2. Waspada Phishing dan Malware',
              paragraf:
                'Jangan asal mengklik tautan APK asing atau formulir undian di pesan singkat. Periksa alamat situs dimulai dengan HTTPS (ikon gembok) sebelum memasukkan data.',
            },
          ],
          tabel: {
            judul: 'Klasifikasi Informasi Publik vs Data Pribadi Rahasia',
            headers: ['Kategori', 'Contoh Informasi', 'Tindakan Aman'],
            rows: [
              ['Rahasia Ketat', 'Kata sandi, PIN, kode OTP', 'JANGAN pernah dibagikan ke siapa pun'],
              ['Data Pribadi', 'NIK, KK, alamat rumah, nomor HP', 'Batasi hanya untuk instansi resmi / orang tua'],
              ['Publik Aman', 'Hobi membaca, karya poster lomba', 'Boleh dibagikan secara sopan dan wajar'],
              ['Ancaman Siber', 'Phishing, file .apk asing, malware', 'Abaikan, jangan klik, laporkan ke orang tua/guru'],
            ],
          },
          hafalkan: [
            'OTP (One-Time Password) bersifat RAHASIA — pihak resmi tidak pernah meminta OTP.',
            'Sandi kuat menggabungkan huruf kapital, huruf kecil, angka, dan simbol (min. 8–12 karakter).',
            'Phishing adalah penipuan digital memakai situs/pesan palsu untuk mencuri data login.',
            'Selalu keluar (logout) setelah memakai komputer bersama di laboratorium sekolah.',
            'Protokol HTTPS menandakan sambungan situs terenkripsi lebih aman dibanding HTTP biasa.',
            'Indonesia melindungi data warga melalui UU Pelindungan Data Pribadi (UU PDP).',
          ],
          kosakata: [
            { istilah: 'OTP', arti: 'Kode sandi sekali pakai untuk verifikasi identitas', contohKalimat: 'Jangan pernah memberi kode OTP kepada orang asing.' },
            { istilah: 'Phishing', arti: 'Upaya memancing korban menyerahkan data lewat pesan/tautan palsu', contohKalimat: 'Pesan hadiah palsu merupakan modus phishing.' },
            { istilah: 'Enkripsi', arti: 'Pengacakan data agar tidak bisa dibaca pihak yang tidak berwenang', contohKalimat: 'HTTPS melindungi data dengan enkripsi.' },
            { istilah: '2FA', arti: 'Autentikasi dua faktor (sandi + kode verifikasi tambahan)', contohKalimat: 'Aktifkan 2FA untuk keamanan akun surel.' },
            { istilah: 'Privasi', arti: 'Hak individu menjaga kerahasiaan informasi dirinya', contohKalimat: 'Atur privasi akun media sosial agar tidak publik.' },
          ],
          tahukahKamu:
            'Kata sandi sederhana seperti "123456" atau "password" dapat ditebak oleh program komputer otomatis dalam waktu kurang dari satu detik!',
          rangkuman: [
            'Lindungi sandi, OTP, NIK, dan alamat rumah dari publik.',
            'Buat kata sandi panjang dengan kombinasi huruf, angka, dan simbol.',
            'Kenali dan tolak tautan phishing serta file asing mencurigakan.',
          ],
          gambarCaption: 'Ilustrasi gembok keamanan akun dan perlindungan data pribadi.',
          gambarPrompt: 'Gembok digital kokoh berwarna biru dan hijau melindungi amplop data di layar',
          corePilgan: [
            {
              soal: 'Manakah contoh kata sandi (password) berikut yang PALING kuat dan aman?',
              benar: 'D3lt4!Sidoarjo#26',
              salah: ['12345678', 'budisantoso', '01012013'],
              pembahasan: 'Kombinasi huruf kapital, huruf kecil, angka, simbol, dan panjang lebih dari 12 karakter paling sulit dibobol.',
              level: 'mudah',
            },
            {
              soal: 'Jika ada nomor tak dikenal mengaku petugas bank dan meminta kode OTP di SMS-mu, tindakan yang benar adalah ....',
              benar: 'Menolak memberikannya, memblokir nomor, dan melapor ke orang tua',
              salah: ['Segera mengirimkan kode OTP tersebut', 'Mengirim foto kartu keluarga juga', 'Membalas dengan kata sandi email'],
              pembahasan: 'Kode OTP bersifat sangat rahasia; permintaan OTP adalah ciri penipuan (phishing/social engineering).',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'inf-bab-9',
      no: 9,
      label: 'Bab 9',
      judul: 'Praktika Lintas Bidang Informatika',
      ringkas: 'Kolaborasi proyek berbasis masalah nyata menggunakan teknologi sederhana (perancangan hingga presentasi).',
      iconKey: 'cpu',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'inf-9-1',
          mapelId: 'informatika',
          mapelNama: 'Informatika',
          babNo: 9,
          babLabel: 'Bab 9',
          babJudul: 'Praktika Lintas Bidang Informatika',
          subBabNo: 1,
          subBabJudul: 'Merancang Proyek & Berpikir Komputasional',
          ...BUKU,
          halamanBuku: 'hlm. 239–249',
          cp: 'Berkolaborasi merancang artefak komputasional sederhana untuk persoalan lintas mata pelajaran.',
          atp: 'Menerapkan 4 pilar berpikir komputasional (dekomposisi, pola, abstraksi, algoritma) dalam proyek tim.',
          pemantik: [
            'Bagaimana menggabungkan pelajaran IPA, Matematika, dan Informatika untuk membuat kampanye hemat air di sekolah?',
            'Apa tugas masing-masing anggota dalam tim proyek kecil?',
          ],
          pengertian:
            'Praktika Lintas Bidang (PLB) adalah kegiatan kolaboratif merancang, membuat, menguji, dan mempresentasikan karya teknologi (artefak komputasional) untuk memecahkan masalah nyata lintas mata pelajaran.',
          contoh: [
            'Proyek infografik sampah kelas (gabungan IPA + Matematika diagram + Informatika).',
            'Proyek animasi Scratch tentang pelestarian Candi Pari Porong (IPS + Seni + Informatika).',
            'Pembagian peran tim: ketua proyek, perancang, pengumpul data, programmer, dan penyaji.',
          ],
          penerapan:
            'Terbiasa memecah tugas besar menjadi langkah kecil yang terukur, bekerja sama rapi, dan menghargai ide anggota kelompok.',
          penjelasan: [
            {
              subjudul: '1. Empat Pilar Berpikir Komputasional',
              paragraf:
                '(1) Dekomposisi: memecah masalah besar menjadi bagian kecil. (2) Pengenalan pola: mencari kesamaan/tren. (3) Abstraksi: fokus pada hal penting dan mengabaikan detail tak relevan. (4) Algoritma: menyusun langkah solusi urut.',
            },
            {
              subjudul: '2. Tahapan Proyek PLB',
              paragraf:
                'Analisis masalah → Perancangan (sketsa/storyboard) → Pembuatan/implementasi → Pengujian (testing) → Presentasi dan evaluasi.',
            },
          ],
          tabel: {
            judul: 'Empat Pilar Berpikir Komputasional',
            headers: ['Pilar', 'Pengertian Singkat', 'Contoh pada Proyek Sekolah'],
            rows: [
              ['Dekomposisi', 'Memecah masalah besar jadi kecil', 'Membagi proyek menjadi riset, desain, kode, teks'],
              ['Pengenalan Pola', 'Mencari kesamaan atau keteraturan', 'Melihat hari paling banyak sampah plastik di kelas'],
              ['Abstraksi', 'Fokus inti, abaikan yang tak penting', 'Mengambil data jenis & berat sampah saja'],
              ['Algoritma', 'Urutan langkah penyelesaian', 'Membuat jadwal piket & alur program kuis'],
            ],
          },
          hafalkan: [
            'Empat pilar berpikir komputasional: Dekomposisi, Pengenalan Pola, Abstraksi, Algoritma.',
            'Artefak komputasional adalah karya hasil rancangan digital/komputer (program, poster, tabel, alat).',
            'Tahapan proyek: Analisis → Rancang → Buat → Uji → Presentasi & Evaluasi.',
            'Kolaborasi tim membutuhkan pembagian peran jelas, jadwal, dan komunikasi sopan.',
            'Storyboard adalah sketsa urutan adegan sebelum membuat animasi atau video.',
            'Uji coba (testing) wajib dilakukan sebelum karya dipresentasikan.',
          ],
          kosakata: [
            { istilah: 'Dekomposisi', arti: 'Memecah persoalan kompleks menjadi sub-bagian sederhana', contohKalimat: 'Dekomposisi memudahkan pembagian tugas kelompok.' },
            { istilah: 'Abstraksi', arti: 'Menyaring informasi penting dan mengabaikan detail berlebih', contohKalimat: 'Peta denah sekolah menggunakan prinsip abstraksi.' },
            { istilah: 'Artefak Komputasional', arti: 'Produk karya yang dibuat dengan dukungan komputasi', contohKalimat: 'Animasi Scratch adalah contoh artefak komputasional.' },
            { istilah: 'Storyboard', arti: 'Rancangan sketsa visual berurutan untuk cerita/animasi', contohKalimat: 'Buat storyboard sebelum mulai membuat animasi.' },
            { istilah: 'Prototipe', arti: 'Model awal/purwarupa produk untuk diuji coba', contohKalimat: 'Tim menguji prototipe kuis IPA di depan kelas.' },
          ],
          tahukahKamu:
            'Perangkat papan sirkuit edukasi seperti Makey Makey atau micro:bit sering dipakai siswa SMP di Indonesia untuk proyek PLB membuat piano buah atau pengukur suhu.',
          rangkuman: [
            'PLB memadukan Informatika dengan mapel lain untuk solusi nyata.',
            'Empat pilar berpikir komputasional mempermudah pemecahan masalah.',
            'Dokumentasi dan pengujian memastikan hasil proyek berkualitas.',
          ],
          gambarCaption: 'Ilustrasi kolaborasi tim siswa merancang prototipe proyek lintas bidang.',
          gambarPrompt: 'Papan sketsa proyek dengan catatan tempel warna-warni, penggaris, dan laptop mini',
          diagramType: 'flowchart',
          corePilgan: [
            {
              soal: 'Saat merencanakan acara pameran kelas, ketua membagi tugas menjadi seksi dekorasi, dokumentasi, konsumsi, dan publikasi. Langkah ini menerapkan pilar ....',
              benar: 'Dekomposisi',
              salah: ['Plagiarisme', 'Phishing', 'Enkripsi'],
              pembahasan: 'Memecah tugas besar menjadi bagian-bagian kecil yang mudah dikelola adalah dekomposisi.',
              level: 'mudah',
            },
            {
              soal: 'Sketsa urutan adegan yang dibuat sebelum menyusun animasi atau video presentasi disebut ....',
              benar: 'Storyboard',
              salah: ['Spreadsheet', 'Keyboard', 'Antivirus'],
              pembahasan: 'Storyboard membantu merencanakan alur tampilan tiap adegan sebelum produksi.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'inf-9-2',
          mapelId: 'informatika',
          mapelNama: 'Informatika',
          babNo: 9,
          babLabel: 'Bab 9',
          babJudul: 'Praktika Lintas Bidang Informatika',
          subBabNo: 2,
          subBabJudul: 'Pengujian, Dokumentasi, dan Presentasi Karya',
          ...BUKU,
          halamanBuku: 'hlm. 250–260',
          cp: 'Mendokumentasikan proses kerja serta mempresentasikan hasil karya informatika secara efektif.',
          atp: 'Menyusun laporan singkat, melakukan pengujian karya, dan menyiapkan slide presentasi yang ringkas.',
          pemantik: [
            'Mengapa slide presentasi yang penuh paragraf panjang sulit dibaca oleh penonton di belakang kelas?',
            'Apa manfaat mencatat kendala selama pengerjaan proyek dalam jurnal kerja?',
          ],
          pengertian:
            'Dokumentasi dan presentasi karya adalah tahap mencatat proses pengerjaan proyek secara jujur, menguji fungsionalitasnya, lalu menyampaikan hasil serta manfaatnya di hadapan guru dan teman dengan media visual yang jelas.',
          contoh: [
            'Jurnal proyek: mencatat tanggal, kegiatan, kendala, dan solusi yang dilakukan tim.',
            'Slide presentasi efektif: 1 ide per slide, huruf besar jelas, poin singkat, kontras warna baik.',
            'Memberi umpan balik santun kepada kelompok lain setelah presentasi.',
          ],
          penerapan:
            'Meningkatkan kemampuan komunikasi lisan, manajemen waktu, dan sikap terbuka menerima masukan perbaikan.',
          penjelasan: [
            {
              subjudul: '1. Pengujian (Testing) dan Umpan Balik',
              paragraf:
                'Uji karya pada beberapa kondisi berbeda (misal tombol diklik cepat, input kosong). Catat kesalahan yang muncul lalu perbaiki sebelum penilaian akhir.',
            },
            {
              subjudul: '2. Prinsip Presentasi yang Baik',
              paragraf:
                'Buka dengan salam dan tujuan, jelaskan masalah & solusi dengan suara jelas, tunjukkan demo karya, tutup dengan kesimpulan, dan jawab pertanyaan dengan tenang.',
            },
          ],
          tabel: {
            judul: 'Komponen Laporan & Slide Presentasi Proyek',
            headers: ['Bagian', 'Isi Utama', 'Tips Penyajian'],
            rows: [
              ['Judul & Tim', 'Nama proyek, anggota kelompok, kelas', 'Tulis singkat dan mudah dibaca'],
              ['Latar Belakang', 'Masalah yang ingin diselesaikan', 'Gunakan 1 fakta/data lokal nyata'],
              ['Rancangan & Demo', 'Alur kerja / screenshot / uji langsung', 'Tunjukkan cara kerja utamanya'],
              ['Refleksi', 'Kendala, solusi, dan rencana perbaikan', 'Sampaikan jujur dan objektif'],
            ],
          },
          hafalkan: [
            'Dokumentasi mencatat tujuan, pembagian tugas, langkah kerja, kendala, dan sumber rujukan.',
            'Pengujian (testing) memastikan karya berjalan sesuai rencana tanpa error.',
            'Slide presentasi yang baik ringkas (poin singkat), huruf besar, dan warna kontras.',
            'Jangan hanya membaca seluruh teks di slide; jelaskan dengan kata-kata sendiri.',
            'Refleksi membantu tim belajar dari keberhasilan maupun kesalahan proyek.',
            'Umpan balik kepada teman disampaikan dengan bahasa sopan dan membangun.',
          ],
          kosakata: [
            { istilah: 'Dokumentasi', arti: 'Pencatatan resmi seluruh proses dan hasil proyek', contohKalimat: 'Foto kegiatan menjadi bagian dokumentasi proyek.' },
            { istilah: 'Refleksi', arti: 'Evaluasi diri tentang apa yang berhasil dan perlu diperbaiki', contohKalimat: 'Setiap akhir proyek siswa menulis lembar refleksi.' },
            { istilah: 'Umpan Balik', arti: 'Tanggapan atau saran perbaikan dari audiens/guru (feedback)', contohKalimat: 'Umpan balik teman membuat poster kami lebih rapi.' },
            { istilah: 'Demo', arti: 'Peragaan langsung cara kerja suatu karya atau aplikasi', contohKalimat: 'Kelompok dua melakukan demo game Scratch.' },
            { istilah: 'Kontras', arti: 'Perbedaan kecerahan warna antara teks dan latar belakang', contohKalimat: 'Teks hitam di latar putih memiliki kontras tinggi.' },
          ],
          tahukahKamu:
            'Desainer presentasi sering menganjurkan ukuran huruf minimal 24 pt pada slide agar siswa di bangku paling belakang tetap nyaman membaca.',
          rangkuman: [
            'Proyek yang baik selalu diuji, didokumentasikan, dan dievaluasi.',
            'Slide presentasi berperan sebagai alat bantu visual, bukan naskah bacaan penuh.',
            'Sikap jujur mencatat kendala dan menerima saran adalah ciri pelajar hebat.',
          ],
          gambarCaption: 'Ilustrasi siswa mempresentasikan hasil proyek di depan papan kelas.',
          gambarPrompt: 'Papan presentasi putih bersih menampilkan grafik sederhana dan dua kartu poin warna cerah',
          corePilgan: [
            {
              soal: 'Ciri slide presentasi yang BAIK dan mudah dibaca oleh seluruh teman sekelas adalah ....',
              benar: 'Memuat poin-poin singkat, huruf cukup besar, dan kontras warna jelas',
              salah: ['Menyalin seluruh halaman buku dengan huruf sangat kecil', 'Memakai huruf kuning muda di atas latar putih', 'Memasang animasi berlebihan di setiap huruf'],
              pembahasan: 'Slide adalah alat bantu visual sehingga harus ringkas, jelas, dan berkontras tinggi.',
              level: 'mudah',
            },
            {
              soal: 'Tujuan utama menulis lembar refleksi setelah menyelesaikan proyek kelompok adalah ....',
              benar: 'Mengevaluasi proses belajar, kendala, dan perbaikan untuk proyek berikutnya',
              salah: ['Mencari-cari kesalahan teman untuk diejek', 'Menambah tebal halaman laporan saja', 'Menghapus dokumentasi sebelumnya'],
              pembahasan: 'Refleksi melatih evaluasi objektif agar kinerja tim meningkat di kesempatan selanjutnya.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
