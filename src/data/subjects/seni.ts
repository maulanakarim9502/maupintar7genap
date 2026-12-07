import type { MapelData } from '../../types/curriculum';
import { buildSubBab } from '../questionBuilder';

const BUKU = {
  bukuJudul: 'Buku Panduan Guru Seni Rupa untuk SMP Kelas VII',
  bukuPenulis: 'A. M. Susilo Pradoko, dkk. (Ref. SIBI Seni Rupa VII)',
  bukuTahun: 2021,
};

export const SENI_DATA: MapelData = {
  id: 'seni',
  nama: 'Seni dan Budaya (Seni Rupa)',
  singkatan: 'Seni',
  accentHex: '#be185d',
  blockTone: 'rose',
  deskripsi:
    'Menerapkan prinsip desain melalui tipografi dan logo, serta berkarya seni rupa terapan (poster lingkungan, batik lokal, dan apresiasi pameran).',
  bukuUtama: `${BUKU.bukuJudul} (Kemendikbudristek, ${BUKU.bukuTahun})`,
  kurikulum: 'Kurikulum Merdeka Fase D · Semester Genap',
  verifikasi: true,
  babs: [
    {
      id: 'seni-bab-4',
      no: 4,
      label: 'Bab 4',
      judul: 'Menerapkan Prinsip Desain: Tipografi dan Logo',
      ringkas: 'Mengenal seni huruf (tipografi), jenis font, serta merancang logo sederhana yang komunikatif.',
      iconKey: 'type',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'seni-4-1',
          mapelId: 'seni',
          mapelNama: 'Seni Budaya (Seni Rupa)',
          babNo: 4,
          babLabel: 'Bab 4',
          babJudul: 'Menerapkan Prinsip Desain: Tipografi dan Logo',
          subBabNo: 1,
          subBabJudul: 'Mengenal Tipografi dan Jenis-Jenis Huruf',
          ...BUKU,
          halamanBuku: 'Unit 3–4 (hlm. 91–116)',
          cp: 'Memahami prinsip desain (keseimbangan, kesatuan, irama, kontras) dalam karya tipografi.',
          atp: 'Mengelompokkan jenis huruf (Serif, Sans-Serif, Script, Display) dan membuat sketsa tipografi nama/slogan.',
          pemantik: [
            'Perhatikan perbedaan huruf pada buku cetak formal (Times New Roman) dengan papan nama toko kerupuk udang di Sidoarjo. Mengapa bentuk hurufnya berbeda?',
            'Mengapa keterbacaan (legibility) adalah syarat utama dalam tipografi?',
          ],
          pengertian:
            'Tipografi adalah seni dan teknik memilih, menata, serta merancang bentuk huruf agar pesan tertulis mudah dibaca, menarik secara visual, dan sesuai dengan suasana yang ingin disampaikan.',
          contoh: [
            'Serif (berkait di ujung huruf): Times New Roman, Georgia — memberi kesan resmi dan klasik.',
            'Sans-Serif (tanpa kait): Arial, Plus Jakarta Sans — memberi kesan modern, bersih, dan ringan.',
            'Script (sambung/kaligrafi) dan Display/Dekoratif (untuk judul poster atau kemasan).',
          ],
          penerapan:
            'Membuat judul mading sekolah, sampul makalah, poster kebersihan, dan label kemasan produk UMKM keluarga.',
          penjelasan: [
            {
              subjudul: '1. Empat Kelompok Utama Huruf',
              paragraf:
                'Serif memiliki kait kecil (cocok untuk dokumen cetak panjang/A4), Sans-Serif polos tanpa kait (nyaman di layar HP/laptop), Script menyerupai tulisan tangan, dan Dekoratif dipakai khusus untuk judul besar.',
            },
            {
              subjudul: '2. Prinsip Keterbacaan & Hierarki',
              paragraf:
                'Gunakan maksimal 2 jenis huruf dalam satu desain agar tidak ramai. Buat judul lebih besar/tebal daripada isi teks agar mata pembaca langsung tahu fokus utama.',
            },
          ],
          tabel: {
            judul: 'Empat Klasifikasi Utama Tipografi',
            headers: ['Jenis Huruf', 'Ciri Fisik', 'Kesan & Penggunaan'],
            rows: [
              ['Serif', 'Memiliki kait/kaki kecil di ujung', 'Formal, klasik (buku, koran, cetak A4)'],
              ['Sans-Serif', 'Tanpa kait, garis polos tegas', 'Modern, rapi (layar HP, rambu jalan)'],
              ['Script', 'Menyerupai tulisan tangan bersambung', 'Elegan, hangat (undangan, ucapan)'],
              ['Display / Dekoratif', 'Bentuk unik, tebal, bergaya khusus', 'Menarik perhatian (judul poster, logo)'],
            ],
          },
          hafalkan: [
            'Tipografi adalah seni memilih dan menata huruf agar mudah dibaca dan indah.',
            'Serif = huruf berkait (contoh: Times New Roman); Sans-Serif = tanpa kait (contoh: Arial).',
            'Script = huruf sambung seperti tulisan tangan; Display = huruf hias khusus judul.',
            'Syarat utama tipografi: keterbacaan (legibility) dan kejelasan (readability).',
            'Gunakan grid (garis bantu) dan maksimal 2–3 jenis huruf agar desain rapi.',
            'Kontras warna teks terhadap latar belakang sangat menentukan kemudahan membaca.',
          ],
          kosakata: [
            { istilah: 'Tipografi', arti: 'Seni dan teknik menata huruf dalam desain grafis', contohKalimat: 'Tipografi yang rapi membuat poster cepat dipahami.' },
            { istilah: 'Serif', arti: 'Kait atau garis kecil di ujung batang huruf', contohKalimat: 'Times New Roman termasuk keluarga huruf serif.' },
            { istilah: 'Legibility', arti: 'Kemudahan mengenali dan membedakan setiap huruf', contohKalimat: 'Huruf pada rambu jalan wajib punya legibility tinggi.' },
            { istilah: 'Hierarki Visual', arti: 'Urutan penekanan ukuran/warna agar mata terarah', contohKalimat: 'Judul lebih besar daripada subjudul untuk hierarki.' },
            { istilah: 'Spasi / Kerning', arti: 'Pengaturan jarak antar huruf dan antar baris teks', contohKalimat: 'Atur jarak baris agar teks tidak saling bertumpuk.' },
          ],
          tahukahKamu:
            'Kata "Sans" dalam "Sans-Serif" berasal dari bahasa Prancis yang berarti "tanpa", sehingga Sans-Serif berarti huruf tanpa kait!',
          rangkuman: [
            'Empat kelompok huruf utama: Serif, Sans-Serif, Script, dan Display.',
            'Serif cocok untuk cetak panjang; Sans-Serif nyaman untuk layar digital.',
            'Keterbacaan dan kontras warna lebih penting daripada hiasan berlebihan.',
          ],
          gambarCaption: 'Ilustrasi perbandingan bentuk huruf berkait, tanpa kait, dan dekoratif.',
          gambarPrompt: 'Alat gambar desain grafis: penggaris, pensil sketsa, kuas halus, dan palet warna di atas kertas putih',
          corePilgan: [
            {
              soal: 'Jenis huruf yang TIDAK memiliki kait di ujungnya sehingga tampak modern dan sering dipakai di rambu jalan maupun layar HP adalah ....',
              benar: 'Sans-Serif',
              salah: ['Serif', 'Script', 'Kaligrafi kuno'],
              pembahasan: 'Sans-Serif (tanpa kait) berkesan tegas, bersih, dan sangat jelas dibaca dari jauh maupun di layar.',
              level: 'mudah',
            },
            {
              soal: 'Agar sebuah poster sekolah tampak rapi dan tidak membingungkan mata, jumlah maksimal jenis huruf yang dianjurkan adalah ....',
              benar: '2 jenis huruf (1 judul, 1 isi)',
              salah: ['8 jenis huruf berbeda', '10 jenis huruf acak', 'Setiap kata beda jenis huruf'],
              pembahasan: 'Membatasi maksimal 2–3 jenis huruf menjaga kesatuan (unity) dan keterbacaan desain.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'seni-4-2',
          mapelId: 'seni',
          mapelNama: 'Seni Budaya (Seni Rupa)',
          babNo: 4,
          babLabel: 'Bab 4',
          babJudul: 'Menerapkan Prinsip Desain: Tipografi dan Logo',
          subBabNo: 2,
          subBabJudul: 'Merancang Logo dan Prinsip Desain',
          ...BUKU,
          halamanBuku: 'Unit 3–4 (hlm. 117–132)',
          cp: 'Merancang logo sederhana yang mencerminkan identitas diri, kelas, atau usaha lokal.',
          atp: 'Menjelaskan fungsi logo, jenis logo (gambar, teks, kombinasi), dan tahapan membuat sketsa logo.',
          pemantik: [
            'Coba lihat logo bimbingan belajar Mau Pintar di layar utama! Unsur gambar dan warna apa yang dipakai untuk menggambarkan semangat belajar?',
            'Mengapa logo harus sederhana dan tetap jelas saat diperkecil di stempel atau pin baju?',
          ],
          pengertian:
            'Logo adalah lambang, simbol, atau tanda visual yang mewakili identitas, karakter, serta nilai sebuah organisasi, sekolah, kegiatan, atau produk usaha agar mudah dikenali dan diingat.',
          contoh: [
            'Logo daerah Kabupaten Sidoarjo bergambar ikan bandeng dan udang sebagai identitas potensi perikanan.',
            'Logo sekolah, logo OSIS, logo kelas VII, dan logo kemasan UMKM kerupuk Porong.',
            'Tiga jenis utama: Logotype (teks), Logogram/Pictorial (simbol gambar), dan Logo Kombinasi.',
          ],
          penerapan:
            'Merancang logo regu Pramuka, logo kelompok proyek IPA, atau label kemasan produk prakarya siswa.',
          penjelasan: [
            {
              subjudul: '1. Ciri Logo yang Baik',
              paragraf:
                'Sederhana (simple), mudah diingat (memorable), mencerminkan karakter pemiliknya (relevant), fleksibel di berbagai ukuran/hitam-putih (versatile), dan orisinal (bukan menjiplak merek lain).',
            },
            {
              subjudul: '2. Makna Psikologi Warna',
              paragraf:
                'Biru (percaya, tenang), hijau (alam, tumbuh, segar), kuning/oranye (ceria, semangat, kreatif), merah (berani, energi), hitam/abu (tegas, elegan).',
            },
          ],
          tabel: {
            judul: 'Jenis-Jenis Logo dalam Desain Komunikasi Visual',
            headers: ['Jenis Logo', 'Unsur Utama', 'Contoh Penerapan'],
            rows: [
              ['Logogram / Simbol', 'Ikon atau gambar sederhana', 'Ikon daun untuk klub pecinta alam'],
              ['Logotype / Wordmark', 'Nama ditulis dengan tipografi khas', 'Tulisan nama merek makanan'],
              ['Monogram / Inisial', 'Gabungan 1–3 huruf inisial', 'Inisial "SP" untuk Seni Porong'],
              ['Logo Kombinasi', 'Perpaduan ikon + teks nama', 'Logo sekolah, logo OSIS, logo Mau Pintar'],
            ],
          },
          hafalkan: [
            'Logo berfungsi sebagai identitas visual agar lembaga/produk mudah dikenali.',
            'Jenis logo: Logogram (simbol gambar), Logotype (teks), Monogram (inisial), Kombinasi.',
            'Lima syarat logo baik: sederhana, mudah diingat, relevan, fleksibel (tetap jelas kecil/B&W), orisinal.',
            'Logo Kabupaten Sidoarjo menampilkan udang dan bandeng sebagai ciri khas daerah.',
            'Tahap merancang logo: riset ide → sketsa kasar (thumbnail) → pilih terbaik → pewarnaan → finalisasi.',
            'Dilarang menjiplak logo merek terkenal karena melanggar hak cipta.',
          ],
          kosakata: [
            { istilah: 'Logogram', arti: 'Logo berbentuk simbol, ikon, atau gambar sederhana', contohKalimat: 'Siluet buku dan matahari dapat menjadi logogram.' },
            { istilah: 'Logotype', arti: 'Logo yang menitikberatkan pada gaya tulisan nama', contohKalimat: 'Banyak toko roti memakai logotype bergaya hangat.' },
            { istilah: 'Sketsa', arti: 'Gambar rancangan awal yang masih berupa garis kasar', contohKalimat: 'Buat minimal tiga sketsa sebelum memilih logo final.' },
            { istilah: 'Komposisi', arti: 'Penataan unsur gambar agar seimbang dan harmonis', contohKalimat: 'Komposisi simetris memberi kesan formal dan kokoh.' },
            { istilah: 'Orisinal', arti: 'Asli hasil pemikiran sendiri, bukan tiruan', contohKalimat: 'Setiap karya seni wajib bersifat orisinal.' },
          ],
          tahukahKamu:
            'Uji paling ampuh untuk logo adalah mencetaknya dalam warna hitam-putih ukuran kecil (2×2 cm); jika tetap mudah dikenali, berarti desainnya kuat!',
          rangkuman: [
            'Logo adalah identitas visual yang sederhana, bermakna, dan mudah diingat.',
            'Pemilihan warna dan bentuk harus selaras dengan karakter organisasi/produk.',
            'Merancang logo selalu dimulai dari riset dan beberapa alternatif sketsa.',
          ],
          gambarCaption: 'Ilustrasi proses sketsa bentuk geometris untuk perancangan logo.',
          gambarPrompt: 'Sketsa bentuk lingkaran segitiga dan daun di atas buku grid putih dengan pensil warna',
          corePilgan: [
            {
              soal: 'Logo yang menggabungkan simbol gambar/ikon sekaligus tulisan nama lembaga (seperti logo sekolah atau OSIS) termasuk jenis ....',
              benar: 'Logo kombinasi',
              salah: ['Monogram polos', 'Kaligrafi bebas', 'Karikatur'],
              pembahasan: 'Logo kombinasi memadukan logogram (simbol/gambar) dan logotype (teks).',
              level: 'mudah',
            },
            {
              soal: 'Jika sebuah klub pencinta lingkungan sekolah ingin menampilkan kesan segar, alami, dan lestari, warna dominan yang paling cocok adalah ....',
              benar: 'Hijau',
              salah: ['Hitam pekat seluruhnya', 'Abu-abu kusam', 'Ungu gelap'],
              pembahasan: 'Warna hijau secara psikologis melambangkan alam, tumbuhan, pertumbuhan, dan kesegaran.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'seni-bab-5',
      no: 5,
      label: 'Bab 5',
      judul: 'Berkarya Seni Rupa untuk Masyarakat',
      ringkas: 'Membuat karya seni berdampak sosial (poster lingkungan, ragam hias/batik lokal) dan apresiasi pameran.',
      iconKey: 'brush',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'seni-5-1',
          mapelId: 'seni',
          mapelNama: 'Seni Budaya (Seni Rupa)',
          babNo: 5,
          babLabel: 'Bab 5',
          babJudul: 'Berkarya Seni Rupa untuk Masyarakat',
          subBabNo: 1,
          subBabJudul: 'Merancang Poster Edukatif & Karya Daur Ulang',
          ...BUKU,
          halamanBuku: 'Unit 4 (hlm. 133–148)',
          cp: 'Menciptakan karya seni rupa dua/tiga dimensi yang merespons isu lingkungan sekitar.',
          atp: 'Menjelaskan syarat poster efektif serta merancang poster bertema lingkungan atau kejujuran sekolah.',
          pemantik: [
            'Pesan lingkungan apa yang paling dibutuhkan di sekitar sekolahmu atau bantaran Sungai Porong?',
            'Mengapa kalimat pada poster harus singkat, padat, dan bersifat mengajak?',
          ],
          pengertian:
            'Poster adalah media publikasi visual dua dimensi yang memadukan gambar dan teks singkat bersifat mengajak (persuasif), informatif, atau edukatif untuk dipasang di tempat umum.',
          contoh: [
            'Poster ajakan memilah sampah organik dan anorganik di kantin sekolah.',
            'Poster "Ujian Jujur, Prestasi Bangga" di ruang kelas SMP.',
            'Kolase dan mozaik dekoratif dari potongan kertas bekas majalah atau kardus.',
          ],
          penerapan:
            'Menyampaikan pesan kebaikan kepada warga sekolah melalui karya visual yang indah tanpa harus berteriak.',
          penjelasan: [
            {
              subjudul: '1. Unsur & Syarat Poster Efektif',
              paragraf:
                'Terdiri atas judul/slogan singkat, ilustrasi utama yang kuat, informasi pendukung seperlunya, dan tata letak seimbang dengan ruang kosong (whitespace) agar tidak sesak.',
            },
            {
              subjudul: '2. Teknik Berkarya',
              paragraf:
                'Dapat dibuat secara manual (kertas gambar, pensil warna, cat poster, spidol) maupun digital (aplikasi desain grafis).',
            },
          ],
          tabel: {
            judul: 'Jenis Poster Berdasarkan Isinya',
            headers: ['Jenis Poster', 'Tujuan Utama', 'Contoh'],
            rows: [
              ['Poster Layanan Masyarakat', 'Mengedukasi perilaku positif warga', 'Jaga kebersihan Sungai Porong, hemat air'],
              ['Poster Pendidikan', 'Memotivasi belajar & karakter', 'Gemar membaca, anti-bullying, jujur ujian'],
              ['Poster Kegiatan', 'Menginformasikan acara / lomba', 'Pentas seni sekolah, lomba 17 Agustus'],
              ['Poster Niaga', 'Mempromosikan produk/jasa', 'Promosi bazar kerupuk udang & batik'],
            ],
          },
          hafalkan: [
            'Poster memadukan unsur gambar dan teks singkat yang bersifat persuasif (mengajak).',
            'Bahasa poster harus singkat, padat, jelas, komunikatif, dan mudah diingat.',
            'Jenis poster: layanan masyarakat, pendidikan, kegiatan, dan niaga.',
            'Prinsip desain: keseimbangan (balance), kesatuan (unity), irama, proporsi, dan kontras.',
            'Ruang kosong (whitespace) penting agar poster terasa lega dan fokus.',
            'Batik Jetis Sidoarjo terkenal dengan warna cerah berani (merah, hijau, kuning) dan motif flora-fauna lokal.',
          ],
          kosakata: [
            { istilah: 'Persuasif', arti: 'Bersifat membujuk atau mengajak pembaca bertindak', contohKalimat: 'Kalimat poster layanan masyarakat bersifat persuasif.' },
            { istilah: 'Ilustrasi', arti: 'Gambar pendukung yang memperjelas isi pesan teks', contohKalimat: 'Ilustrasi pohon hijau memperkuat poster penghijauan.' },
            { istilah: 'Kolase', arti: 'Karya seni tempel dari berbagai bahan berbeda (kertas, kain, biji)', contohKalimat: 'Siswa membuat kolase ikan bandeng dari kertas bekas.' },
            { istilah: 'Whitespace', arti: 'Ruang kosong bersih di sekitar teks/gambar agar tidak penuh sesak', contohKalimat: 'Berikan whitespace supaya pesan poster mudah dibaca.' },
            { istilah: 'Batik Jetis', arti: 'Batik tulis khas Kampung Batik Jetis di Kabupaten Sidoarjo', contohKalimat: 'Motif udang dan beras kutah khas pada Batik Jetis.' },
          ],
          tahukahKamu:
            'Kampung Batik Jetis di Sidoarjo telah berdiri sejak abad ke-17 (sekitar tahun 1675) dan menjadi salah satu sentra batik tulis tertua di Jawa Timur.',
          rangkuman: [
            'Poster menggabungkan visual menarik dan kalimat persuasif singkat.',
            'Rencanakan komposisi, kontras warna, dan ruang kosong sebelum mewarnai.',
            'Seni rupa dapat membawa pesan positif bagi lingkungan sekolah dan masyarakat.',
          ],
          gambarCaption: 'Ilustrasi perlengkapan melukis poster edukatif di meja seni.',
          gambarPrompt: 'Kertas gambar A3, cat poster warna cerah, kuas, dan pensil warna di meja bersih',
          corePilgan: [
            {
              soal: 'Poster bertema "Buang Sampah pada Tempatnya, Selamatkan Sungai Porong!" termasuk jenis poster ....',
              benar: 'Poster layanan masyarakat',
              salah: ['Poster niaga', 'Poster film', 'Poster lowongan kerja'],
              pembahasan: 'Poster yang mengajak masyarakat menjaga kebersihan lingkungan tanpa tujuan jualan adalah poster layanan masyarakat.',
              level: 'mudah',
            },
            {
              soal: 'Sentra batik tulis tradisional yang sangat terkenal di Kabupaten Sidoarjo adalah ....',
              benar: 'Kampung Batik Jetis',
              salah: ['Batik Trusmi', 'Batik Lasem', 'Batik Pekalongan'],
              pembahasan: 'Kampung Batik Jetis adalah ikon warisan batik tulis Kabupaten Sidoarjo.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'seni-5-2',
          mapelId: 'seni',
          mapelNama: 'Seni Budaya (Seni Rupa)',
          babNo: 5,
          babLabel: 'Bab 5',
          babJudul: 'Berkarya Seni Rupa untuk Masyarakat',
          subBabNo: 2,
          subBabJudul: 'Apresiasi Seni dan Pameran Kelas',
          ...BUKU,
          halamanBuku: 'Unit 4 (hlm. 149–162)',
          cp: 'Mengapresiasi karya seni sendiri dan teman serta merencanakan pameran mini kelas.',
          atp: 'Menjelaskan tahapan apresiasi seni, fungsi pameran sekolah, serta tugas panitia pameran mini.',
          pemantik: [
            'Bagaimana cara memberikan komentar yang menghargai karya lukisan teman meskipun gayanya berbeda dengan seleramu?',
            'Apa manfaat mengadakan pameran karya seni di akhir semester?',
          ],
          pengertian:
            'Apresiasi seni adalah sikap menghargai, menikmati, memahami, dan menilai karya seni secara objektif dan santun. Pameran seni adalah kegiatan menampilkan karya seni kepada penonton untuk diapresiasi.',
          contoh: [
            'Pameran kelas menampilkan poster, logo, dan sketsa tipografi seluruh siswa kelas VII.',
            'Memberi label karya: Judul, Nama Pembuat, Kelas, Media/Bahan, Tahun.',
            'Menulis komentar positif di buku tamu pameran.',
          ],
          penerapan:
            'Melatih rasa percaya diri memamerkan karya sendiri, menghargai jerih payah orang lain, dan bekerja sama dalam kepanitiaan pameran.',
          penjelasan: [
            {
              subjudul: '1. Tiga Tingkatan Apresiasi Seni',
              paragraf:
                'Empatik (merasakan indah/senang secara indrawi), Estetis (mengamati teknik, warna, komposisi), dan Kritis (menganalisis makna, kelebihan, serta saran perbaikan secara santun).',
            },
            {
              subjudul: '2. Fungsi Pameran di Sekolah',
              paragraf:
                'Sebagai sarana apresiasi, edukasi, rekreasi, dan motivasi prestasi agar siswa semakin bersemangat berkarya.',
            },
          ],
          tabel: {
            judul: 'Empat Fungsi Utama Pameran Seni Sekolah',
            headers: ['Fungsi', 'Makna Singkat', 'Contoh Dampak bagi Siswa'],
            rows: [
              ['Apresiasi', 'Menghargai karya pencipta', 'Tumbuh rasa bangga dan saling hormat'],
              ['Edukasi', 'Mendidik wawasan & rasa indah', 'Belajar teknik gambar dari karya teman'],
              ['Rekreasi', 'Memberi hiburan positif', 'Suasana sekolah ceria dan inspiratif'],
              ['Prestasi', 'Ajang menunjukkan bakat', 'Memotivasi siswa berlatih lebih tekun'],
            ],
          },
          hafalkan: [
            'Apresiasi seni adalah kegiatan mengamati, memahami, dan menghargai karya seni.',
            'Tiga tingkat apresiasi: empatik (rasa), estetis (keindahan/teknik), dan kritis (analisis).',
            'Empat fungsi pameran sekolah: apresiasi, edukasi, rekreasi, dan prestasi.',
            'Label karya (caption) memuat: judul, nama perupa, media/bahan, ukuran, dan tahun.',
            'Tahap pameran: perencanaan → pengumpulan & kurasi karya → penataan ruang → pelaksanaan → evaluasi.',
            'Pengunjung pameran dilarang menyentuh atau merusak karya yang dipajang.',
          ],
          kosakata: [
            { istilah: 'Apresiasi', arti: 'Penghargaan dan penilaian positif terhadap suatu karya', contohKalimat: 'Beri apresiasi atas usaha temanmu menggambar.' },
            { istilah: 'Kurasi', arti: 'Proses memilih dan menata karya layak tampil di pameran', contohKalimat: 'Panitia melakukan kurasi poster sebelum dipajang.' },
            { istilah: 'Estetika', arti: 'Ilmu atau nilai keindahan pada karya seni', contohKalimat: 'Perpaduan warna cerah menambah nilai estetika.' },
            { istilah: 'Katalog', arti: 'Daftar informasi karya dan pembuatnya dalam pameran', contohKalimat: 'Pengunjung membaca katalog pameran kelas.' },
            { istilah: 'Perupa', arti: 'Seniman atau pembuat karya seni rupa', contohKalimat: 'Nama perupa ditulis rapi di bawah lukisan.' },
          ],
          tahukahKamu:
            'Pameran homogen hanya menampilkan satu jenis karya (misalnya pameran poster saja), sedangkan pameran heterogen menampilkan beragam jenis karya (lukisan, patung, kerajinan).',
          rangkuman: [
            'Apresiasi melatih kepekaan rasa dan sikap menghargai karya orang lain.',
            'Pameran memiliki fungsi apresiasi, edukasi, rekreasi, dan prestasi.',
            'Penataan ruang, pencahayaan, dan label karya menentukan keberhasilan pameran.',
          ],
          gambarCaption: 'Ilustrasi ruang pameran mini karya seni rupa di koridor sekolah.',
          gambarPrompt: 'Panel pajangan pameran seni sekolah dengan bingkai lukisan warna-warni rapi tanpa teks',
          corePilgan: [
            {
              soal: 'Pameran seni rupa yang hanya memajang satu jenis karya saja (misalnya khusus karya lukisan) disebut pameran ....',
              benar: 'Homogen',
              salah: ['Heterogen', 'Tunggal', 'Keliling'],
              pembahasan: 'Homo berarti sama/sejenis, sehingga pameran satu jenis karya disebut pameran homogen.',
              level: 'sedang',
            },
            {
              soal: 'Informasi penting yang WAJIB dicantumkan pada label kecil (caption) di samping karya pameran adalah ....',
              benar: 'Judul karya, nama pembuat, media/bahan, dan tahun pembuatan',
              salah: ['Nomor HP dan kata sandi media sosial pembuat', 'Nilai rapor semester lalu', 'Daftar makanan favorit pembuat'],
              pembahasan: 'Label pameran menjelaskan identitas karya secara profesional tanpa membocorkan data pribadi sensitif.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
