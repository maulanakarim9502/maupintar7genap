import type { MapelData } from '../../types/curriculum';
import { buildSubBab } from '../questionBuilder';

const BUKU = {
  bukuJudul: 'Prakarya (Kerajinan & Pengolahan) SMP/MTs Kelas VII — Kurikulum Merdeka',
  bukuPenulis: 'Tim Penulis Kemendikbudristek (SIBI)',
  bukuTahun: 2022,
};

export const PRAKARYA_DATA: MapelData = {
  id: 'prakarya',
  nama: 'Prakarya (Opsional)',
  singkatan: 'Prakarya',
  opsional: true,
  accentHex: '#65a30d',
  blockTone: 'emerald',
  deskripsi:
    'Mapel pilihan/opsional sekolah: kerajinan bahan limbah lunak (prinsip 3R) serta pengolahan pangan sayuran & olahan khas daerah Sidoarjo.',
  bukuUtama: `${BUKU.bukuJudul} (Kemendikbudristek, ${BUKU.bukuTahun})`,
  kurikulum: 'Kurikulum Merdeka Fase D · Semester Genap (Opsional)',
  verifikasi: true,
  babs: [
    {
      id: 'prk-bab-3',
      no: 3,
      label: 'Bab 3',
      judul: 'Kerajinan Bahan Limbah Lunak',
      ringkas: 'Prinsip 3R (Reduce, Reuse, Recycle), limbah lunak organik & anorganik, serta proses pembuatan dan kemasan.',
      iconKey: 'recycle',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'prk-3-1',
          mapelId: 'prakarya',
          mapelNama: 'Prakarya',
          babNo: 3,
          babLabel: 'Bab 3',
          babJudul: 'Kerajinan Bahan Limbah Lunak',
          subBabNo: 1,
          subBabJudul: 'Prinsip 3R serta Jenis Limbah Lunak Organik & Anorganik',
          ...BUKU,
          halamanBuku: 'Kerajinan Unit 3 (hlm. 85–108)',
          catatanVerifikasi: 'Mapel Prakarya bersifat pilihan sesuai ketersediaan sekolah di Kurikulum Merdeka.',
          cp: 'Memahami karakteristik bahan limbah lunak organik dan anorganik serta prinsip 3R.',
          atp: 'Membedakan limbah lunak organik dan anorganik beserta potensi kerajinan ramah lingkungan.',
          pemantik: [
            'Setiap hari banyak kertas bekas, kulit jagung, dan bungkus plastik di rumah. Mana yang bisa diubah menjadi kerajinan bernilai jual?',
            'Apa arti dari prinsip 3R (Reduce, Reuse, Recycle)?',
          ],
          pengertian:
            'Limbah lunak adalah limbah/sisa kegiatan yang bersifat lembut, empuk, dan mudah dibentuk. Terbagi menjadi limbah lunak organik (mudah membusuk/terurai alami) dan anorganik (sangat sulit terurai).',
          contoh: [
            'Limbah lunak organik: kulit jagung, kertas bekas, jerami, pelepah pisang, eceng gondok.',
            'Limbah lunak anorganik: plastik kemasan, kain perca, styrofoam, kotak susu, potongan kulit sintetis sisa pabrik tas Tanggulangin.',
            'Prinsip 3R: Reduce (kurangi), Reuse (pakai ulang), Recycle (daur ulang).',
          ],
          penerapan:
            'Mengurangi sampah rumah tangga dan sekolah dengan membawa tumbler serta memanfaatkan kain perca/kertas bekas menjadi tempat pensil atau gantungan kunci.',
          penjelasan: [
            {
              subjudul: '1. Tiga Prinsip Pengelolaan Sampah (3R)',
              paragraf:
                'Reduce: mengurangi pemakaian barang sekali pakai (bawa tas kain ke pasar). Reuse: memakai ulang wadah (botol kaca jadi vas). Recycle: mengolah kembali limbah menjadi produk baru (kertas bekas jadi bubur kertas/pigura).',
            },
            {
              subjudul: '2. Pengolahan Awal Bahan Limbah',
              paragraf:
                'Sebelum dijadikan kerajinan, limbah harus melalui: pemilahan, pembersihan/pencucian, pengeringan, pewarnaan (jika perlu), dan penghalusan.',
            },
          ],
          tabel: {
            judul: 'Perbandingan Limbah Lunak Organik dan Anorganik',
            headers: ['Jenis Limbah', 'Sifat Penguraian', 'Contoh Bahan & Karya'],
            rows: [
              ['Organik', 'Mudah terurai mikroorganisme', 'Kulit jagung → bunga hias; kertas → bingkai'],
              ['Organik (Perairan)', 'Mudah terurai, berserat', 'Eceng gondok kering → tas/tatakan anyaman'],
              ['Anorganik', 'Sulit/sangat lama terurai', 'Kain perca → dompet; plastik → tas belanja'],
              ['Anorganik (Kemas)', 'Tahan air, ringan', 'Sachet minuman → tempat pensil anyaman'],
            ],
          },
          hafalkan: [
            'Limbah lunak adalah limbah bersifat empuk, lentur, dan mudah dibentuk.',
            'Reduce = mengurangi; Reuse = menggunakan kembali; Recycle = mendaur ulang.',
            'Limbah lunak organik berasal dari alam/tumbuhan (kulit jagung, jerami, kertas, pelepah pisang).',
            'Limbah lunak anorganik berasal dari bahan sintetis (plastik, kain perca sintetis, kotak kemasan).',
            'Tahap awal olah limbah: pemilahan → pembersihan → pengeringan → pewarnaan → siap pakai.',
            'Sisa potongan kulit/kain perca UMKM Tanggulangin berpotensi diolah jadi gantungan kunci kreatif.',
          ],
          kosakata: [
            { istilah: 'Reduce', arti: 'Mengurangi penggunaan barang yang menghasilkan sampah', contohKalimat: 'Membawa botol minum sendiri adalah contoh reduce.' },
            { istilah: 'Reuse', arti: 'Menggunakan kembali barang bekas tanpa mengubah bentuk dasar', contohKalimat: 'Toples selai dipakai ulang sebagai tempat pulpen.' },
            { istilah: 'Recycle', arti: 'Mendaur ulang limbah menjadi barang baru yang berguna', contohKalimat: 'Kertas koran di-recycle menjadi kotak tisu.' },
            { istilah: 'Kain Perca', arti: 'Potongan kecil sisa kain dari usaha jahit/konveksi', contohKalimat: 'Kain perca dijahit menjadi tempat pensil unik.' },
            { istilah: 'Biodegradable', arti: 'Dapat terurai secara alami oleh bakteri/jamur', contohKalimat: 'Limbah kulit jagung bersifat biodegradable.' },
          ],
          tahukahKamu:
            'Satu kantong plastik sekali pakai membutuhkan waktu puluhan hingga ratusan tahun untuk terurai sempurna di dalam tanah!',
          rangkuman: [
            'Prinsip 3R (Reduce, Reuse, Recycle) kunci mengurangi sampah.',
            'Limbah lunak terbagi menjadi organik (mudah terurai) dan anorganik (sulit terurai).',
            'Kreativitas mengubah limbah menjadi kerajinan bernilai guna dan jual.',
          ],
          gambarCaption: 'Ilustrasi kerajinan daur ulang dari kertas, kain perca, dan kulit jagung.',
          gambarPrompt: 'Tempat pensil anyaman kertas warna alami, gunting, lem, dan bunga kulit jagung di atas meja',
          corePilgan: [
            {
              soal: 'Membawa tas belanja kain sendiri saat berbelanja ke Pasar Baru Porong agar tidak memakai kantong plastik baru menerapkan prinsip ....',
              benar: 'Reduce (mengurangi)',
              salah: ['Recycle (daur ulang)', 'Replace', 'Reboisasi'],
              pembahasan: 'Reduce adalah mengurangi sejak awal jumlah sampah yang dihasilkan.',
              level: 'mudah',
            },
            {
              soal: 'Manakah kelompok berikut yang seluruhnya termasuk limbah lunak ORGANIK?',
              benar: 'Kulit jagung, pelepah pisang, dan jerami',
              salah: ['Plastik kemasan, styrofoam, dan kulit jagung', 'Kain nilon, sedotan plastik, dan kaca', 'Bungkus mi instan, kaleng, dan kertas'],
              pembahasan: 'Kulit jagung, pelepah pisang, dan jerami berasal dari tumbuhan dan mudah terurai alami.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'prk-3-2',
          mapelId: 'prakarya',
          mapelNama: 'Prakarya',
          babNo: 3,
          babLabel: 'Bab 3',
          babJudul: 'Kerajinan Bahan Limbah Lunak',
          subBabNo: 2,
          subBabJudul: 'Merancang, Membuat, dan Mengemas Produk Kerajinan',
          ...BUKU,
          halamanBuku: 'Kerajinan Unit 3 (hlm. 109–126)',
          cp: 'Merancang dan memproduksi kerajinan limbah lunak beserta kemasannya dengan aman.',
          atp: 'Menjelaskan syarat perancangan ergonomis, teknik pembuatan, serta fungsi kemasan produk.',
          pemantik: [
            'Mengapa sebuah dompet kerajinan tidak cukup hanya indah dilihat, tetapi juga harus nyaman dan aman dipakai?',
            'Apa fungsi kemasan kertas/kardus saat menjual hasil kerajinan di bazar sekolah?',
          ],
          pengertian:
            'Perancangan kerajinan adalah proses menentukan bahan, teknik (anyam, tempel, gulung, jahit, bubur kertas), keselamatan kerja, dan kemasan agar produk memenuhi fungsi pakai, keindahan, serta keamanan.',
          contoh: [
            'Teknik anyam: kotak tisu dari gulungan koran bekas.',
            'Teknik jahit tangan (tusuk feston): dompet atau gantungan kunci dari kain perca/sisa kulit.',
            'Kemasan ramah lingkungan dari kertas kraft bertali rami dengan label merek buatan siswa.',
          ],
          penerapan:
            'Bekerja hati-hati memakai gunting/cutter/lem tembak, merapikan meja setelah praktik, serta melatih jiwa wirausaha lewat bazar kelas.',
          penjelasan: [
            {
              subjudul: '1. Syarat Perancangan Produk Kerajinan',
              paragraf:
                'Utility (kegunaan), Comfortable (kenyamanan), Flexibility (keluwesan), Safety (keamanan — tidak tajam/beracun), dan Aesthetic (keindahan).',
            },
            {
              subjudul: '2. Empat Fungsi Kemasan',
              paragraf:
                'Melindungi produk dari debu/kerusakan, memudahkan distribusi/dibawa, mempercantik tampilan (daya tarik beli), dan memuat informasi merek/cara perawatan.',
            },
          ],
          tabel: {
            judul: 'Syarat Perancangan Produk Kerajinan (Ergonomis)',
            headers: ['Syarat', 'Arti Singkat', 'Contoh Penerapan'],
            rows: [
              ['Utility (Kegunaan)', 'Bermanfaat praktis sesuai fungsi', 'Tempat pensil cukup tinggi menampung pulpen'],
              ['Comfortable (Nyaman)', 'Enak digenggam / digunakan', 'Pegangan tas halus tidak sakit di tangan'],
              ['Safety (Keamanan)', 'Tidak melukai atau beracun', 'Ujung kawat/plastik dirapikan dan tidak tajam'],
              ['Aesthetic (Keindahan)', 'Rapi, warna serasi, menarik', 'Paduan warna alami & lem tidak belepotan'],
            ],
          },
          hafalkan: [
            'Syarat produk kerajinan: kegunaan (utility), kenyamanan, keluwesan, keamanan (safety), keindahan.',
            'Teknik umum limbah lunak: menganyam, melipat, menggulung, menempel, menjahit, dan bubur kertas.',
            'Finishing adalah tahap penyempurnaan akhir (merapikan sisa lem, melapisi pernis, menghaluskan).',
            'Kemasan berfungsi melindungi produk, memudahkan pengangkutan, dan meningkatkan daya tarik jual.',
            'Keselamatan kerja: fokus saat memakai gunting/cutter, hati-hati lem panas, cuci tangan sesudah praktik.',
            'Harga jual sederhana memperhitungkan biaya bahan + tenaga + kemasan + laba wajar.',
          ],
          kosakata: [
            { istilah: 'Ergonomis', arti: 'Dirancang aman, nyaman, dan sesuai tubuh pengguna', contohKalimat: 'Tali tas harus ergonomis di bahu.' },
            { istilah: 'Finishing', arti: 'Tahap penyelesaian akhir agar produk rapi dan awet', contohKalimat: 'Lapisi anyaman koran dengan pernis saat finishing.' },
            { istilah: 'Kemasan', arti: 'Wadah pelindung sekaligus penambah nilai jual produk', contohKalimat: 'Gunakan kemasan kertas kraft yang ramah lingkungan.' },
            { istilah: 'Tusuk Feston', arti: 'Teknik jahit tangan dekoratif untuk merapikan tepi kain', contohKalimat: 'Dompet perca dijahit rapi memakai tusuk feston.' },
            { istilah: 'K3', arti: 'Keselamatan dan Kesehatan Kerja saat praktik', contohKalimat: 'Terapkan K3 ketika menggunakan gunting dan lem tembak.' },
          ],
          tahukahKamu:
            'Kertas kraft cokelat semakin populer sebagai kemasan UMKM karena kuat, mudah didaur ulang, dan tampak estetik.',
          rangkuman: [
            'Produk kerajinan unggul memadukan kegunaan, keamanan, kenyamanan, dan keindahan.',
            'Tahap finishing menentukan kerapian dan daya tahan karya.',
            'Kemasan melindungi sekaligus meningkatkan nilai jual produk.',
          ],
          gambarCaption: 'Ilustrasi kemasan kertas kraft ramah lingkungan untuk produk kerajinan siswa.',
          gambarPrompt: 'Kotak kemasan kertas cokelat kraft dengan tali rami rapi di atas meja kayu terang',
          corePilgan: [
            {
              soal: 'Merapikan bagian pinggir tempat pensil agar tidak tajam dan tidak melukai jari pengguna memenuhi syarat perancangan ....',
              benar: 'Safety (keamanan)',
              salah: ['Aesthetic (keindahan) saja', 'Kemewahan', 'Harga mahal'],
              pembahasan: 'Safety menjamin produk aman digunakan dan tidak membahayakan penggunanya.',
              level: 'mudah',
            },
            {
              soal: 'Tahap melapisi anyaman kertas dengan pernis dan membersihkan sisa lem sebelum dikemas disebut ....',
              benar: 'Finishing (penyelesaian akhir)',
              salah: ['Pemilahan awal', 'Survei pasar', 'Pengeringan bahan mentah'],
              pembahasan: 'Finishing adalah proses penyempurnaan akhir agar karya rapi, mengilap, dan tahan lama.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'prk-bab-4',
      no: 4,
      label: 'Bab 4',
      judul: 'Pengolahan Pangan Sayuran & Produk Lokal',
      ringkas: 'Klasifikasi sayuran, teknik memasak panas basah & kering, serta pengolahan hasil samping sayuran.',
      iconKey: 'utensils',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'prk-4-1',
          mapelId: 'prakarya',
          mapelNama: 'Prakarya',
          babNo: 4,
          babLabel: 'Bab 4',
          babJudul: 'Pengolahan Pangan Sayuran & Produk Lokal',
          subBabNo: 1,
          subBabJudul: 'Klasifikasi Sayuran & Teknik Pengolahan Pangan',
          ...BUKU,
          halamanBuku: 'Pengolahan Unit 3 (hlm. 115–140)',
          cp: 'Mengidentifikasi jenis sayuran serta teknik pengolahan pangan higienis untuk menjaga nilai gizinya.',
          atp: 'Mengelompokkan sayuran berdasarkan bagian yang dimakan serta membedakan teknik panas basah dan panas kering.',
          pemantik: [
            'Mengapa wortel disebut sayuran akar/umbi, sedangkan brokoli disebut sayuran bunga?',
            'Mengapa mengukus sayuran lebih menjaga vitamin dibanding merebusnya terlalu lama?',
          ],
          pengertian:
            'Sayuran adalah bagian vegetatif tumbuhan (daun, batang, akar, umbi, bunga, buah, atau biji) yang dapat dimakan segar maupun diolah sebagai sumber vitamin, mineral, dan serat pangan.',
          contoh: [
            'Sayuran daun: bayam, kangkung, sawi; sayuran akar/umbi: wortel, kentang, lobak.',
            'Sayuran bunga: brokoli, kembang kol; sayuran buah: tomat, terong, labu siam.',
            'Teknik panas basah: merebus (boiling), mengukus (steaming), mengetim; panas kering: menggoreng (frying), menumis (sauteing), memanggang (baking).',
          ],
          penerapan:
            'Membantu orang tua mencuci sayuran dengan air mengalir sebelum dipotong agar vitamin larut air tidak banyak hilang.',
          penjelasan: [
            {
              subjudul: '1. Teknik Panas Basah (Moist Heat)',
              paragraf:
                'Memasak memakai cairan atau uap air (boiling/merebus, steaming/mengukus, simmering/mendidihkan perlahan, blanching/mencelup cepat). Mengukus paling disarankan untuk mempertahankan vitamin C dan B.',
            },
            {
              subjudul: '2. Teknik Panas Kering (Dry Heat)',
              paragraf:
                'Memasak tanpa air sebagai media utama: menumis dengan sedikit minyak (sauteing), menggoreng (deep/shallow frying), membakar (grilling), dan memanggang di oven (baking).',
            },
          ],
          tabel: {
            judul: 'Klasifikasi Sayuran Berdasarkan Bagian Tumbuhan',
            headers: ['Bagian Dimakan', 'Contoh Sayuran', 'Contoh Olahan'],
            rows: [
              ['Daun', 'Bayam, kangkung, sawi, kubis', 'Sayur bening bayam, tumis kangkung'],
              ['Batang / Tunas', 'Asparagus, seledri, rebung, tauge', 'Lumpia rebung, pecel tauge'],
              ['Akar / Umbi', 'Wortel, kentang, singkong, bawang', 'Sup wortel kentang, perkedel'],
              ['Bunga', 'Brokoli, kembang kol, jantung pisang', 'Capcay brokoli, lodeh jantung pisang'],
              ['Buah / Polong', 'Tomat, timun, kacang panjang, buncis', 'Sayur asem, gado-gado, rujak cingur'],
            ],
          },
          hafalkan: [
            'Cuci sayuran dengan air mengalir SEBELUM dipotong agar zat gizinya tidak larut terbuang.',
            'Jangan memasak sayuran terlalu lama agar warna tetap cerah dan vitamin tidak rusak.',
            'Teknik panas basah (moist heat): boiling (rebus), steaming (kukus), blanching, simmering.',
            'Teknik panas kering (dry heat): sauteing (tumis), frying (goreng), baking (panggang), grilling.',
            'Mengukus (steaming) lebih menjaga kandungan vitamin C & B dibandingkan merebus lama.',
            'Higienis berarti bersih, bebas kuman, memakai bahan segar, dan mencuci tangan sebelum memasak.',
          ],
          kosakata: [
            { istilah: 'Steaming', arti: 'Teknik memasak menggunakan uap air panas (mengukus)', contohKalimat: 'Steaming menjaga nutrisi brokoli tetap utuh.' },
            { istilah: 'Boiling', arti: 'Teknik merebus bahan makanan dalam cairan mendidih', contohKalimat: 'Boiling digunakan untuk membuat sayur bening.' },
            { istilah: 'Sauteing', arti: 'Menumis cepat menggunakan sedikit minyak panas', contohKalimat: 'Ibu memasak kangkung dengan teknik sauteing.' },
            { istilah: 'Blanching', arti: 'Mencelupkan sayur sebentar ke air mendidih lalu air dingin', contohKalimat: 'Blanching menjaga warna hijau sayur tetap segar.' },
            { istilah: 'Serat Pangan', arti: 'Bagian nabati yang melancarkan sistem pencernaan', contohKalimat: 'Sayur dan buah kaya akan serat pangan.' },
          ],
          tahukahKamu:
            'Sayuran berwarna hijau tua (bayam, kangkung) kaya klorofil dan zat besi, sedangkan warna oranye (wortel) kaya beta-karoten pembentuk vitamin A.',
          rangkuman: [
            'Sayuran dikelompokkan menurut bagian yang dimakan (daun, batang, umbi, bunga, buah).',
            'Teknik memasak terdiri dari panas basah dan panas kering.',
            'Cuci sayur sebelum dipotong dan masak secukupnya agar gizi terjaga.',
          ],
          gambarCaption: 'Ilustrasi aneka sayuran segar: bayam, wortel, brokoli, dan tomat.',
          gambarPrompt: 'Keranjang berisi sayuran segar wortel brokoli tomat dan bayam di atas meja dapur bersih',
          corePilgan: [
            {
              soal: 'Agar vitamin larut air (vitamin B dan C) pada bayam tidak banyak terbuang, urutan persiapan yang benar adalah ....',
              benar: 'Cuci bersih di air mengalir terlebih dahulu, baru dipotong-potong',
              salah: ['Potong kecil-kecil lalu rendam 2 jam', 'Rebus selama 1 jam sampai hancur', 'Tidak perlu dicuci sama sekali'],
              pembahasan: 'Mencuci sebelum memotong dan tidak merendam terlalu lama mencegah vitamin larut bersama air.',
              level: 'sedang',
            },
            {
              soal: 'Teknik memasak dengan cara menumis cepat menggunakan sedikit minyak disebut ....',
              benar: 'Sauteing',
              salah: ['Steaming', 'Boiling', 'Deep frying'],
              pembahasan: 'Sauteing = menumis sedikit minyak; steaming = kukus; boiling = rebus.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'prk-4-2',
          mapelId: 'prakarya',
          mapelNama: 'Prakarya',
          babNo: 4,
          babLabel: 'Bab 4',
          babJudul: 'Pengolahan Pangan Sayuran & Produk Lokal',
          subBabNo: 2,
          subBabJudul: 'Pengolahan Hasil Samping Sayuran & Penyajian Sehat',
          ...BUKU,
          halamanBuku: 'Pengolahan Unit 4 (hlm. 141–160)',
          cp: 'Merancang olahan pangan dari bahan hasil samping sayuran secara kreatif dan higienis.',
          atp: 'Mengidentifikasi contoh hasil samping sayuran yang aman dikonsumsi serta cara penyajian/pengemasan makanan.',
          pemantik: [
            'Tahukah kamu bahwa kulit melinjo, batang brokoli, dan daun singkong bisa diolah menjadi lauk lezat?',
            'Mengapa makanan panas tidak boleh langsung dibungkus plastik tipis biasa?',
          ],
          pengertian:
            'Bahan pangan hasil samping sayuran adalah bagian tambahan selain bagian utama sayuran yang masih bersih, aman dikonsumsi, bergizi, dan dapat diolah menjadi hidangan lezat untuk mengurangi limbah makanan (food waste).',
          contoh: [
            'Kulit melinjo → tumis/oseng kulit melinjo; tangkai daun hijau brokoli → campuran sup/capcay.',
            'Kulit kentang bersih → keripik kulit kentang panggang; daun bawang/seledri → taburan sup.',
            'Ote-ote Porong / bakwan sayur memanfaatkan irisan wortel, kubis, dan tauge dengan penyajian bersih.',
          ],
          penerapan:
            'Mengurangi sisa makanan (zero food waste) di rumah, memilih wadah makan food-grade, serta menyajikan hidangan rapi.',
          penjelasan: [
            {
              subjudul: '1. Keamanan Pengolahan Hasil Samping',
              paragraf:
                'Pastikan bahan hasil samping masih segar (tidak busuk/berjamur), dicuci bersih dari tanah atau sisa pestisida, dan dimasak hingga matang sempurna.',
            },
            {
              subjudul: '2. Penyajian dan Kemasan Makanan Aman',
              paragraf:
                'Gunakan bahan food-grade seperti daun pisang, piring keramik, kotak kertas ramah lingkungan, atau plastik PP (kode segitiga angka 5) yang tahan panas.',
            },
          ],
          tabel: {
            judul: 'Contoh Hasil Samping Sayuran & Olahannya',
            headers: ['Sayuran Utama', 'Hasil Samping', 'Contoh Olahan Sehat'],
            rows: [
              ['Melinjo', 'Kulit melinjo', 'Tumis kulit melinjo tempe / keripik'],
              ['Brokoli', 'Batang muda brokoli', 'Irisan sup, capcay, atau tumisan'],
              ['Kentang', 'Kulit kentang segar', 'Keripik kulit kentang panggang'],
              ['Talas / Singkong', 'Tangkai & daun muda', 'Gulai/sayur daun singkong, buntil'],
            ],
          },
          hafalkan: [
            'Hasil samping sayuran adalah bagian selain bagian utama yang masih layak makan dan bergizi.',
            'Contoh: kulit melinjo, batang brokoli, kulit kentang, daun wortel muda, dan kulit bawang (kaldu).',
            'Manfaat mengolah hasil samping: mengurangi sampah makanan (food waste) dan menambah nilai gizi/ekonomi.',
            'Food-grade berarti bahan kemasan aman bersentuhan langsung dengan makanan.',
            'Wadah tradisional ramah lingkungan: daun pisang, daun jati, besek bambu.',
            'Hindari menaruh makanan panas di styrofoam atau kantong kresek hitam daur ulang.',
          ],
          kosakata: [
            { istilah: 'Food Waste', arti: 'Sampah atau sisa makanan yang terbuang sia-sia', contohKalimat: 'Ambil porsi makan secukupnya untuk kurangi food waste.' },
            { istilah: 'Food-Grade', arti: 'Material kemasan yang aman bagi pangan dan tidak beracun', contohKalimat: 'Pilih kotak bekal bertanda food-grade (PP kode 5).' },
            { istilah: 'Higienis', arti: 'Bersih dan bebas dari kuman penyebab penyakit', contohKalimat: 'Penjual makanan wajib menjaga peralatan tetap higienis.' },
            { istilah: 'Garnish', arti: 'Hiasan makanan yang dapat dimakan (misal tomat, seledri)', contohKalimat: 'Tambahkan irisan timun sebagai garnish hidangan.' },
            { istilah: 'Sanitasi', arti: 'Upaya menjaga kebersihan lingkungan dapur dan peralatan', contohKalimat: 'Sanitasi dapur mencegah kontaminasi makanan.' },
          ],
          tahukahKamu:
            'Kode segitiga angka 5 (PP / Polypropylene) di bagian bawah kotak makan plastik menandakan plastik tersebut aman dan tahan untuk makanan hangat.',
          rangkuman: [
            'Mengolah hasil samping sayuran menghemat biaya dan menekan food waste.',
            'Syarat wajib: bahan segar, dicuci bersih, dan diolah higienis.',
            'Gunakan kemasan tradisional (daun pisang/besek) atau wadah food-grade.',
          ],
          gambarCaption: 'Ilustrasi penyajian hidangan sayur lokal dengan alas daun pisang bersih.',
          gambarPrompt: 'Piring saji rapi beralas daun pisang hijau dengan bakwan sayur dan hiasan tomat segar',
          corePilgan: [
            {
              soal: 'Di antara kemasan berikut, yang paling aman dan ramah lingkungan untuk membungkus makanan tradisional hangat adalah ....',
              benar: 'Daun pisang bersih atau besek bambu beralas kertas makanan',
              salah: ['Kantong kresek hitam bekas', 'Kertas koran bertinta cetak', 'Plastik tipis sekali pakai berbau kimia'],
              pembahasan: 'Daun pisang dan besek bambu alami tidak melepas zat kimia berbahaya saat terkena makanan hangat.',
              level: 'mudah',
            },
            {
              soal: 'Manfaat utama mengolah hasil samping sayuran seperti batang muda brokoli dan kulit melinjo adalah ....',
              benar: 'Mengurangi limbah makanan (food waste) sekaligus memanfaatkan sisa gizinya',
              salah: ['Membuat makanan menjadi tidak higienis', 'Memperbanyak sampah dapur', 'Menghilangkan seluruh rasa masakan'],
              pembahasan: 'Bagian samping yang segar tetap mengandung serat dan vitamin sehingga baik dimanfaatkan.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
