import type { MapelData } from '../../types/curriculum';
import { buildSubBab } from '../questionBuilder';
import { GENERATED_IMAGES } from '../../config/appConfig';

const BUKU = {
  bukuJudul: 'Ilmu Pengetahuan Sosial untuk SMP Kelas VII',
  bukuPenulis: 'M. Nursa’ban, Supardi, Mohammad Rizky Satria, dkk.',
  bukuTahun: 2021,
};

export const IPS_DATA: MapelData = {
  id: 'ips',
  nama: 'Ilmu Pengetahuan Sosial (IPS)',
  singkatan: 'IPS',
  accentHex: '#d97706',
  blockTone: 'amber',
  deskripsi:
    'Tema 3 (Potensi Ekonomi Lingkungan: SDA, sejarah ekonomi & Candi Pari) dan Tema 4 (Pemberdayaan Masyarakat: keragaman budaya, literasi keuangan, komunitas).',
  bukuUtama: `${BUKU.bukuJudul} (Kemendikbudristek, ${BUKU.bukuTahun})`,
  kurikulum: 'Kurikulum Merdeka Fase D · Semester Genap',
  verifikasi: true,
  babs: [
    {
      id: 'ips-tema-3a',
      no: 3,
      label: 'Tema 3A',
      judul: 'Potensi Sumber Daya Alam & Pelestariannya',
      ringkas: 'Potensi hutan, tambang, dan kemaritiman Indonesia serta penyebab dan solusi kerusakan SDA.',
      iconKey: 'mountain',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'ips-3a-1',
          mapelId: 'ips',
          mapelNama: 'IPS',
          babNo: 3,
          babLabel: 'Tema 3A',
          babJudul: 'Potensi Sumber Daya Alam & Pelestariannya',
          subBabNo: 1,
          subBabJudul: 'Potensi SDA Hutan, Tambang, dan Kemaritiman',
          ...BUKU,
          halamanBuku: 'hlm. 129–144',
          cp: 'Menganalisis potensi sumber daya alam Indonesia serta pemanfaatannya secara berkelanjutan.',
          atp: 'Mengelompokkan SDA dapat diperbarui dan tidak dapat diperbarui serta mengidentifikasi potensi kemaritiman Sidoarjo.',
          pemantik: [
            'Mengapa Kabupaten Sidoarjo terkenal sebagai penghasil bandeng, udang, dan kupang?',
            'Apa perbedaan sumber daya alam yang dapat diperbarui dan tidak dapat diperbarui?',
          ],
          pengertian:
            'Sumber Daya Alam (SDA) adalah segala sesuatu yang berasal dari alam yang dapat dimanfaatkan manusia untuk memenuhi kebutuhan hidupnya, mencakup SDA hutan, tambang, dan kemaritiman.',
          contoh: [
            'SDA dapat diperbarui: ikan bandeng tambak Sidoarjo, udang, padi, hutan mangrove, energi surya.',
            'SDA tidak dapat diperbarui: minyak bumi, gas alam, batu bara, emas, nikel.',
            'Fungsi hutan: hutan produksi, hutan lindung, dan hutan konservasi.',
          ],
          penerapan:
            'Menghemat bahan bakar dan listrik, mendukung produk perikanan lestari, serta menjaga kelestarian mangrove pesisir.',
          penjelasan: [
            {
              subjudul: '1. Tiga Kelompok Besar Potensi SDA Indonesia',
              paragraf:
                'Indonesia kaya akan sumber daya hutan (kayu, rotan, penyimpan air), sumber daya tambang (Golongan A strategis, B vital, C industri), serta sumber daya kemaritiman (perikanan, energi kelautan, wisata bahari).',
            },
            {
              subjudul: '2. Pelestarian Lingkungan Berkelanjutan',
              paragraf:
                'Pertumbuhan penduduk meningkatkan kebutuhan SDA. Eksploitasi berlebihan menimbulkan pencemaran air, tanah, dan udara. Pemanfaatan harus menerapkan prinsip 3R (Reduce, Reuse, Recycle).',
            },
          ],
          tabel: {
            judul: 'Klasifikasi Sumber Daya Alam Indonesia',
            headers: ['Jenis SDA', 'Sifat Pemulihan', 'Contoh'],
            rows: [
              ['Hutan & Pertanian', 'Dapat diperbarui', 'Padi, jati, tebu, hutan mangrove'],
              ['Kemaritiman', 'Dapat diperbarui (jika dijaga)', 'Bandeng, udang, rumput laut, garam'],
              ['Tambang Gol. A (Strategis)', 'Tidak dapat diperbarui', 'Minyak bumi, gas alam, batu bara'],
              ['Tambang Gol. B (Vital)', 'Tidak dapat diperbarui', 'Emas, perak, besi, tembaga'],
              ['Tambang Gol. C (Industri)', 'Tidak dapat diperbarui', 'Pasir, batu kapur, tanah liat'],
            ],
          },
          hafalkan: [
            'Hutan Indonesia dibagi menjadi: hutan produksi, hutan lindung, dan hutan konservasi.',
            'Tambang Golongan A (strategis): minyak bumi, gas alam, batu bara.',
            'Tambang Golongan B (vital): emas, perak, besi, tembaga, bauksit.',
            'Tambang Golongan C (industri): pasir, batu gamping/kapur, marmer.',
            'Tiga potensi kemaritiman: perikanan, energi kelautan, dan wisata bahari.',
            'Pemanfaatan SDA berkelanjutan menggunakan prinsip 3R: Reduce, Reuse, Recycle.',
          ],
          kosakata: [
            { istilah: 'Hutan Lindung', arti: 'Hutan yang menjaga tata air, mencegah banjir dan erosi', contohKalimat: 'Hutan lindung tidak boleh ditebang sembarangan.' },
            { istilah: 'Kemaritiman', arti: 'Segala potensi ekonomi yang berkaitan dengan laut dan pesisir', contohKalimat: 'Tambak bandeng Sidoarjo bagian dari ekonomi kemaritiman.' },
            { istilah: 'Delta', arti: 'Endapan tanah subur di muara percabangan sungai', contohKalimat: 'Sidoarjo dijuluki Kota Delta karena diapit Sungai Brantas dan Porong.' },
            { istilah: 'Eksploitasi', arti: 'Pemanfaatan sumber daya secara besar-besaran', contohKalimat: 'Eksploitasi tambang berlebihan merusak lingkungan.' },
            { istilah: 'Berkelanjutan', arti: 'Memenuhi kebutuhan kini tanpa merusak hak generasi mendatang', contohKalimat: 'Pembangunan berkelanjutan menjaga keseimbangan alam.' },
          ],
          tahukahKamu:
            'Sidoarjo mendapat julukan "Kota Delta" karena wilayahnya terbentuk di antara dua cabang besar Sungai Brantas, yaitu Kali Mas dan Kali Porong.',
          rangkuman: [
            'Potensi SDA Indonesia meliputi hutan, tambang, dan kemaritiman.',
            'Barang tambang tidak dapat diperbarui sehingga harus dipakai hemat.',
            'Sidoarjo unggul dalam potensi perikanan tambak payau dan industri pangan.',
          ],
          gambarFile: GENERATED_IMAGES.ipaEkosistem,
          gambarCaption: 'Ilustrasi potensi perikanan tambak dan mangrove di wilayah pesisir (Ilustrasi AI).',
          gambarPrompt: 'Ekosistem tambak pesisir dan pohon mangrove',
          corePilgan: [
            {
              soal: 'Minyak bumi, gas alam, dan batu bara termasuk bahan galian golongan ....',
              benar: 'Golongan A (strategis)',
              salah: ['Golongan B (vital)', 'Golongan C (industri)', 'SDA dapat diperbarui'],
              pembahasan: 'Minyak bumi, gas alam, dan batu bara sangat penting bagi pertahanan dan perekonomian negara (Golongan A).',
              level: 'sedang',
            },
            {
              soal: 'Alasan Kabupaten Sidoarjo dijuluki sebagai "Kota Delta" adalah ....',
              benar: 'Terletak di antara percabangan Kali Mas dan Kali Porong (Sungai Brantas)',
              salah: ['Berada di puncak pegunungan tinggi', 'Seluruh wilayahnya berupa padang pasir', 'Tidak memiliki aliran sungai sama sekali'],
              pembahasan: 'Wilayah Sidoarjo adalah dataran rendah delta subur yang diapit Kali Mas di utara dan Kali Porong di selatan.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'ips-3a-2',
          mapelId: 'ips',
          mapelNama: 'IPS',
          babNo: 3,
          babLabel: 'Tema 3A',
          babJudul: 'Potensi Sumber Daya Alam & Pelestariannya',
          subBabNo: 2,
          subBabJudul: 'Kegiatan Ekonomi, Permintaan, Penawaran, dan Pasar',
          ...BUKU,
          halamanBuku: 'hlm. 158–178',
          cp: 'Memahami kegiatan produksi, distribusi, konsumsi, serta terbentuknya harga pasar.',
          atp: 'Menjelaskan peran pelaku ekonomi serta hukum permintaan dan penawaran dengan contoh pasar lokal.',
          pemantik: [
            'Saat menjelang Lebaran, mengapa harga beberapa bahan pokok di Pasar Porong cenderung naik?',
            'Siapa saja yang berperan dari ikan bandeng di tambak sampai tersaji di meja makanmu?',
          ],
          pengertian:
            'Kegiatan ekonomi terdiri atas produksi (menghasilkan/menambah nilai guna barang), distribusi (menyalurkan barang), dan konsumsi (menggunakan barang/jasa). Harga terbentuk dari pertemuan permintaan dan penawaran di pasar.',
          contoh: [
            'Produksi: perajin Tanggulangin membuat tas kulit; UMKM Sidoarjo mengolah kerupuk udang & petis.',
            'Distribusi: agen dan kurir mengirim kerupuk udang ke toko oleh-oleh dan luar kota.',
            'Konsumsi: siswa membeli alat tulis di koperasi sekolah dan makan siang bersama keluarga.',
          ],
          penerapan:
            'Berperilaku sebagai konsumen cerdas dengan memprioritaskan kebutuhan daripada keinginan dan bangga membeli produk UMKM lokal.',
          penjelasan: [
            {
              subjudul: '1. Hukum Permintaan dan Penawaran',
              paragraf:
                'Hukum Permintaan: jika harga naik, jumlah barang yang diminta turun (berbanding terbalik). Hukum Penawaran: jika harga naik, jumlah barang yang ditawarkan produsen naik (berbanding lurus), ceteris paribus.',
            },
            {
              subjudul: '2. Pasar Tradisional dan Pasar Modern/Daring',
              paragraf:
                'Pasar kini tidak harus berupa tempat fisik seperti Pasar Baru Porong, tetapi juga dapat berupa pasar abstrak/daring (marketplace online) tempat pembeli dan penjual bertransaksi.',
            },
          ],
          tabel: {
            judul: 'Tiga Kegiatan Pokok Ekonomi',
            headers: ['Kegiatan', 'Pelaku', 'Contoh di Sidoarjo'],
            rows: [
              ['Produksi', 'Produsen', 'Perajin tas Tanggulangin & pembuat kerupuk udang'],
              ['Distribusi', 'Distributor / Pedagang', 'Angkutan sayur & pedagang Pasar Baru Porong'],
              ['Konsumsi', 'Konsumen', 'Keluarga membeli ikan bandeng dan beras'],
              ['Harga Keseimbangan', 'Pembeli & Penjual', 'Harga sepakat hasil tawar-menawar di pasar'],
            ],
          },
          hafalkan: [
            'Tiga kegiatan ekonomi: Produksi (membuat), Distribusi (menyalurkan), Konsumsi (memakai).',
            'Empat faktor produksi: Alam, Tenaga Kerja, Modal, dan Kewirausahaan.',
            'Hukum Permintaan: harga naik → permintaan turun; harga turun → permintaan naik.',
            'Hukum Penawaran: harga naik → penawaran naik; harga turun → penawaran turun.',
            'Harga pasar (ekuilibrium) terbentuk saat jumlah permintaan sama dengan jumlah penawaran.',
            'Status sosial dan peran sosial mendorong terjadinya interaksi di masyarakat.',
          ],
          kosakata: [
            { istilah: 'Produksi', arti: 'Kegiatan menciptakan atau menambah nilai guna barang/jasa', contohKalimat: 'Pengolahan udang menjadi petis adalah produksi.' },
            { istilah: 'Distribusi', arti: 'Kegiatan menyalurkan barang dari produsen ke konsumen', contohKalimat: 'Kurir berperan penting dalam distribusi barang.' },
            { istilah: 'Konsumsi', arti: 'Kegiatan menghabiskan atau mengurangi nilai guna barang', contohKalimat: 'Memakai seragam sekolah termasuk konsumsi.' },
            { istilah: 'Ceteris Paribus', arti: 'Asumsi faktor-faktor lain dianggap tetap/tidak berubah', contohKalimat: 'Hukum permintaan berlaku dengan syarat ceteris paribus.' },
            { istilah: 'UMKM', arti: 'Usaha Mikro, Kecil, dan Menengah', contohKalimat: 'Sidoarjo terkenal sebagai salah satu sentra UMKM Jawa Timur.' },
          ],
          tahukahKamu:
            'Sentra kerajinan kulit Tanggulangin di Kabupaten Sidoarjo telah berkembang sejak tahun 1939 dan menjadi ikon ekonomi kreatif daerah.',
          rangkuman: [
            'Produksi, distribusi, dan konsumsi saling bergantung.',
            'Hukum permintaan berbanding terbalik dengan harga; penawaran berbanding lurus.',
            'Pasar mempertemukan permintaan dan penawaran hingga tercapai harga sepakat.',
          ],
          gambarCaption: 'Ilustrasi kerajinan kulit, kerupuk udang, dan perdagangan lokal Sidoarjo.',
          gambarPrompt: 'Pasar tradisional bersih dengan hasil perikanan dan kerajinan tas kulit',
          corePilgan: [
            {
              soal: 'Pengolahan ikan bandeng segar menjadi bandeng presto dan otak-otak bandeng termasuk kegiatan ekonomi ....',
              benar: 'Produksi (menambah nilai guna)',
              salah: ['Konsumsi', 'Retribusi', 'Importasi'],
              pembahasan: 'Mengolah bahan mentah menjadi produk bernilai jual lebih tinggi adalah kegiatan produksi.',
              level: 'mudah',
            },
            {
              soal: 'Bunyi hukum permintaan yang benar (ceteris paribus) adalah ....',
              benar: 'Jika harga naik, jumlah barang yang diminta turun',
              salah: ['Jika harga naik, jumlah barang yang diminta ikut naik', 'Harga tidak pernah memengaruhi jumlah permintaan', 'Jika harga turun, permintaan menjadi nol'],
              pembahasan: 'Hubungan harga dengan jumlah barang yang diminta bersifat negatif (berbanding terbalik).',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'ips-tema-3b',
      no: 3,
      label: 'Tema 3B',
      judul: 'Aktivitas Masa Hindu-Buddha dan Islam di Nusantara',
      ringkas: 'Kerajaan Hindu-Buddha (termasuk Majapahit & Candi Pari di Porong) serta perkembangan kerajaan Islam.',
      iconKey: 'landmark',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'ips-3b-1',
          mapelId: 'ips',
          mapelNama: 'IPS',
          babNo: 3,
          babLabel: 'Tema 3B',
          babJudul: 'Aktivitas Masa Hindu-Buddha dan Islam di Nusantara',
          subBabNo: 1,
          subBabJudul: 'Kerajaan Hindu-Buddha & Peninggalan Candi Pari Porong',
          ...BUKU,
          halamanBuku: 'hlm. 145–152',
          cp: 'Memahami aktivitas ekonomi dan warisan budaya masa kerajaan Hindu-Buddha di Indonesia.',
          atp: 'Menyebutkan kerajaan Hindu-Buddha utama serta peninggalan Majapahit termasuk Candi Pari di Porong.',
          pemantik: [
            'Pernahkah kamu berkunjung ke Candi Pari atau Candi Sumur di Kecamatan Porong? Dari kerajaan manakah candi bata merah itu berasal?',
            'Mengapa banyak kerajaan kuno di Jawa Timur berdiri di dekat Sungai Brantas?',
          ],
          pengertian:
            'Masa Hindu-Buddha di Nusantara (abad ke-4 hingga ke-15 M) ditandai oleh tumbuhnya kerajaan agraris dan maritim yang berkembang pesat lewat jalur perdagangan laut, meninggalkan warisan candi, prasasti, dan karya sastra.',
          contoh: [
            'Candi Pari di Desa Candipari, Kecamatan Porong (angka tahun 1293 Saka / 1371 M) peninggalan Kerajaan Majapahit masa Raja Hayam Wuruk.',
            'Kerajaan Kutai (tertua, Kalimantan Timur), Sriwijaya (maritim, Sumatra), dan Majapahit (Jawa Timur).',
            'Peninggalan sastra: Kitab Sutasoma (Mpu Tantular) dan Negarakertagama (Mpu Prapanca).',
          ],
          penerapan:
            'Ikut melestarikan situs cagar budaya lokal dengan tidak mencoret-coret atau membuang sampah saat berwisata ke Candi Pari.',
          penjelasan: [
            {
              subjudul: '1. Teori Masuknya Hindu-Buddha',
              paragraf:
                'Dikenal empat teori utama: Teori Brahmana (kaum pendeta), Ksatria (prajurit/bangsawan), Waisya (pedagang), dan Arus Balik (pelajar Nusantara yang belajar langsung ke India lalu kembali).',
            },
            {
              subjudul: '2. Kejayaan Majapahit dan Jejak di Porong',
              paragraf:
                'Sungai Brantas menjadi urat nadi transportasi dan irigasi Majapahit. Candi Pari di Porong dibangun dari batu bata merah dengan gaya unik perpaduan Majapahit dan pengaruh Champa.',
            },
          ],
          tabel: {
            judul: 'Kerajaan Hindu-Buddha Penting di Indonesia',
            headers: ['Kerajaan', 'Lokasi & Corak', 'Raja Terkenal / Peninggalan'],
            rows: [
              ['Kutai', 'Kalimantan Timur (Hindu)', 'Raja Mulawarman; Prasasti Yupa'],
              ['Tarumanegara', 'Jawa Barat (Hindu)', 'Raja Purnawarman; Prasasti Ciaruteun'],
              ['Sriwijaya', 'Sumatra Selatan (Buddha)', 'Balaputradewa; pusat maritim & belajar'],
              ['Singhasari', 'Malang, Jatim (Hindu-Buddha)', 'Ken Arok, Kertanegara; Candi Singosari'],
              ['Majapahit', 'Mojokerto, Jatim (Hindu-Buddha)', 'Hayam Wuruk & Gajah Mada; Candi Pari Porong'],
            ],
          },
          hafalkan: [
            'Kerajaan Hindu tertua di Indonesia adalah Kutai (Prasasti Yupa, Kalimantan Timur).',
            'Sriwijaya adalah kerajaan Buddha maritim besar dengan raja terkenal Balaputradewa.',
            'Majapahit mencapai puncak kejayaan pada masa Raja Hayam Wuruk dan Patih Gajah Mada.',
            'Sumpah Palapa diucapkan Gajah Mada untuk menyatukan Nusantara.',
            'Candi Pari di Porong, Sidoarjo (1371 M) adalah peninggalan Majapahit berbahan bata merah.',
            'Empat teori masuknya Hindu-Buddha: Brahmana, Ksatria, Waisya, dan Arus Balik.',
          ],
          kosakata: [
            { istilah: 'Prasasti', arti: 'Piagam atau tulisan bersejarah yang dipahatkan pada batu/logam', contohKalimat: 'Prasasti Yupa menjadi bukti Kerajaan Kutai.' },
            { istilah: 'Cagar Budaya', arti: 'Warisan budaya bersifat kebendaan yang dilindungi negara', contohKalimat: 'Candi Pari adalah cagar budaya di Porong.' },
            { istilah: 'Agraris', arti: 'Perekonomian yang bertumpu pada sektor pertanian', contohKalimat: 'Majapahit kuat di bidang agraris dan maritim.' },
            { istilah: 'Sumpah Palapa', arti: 'Ikrar Patih Gajah Mada untuk menyatukan Nusantara', contohKalimat: 'Sumpah Palapa dicatat dalam Kitab Pararaton.' },
            { istilah: 'Akulturasi', arti: 'Perpaduan dua budaya tanpa menghilangkan ciri asli', contohKalimat: 'Arsitektur candi di Jawa merupakan hasil akulturasi.' },
          ],
          tahukahKamu:
            'Tidak jauh dari Candi Pari di Kecamatan Porong terdapat Candi Sumur yang juga dibangun dari bata merah pada masa yang sama di era Majapahit.',
          rangkuman: [
            'Perdagangan laut mendorong tumbuhnya kerajaan Hindu-Buddha di Nusantara.',
            'Majapahit meninggalkan warisan besar di Jawa Timur termasuk Candi Pari di Porong.',
            'Pelajar wajib menghargai dan menjaga kelestarian cagar budaya daerah.',
          ],
          gambarFile: GENERATED_IMAGES.ipsPorong,
          gambarCaption: 'Ilustrasi candi bata merah terinspirasi Candi Pari Porong, aliran sungai, kerupuk udang, dan kerajinan tas kulit Sidoarjo (Ilustrasi dibuat dengan AI — Gemini Nano Banana).',
          gambarPrompt: 'Candi bata merah khas Jawa Timur dengan sungai dan kerajinan tradisional',
          corePilgan: [
            {
              soal: 'Candi Pari yang terletak di Kecamatan Porong, Kabupaten Sidoarjo merupakan peninggalan Kerajaan ....',
              benar: 'Majapahit (masa Raja Hayam Wuruk)',
              salah: ['Kutai', 'Sriwijaya', 'Tarumanegara'],
              pembahasan: 'Candi Pari berangka tahun 1293 Saka (1371 M) dibangun pada masa pemerintahan Raja Hayam Wuruk dari Majapahit.',
              level: 'mudah',
            },
            {
              soal: 'Kerajaan Hindu tertua di Indonesia yang meninggalkan Prasasti Yupa adalah ....',
              benar: 'Kerajaan Kutai',
              salah: ['Kerajaan Majapahit', 'Kerajaan Mataram Kuno', 'Kerajaan Bali'],
              pembahasan: 'Kerajaan Kutai di tepi Sungai Mahakam (abad ke-4/5 M) merupakan kerajaan Hindu tertua di Indonesia.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'ips-3b-2',
          mapelId: 'ips',
          mapelNama: 'IPS',
          babNo: 3,
          babLabel: 'Tema 3B',
          babJudul: 'Aktivitas Masa Hindu-Buddha dan Islam di Nusantara',
          subBabNo: 2,
          subBabJudul: 'Masuknya Islam dan Kerajaan-Kerajaan Islam Nusantara',
          ...BUKU,
          halamanBuku: 'hlm. 153–157',
          cp: 'Menjelaskan jalur penyebaran Islam secara damai serta kerajaan Islam di Indonesia.',
          atp: 'Mengidentifikasi saluran penyebaran Islam dan peran Wali Songo di Jawa Timur.',
          pemantik: [
            'Mengapa agama Islam dapat diterima secara damai oleh masyarakat Nusantara?',
            'Siapa saja tokoh Wali Songo yang berdakwah di wilayah Jawa Timur?',
          ],
          pengertian:
            'Perkembangan Islam di Nusantara berlangsung secara damai sejak abad ke-7 hingga ke-13 M melalui jalur perdagangan, perkawinan, pendidikan (pesantren), kesenian, dan dakwah para ulama (Wali Songo).',
          contoh: [
            'Kerajaan Samudra Pasai (Aceh) sebagai kesultanan Islam awal di Nusantara.',
            'Kesultanan Demak sebagai kerajaan Islam pertama di Pulau Jawa.',
            'Tokoh Wali Songo di Jawa Timur: Sunan Gresik, Sunan Ampel (Surabaya), Sunan Giri, Sunan Bonang, Sunan Drajat.',
          ],
          penerapan:
            'Meneladani cara dakwah dan komunikasi yang santun, damai, serta menghargai tradisi budaya lokal.',
          penjelasan: [
            {
              subjudul: '1. Saluran Penyebaran Islam',
              paragraf:
                'Islam tersebar melalui enam saluran utama: perdagangan maritim, perkawinan, pendidikan (pondok pesantren), tasawuf, dakwah langsung, dan kesenian (wayang, gamelan, tembang macapat).',
            },
            {
              subjudul: '2. Peninggalan Budaya Islam',
              paragraf:
                'Masjid beratap tumpang (akulturasi budaya lokal, seperti Masjid Agung Demak), kaligrafi, hikayat, babad, pesantren, dan tradisi Grebeg/Sekaten.',
            },
          ],
          tabel: {
            judul: 'Kerajaan Islam Utama di Indonesia',
            headers: ['Kesultanan', 'Wilayah', 'Tokoh / Peninggalan Terkenal'],
            rows: [
              ['Samudra Pasai', 'Aceh', 'Sultan Malik as-Saleh; pelabuhan dagang'],
              ['Aceh Darussalam', 'Aceh', 'Sultan Iskandar Muda; Masjid Baiturrahman'],
              ['Demak', 'Jawa Tengah', 'Raden Patah; Masjid Agung Demak'],
              ['Mataram Islam', 'Yogyakarta & Jateng', 'Sultan Agung; penanggalan Jawa'],
              ['Gowa-Tallo', 'Sulawesi Selatan', 'Sultan Hasanuddin (Ayam Jantan dari Timur)'],
            ],
          },
          hafalkan: [
            'Islam masuk ke Nusantara secara damai tanpa peperangan penaklukan.',
            'Enam saluran islamisasi: perdagangan, perkawinan, pendidikan (pesantren), seni budaya, tasawuf, dakwah.',
            'Samudra Pasai (Aceh) adalah kerajaan Islam pertama di Indonesia (Sultan Malik as-Saleh).',
            'Demak adalah kerajaan Islam pertama di Pulau Jawa (didirikan Raden Patah).',
            'Lima dari sembilan Wali Songo berada di Jawa Timur (Gresik, Ampel, Giri, Bonang, Drajat).',
            'Sultan Hasanuddin dari Gowa-Tallo dijuluki "Ayam Jantan dari Timur".',
          ],
          kosakata: [
            { istilah: 'Kesultanan', arti: 'Kerajaan bercorak Islam yang dipimpin oleh sultan', contohKalimat: 'Kesultanan Demak berkembang pesat di pesisir utara.' },
            { istilah: 'Wali Songo', arti: 'Sembilan ulama penyebar Islam di Pulau Jawa', contohKalimat: 'Wali Songo berdakwah menggunakan pendekatan budaya.' },
            { istilah: 'Pesantren', arti: 'Lembaga pendidikan Islam tradisional di Indonesia', contohKalimat: 'Sidoarjo memiliki banyak pondok pesantren bersejarah.' },
            { istilah: 'Babad', arti: 'Karya sastra sejarah bercorak lokal Jawa', contohKalimat: 'Babad Tanah Jawi memuat kisah kerajaan di Jawa.' },
            { istilah: 'Kaligrafi', arti: 'Seni menulis indah huruf Arab', contohKalimat: 'Kaligrafi menghiasi dinding masjid bersejarah.' },
          ],
          tahukahKamu:
            'Dari sembilan Wali Songo, lima di antaranya dimakamkan di Provinsi Jawa Timur (Gresik, Surabaya, Tuban, dan Lamongan).',
          rangkuman: [
            'Islam masuk dan berkembang di Nusantara dengan damai dan santun.',
            'Saluran utama antara lain perdagangan, pesantren, dan seni budaya.',
            'Masjid beratap tumpang menunjukkan akulturasi Islam dengan budaya lokal.',
          ],
          gambarCaption: 'Ilustrasi masjid beratap tumpang sebagai bukti akulturasi budaya Nusantara.',
          gambarPrompt: 'Masjid tradisional Jawa beratap limas tumpang tiga dengan halaman hijau tenang',
          corePilgan: [
            {
              soal: 'Kerajaan Islam pertama di Pulau Jawa yang didirikan oleh Raden Patah adalah ....',
              benar: 'Kesultanan Demak',
              salah: ['Kesultanan Samudra Pasai', 'Kesultanan Ternate', 'Kesultanan Banten'],
              pembahasan: 'Demak merupakan kerajaan Islam pertama di Pulau Jawa yang berdiri sekitar akhir abad ke-15 M.',
              level: 'mudah',
            },
            {
              soal: 'Atap Masjid Agung Demak yang berbentuk limas bersusun tiga merupakan bukti terjadinya ....',
              benar: 'Akulturasi budaya Islam dengan arsitektur lokal Nusantara',
              salah: ['Penolakan terhadap budaya daerah', 'Pengaruh bangunan modern Eropa', 'Isolasi dari perdagangan laut'],
              pembahasan: 'Atap tumpang (meru) dipadukan dengan fungsi masjid menjadi contoh nyata akulturasi damai.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'ips-tema-4a',
      no: 4,
      label: 'Tema 4A',
      judul: 'Keragaman Sosial Budaya di Masyarakat',
      ringkas: 'Pengaruh geografis terhadap budaya, pelestarian budaya daerah, dan tokoh pahlawan lokal/nasional.',
      iconKey: 'palette',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'ips-4a-1',
          mapelId: 'ips',
          mapelNama: 'IPS',
          babNo: 4,
          babLabel: 'Tema 4A',
          babJudul: 'Keragaman Sosial Budaya di Masyarakat',
          subBabNo: 1,
          subBabJudul: 'Pengaruh Geografis & Pelestarian Budaya Lokal',
          ...BUKU,
          halamanBuku: 'hlm. 199–214',
          cp: 'Menganalisis pengaruh faktor geografis terhadap keragaman sosial budaya masyarakat Indonesia.',
          atp: 'Menjelaskan keterkaitan bentuk muka bumi dengan mata pencaharian, makanan khas, dan budaya daerah.',
          pemantik: [
            'Mengapa makanan khas Sidoarjo banyak berbahan ikan bandeng, udang, dan kupang?',
            'Bagaimana cara generasi muda melestarikan budaya daerah di era media sosial?',
          ],
          pengertian:
            'Keragaman sosial budaya adalah variasi adat istiadat, bahasa, mata pencaharian, pakaian, rumah adat, dan kuliner yang sangat dipengaruhi oleh kondisi geografis, iklim, dan sejarah suatu wilayah.',
          contoh: [
            'Wilayah pesisir/delta Sidoarjo: tambak bandeng, lontong kupang, petis udang, tradisi Nyadran (sedekah laut) Kupang.',
            'Wilayah pegunungan (Malang/Batu): pertanian sayur, apel, pakaian lebih tebal.',
            'Rumah adat panggung di Kalimantan/Sulawesi menyesuaikan lingkungan sungai dan hutan.',
          ],
          penerapan:
            'Bangga memperkenalkan kuliner, batik, dan kesenian lokal Sidoarjo melalui konten positif di sekolah maupun media digital.',
          penjelasan: [
            {
              subjudul: '1. Tiga Faktor Geografis Utama',
              paragraf:
                'Isolasi geografis (negara kepulauan), perbedaan iklim & curah hujan, serta letak strategis di persimpangan jalur perdagangan internasional membentuk kekayaan budaya Indonesia.',
            },
            {
              subjudul: '2. Tujuh Unsur Kebudayaan (Koentjaraningrat)',
              paragraf:
                'Bahasa, sistem pengetahuan, organisasi sosial, sistem teknologi, sistem mata pencaharian, sistem religi, dan kesenian.',
            },
          ],
          tabel: {
            judul: 'Keterkaitan Kondisi Alam dan Kehidupan Masyarakat',
            headers: ['Bentang Alam', 'Mata Pencaharian Utama', 'Contoh Wilayah'],
            rows: [
              ['Pesisir & Delta', 'Nelayan, petambak, pengolah hasil laut', 'Sidoarjo, Gresik, Lamongan'],
              ['Dataran Rendah', 'Pertanian padi, perdagangan, industri', 'Porong, Mojokerto, Jombang'],
              ['Dataran Tinggi', 'Perkebunan teh, kopi, sayur, buah', 'Batu, Pujon, Trawas'],
              ['Kawasan Hutan', 'Kehutanan lestari, hasil hutan non-kayu', 'Kalimantan, Sumatra, Papua'],
            ],
          },
          hafalkan: [
            'Faktor geografis penyebab keragaman: isolasi kepulauan, iklim, dan letak strategis.',
            'Sidoarjo termasuk dataran rendah & delta sehingga cocok untuk tambak, sawah, dan industri.',
            'Kuliner khas Sidoarjo: lontong kupang, bandeng asap, kerupuk udang, ote-ote Porong, petis.',
            'Tradisi lokal Sidoarjo antara lain Nyadran di Balongdowo dan Lelang Bandeng.',
            'Pelestarian budaya dapat dilakukan lewat mempelajari, memakai, dan mempromosikannya.',
            'Koentjaraningrat merumuskan 7 unsur kebudayaan universal.',
          ],
          kosakata: [
            { istilah: 'Isolasi Geografis', arti: 'Terpisahnya wilayah oleh laut atau gunung sehingga budaya berkembang khas', contohKalimat: 'Isolasi geografis melahirkan ratusan bahasa daerah.' },
            { istilah: 'Kearifan Lokal', arti: 'Nilai atau tradisi bijak masyarakat setempat menjaga alam dan harmoni', contohKalimat: 'Gotong royong dan Subak adalah kearifan lokal.' },
            { istilah: 'Nyadran', arti: 'Tradisi syukur masyarakat pesisir Sidoarjo atas hasil laut/kupang', contohKalimat: 'Warga Balongdowo menggelar tradisi Nyadran setiap tahun.' },
            { istilah: 'Globalisasi', arti: 'Proses mendunianya arus informasi, budaya, dan ekonomi', contohKalimat: 'Kita harus menyaring budaya asing di era globalisasi.' },
            { istilah: 'Kuliner', arti: 'Seni dan tradisi pengolahan masakan khas suatu daerah', contohKalimat: 'Ote-ote Porong termasuk kuliner legendaris Sidoarjo.' },
          ],
          tahukahKamu:
            'Kecamatan Porong terkenal dengan kuliner khas "ote-ote Porong" yang berisi tiram dan rumput laut, menjadi contoh akulturasi kuliner Tionghoa dan Jawa di Sidoarjo.',
          rangkuman: [
            'Kondisi geografis membentuk mata pencaharian, makanan, dan adat istiadat.',
            'Sidoarjo dan Porong memiliki kuliner dan tradisi pesisir yang kaya.',
            'Pelajar berperan melestarikan kearifan lokal di tengah globalisasi.',
          ],
          gambarFile: GENERATED_IMAGES.ipsPorong,
          gambarCaption: 'Ilustrasi warisan sejarah dan kuliner lokal khas Porong & Sidoarjo (Ilustrasi AI).',
          gambarPrompt: 'Kuliner tradisional dan budaya lokal Sidoarjo',
          corePilgan: [
            {
              soal: 'Masyarakat dataran tinggi Batu/Malang umumnya bekerja di kebun apel dan sayur, sedangkan masyarakat pesisir Sidoarjo banyak menjadi petambak bandeng. Hal ini menunjukkan pengaruh ....',
              benar: 'Kondisi geografis (bentang alam) terhadap mata pencaharian',
              salah: ['Perbedaan mata uang daerah', 'Jumlah penduduk perkotaan', 'Perbedaan bahasa resmi negara'],
              pembahasan: 'Bentang alam dan iklim secara langsung menentukan jenis sumber daya dan pekerjaan warga.',
              level: 'mudah',
            },
            {
              soal: 'Berikut ini yang merupakan pasangan tradisi/budaya dan kuliner khas Kabupaten Sidoarjo adalah ....',
              benar: 'Tari Banjar Kemuning & lontong kupang',
              salah: ['Tari Piring & pempek', 'Tari Kecak & papeda', 'Angklung & coto makassar'],
              pembahasan: 'Tari Banjar Kemuning, Batik Jetis, lontong kupang, dan bandeng asap adalah ikon khas Sidoarjo.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'ips-4a-2',
          mapelId: 'ips',
          mapelNama: 'IPS',
          babNo: 4,
          babLabel: 'Tema 4A',
          babJudul: 'Keragaman Sosial Budaya di Masyarakat',
          subBabNo: 2,
          subBabJudul: 'Permasalahan Sosial Budaya & Keteladanan Tokoh',
          ...BUKU,
          halamanBuku: 'hlm. 215–227',
          cp: 'Mengidentifikasi permasalahan sosial budaya serta meneladani tokoh pejuang daerah dan nasional.',
          atp: 'Menjelaskan solusi kenakalan remaja, kesenjangan, dan pelestarian lingkungan dari keteladanan pahlawan.',
          pemantik: [
            'Apa bahaya eksploitasi lingkungan dan kenakalan remaja seperti perundungan bagi masa depan pelajar?',
            'Siapa tokoh pahlawan perempuan Nusantara yang gigih memperjuangkan pendidikan dan kemerdekaan?',
          ],
          pengertian:
            'Permasalahan sosial budaya adalah kondisi ketidaksesuaian antara nilai/harapan masyarakat dengan kenyataan, seperti kesenjangan sosial, pencemaran lingkungan, lunturnya budaya lokal, dan kenakalan remaja.',
          contoh: [
            'Masalah sosial: kemiskinan, sampah sungai, kenakalan remaja (bullying, tawuran, kecanduan gawai).',
            'Tokoh perempuan teladan: R.A. Kartini (pendidikan), Cut Nyak Dien (Aceh), Ratu Kalinyamat (Jepara), Laksamana Malahayati.',
            'Solusi di sekolah: gerakan anti-bullying, literasi digital, dan ekstrakurikuler positif.',
          ],
          penerapan:
            'Mengatur waktu layar gawai secara sehat, berani melapor ke guru jika melihat perundungan, dan memilih pergaulan yang mendukung cita-cita.',
          penjelasan: [
            {
              subjudul: '1. Meneladani Semangat Pejuang',
              paragraf:
                'Pada buku IPS kelas VII diangkat tokoh-tokoh lokal yang gagah berani seperti Ratu Kalinyamat, Keumalahayati (laksamana laut perempuan pertama), Sultan Nuku (Tidore), dan Pangeran Diponegoro.',
            },
            {
              subjudul: '2. Mencegah Masalah Sosial di Usia Remaja',
              paragraf:
                'Kesenjangan sosial dan lemahnya pengendalian diri dapat memicu perilaku menyimpang. Keluarga, sekolah, dan komunitas teman sebaya berperan penting membentuk karakter positif.',
            },
          ],
          tabel: {
            judul: 'Contoh Masalah Sosial Budaya dan Solusinya',
            headers: ['Permasalahan', 'Penyebab Utama', 'Upaya Penanganan'],
            rows: [
              ['Kesenjangan Sosial', 'Akses pendidikan & ekonomi belum merata', 'Beasiswa, pelatihan UMKM, koperasi'],
              ['Kenakalan Remaja', 'Salah pergaulan & kurang pengawasan', 'Kegiatan positif, bimbingan orang tua/guru'],
              ['Pencemaran Sungai', 'Membuang sampah & limbah sembarangan', 'Bank sampah, 3R, sanksi tegas'],
              ['Lunturnya Budaya', 'Kurang minat generasi muda', 'Pentas seni sekolah & konten edukasi'],
            ],
          },
          hafalkan: [
            'Masalah sosial budaya utama: eksploitasi alam, kesenjangan sosial, kenakalan remaja, dan ketidakadilan gender.',
            'Laksamana Malahayati (Aceh) memimpin armada laut Inong Balee melawan penjajah.',
            'Ratu Kalinyamat adalah pemimpin perempuan tangguh dari Jepara.',
            'Sultan Nuku (Tidore) berjuang menjaga kedaulatan Maluku.',
            'Perundungan (bullying) baik fisik, verbal, maupun siber harus dicegah bersama.',
            'Pendidikan adalah jalan paling kuat untuk mengurangi kesenjangan sosial.',
          ],
          kosakata: [
            { istilah: 'Kesenjangan Sosial', arti: 'Perbedaan mencolok dalam kesejahteraan ekonomi masyarakat', contohKalimat: 'Pelatihan keterampilan membantu menekan kesenjangan sosial.' },
            { istilah: 'Perundungan', arti: 'Tindakan menyakiti atau mengejek orang lain secara berulang (bullying)', contohKalimat: 'Sekolah menerapkan aturan bebas perundungan.' },
            { istilah: 'Eksploitasi', arti: 'Pemanfaatan berlebihan yang merugikan alam atau manusia', contohKalimat: 'Eksploitasi hutan memicu banjir bandang.' },
            { istilah: 'Emansipasi', arti: 'Persamaan hak di berbagai bidang kehidupan masyarakat', contohKalimat: 'R.A. Kartini memperjuangkan emansipasi pendidikan.' },
            { istilah: 'Bank Sampah', arti: 'Wadah warga menabung sampah terpilah bernilai ekonomis', contohKalimat: 'Bank sampah mengurangi timbunan plastik di desa.' },
          ],
          tahukahKamu:
            'Laksamana Keumalahayati dari Kesultanan Aceh diakui sebagai Pahlawan Nasional Indonesia pada tahun 2017 dan tercatat sebagai salah satu laksamana laut perempuan pertama di dunia.',
          rangkuman: [
            'Masalah sosial budaya perlu diatasi lewat pendidikan, hukum, dan kepedulian bersama.',
            'Pahlawan Nusantara memberi teladan keberanian, keadilan, dan cinta tanah air.',
            'Siswa kelas 7 dapat berkontribusi dengan menolak bullying dan menjaga lingkungan.',
          ],
          gambarCaption: 'Ilustrasi bank sampah dan kerja sama siswa menjaga lingkungan bersih.',
          gambarPrompt: 'Tiga tempat sampah terpilah warna hijau kuning merah di halaman sekolah rapi',
          corePilgan: [
            {
              soal: 'Tokoh pahlawan perempuan dari Aceh yang memimpin pasukan laut Inong Balee adalah ....',
              benar: 'Laksamana Malahayati (Keumalahayati)',
              salah: ['Ratu Kalinyamat', 'Dewi Sartika', 'Martha Christina Tiahahu'],
              pembahasan: 'Keumalahayati adalah panglima armada laut perempuan Kesultanan Aceh.',
              level: 'sedang',
            },
            {
              soal: 'Langkah paling efektif bagi pelajar untuk mencegah kenakalan remaja adalah ....',
              benar: 'Memilih pergaulan sehat, aktif di ekstrakurikuler, dan terbuka pada orang tua/guru',
              salah: ['Mengikuti semua tren viral tanpa berpikir', 'Menghindari semua aturan sekolah', 'Bermain gawai sampai tengah malam setiap hari'],
              pembahasan: 'Kegiatan positif dan lingkungan pertemanan yang sehat melindungi remaja dari perilaku menyimpang.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'ips-tema-4b',
      no: 4,
      label: 'Tema 4B',
      judul: 'Pemberdayaan Masyarakat & Literasi Keuangan',
      ringkas: 'Uang, pendapatan, tabungan, investasi, pengelolaan keuangan pribadi, dan peran komunitas.',
      iconKey: 'wallet',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'ips-4b-1',
          mapelId: 'ips',
          mapelNama: 'IPS',
          babNo: 4,
          babLabel: 'Tema 4B',
          babJudul: 'Pemberdayaan Masyarakat & Literasi Keuangan',
          subBabNo: 1,
          subBabJudul: 'Uang, Pendapatan, Tabungan, dan Investasi',
          ...BUKU,
          halamanBuku: 'hlm. 228–242',
          cp: 'Memahami konsep dasar literasi keuangan: uang, pendapatan, tabungan, dan investasi.',
          atp: 'Menyusun rencana anggaran uang saku sederhana dengan membedakan kebutuhan dan keinginan.',
          pemantik: [
            'Jika kamu mendapat uang saku Rp15.000 per hari, bagaimana caramu membaginya untuk jajan, sedekah, dan tabungan?',
            'Apa perbedaan menabung di celengan dengan berinvestasi?',
          ],
          pengertian:
            'Literasi keuangan adalah pengetahuan dan keterampilan mengelola uang secara bijak—mulai dari merencanakan pendapatan, mengatur pengeluaran, menabung untuk dana darurat, hingga memahami investasi aman.',
          contoh: [
            'Menyisihkan minimal 20% uang saku di awal (bukan sisa jajan) ke tabungan SimPel (Simpanan Pelajar).',
            'Fungsi asli uang: alat tukar dan satuan hitung.',
            'Pembayaran nontunai modern: QRIS, kartu debit, transfer bank.',
          ],
          penerapan:
            'Membiasakan mencatat pemasukan dan pengeluaran harian, menghindari sifat konsumtif, serta waspada terhadap penipuan pinjaman/investasi ilegal.',
          penjelasan: [
            {
              subjudul: '1. Jenis dan Fungsi Uang',
              paragraf:
                'Uang kartal berupa uang kertas dan logam yang diedarkan Bank Indonesia. Uang giral berupa cek, bilyet giro, dan saldo rekening. Fungsi asli uang: alat tukar & satuan hitung; fungsi turunan: alat pembayaran, penyimpan nilai, dan pemindah kekayaan.',
            },
            {
              subjudul: '2. Menabung vs Investasi',
              paragraf:
                'Tabungan menyimpan uang agar aman dan mudah diambil sewaktu-waktu (risiko rendah). Investasi menanamkan modal (emas, reksa dana, usaha, properti) agar nilainya bertumbuh dalam jangka panjang (ada risiko).',
            },
          ],
          tabel: {
            judul: 'Perbedaan Tabungan dan Investasi',
            headers: ['Aspek', 'Tabungan', 'Investasi'],
            rows: [
              ['Tujuan', 'Keamanan & dana darurat jangka pendek', 'Menumbuhkan nilai kekayaan jangka panjang'],
              ['Tingkat Risiko', 'Sangat rendah / aman', 'Beragam (rendah hingga tinggi)'],
              ['Akses Penarikan', 'Cepat dan mudah diambil (likuid)', 'Umumnya disimpan jangka menengah/panjang'],
              ['Contoh', 'Tabungan SimPel bank, celengan', 'Emas/logam mulia, saham, reksa dana, usaha'],
            ],
          },
          hafalkan: [
            'Dua fungsi asli uang: (1) alat tukar, dan (2) satuan hitung.',
            'Uang kartal = uang kertas & logam (sah untuk semua transaksi); uang giral = cek & giro.',
            'Bank Indonesia (BI) adalah bank sentral pencetak/pengedar Rupiah; OJK mengawasi lembaga keuangan.',
            'Prinsip mengelola uang saku: dahulukan kebutuhan, sisihkan tabungan di awal, hindari boros.',
            'Tabungan untuk keamanan jangka pendek; investasi untuk pertumbuhan jangka panjang.',
            'Waspadai investasi bodong yang menjanjikan untung sangat besar tanpa risiko.',
          ],
          kosakata: [
            { istilah: 'Literasi Keuangan', arti: 'Kecakapan memahami dan mengelola uang dengan bijak', contohKalimat: 'Literasi keuangan perlu dilatih sejak SMP.' },
            { istilah: 'Uang Kartal', arti: 'Uang kertas dan logam yang beredar resmi di masyarakat', contohKalimat: 'Bank Indonesia menerbitkan uang kartal Rupiah.' },
            { istilah: 'Konsumtif', arti: 'Perilaku membeli barang berlebihan di luar kebutuhan', contohKalimat: 'Hindari gaya hidup konsumtif agar bisa menabung.' },
            { istilah: 'Inflasi', arti: 'Kenaikan harga barang secara umum dan terus-menerus', contohKalimat: 'Inflasi membuat nilai daya beli uang perlahan turun.' },
            { istilah: 'Anggaran', arti: 'Rencana pemasukan dan pengeluaran dalam periode tertentu', contohKalimat: 'Rina menyusun anggaran uang saku mingguan.' },
          ],
          tahukahKamu:
            'Sebelum mengenal uang, manusia melakukan barter (tukar-menukar barang langsung), misalnya menukar sekeranjang ikan dengan beras.',
          rangkuman: [
            'Uang berfungsi asli sebagai alat tukar dan satuan hitung.',
            'Sisihkan tabungan di awal sebelum membelanjakan uang saku.',
            'Cek legalitas OJK untuk menghindari penipuan keuangan digital.',
          ],
          gambarCaption: 'Ilustrasi pengelolaan uang saku: kebutuhan, tabungan, dan berbagi.',
          gambarPrompt: 'Tiga toples kaca berlabel simbol koin, buku, dan hati di atas meja kayu rapi tanpa teks',
          corePilgan: [
            {
              soal: 'Dua fungsi ASLI uang dalam perekonomian adalah sebagai ....',
              benar: 'Alat tukar dan satuan hitung',
              salah: ['Alat pamer dan alat hadiah', 'Alat penimbun dan alat pajak', 'Alat hadiah dan pinjaman'],
              pembahasan: 'Fungsi asli uang adalah sebagai alat tukar (medium of exchange) dan alat satuan hitung (unit of account).',
              level: 'mudah',
            },
            {
              soal: 'Lembaga negara yang bertugas mengawasi bank, asuransi, dan melindungi masyarakat dari investasi ilegal di Indonesia adalah ....',
              benar: 'Otoritas Jasa Keuangan (OJK)',
              salah: ['Kementerian Pertanian', 'BMKG', 'BPOM'],
              pembahasan: 'OJK bertugas mengatur dan mengawasi seluruh sektor jasa keuangan di Indonesia.',
              level: 'sedang',
            },
          ],
        }),
        buildSubBab({
          id: 'ips-4b-2',
          mapelId: 'ips',
          mapelNama: 'IPS',
          babNo: 4,
          babLabel: 'Tema 4B',
          babJudul: 'Pemberdayaan Masyarakat & Literasi Keuangan',
          subBabNo: 2,
          subBabJudul: 'Pengelolaan Keuangan & Peran Komunitas',
          ...BUKU,
          halamanBuku: 'hlm. 243–254',
          cp: 'Menganalisis langkah pemberdayaan masyarakat dan peran komunitas lokal.',
          atp: 'Menjelaskan peran komunitas sosial/UMKM dalam meningkatkan kemandirian dan kesejahteraan warga.',
          pemantik: [
            'Komunitas positif apa saja yang ada di sekolahmu atau di Kecamatan Porong?',
            'Mengapa memberi pelatihan keterampilan lebih memberdayakan daripada hanya memberi bantuan sesaat?',
          ],
          pengertian:
            'Pemberdayaan masyarakat adalah upaya meningkatkan kemampuan, keterampilan, dan kemandirian warga atau komunitas agar mampu mengatasi masalah dan meningkatkan kesejahteraannya sendiri.',
          contoh: [
            'Koperasi & paguyuban perajin tas kulit Tanggulangin memasarkan produk bersama.',
            'Karang Taruna desa mengadakan kerja bakti, lomba 17 Agustus, dan bank sampah.',
            'Komunitas OSIS, PMR, Pramuka, dan klub literasi di SMP.',
          ],
          penerapan:
            'Berpartisipasi aktif di organisasi sekolah untuk melatih kepemimpinan, empati sosial, dan pengelolaan kas kegiatan secara akuntabel.',
          penjelasan: [
            {
              subjudul: '1. Empat Langkah Pengelolaan Keuangan',
              paragraf:
                '(1) Menyusun tujuan keuangan (misal membeli kamus/sepeda), (2) Menyusun rencana pendapatan & pengeluaran, (3) Memilih prioritas kebutuhan, (4) Melakukan evaluasi rutin.',
            },
            {
              subjudul: '2. Peran Komunitas dalam Pembangunan',
              paragraf:
                'Komunitas lingkungan, pendidikan, dan ekonomi (seperti UMKM Sidoarjo) mempercepat penyebaran inovasi, saling berbagi modal pengetahuan, dan memperkuat solidaritas sosial.',
            },
          ],
          tabel: {
            judul: 'Contoh Komunitas dan Perannya',
            headers: ['Jenis Komunitas', 'Contoh Nyata', 'Manfaat bagi Masyarakat'],
            rows: [
              ['Komunitas Pemuda', 'Karang Taruna, OSIS, Pramuka', 'Melatih kepemimpinan & kegiatan sosial'],
              ['Komunitas Lingkungan', 'Bank Sampah, Relawan Sungai/Mangrove', 'Menjaga kebersihan sungai & pesisir'],
              ['Komunitas Ekonomi', 'Koperasi & Paguyuban UMKM Sidoarjo', 'Meningkatkan pemasaran & pendapatan warga'],
              ['Komunitas Literasi', 'Taman Bacaan Masyarakat (TBM)', 'Meningkatkan minat baca anak-anak'],
            ],
          },
          hafalkan: [
            'Tujuan pemberdayaan masyarakat adalah menciptakan kemandirian, bukan ketergantungan.',
            'Prinsip pemberdayaan: memberi "kail" (keterampilan), bukan sekadar "ikan" (bantuan habis pakai).',
            'Langkah mengelola keuangan: tetapkan tujuan → buat anggaran → laksanakan disiplin → evaluasi.',
            'Komunitas adalah kelompok orang yang memiliki kesamaan minat, tujuan, atau wilayah.',
            'Karang Taruna dan Bank Sampah adalah contoh komunitas pemberdayaan di tingkat desa.',
            'Kewirausahaan sosial memadukan usaha ekonomi dengan solusi masalah lingkungan/sosial.',
          ],
          kosakata: [
            { istilah: 'Pemberdayaan', arti: 'Proses memampukan masyarakat agar mandiri dan sejahtera', contohKalimat: 'Pelatihan kemasan produk termasuk pemberdayaan UMKM.' },
            { istilah: 'Komunitas', arti: 'Kelompok sosial dengan kepentingan atau tujuan bersama', contohKalimat: 'Komunitas pencinta mangrove menanam bibit tiap bulan.' },
            { istilah: 'Skala Prioritas', arti: 'Urutan kebutuhan dari yang paling mendesak hingga bisa ditunda', contohKalimat: 'Membeli buku sekolah menempati puncak skala prioritas.' },
            { istilah: 'Kemandirian', arti: 'Kemampuan berdiri sendiri tanpa terus bergantung pada bantuan', contohKalimat: 'Koperasi mendorong kemandirian ekonomi warga.' },
            { istilah: 'Akuntabel', arti: 'Dapat dipertanggungjawabkan secara jelas dan jujur', contohKalimat: 'Laporan keuangan OSIS harus akuntabel.' },
          ],
          tahukahKamu:
            'Pepatah terkenal tentang pemberdayaan berbunyi: "Beri seseorang ikan, ia kenyang sehari; ajari ia memancing, ia kenyang seumur hidup."',
          rangkuman: [
            'Pemberdayaan fokus membangun keterampilan dan kemandirian warga.',
            'Skala prioritas mencegah pemborosan uang pribadi maupun organisasi.',
            'Komunitas sekolah dan desa berperan besar dalam kemajuan sosial.',
          ],
          gambarCaption: 'Ilustrasi anggota komunitas pemuda berdiskusi merancang program sosial.',
          gambarPrompt: 'Kelompok remaja Indonesia berdiskusi mengelilingi papan rencana proyek komunitas',
          corePilgan: [
            {
              soal: 'Manakah kegiatan berikut yang paling tepat menggambarkan konsep pemberdayaan masyarakat?',
              benar: 'Memberikan pelatihan pemasaran digital dan pengemasan kepada UMKM kerupuk di Porong',
              salah: ['Membagikan makanan ringan satu kali saja', 'Melarang warga berjualan di pasar', 'Menutup taman bacaan desa'],
              pembahasan: 'Pelatihan keterampilan membuat warga mandiri dan mampu meningkatkan pendapatan dalam jangka panjang.',
              level: 'sedang',
            },
            {
              soal: 'Andi memiliki uang Rp50.000. Ia butuh buku tulis (Rp20.000), pulpen (Rp10.000), dan ingin membeli mainan viral (Rp45.000). Berdasarkan skala prioritas, keputusan terbaik Andi adalah ....',
              benar: 'Membeli buku tulis dan pulpen terlebih dahulu, lalu menabung sisa Rp20.000',
              salah: ['Membeli mainan viral lalu meminjam buku teman', 'Menghabiskan seluruh uang untuk jajan', 'Berutang Rp25.000 agar bisa beli semuanya'],
              pembahasan: 'Kebutuhan belajar (buku & pulpen) lebih mendesak daripada keinginan (mainan). Sisa uang ditabung.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
