import type { MapelData } from '../../types/curriculum';
import { buildSubBab } from '../questionBuilder';

const BUKU = {
  bukuJudul: 'Pendidikan Pancasila dan Kewarganegaraan untuk SMP Kelas VII',
  bukuPenulis: 'Zaim Uchrowi & Ruslinawati',
  bukuTahun: 2021,
};

export const PANCASILA_DATA: MapelData = {
  id: 'pancasila',
  nama: 'Pendidikan Pancasila',
  singkatan: 'PPKn',
  accentHex: '#dc2626',
  blockTone: 'rose',
  deskripsi:
    'Kebinekaan Indonesia, menjaga keutuhan wilayah Negara Kesatuan Republik Indonesia (NKRI), serta budaya kerja sama dan gotong royong.',
  bukuUtama: `${BUKU.bukuJudul} (Kemendikbudristek, ${BUKU.bukuTahun})`,
  kurikulum: 'Kurikulum Merdeka Fase D · Semester Genap',
  verifikasi: true,
  babs: [
    {
      id: 'ppkn-bab-4',
      no: 4,
      label: 'Bab 4',
      judul: 'Kebinekaan Indonesia',
      ringkas: 'Keragaman gender, suku, budaya, agama, ras, dan antargolongan dalam bingkai Bhinneka Tunggal Ika.',
      iconKey: 'users',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'ppkn-4-1',
          mapelId: 'pancasila',
          mapelNama: 'Pendidikan Pancasila',
          babNo: 4,
          babLabel: 'Bab 4',
          babJudul: 'Kebinekaan Indonesia',
          subBabNo: 1,
          subBabJudul: 'Keragaman Gender, Suku, dan Budaya di Indonesia',
          ...BUKU,
          halamanBuku: 'hlm. 75–88',
          cp: 'Mengidentifikasi keberagaman suku, budaya, dan kesetaraan gender dalam bingkai Bhinneka Tunggal Ika.',
          atp: 'Menjelaskan makna Bhinneka Tunggal Ika dan memberi contoh keberagaman suku serta budaya lokal Jawa Timur.',
          pemantik: [
            'Di Kabupaten Sidoarjo terdapat masyarakat bersuku Jawa, Madura, hingga pendatang dari berbagai daerah. Bagaimana agar semuanya hidup rukun?',
            'Mengapa anak laki-laki dan perempuan memiliki hak yang sama untuk menjadi ketua kelas?',
          ],
          pengertian:
            'Kebinekaan Indonesia adalah kekayaan berupa keberagaman gender, suku bangsa, bahasa daerah, tarian, rumah adat, dan tradisi yang bersatu di bawah semboyan Bhinneka Tunggal Ika (berbeda-beda tetapi tetap satu jua).',
          contoh: [
            'Kesetaraan gender: siswa laki-laki dan perempuan sama-sama boleh mengikuti OSIS, pramuka, dan lomba sains.',
            'Keragaman budaya Jawa Timur: tari Remo, ludruk, batik jetis Sidoarjo, dan tradisi lelang bandeng.',
            'Keberagaman suku di Nusantara seperti Jawa, Madura, Sunda, Minangkabau, Dayak, Bugis, dan Papua.',
          ],
          penerapan:
            'Berteman tanpa membeda-bedakan suku atau jenis kelamin, menghormati logat bahasa teman, serta bangga melestarikan batik dan kesenian khas Sidoarjo.',
          penjelasan: [
            {
              subjudul: '1. Makna Bhinneka Tunggal Ika',
              paragraf:
                'Semboyan Bhinneka Tunggal Ika berasal dari Kitab Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit. Semboyan ini menegaskan bahwa perbedaan bukan alasan untuk berpecah, melainkan kekuatan pemersatu bangsa.',
            },
            {
              subjudul: '2. Keragaman Suku, Budaya, dan Kesetaraan Gender',
              paragraf:
                'Indonesia memiliki lebih dari 1.300 suku bangsa menurut sensus BPS. Kesetaraan gender memastikan laki-laki dan perempuan memperoleh kesempatan yang adil dalam pendidikan, pekerjaan, dan kepemimpinan.',
            },
          ],
          tabel: {
            judul: 'Contoh Keragaman Budaya Nusantara & Jawa Timur',
            headers: ['Daerah', 'Suku / Budaya', 'Contoh Kesenian / Karya'],
            rows: [
              ['Sidoarjo (Jatim)', 'Jawa & Madura', 'Batik Jetis, Tari Banjar Kemuning, Lelang Bandeng'],
              ['Sumatra Barat', 'Minangkabau', 'Tari Piring, Rumah Gadang, Rendang'],
              ['Jawa Barat', 'Sunda', 'Angklung, Tari Jaipong, Wayang Golek'],
              ['Sulawesi Selatan', 'Bugis & Makassar', 'Kapal Pinisi, Tari Kipas Pakarena'],
            ],
          },
          hafalkan: [
            'Bhinneka Tunggal Ika artinya berbeda-beda tetapi tetap satu jua.',
            'Semboyan tersebut berasal dari Kitab Sutasoma karangan Mpu Tantular.',
            'Kesetaraan gender berarti hak dan kesempatan yang adil bagi laki-laki dan perempuan.',
            'Faktor keberagaman Indonesia: letak strategis, negara kepulauan, dan perbedaan kondisi alam.',
            'Tari Banjar Kemuning dan Batik Jetis adalah contoh kekayaan budaya Sidoarjo.',
            'Sikap menghadapi keragaman: toleran, saling menghormati, dan tidak merendahkan suku lain.',
          ],
          kosakata: [
            { istilah: 'Kebinekaan', arti: 'Keadaan beraneka ragam yang tetap bersatu', contohKalimat: 'Kebinekaan adalah kekayaan besar bangsa Indonesia.' },
            { istilah: 'Kesetaraan Gender', arti: 'Keadilan hak dan peluang bagi laki-laki dan perempuan', contohKalimat: 'Pemilihan ketua OSIS menerapkan kesetaraan gender.' },
            { istilah: 'Etnosentrisme', arti: 'Sikap menganggap suku sendiri paling unggul dari suku lain', contohKalimat: 'Etnosentrisme harus dihindari agar tidak memicu konflik.' },
            { istilah: 'Suku Bangsa', arti: 'Kelompok manusia yang terikat kesamaan budaya dan asal-usul', contohKalimat: 'Indonesia memiliki ratusan suku bangsa yang rukun.' },
            { istilah: 'Inklusif', arti: 'Terbuka dan merangkul semua kalangan tanpa diskriminasi', contohKalimat: 'Lingkungan kelas yang inklusif membuat semua siswa nyaman.' },
          ],
          tahukahKamu:
            'Kabupaten Sidoarjo memiliki tarian khas bernama Tari Banjar Kemuning yang terinspirasi dari semangat tangguh istri nelayan di pesisir Sidoarjo.',
          rangkuman: [
            'Keberagaman gender, suku, dan budaya adalah anugerah Tuhan Yang Maha Esa.',
            'Semboyan Bhinneka Tunggal Ika berasal dari Kitab Sutasoma.',
            'Saling menghargai menjaga persatuan di kelas dan masyarakat.',
          ],
          gambarCaption: 'Skema persatuan dalam keberagaman Bhinneka Tunggal Ika.',
          gambarPrompt: 'Beragam motif batik Indonesia dan simbol persatuan tangan anak sekolah SMP',
          diagramType: 'pancasila',
          corePilgan: [
            {
              soal: 'Semboyan "Bhinneka Tunggal Ika" diambil dari kitab peninggalan Kerajaan Majapahit, yaitu ....',
              benar: 'Kitab Sutasoma karya Mpu Tantular',
              salah: ['Kitab Negarakertagama karya Mpu Prapanca', 'Kitab Pararaton', 'Kitab Arjunawiwaha karya Mpu Kanwa'],
              pembahasan: 'Mpu Tantular menulis frasa "Bhinneka Tunggal Ika tan hana dharma mangrwa" dalam Kitab Sutasoma.',
              level: 'mudah',
            },
            {
              soal: 'Sikap menganggap budaya atau suku sendiri paling hebat sambil merendahkan suku lain disebut ....',
              benar: 'Etnosentrisme',
              salah: ['Nasionalisme', 'Patriotisme', 'Pluralisme'],
              pembahasan: 'Etnosentrisme adalah paham yang memandang suku sendiri paling unggul sehingga membahayakan persatuan.',
              level: 'sedang',
            },
          ],
        }),
        buildSubBab({
          id: 'ppkn-4-2',
          mapelId: 'pancasila',
          mapelNama: 'Pendidikan Pancasila',
          babNo: 4,
          babLabel: 'Bab 4',
          babJudul: 'Kebinekaan Indonesia',
          subBabNo: 2,
          subBabJudul: 'Keragaman Agama, Ras, dan Antargolongan',
          ...BUKU,
          halamanBuku: 'hlm. 89–100',
          cp: 'Menerapkan nilai toleransi terhadap keberagaman agama, ras, dan antargolongan.',
          atp: 'Menyebutkan enam agama resmi di Indonesia serta contoh sikap menjaga harmoni dalam keberagaman.',
          pemantik: [
            'Bagaimana sikapmu ketika tetangga atau teman yang berbeda agama sedang merayakan hari besarnya?',
            'Mengapa kita dilarang mengejek warna kulit atau pekerjaan orang tua teman?',
          ],
          pengertian:
            'Keragaman agama, ras, dan antargolongan mencakup perbedaan keyakinan yang diakui negara, ciri fisik biologis (ras), serta profesi, pendidikan, atau latar sosial ekonomi di masyarakat.',
          contoh: [
            'Enam agama yang diakui di Indonesia: Islam, Kristen, Katolik, Hindu, Buddha, dan Konghucu.',
            'Menjaga ketenangan saat teman berbeda agama sedang beribadah.',
            'Saling menghargai antara petani tambak, perajin tas Tanggulangin, pedagang pasar Porong, dan guru.',
          ],
          penerapan:
            'Menjalankan toleransi aktif, tidak melakukan perundungan (bullying) berbasis fisik atau agama, dan menjaga kerukunan lingkungan RT/RW.',
          penjelasan: [
            {
              subjudul: '1. Kebebasan Beragama dalam UUD NRI 1945',
              paragraf:
                'Pasal 29 ayat (2) UUD NRI Tahun 1945 menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan beribadat menurut agama dan kepercayaannya itu.',
            },
            {
              subjudul: '2. Ras dan Golongan Sosial',
              paragraf:
                'Di Indonesia hidup beragam ras seperti Malayan-Mongoloid, Melanesoid, Asiatik-Mongoloid, dan Kaukasoid. Semua warga negara berkedudukan sama di hadapan hukum tanpa diskriminasi.',
            },
          ],
          tabel: {
            judul: 'Enam Agama Resmi di Indonesia',
            headers: ['Agama', 'Kitab Suci', 'Tempat Ibadah'],
            rows: [
              ['Islam', 'Al-Qur’an', 'Masjid'],
              ['Kristen', 'Alkitab', 'Gereja'],
              ['Katolik', 'Alkitab', 'Gereja'],
              ['Hindu', 'Weda', 'Pura'],
              ['Buddha', 'Tripitaka', 'Wihara'],
              ['Konghucu', 'Si Shu & Wu Jing', 'Klenteng'],
            ],
          },
          hafalkan: [
            'Enam agama resmi di Indonesia: Islam, Kristen, Katolik, Hindu, Buddha, dan Konghucu.',
            'Kebebasan beragama dijamin dalam UUD NRI 1945 Pasal 29 ayat (2).',
            'Ras adalah pengelompokan manusia berdasarkan ciri fisik bawaan (warna kulit, bentuk rambut).',
            'Toleransi beragama berarti menghormati ibadah orang lain tanpa mencampuradukkan ajaran.',
            'Setiap profesi halal (nelayan, petani, pedagang, guru) saling membutuhkan satu sama lain.',
            'Perundungan (bullying) terhadap perbedaan fisik atau status sosial melanggar nilai Pancasila.',
          ],
          kosakata: [
            { istilah: 'Toleransi', arti: 'Sikap menghormati dan membiarkan orang lain menjalankan keyakinannya dengan aman', contohKalimat: 'Toleransi menciptakan suasana damai di lingkungan.' },
            { istilah: 'Diskriminasi', arti: 'Perlakuan tidak adil berdasarkan suku, agama, ras, atau golongan', contohKalimat: 'Sekolah melarang segala bentuk diskriminasi.' },
            { istilah: 'Ras', arti: 'Kategori berdasarkan ciri fisik biologis yang diwariskan', contohKalimat: 'Semua ras memiliki martabat yang setara.' },
            { istilah: 'Antargolongan', arti: 'Perbedaan profesi, ekonomi, atau kelompok masyarakat', contohKalimat: 'Kerja sama antargolongan memajukan ekonomi Sidoarjo.' },
            { istilah: 'Harmoni', arti: 'Keselarasan dan kerukunan dalam kehidupan bersama', contohKalimat: 'Gotong royong membangun harmoni warga.' },
          ],
          tahukahKamu:
            'Selain enam agama resmi, negara juga menghormati para penghayat kepercayaan terhadap Tuhan Yang Maha Esa sesuai ketentuan konstitusi.',
          rangkuman: [
            'Pasal 29 ayat (2) UUD 1945 menjamin kebebasan beragama.',
            'Keberagaman ras dan profesi memperkaya kehidupan bangsa.',
            'Toleransi dan sikap anti-bullying adalah wujud pengamalan Pancasila.',
          ],
          gambarCaption: 'Diagram kerukunan enam agama resmi dan kesetaraan warga negara.',
          gambarPrompt: 'Enam simbol rumah ibadah sederhana saling berdampingan di taman hijau damai',
          diagramType: 'pancasila',
          corePilgan: [
            {
              soal: 'Pasal dalam UUD NRI Tahun 1945 yang menjamin kemerdekaan tiap penduduk untuk memeluk agama dan beribadat adalah ....',
              benar: 'Pasal 29 ayat (2)',
              salah: ['Pasal 1 ayat (1)', 'Pasal 25A', 'Pasal 36A'],
              pembahasan: 'Pasal 29 ayat (2) UUD NRI 1945 menjamin kemerdekaan setiap penduduk memeluk agama dan beribadat.',
              level: 'sedang',
            },
            {
              soal: 'Pasangan agama, kitab suci, dan tempat ibadah yang tepat adalah ....',
              benar: 'Buddha – Tripitaka – Wihara',
              salah: ['Hindu – Tripitaka – Pura', 'Konghucu – Weda – Klenteng', 'Kristen – Weda – Gereja'],
              pembahasan: 'Umat Buddha berkitab suci Tripitaka dan beribadah di Wihara.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'ppkn-bab-5',
      no: 5,
      label: 'Bab 5',
      judul: 'Wilayah Negara Kesatuan Republik Indonesia',
      ringkas: 'Makna negara kesatuan, batas wilayah NKRI, serta peran pelajar menjaga keutuhan bangsa.',
      iconKey: 'map',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'ppkn-5-1',
          mapelId: 'pancasila',
          mapelNama: 'Pendidikan Pancasila',
          babNo: 5,
          babLabel: 'Bab 5',
          babJudul: 'Wilayah Negara Kesatuan Republik Indonesia',
          subBabNo: 1,
          subBabJudul: 'Makna dan Batas Wilayah NKRI',
          ...BUKU,
          halamanBuku: 'hlm. 105–116',
          cp: 'Memahami wilayah NKRI sebagai satu kesatuan utuh berdasarkan Pasal 1 dan Pasal 25A UUD 1945.',
          atp: 'Menjelaskan karakteristik negara kepulauan Indonesia beserta batas wilayah darat dan lautnya.',
          pemantik: [
            'Mengapa Indonesia disebut negara kepulauan (archipelagic state) sekaligus negara maritim?',
            'Perairan apa yang berada di sebelah timur Kabupaten Sidoarjo?',
          ],
          pengertian:
            'Negara Kesatuan Republik Indonesia (NKRI) adalah negara berdaulat berbentuk republik dengan sistem kesatuan yang wilayahnya berciri nusantara (darat, laut, dan udara) dari Sabang sampai Merauke.',
          contoh: [
            'Batas darat Indonesia berbatasan langsung dengan Malaysia (Kalimantan), Papua Nugini (Papua), dan Timor Leste (Nusa Tenggara Timur).',
            'Deklarasi Djuanda (13 Desember 1957) menyatukan laut antarpulau sebagai bagian utuh wilayah Indonesia.',
            'Selat Madura membatasi sisi timur Kabupaten Sidoarjo yang kaya hasil tambak dan perikanan.',
          ],
          penerapan:
            'Mencintai tanah air, menjaga kebersihan sungai dan pantai, serta menggunakan produk dalam negeri seperti tas kulit Tanggulangin dan kerupuk udang Sidoarjo.',
          penjelasan: [
            {
              subjudul: '1. Dasar Hukum Wilayah NKRI',
              paragraf:
                'Pasal 1 ayat (1) UUD 1945 menyatakan "Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik." Sementara Pasal 25A menegaskan NKRI sebagai negara kepulauan yang berciri Nusantara.',
            },
            {
              subjudul: '2. Batas Wilayah Indonesia',
              paragraf:
                'Secara astronomis Indonesia berada di 6° LU – 11° LS dan 95° BT – 141° BT. Secara geografis diapit Benua Asia dan Australia serta Samudra Hindia dan Samudra Pasifik.',
            },
          ],
          tabel: {
            judul: 'Batas Wilayah Negara Kesatuan Republik Indonesia',
            headers: ['Arah Mata Angin', 'Batas Darat', 'Batas Laut / Perairan'],
            rows: [
              ['Utara', 'Malaysia (Pulau Kalimantan)', 'Laut Tiongkok Selatan, Samudra Pasifik, Selat Malaka'],
              ['Selatan', 'Timor Leste (Pulau Timor)', 'Samudra Hindia, Laut Timor, Laut Arafuru'],
              ['Barat', 'Tidak ada batas darat', 'Samudra Hindia dan perairan India'],
              ['Timur', 'Papua Nugini (Pulau Papua)', 'Samudra Pasifik'],
            ],
          },
          hafalkan: [
            'Pasal 1 ayat (1) UUD 1945: Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik.',
            'Pasal 25A UUD 1945 menegaskan Indonesia adalah negara kepulauan berciri Nusantara.',
            'Tiga negara yang berbatasan darat dengan Indonesia: Malaysia, Papua Nugini, dan Timor Leste.',
            'Deklarasi Djuanda dicetuskan tanggal 13 Desember 1957 oleh Perdana Menteri Djuanda Kartawidjaja.',
            'Laut bukan pemisah pulau, melainkan penghubung antarpulau di Indonesia.',
            'Letak astronomis Indonesia: 6° LU–11° LS dan 95° BT–141° BT.',
          ],
          kosakata: [
            { istilah: 'Nusantara', arti: 'Kesatuan wilayah pulau-pulau dan perairan Indonesia', contohKalimat: 'Wilayah NKRI berciri Nusantara dari barat hingga timur.' },
            { istilah: 'Deklarasi Djuanda', arti: 'Pernyataan tahun 1957 yang menegaskan laut antarpulau bagian NKRI', contohKalimat: 'Berkat Deklarasi Djuanda luas perairan Indonesia diakui dunia.' },
            { istilah: 'ZEE', arti: 'Zona Ekonomi Eksklusif sejauh 200 mil laut dari garis pangkal', contohKalimat: 'Indonesia berhak memanfaatkan sumber daya ikan di ZEE.' },
            { istilah: 'Kedaulatan', arti: 'Kekuasaan tertinggi suatu negara atas wilayahnya', contohKalimat: 'TNI menjaga kedaulatan perbatasan NKRI.' },
            { istilah: 'Maritim', arti: 'Berkaitan dengan laut dan pelayaran', contohKalimat: 'Indonesia dikenal sebagai negara maritim besar.' },
          ],
          tahukahKamu:
            'Tanggal 13 Desember setiap tahun diperingati sebagai Hari Nusantara untuk mengenang jasa Deklarasi Djuanda 1957.',
          rangkuman: [
            'NKRI berbentuk republik dengan susunan negara kesatuan.',
            'Tiga negara berbatasan darat langsung: Malaysia, Papua Nugini, Timor Leste.',
            'Deklarasi Djuanda menjadikan lautan sebagai pemersatu pulau-pulau Indonesia.',
          ],
          gambarCaption: 'Skema konsep negara kepulauan dan batas mata angin NKRI.',
          gambarPrompt: 'Kompas arah mata angin bergaya vektor bersih dengan gelombang laut biru',
          diagramType: 'pancasila',
          corePilgan: [
            {
              soal: 'Tiga negara yang berbatasan DARAT langsung dengan wilayah Indonesia adalah ....',
              benar: 'Malaysia, Papua Nugini, dan Timor Leste',
              salah: ['Singapura, Malaysia, dan Australia', 'Filipina, Brunei, dan Thailand', 'Vietnam, Australia, dan India'],
              pembahasan: 'Indonesia hanya berbatasan darat dengan Malaysia (Kalimantan), Papua Nugini (Papua), dan Timor Leste (Timor).',
              level: 'mudah',
            },
            {
              soal: 'Makna terpenting dari Deklarasi Djuanda tanggal 13 Desember 1957 adalah ....',
              benar: 'Laut antarpulau merupakan bagian utuh yang menyatukan wilayah Indonesia',
              salah: ['Menetapkan ibu kota baru Indonesia', 'Membagi Indonesia menjadi negara bagian', 'Mengubah bentuk negara menjadi kerajaan'],
              pembahasan: 'Deklarasi Djuanda menyatukan daratan dan perairan di antara pulau-pulau sebagai satu kesatuan NKRI.',
              level: 'sedang',
            },
          ],
        }),
        buildSubBab({
          id: 'ppkn-5-2',
          mapelId: 'pancasila',
          mapelNama: 'Pendidikan Pancasila',
          babNo: 5,
          babLabel: 'Bab 5',
          babJudul: 'Wilayah Negara Kesatuan Republik Indonesia',
          subBabNo: 2,
          subBabJudul: 'Persatuan dan Upaya Mempertahankan NKRI',
          ...BUKU,
          halamanBuku: 'hlm. 117–126',
          cp: 'Menunjukkan sikap aktif menjaga persatuan dan keutuhan wilayah NKRI sebagai pelajar.',
          atp: 'Mengidentifikasi peran pelajar dalam bela negara dan menjaga persatuan di lingkungan sekitar.',
          pemantik: [
            'Sebagai siswa kelas 7, apakah bela negara hanya bisa dilakukan dengan mengangkat senjata?',
            'Mengapa belajar sungguh-sungguh termasuk cara menjaga keutuhan NKRI?',
          ],
          pengertian:
            'Upaya mempertahankan NKRI adalah sikap dan tindakan sadar seluruh warga negara untuk menjaga persatuan, kedaulatan, dan keamanan bangsa sesuai peran masing-masing.',
          contoh: [
            'Mengikuti upacara bendera hari Senin dengan tertib dan khidmat.',
            'Belajar tekun, disiplin, dan menjauhi tawuran atau ujaran kebencian.',
            'Melestarikan bahasa Indonesia sebagai bahasa persatuan sekaligus merawat bahasa Jawa.',
          ],
          penerapan:
            'Aktif membangun suasana rukun di kelas, mengikuti ekstrakurikuler (Pramuka, PMR, Paskibra), dan bijak menggunakan media sosial.',
          penjelasan: [
            {
              subjudul: '1. Hak dan Kewajiban Bela Negara',
              paragraf:
                'Pasal 27 ayat (3) UUD 1945 menyatakan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara. Bagi pelajar, bela negara diwujudkan melalui pendidikan kewarganegaraan, prestasi, dan disiplin.',
            },
            {
              subjudul: '2. Ancaman terhadap Persatuan di Era Digital',
              paragraf:
                'Selain ancaman fisik, persatuan dapat terganggu oleh berita bohong (hoaks), ujaran kebencian, dan perundungan daring. Siswa harus kritis menyaring informasi.',
            },
          ],
          tabel: {
            judul: 'Wujud Menjaga Keutuhan NKRI di Berbagai Lingkungan',
            headers: ['Lingkungan', 'Contoh Sikap Nyata', 'Dampak Positif'],
            rows: [
              ['Keluarga', 'Patuh kepada orang tua dan rukun dengan saudara', 'Keluarga harmonis sebagai pondasi bangsa'],
              ['Sekolah', 'Tertib upacara, tidak menyontek, aktif Pramuka', 'Lahir generasi jujur dan cinta tanah air'],
              ['Masyarakat', 'Ikut kerja bakti kampung dan siskamling (orang dewasa)', 'Lingkungan aman dan bersih'],
              ['Digital', 'Tidak menyebar hoaks atau komentar SARA', 'Persatuan nasional tetap terjaga'],
            ],
          },
          hafalkan: [
            'Pasal 27 ayat (3) UUD 1945 mengatur hak dan kewajiban warga negara dalam bela negara.',
            'Pasal 30 ayat (1) UUD 1945 mengatur keikutsertaan dalam pertahanan dan keamanan negara.',
            'Wujud bela negara pelajar: belajar rajin, disiplin, berprestasi, dan cinta tanah air.',
            'TNI adalah alat negara bidang pertahanan; Polri bidang keamanan dan ketertiban masyarakat.',
            'Bahasa Indonesia adalah alat pemersatu bangsa sejak Sumpah Pemuda 28 Oktober 1928.',
            'Menolak hoaks dan ujaran kebencian adalah bagian dari menjaga keutuhan NKRI.',
          ],
          kosakata: [
            { istilah: 'Bela Negara', arti: 'Tekad, sikap, dan perilaku warga negara menjaga keutuhan bangsa', contohKalimat: 'Berprestasi di lomba nasional adalah wujud bela negara.' },
            { istilah: 'Patriotisme', arti: 'Sikap berani, pantang menyerah, dan rela berkorban untuk bangsa', contohKalimat: 'Pahlawan menunjukkan semangat patriotisme sejati.' },
            { istilah: 'Nasionalisme', arti: 'Rasa cinta dan bangga terhadap bangsa dan tanah air sendiri', contohKalimat: 'Upacara bendera menumbuhkan jiwa nasionalisme.' },
            { istilah: 'Wawasan Nusantara', arti: 'Cara pandang bangsa Indonesia tentang diri dan lingkungannya sebagai satu kesatuan', contohKalimat: 'Wawasan Nusantara mengutamakan persatuan wilayah.' },
            { istilah: 'Disintegrasi', arti: 'Keadaan terpecah belah atau hilangnya persatuan', contohKalimat: 'Hoaks berbau SARA dapat memicu disintegrasi.' },
          ],
          tahukahKamu:
            'Kabupaten Sidoarjo termasuk wilayah penting dalam sejarah perjuangan kemerdekaan Jawa Timur dan berjuluk Kota Delta karena berada di antara Sungai Brantas dan Sungai Porong.',
          rangkuman: [
            'Bela negara adalah hak sekaligus kewajiban seluruh warga negara.',
            'Pelajar membela negara melalui disiplin belajar, kejujuran, dan persatuan.',
            'Waspada terhadap hoaks menjaga keutuhan NKRI di era digital.',
          ],
          gambarCaption: 'Ilustrasi pelajar melaksanakan kegiatan pramuka dan cinta tanah air.',
          gambarPrompt: 'Pelajar SMP Indonesia mengikuti kegiatan apel pagi rapi di halaman sekolah',
          diagramType: 'pancasila',
          corePilgan: [
            {
              soal: 'Wujud nyata bela negara yang paling tepat dilakukan oleh siswa kelas 7 SMP adalah ....',
              benar: 'Belajar sungguh-sungguh, menaati tata tertib, dan menghormati keberagaman',
              salah: ['Mengangkat senjata di garis perbatasan', 'Membuat keributan antarsekolah', 'Menolak mempelajari budaya daerah lain'],
              pembahasan: 'Pelajar berperan dalam bela negara melalui pendidikan, kejujuran, prestasi, dan sikap toleran.',
              level: 'mudah',
            },
            {
              soal: 'Sumpah Pemuda yang mengikrarkan satu tanah air, satu bangsa, dan bahasa persatuan Indonesia terjadi pada tanggal ....',
              benar: '28 Oktober 1928',
              salah: ['17 Agustus 1945', '20 Mei 1908', '1 Juni 1945'],
              pembahasan: 'Sumpah Pemuda diikrarkan dalam Kongres Pemuda II pada 28 Oktober 1928.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'ppkn-bab-6',
      no: 6,
      label: 'Bab 6',
      judul: 'Bekerja Sama dan Bergotong Royong',
      ringkas: 'Nilai kerja sama, tradisi gotong royong di Indonesia, dan revolusi mental dalam kehidupan bersama.',
      iconKey: 'handshake',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'ppkn-6-1',
          mapelId: 'pancasila',
          mapelNama: 'Pendidikan Pancasila',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Bekerja Sama dan Bergotong Royong',
          subBabNo: 1,
          subBabJudul: 'Makna Kerja Sama dan Tradisi Gotong Royong',
          ...BUKU,
          halamanBuku: 'hlm. 131–141',
          cp: 'Memahami makna kerja sama dan budaya gotong royong dalam nilai-nilai Pancasila.',
          atp: 'Menjelaskan pengertian gotong royong, manfaatnya, serta contoh tradisi gotong royong berbagai daerah.',
          pemantik: [
            'Mengapa piket kelas yang dikerjakan bersama terasa jauh lebih ringan dan cepat selesai?',
            'Apa nama tradisi gotong royong yang kamu kenal di lingkungan rumahmu di Sidoarjo?',
          ],
          pengertian:
            'Gotong royong adalah kegiatan bekerja bersama-sama secara sukarela, saling membantu, dan tanpa pamrih untuk mencapai tujuan bersama demi kepentingan banyak orang.',
          contoh: [
            'Kerja bakti (gugur gunung / sambatan) warga Porong membersihkan saluran air sebelum musim hujan.',
            'Piket kebersihan kelas dan persiapan lomba HUT RI 17 Agustus di sekolah.',
            'Tradisi Subak di Bali (pengairan sawah) dan Mapalus di Minahasa.',
          ],
          penerapan:
            'Ikut aktif dalam pembagian tugas kelompok sekolah secara adil, tidak menumpang nama, dan peduli membantu tetangga yang membutuhkan.',
          penjelasan: [
            {
              subjudul: '1. Gotong Royong sebagai Ciri Khas Bangsa',
              paragraf:
                'Manusia adalah makhluk sosial (zoon politicon) yang tidak dapat hidup sendiri. Gotong royong mencerminkan sila ketiga (Persatuan Indonesia) dan kelima (Keadilan Sosial) Pancasila.',
            },
            {
              subjudul: '2. Hal yang Boleh dan Tidak Boleh Dikerjasamakan',
              paragraf:
                'Kerja sama hanya boleh dilakukan dalam kebaikan. Menyontek bersama saat ujian atau membolos bersama BUKAN kerja sama yang baik, melainkan pelanggaran disiplin.',
            },
          ],
          tabel: {
            judul: 'Nama Tradisi Gotong Royong di Indonesia',
            headers: ['Nama Tradisi', 'Daerah Asal', 'Bentuk Kegiatan'],
            rows: [
              ['Sambatan / Gugur Gunung', 'Jawa (termasuk Jatim)', 'Membantu membangun rumah atau kerja bakti desa'],
              ['Subak', 'Bali', 'Kerja sama pengaturan irigasi persawahan'],
              ['Mapalus', 'Minahasa (Sulut)', 'Saling membantu dalam pertanian dan hajatan'],
              ['Marsiadapari', 'Tapanuli (Sumut)', 'Bekerja bergantian di ladang warga'],
            ],
          },
          hafalkan: [
            'Gotong royong adalah kerja sama sukarela tanpa pamrih untuk tujuan bersama.',
            'Manusia sebagai makhluk sosial disebut juga zoon politicon (Aristoteles).',
            'Tradisi gotong royong: Sambatan (Jawa), Subak (Bali), Mapalus (Minahasa), Marsiadapari (Sumut).',
            'Manfaat gotong royong: pekerjaan berat jadi ringan, cepat selesai, dan mempererat persaudaraan.',
            'Bekerja sama dalam ujian (menyontek) dilarang karena merusak kejujuran.',
            'Landasan ekonomi kerja sama terdapat pada Pasal 33 ayat (1) UUD 1945 (asas kekeluargaan).',
          ],
          kosakata: [
            { istilah: 'Gotong Royong', arti: 'Bekerja bersama secara sukarela untuk kepentingan umum', contohKalimat: 'Warga bergotong royong membersihkan balai desa.' },
            { istilah: 'Sambatan', arti: 'Tradisi tolong-menolong membangun rumah di Jawa', contohKalimat: 'Tradisi sambatan masih lestari di pedesaan.' },
            { istilah: 'Sukarela', arti: 'Dilakukan atas kemauan sendiri tanpa paksaan atau upah', contohKalimat: 'Siswa sukarela mengumpulkan donasi bencana.' },
            { istilah: 'Individualisme', arti: 'Sikap mementingkan diri sendiri di atas kepentingan bersama', contohKalimat: 'Gotong royong mencegah munculnya individualisme.' },
            { istilah: 'Musyawarah', arti: 'Berdiskusi bersama untuk mencapai mufakat', contohKalimat: 'Jadwal piket ditetapkan melalui musyawarah kelas.' },
          ],
          tahukahKamu:
            'Sistem irigasi gotong royong Subak dari Bali telah diakui UNESCO sebagai Warisan Budaya Dunia sejak tahun 2012.',
          rangkuman: [
            'Gotong royong adalah identitas luhur bangsa Indonesia.',
            'Setiap daerah memiliki tradisi gotong royong dengan nama unik.',
            'Kerja sama hanya dilakukan untuk hal baik, bukan kecurangan ujian.',
          ],
          gambarCaption: 'Ilustrasi kerja sama membersihkan halaman sekolah bersama.',
          gambarPrompt: 'Empat siswa SMP bergotong royong menyapu halaman sekolah dan merapikan pot bunga',
          diagramType: 'pancasila',
          corePilgan: [
            {
              soal: 'Tradisi gotong royong masyarakat Bali dalam mengatur pengairan sawah disebut ....',
              benar: 'Subak',
              salah: ['Mapalus', 'Sambatan', 'Marsiadapari'],
              pembahasan: 'Subak adalah organisasi tradisional masyarakat Bali yang mengatur sistem irigasi secara gotong royong.',
              level: 'mudah',
            },
            {
              soal: 'Manakah kegiatan berikut yang TIDAK termasuk kerja sama yang dibenarkan di sekolah?',
              benar: 'Saling bertukar jawaban saat mengerjakan ujian pilihan ganda',
              salah: ['Membersihkan ruang kelas sesuai jadwal piket', 'Berdiskusi menyelesaikan tugas proyek IPA', 'Mengumpulkan sumbangan bagi teman yang sakit'],
              pembahasan: 'Menyontek atau bertukar jawaban ujian adalah kecurangan, bukan kerja sama yang terpuji.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'ppkn-6-2',
          mapelId: 'pancasila',
          mapelNama: 'Pendidikan Pancasila',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Bekerja Sama dan Bergotong Royong',
          subBabNo: 2,
          subBabJudul: 'Nilai Karakter dalam Kerja Sama (Integritas & Mandiri)',
          ...BUKU,
          halamanBuku: 'hlm. 142–152',
          cp: 'Menerapkan nilai karakter integritas, etos kerja, dan gotong royong dalam kehidupan sehari-hari.',
          atp: 'Menghubungkan karakter jujur, mandiri, dan tanggung jawab dengan keberhasilan kerja sama tim.',
          pemantik: [
            'Apa yang terjadi jika dalam satu kelompok belajar hanya satu orang yang bekerja?',
            'Mengapa kejujuran (integritas) menjadi syarat utama agar orang lain percaya bekerja sama dengan kita?',
          ],
          pengertian:
            'Nilai karakter kerja sama meliputi integritas (jujur dan dapat dipercaya), etos kerja (tekun dan bertanggung jawab), serta kemandirian dalam menuntaskan bagian tugas masing-masing demi sukses bersama.',
          contoh: [
            'Menyelesaikan bagian tugas kelompok tepat waktu tanpa menunggu ditegur ketua.',
            'Mengakui kesalahan bila lupa mengerjakan tugas dan segera memperbaikinya.',
            'Pengelolaan koperasi sekolah secara transparan dan jujur.',
          ],
          penerapan:
            'Membangun kebiasaan disiplin pribadi—termasuk mandiri mengerjakan ujian tanpa bantuan pihak lain—agar kelak menjadi anggota masyarakat yang dapat dipercaya.',
          penjelasan: [
            {
              subjudul: '1. Tiga Pilar Karakter Utama',
              paragraf:
                'Dalam gerakan penguatan karakter bangsa dikenal tiga nilai utama yang saling terkait: integritas (kesesuaian ucapan dan perbuatan), etos kerja (kerja keras, disiplin, inovatif), dan gotong royong (solidaritas dan tolong-menolong).',
            },
            {
              subjudul: '2. Peran Pelajar dalam Bidang Ekonomi & Sosial',
              paragraf:
                'Siswa dapat berlatih kerja sama ekonomi melalui koperasi siswa atau bazar kelas, misalnya menjual olahan pangan lokal khas Sidoarjo dengan pembukuan jujur.',
            },
          ],
          tabel: {
            judul: 'Nilai Karakter Utama dalam Kerja Sama',
            headers: ['Nilai Karakter', 'Ciri Utama', 'Contoh di Sekolah'],
            rows: [
              ['Integritas', 'Jujur, konsisten, anti curang', 'Tidak menyontek dan menjaga amanah kas kelas'],
              ['Etos Kerja', 'Disiplin, tekun, tepat waktu', 'Mengumpulkan tugas sebelum tenggat'],
              ['Gotong Royong', 'Peduli, rela berbagi, kompak', 'Menjenguk teman sakit dan kerja bakti'],
              ['Kemandirian', 'Tidak bergantung pada orang lain', 'Menyiapkan perlengkapan belajar sendiri'],
            ],
          },
          hafalkan: [
            'Integritas adalah keselarasan antara pikiran, perkataan, dan perbuatan yang jujur.',
            'Etos kerja adalah semangat bekerja keras, tekun, dan pantang menyerah.',
            'Tiga pilar Revolusi Mental: integritas, etos kerja, dan gotong royong.',
            'Koperasi adalah badan usaha yang berasaskan kekeluargaan (Pasal 33 ayat 1 UUD 1945).',
            'Kerja tim berhasil bila setiap anggota bertanggung jawab pada tugasnya.',
            'Kepercayaan dibangun melalui kejujuran dan komitmen yang konsisten.',
          ],
          kosakata: [
            { istilah: 'Integritas', arti: 'Kejujuran dan keteguhan memegang prinsip moral', contohKalimat: 'Pelajar berintegritas menolak segala bentuk kecurangan.' },
            { istilah: 'Etos Kerja', arti: 'Semangat dan sikap disiplin dalam menyelesaikan pekerjaan', contohKalimat: 'Etos kerja tinggi menghasilkan prestasi maksimal.' },
            { istilah: 'Koperasi', arti: 'Usaha bersama yang berasaskan kekeluargaan', contohKalimat: 'Koperasi sekolah menyediakan alat tulis bagi siswa.' },
            { istilah: 'Transparan', arti: 'Terbuka dan dapat diperiksa kebenarannya', contohKalimat: 'Laporan uang kas kelas dicatat secara transparan.' },
            { istilah: 'Solidaritas', arti: 'Rasa senasib sepenanggungan dan saling mendukung', contohKalimat: 'Solidaritas kelas terlihat saat membantu korban banjir.' },
          ],
          tahukahKamu:
            'Bapak Koperasi Indonesia adalah Drs. Mohammad Hatta, Wakil Presiden pertama Republik Indonesia.',
          rangkuman: [
            'Integritas, etos kerja, dan gotong royong saling menguatkan.',
            'Kejujuran adalah modal utama agar dipercaya dalam tim.',
            'Koperasi merupakan bentuk kerja sama ekonomi berasaskan kekeluargaan.',
          ],
          gambarCaption: 'Skema tiga pilar karakter: Integritas, Etos Kerja, dan Gotong Royong.',
          gambarPrompt: 'Tiga blok warna seimbang membentuk jembatan kuat di atas latar putih bersih',
          diagramType: 'pancasila',
          corePilgan: [
            {
              soal: 'Bendahara kelas selalu mencatat pemasukan dan pengeluaran uang kas dengan jujur serta terbuka. Sikap ini mencerminkan nilai ....',
              benar: 'Integritas',
              salah: ['Individualisme', 'Etnosentrisme', 'Apatis'],
              pembahasan: 'Integritas berarti jujur, dapat dipercaya, dan konsisten dalam tindakan.',
              level: 'mudah',
            },
            {
              soal: 'Badan usaha di Indonesia yang sesuai dengan asas kekeluargaan pada Pasal 33 ayat (1) UUD 1945 adalah ....',
              benar: 'Koperasi',
              salah: ['Monopoli swasta', 'Pasar gelap', 'Arisan berantai'],
              pembahasan: 'Pasal 33 ayat (1) UUD 1945 menegaskan perekonomian disusun sebagai usaha bersama berdasar asas kekeluargaan, yaitu koperasi.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
