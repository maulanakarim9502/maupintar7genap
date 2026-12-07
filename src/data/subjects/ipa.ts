import type { MapelData } from '../../types/curriculum';
import { buildSubBab } from '../questionBuilder';
import { GENERATED_IMAGES } from '../../config/appConfig';

const BUKU = {
  bukuJudul: 'Ilmu Pengetahuan Alam untuk SMP Kelas VII',
  bukuPenulis: 'Victoriani Inabuy, Cece Sutia, Okky Fajar Tri Maryana, dkk.',
  bukuTahun: 2021,
};

export const IPA_DATA: MapelData = {
  id: 'ipa',
  nama: 'Ilmu Pengetahuan Alam (IPA)',
  singkatan: 'IPA',
  accentHex: '#0d9488',
  blockTone: 'teal',
  deskripsi:
    'Klasifikasi makhluk hidup, ekologi & keanekaragaman hayati Indonesia (ekosistem tambak & mangrove Sidoarjo), serta Bumi dan Tata Surya.',
  bukuUtama: `${BUKU.bukuJudul} (Kemendikbudristek, ${BUKU.bukuTahun})`,
  kurikulum: 'Kurikulum Merdeka Fase D · Semester Genap',
  verifikasi: true,
  babs: [
    {
      id: 'ipa-bab-5',
      no: 5,
      label: 'Bab 5',
      judul: 'Klasifikasi Makhluk Hidup',
      ringkas: 'Ciri-ciri makhluk hidup, kunci determinasi & dikotomi, urutan takson, serta 5 kingdom makhluk hidup.',
      iconKey: 'leaf',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'ipa-5-1',
          mapelId: 'ipa',
          mapelNama: 'IPA',
          babNo: 5,
          babLabel: 'Bab 5',
          babJudul: 'Klasifikasi Makhluk Hidup',
          subBabNo: 1,
          subBabJudul: 'Ciri-Ciri Makhluk Hidup dan Kunci Klasifikasi',
          ...BUKU,
          halamanBuku: 'hlm. 131–145',
          cp: 'Mengklasifikasikan makhluk hidup dan benda berdasarkan karakteristik yang diamati.',
          atp: 'Membedakan makhluk hidup dan benda tak hidup serta menggunakan kunci dikotomi dan tata nama binomial.',
          pemantik: [
            'Mobil dapat bergerak dan mengeluarkan asap, mengapa mobil tidak disebut makhluk hidup?',
            'Bagaimana ilmuwan mengelompokkan ikan bandeng, udang windu, dan pohon bakau di Sidoarjo?',
          ],
          pengertian:
            'Klasifikasi makhluk hidup adalah pengelompokan makhluk hidup secara sistematis berdasarkan persamaan dan perbedaan ciri fisik, cara hidup, dan kekerabatannya agar mudah dipelajari.',
          contoh: [
            'Daun putri malu mengatup saat disentuh (peka terhadap rangsang / iritabilitas).',
            'Ikan bandeng bernapas dengan insang, sedangkan lumba-lumba dengan paru-paru.',
            'Nama ilmiah padi adalah Oryza sativa dan ikan bandeng Chanos chanos.',
          ],
          penerapan:
            'Memudahkan pengenalan jenis tanaman obat, ikan budidaya, dan hewan dilindungi di sekitar kita.',
          penjelasan: [
            {
              subjudul: '1. Delapan Ciri Makhluk Hidup',
              paragraf:
                'Makhluk hidup memiliki ciri: bergerak, tumbuh dan berkembang, peka terhadap rangsang (iritabilitas), mengambil dan menggunakan energi (nutrisi), bernapas (respirasi), menghasilkan zat sisa (ekskresi), berkembang biak (reproduksi), serta tersusun dari sel.',
            },
            {
              subjudul: '2. Tata Nama Ganda (Binomial Nomenklatur)',
              paragraf:
                'Diperkenalkan Carolus Linnaeus (Bapak Taksonomi). Terdiri dari dua kata Latin: kata pertama Genus (diawali huruf kapital), kata kedua spesies (huruf kecil), ditulis miring atau digarisbawahi terpisah.',
            },
          ],
          tabel: {
            judul: 'Urutan Tingkatan Takson (Tertinggi ke Terendah)',
            headers: ['Tingkat Takson', 'Hewan (Contoh)', 'Tumbuhan (Contoh)'],
            rows: [
              ['Kingdom (Kerajaan)', 'Animalia', 'Plantae'],
              ['Filum / Divisi', 'Chordata (Filum)', 'Magnoliophyta (Divisi)'],
              ['Kelas (Classis)', 'Mammalia / Actinopterygii', 'Liliopsida'],
              ['Ordo → Famili', 'Gonorynchiformes → Chanidae', 'Poales → Poaceae'],
              ['Genus → Spesies', 'Chanos chanos (Bandeng)', 'Oryza sativa (Padi)'],
            ],
          },
          hafalkan: [
            'Ciri makhluk hidup: bernapas, nutrisi, bergerak, tumbuh-berkembang, reproduksi, iritabilitas, ekskresi, adaptasi/sel.',
            'Carolus Linnaeus adalah Bapak Taksonomi pencetus Binomial Nomenklatur.',
            'Urutan takson hewan: Kingdom → Filum → Kelas → Ordo → Famili → Genus → Spesies.',
            'Pada tumbuhan, istilah Filum diganti menjadi Divisi.',
            'Semakin rendah tingkat takson (mendekati spesies), semakin banyak persamaan cirinya.',
            'Kunci dikotomi mengelompokkan makhluk hidup dengan dua pilihan ciri berlawanan di tiap langkah.',
          ],
          kosakata: [
            { istilah: 'Taksonomi', arti: 'Cabang biologi yang mempelajari klasifikasi makhluk hidup', contohKalimat: 'Carolus Linnaeus dikenal sebagai Bapak Taksonomi.' },
            { istilah: 'Iritabilitas', arti: 'Kemampuan makhluk hidup menanggapi rangsangan', contohKalimat: 'Putri malu menunjukkan iritabilitas saat disentuh.' },
            { istilah: 'Ekskresi', arti: 'Proses pengeluaran zat sisa metabolisme dari tubuh', contohKalimat: 'Berkeringat adalah salah satu contoh ekskresi.' },
            { istilah: 'Kunci Dikotomi', arti: 'Kunci klasifikasi berisi dua pernyataan berlawanan tiap tahap', contohKalimat: 'Siswa memakai kunci dikotomi untuk mengenali daun.' },
            { istilah: 'Binomial Nomenklatur', arti: 'Sistem penamaan ilmiah makhluk hidup dengan dua kata Latin', contohKalimat: 'Oryza sativa ditulis sesuai aturan binomial nomenklatur.' },
          ],
          tahukahKamu:
            'Nama ilmiah ikan bandeng khas Kabupaten Sidoarjo adalah Chanos chanos, yang mampu hidup di air laut maupun air payau tambak.',
          rangkuman: [
            'Makhluk hidup dibedakan dari benda mati oleh ciri respirasi, tumbuh, reproduksi, ekskresi, dan iritabilitas.',
            'Klasifikasi memakai urutan takson dari Kingdom hingga Spesies.',
            'Penulisan nama ilmiah mengikuti aturan Binomial Nomenklatur.',
          ],
          gambarCaption: 'Ilustrasi keanekaragaman makhluk hidup di perairan tambak dan mangrove Sidoarjo.',
          gambarPrompt: 'Ragam makhluk hidup pesisir: ikan bandeng, burung bangau, dan pohon mangrove',
          corePilgan: [
            {
              soal: 'Urutan tingkatan takson hewan dari yang paling tinggi (umum) ke paling rendah (khusus) adalah ....',
              benar: 'Kingdom – Filum – Kelas – Ordo – Famili – Genus – Spesies',
              salah: ['Kingdom – Kelas – Filum – Ordo – Famili – Spesies – Genus', 'Spesies – Genus – Famili – Ordo – Kelas – Filum – Kingdom', 'Kingdom – Divisi – Ordo – Kelas – Famili – Genus – Spesies'],
              pembahasan: 'Urutan baku takson hewan: Kingdom, Filum, Kelas, Ordo, Famili, Genus, Spesies.',
              level: 'mudah',
            },
            {
              soal: 'Penulisan nama ilmiah jagung yang benar menurut aturan Binomial Nomenklatur adalah ....',
              benar: 'Zea mays (dicetak miring)',
              salah: ['Zea Mays (dicetak miring)', 'zea mays (tegak)', 'ZEA MAYS'],
              pembahasan: 'Kata pertama (Genus) diawali huruf kapital, kata kedua (spesies) huruf kecil semua, dicetak miring.',
              level: 'sedang',
            },
          ],
        }),
        buildSubBab({
          id: 'ipa-5-2',
          mapelId: 'ipa',
          mapelNama: 'IPA',
          babNo: 5,
          babLabel: 'Bab 5',
          babJudul: 'Klasifikasi Makhluk Hidup',
          subBabNo: 2,
          subBabJudul: 'Sistem Klasifikasi Lima Kingdom (Whittaker)',
          ...BUKU,
          halamanBuku: 'hlm. 146–160',
          cp: 'Membedakan karakteristik lima kingdom: Monera, Protista, Fungi, Plantae, dan Animalia.',
          atp: 'Menyebutkan ciri dan contoh makhluk hidup dari masing-masing lima kingdom.',
          pemantik: [
            'Mengapa jamur tempe dan jamur tiram tidak dimasukkan ke dalam kelompok tumbuhan (Plantae)?',
            'Apakah semua bakteri itu berbahaya bagi manusia?',
          ],
          pengertian:
            'Sistem lima kingdom (R.H. Whittaker) mengelompokkan seluruh makhluk hidup ke dalam lima kerajaan besar: Monera, Protista, Fungi (jamur), Plantae (tumbuhan), dan Animalia (hewan).',
          contoh: [
            'Monera: bakteri Lactobacillus (pembuatan yogurt), Escherichia coli.',
            'Fungi: Rhizopus oryzae (ragi tempe), jamur tiram, ragi roti.',
            'Animalia: vertebrata (ikan bandeng, burung, sapi) dan avertebrata (udang, kepiting, siput).',
          ],
          penerapan:
            'Memahami peran mikroorganisme dalam fermentasi makanan (tempe, petis, yogurt) serta menjaga kebersihan dari bakteri penyebab penyakit.',
          penjelasan: [
            {
              subjudul: '1. Prokariotik vs Eukariotik',
              paragraf:
                'Monera adalah satu-satunya kingdom prokariotik (inti sel tidak memiliki membran inti). Empat kingdom lainnya (Protista, Fungi, Plantae, Animalia) bersifat eukariotik.',
            },
            {
              subjudul: '2. Plantae dan Animalia',
              paragraf:
                'Plantae berklorofil (autotrof) meliputi lumut, paku, dan tumbuhan berbiji. Animalia bersifat heterotrof dan terbagi menjadi avertebrata (tak bertulang belakang) serta vertebrata (bertulang belakang: Pisces, Amphibia, Reptilia, Aves, Mammalia).',
            },
          ],
          tabel: {
            judul: 'Ringkasan Klasifikasi Lima Kingdom (Whittaker)',
            headers: ['Kingdom', 'Ciri Utama Sel & Nutrisi', 'Contoh'],
            rows: [
              ['Monera', 'Prokariotik, bersel satu (uniseluler)', 'Bakteri, alga biru-hijau'],
              ['Protista', 'Eukariotik sederhana (mirip hewan/tumbuhan/jamur)', 'Amoeba, Paramecium, rumput laut'],
              ['Fungi', 'Eukariotik, tidak berklorofil, saprofit', 'Jamur tempe (Rhizopus), jamur tiram'],
              ['Plantae', 'Eukariotik, berklorofil, autotrof (fotosintesis)', 'Lumut, paku, padi, mangrove'],
              ['Animalia', 'Eukariotik, multiseluler, heterotrof, bergerak aktif', 'Bandeng, udang, burung, kucing'],
            ],
          },
          hafalkan: [
            'Lima kingdom Whittaker: Monera, Protista, Fungi, Plantae, dan Animalia.',
            'Hanya Kingdom Monera yang bersifat prokariotik (tanpa membran inti sel).',
            'Fungi (jamur) TIDAK termasuk tumbuhan karena tidak memiliki klorofil dan tidak berfotosintesis.',
            'Plantae terdiri atas tumbuhan lumut (Bryophyta), paku (Pteridophyta), dan biji (Spermatophyta).',
            'Lima kelas vertebrata: Pisces (ikan), Amphibia, Reptilia, Aves (burung), Mammalia.',
            'Udang, kepiting, serangga, dan cacing termasuk hewan avertebrata (tak bertulang belakang).',
          ],
          kosakata: [
            { istilah: 'Prokariotik', arti: 'Sel yang belum memiliki membran pelindung inti sel', contohKalimat: 'Bakteri tergolong organisme prokariotik.' },
            { istilah: 'Autotrof', arti: 'Makhluk hidup yang dapat membuat makanan sendiri (fotosintesis)', contohKalimat: 'Tumbuhan hijau bersifat autotrof.' },
            { istilah: 'Heterotrof', arti: 'Makhluk hidup yang mengambil makanan dari organisme lain', contohKalimat: 'Hewan dan jamur bersifat heterotrof.' },
            { istilah: 'Vertebrata', arti: 'Hewan yang memiliki ruas tulang belakang', contohKalimat: 'Ikan bandeng dan burung bangau adalah vertebrata.' },
            { istilah: 'Avertebrata', arti: 'Hewan yang tidak memiliki tulang belakang', contohKalimat: 'Udang windu Sidoarjo termasuk avertebrata.' },
          ],
          tahukahKamu:
            'Kelelawar mampu terbang seperti burung, tetapi termasuk kelas Mammalia karena melahirkan dan menyusui anaknya.',
          rangkuman: [
            'Whittaker membagi makhluk hidup menjadi Monera, Protista, Fungi, Plantae, Animalia.',
            'Jamur tidak berklorofil sehingga memperoleh makanan dengan menguraikan bahan organik.',
            'Hewan terbagi menjadi vertebrata dan avertebrata.',
          ],
          gambarCaption: 'Ilustrasi pengelompokan lima kingdom makhluk hidup.',
          gambarPrompt: 'Lima kotak ilustrasi mikroba, jamur, daun hijau, ikan, dan kupu-kupu di latar putih bersih',
          corePilgan: [
            {
              soal: 'Alasan utama jamur (Fungi) dipisahkan dari kelompok tumbuhan (Plantae) adalah ....',
              benar: 'Jamur tidak memiliki klorofil sehingga tidak dapat berfotosintesis',
              salah: ['Jamur bersifat prokariotik', 'Jamur dapat berjalan berpindah tempat', 'Jamur tidak memiliki dinding sel'],
              pembahasan: 'Tumbuhan berklorofil (autotrof), sedangkan jamur tidak memiliki klorofil (heterotrof).',
              level: 'sedang',
            },
            {
              soal: 'Hewan khas perairan Sidoarjo berikut yang termasuk kelompok AVERTEBRATA (tidak bertulang belakang) adalah ....',
              benar: 'Udang windu dan kupang',
              salah: ['Ikan bandeng dan mujair', 'Katak dan ikan lele', 'Burung kuntul dan belut'],
              pembahasan: 'Udang (Arthropoda) dan kupang (Mollusca) tidak memiliki tulang belakang.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'ipa-bab-6',
      no: 6,
      label: 'Bab 6',
      judul: 'Ekologi dan Keanekaragaman Hayati Indonesia',
      ringkas: 'Komponen biotik & abiotik, rantai makanan, simbiosis, garis Wallace-Weber, dan konservasi lingkungan.',
      iconKey: 'trees',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'ipa-6-1',
          mapelId: 'ipa',
          mapelNama: 'IPA',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Ekologi dan Keanekaragaman Hayati Indonesia',
          subBabNo: 1,
          subBabJudul: 'Komponen Ekosistem, Rantai Makanan, dan Simbiosis',
          ...BUKU,
          halamanBuku: 'hlm. 163–176',
          cp: 'Menganalisis interaksi antara makhluk hidup (biotik) dan lingkungannya (abiotik).',
          atp: 'Mengidentifikasi peran produsen, konsumen, dekomposer, serta jenis simbiosis pada ekosistem lokal Sidoarjo.',
          pemantik: [
            'Sebutkan makhluk hidup dan benda tak hidup yang ada di ekosistem tambak bandeng Sidoarjo!',
            'Apa yang terjadi jika populasi fitoplankton di tambak tiba-tiba habis?',
          ],
          pengertian:
            'Ekosistem adalah kesatuan interaksi timbal balik antara komponen biotik (makhluk hidup) dan komponen abiotik (benda tak hidup seperti air, tanah, udara, cahaya matahari, suhu, dan kadar garam).',
          contoh: [
            'Ekosistem tambak payau Sidoarjo: fitoplankton/lumut (produsen) → ikan bandeng (konsumen I) → burung bangau/manusia (konsumen II) → bakteri pengurai.',
            'Simbiosis mutualisme: kupu-kupu dan bunga; kerbau dan burung jalak.',
            'Simbiosis parasitisme: tali putri menempel di tanaman pagar; benalu di pohon mangga.',
          ],
          penerapan:
            'Menjaga keseimbangan ekosistem Sungai Porong dan tambak dengan tidak membuang limbah kimia atau sampah plastik ke perairan.',
          penjelasan: [
            {
              subjudul: '1. Aliran Energi dan Jaring-Jaring Makanan',
              paragraf:
                'Rantai makanan adalah proses makan dan dimakan satu arah. Kumpulan beberapa rantai makanan yang saling berhubungan disebut jaring-jaring makanan. Semakin kompleks jaring-jaring makanan, ekosistem semakin stabil.',
            },
            {
              subjudul: '2. Tiga Jenis Simbiosis',
              paragraf:
                'Mutualisme (keduanya untung), komensalisme (satu untung, satu tidak terpengaruh—seperti anggrek dan pohon inang), dan parasitisme (satu untung, satu dirugikan).',
            },
          ],
          tabel: {
            judul: 'Jenis Interaksi Antar Makhluk Hidup',
            headers: ['Jenis Interaksi', 'Pengaruh pada Kedua Pihak', 'Contoh Nyata'],
            rows: [
              ['Mutualisme', 'Saling menguntungkan (+ / +)', 'Lebah dan bunga; bakteri Rhizobium & kacang'],
              ['Komensalisme', 'Satu untung, satu netral (+ / 0)', 'Tanaman anggrek/paku di batang pohon mangga'],
              ['Parasitisme', 'Satu untung, satu dirugikan (+ / −)', 'Benalu di pohon; nyamuk dan manusia'],
              ['Predasi', 'Pemangsa dan mangsa', 'Burung bangau memangsa ikan kecil di tambak'],
              ['Kompetisi', 'Persaingan sumber daya sama', 'Rumput liar dan padi berebut unsur hara'],
            ],
          },
          hafalkan: [
            'Ekologi adalah ilmu yang mempelajari interaksi makhluk hidup dengan lingkungannya.',
            'Komponen biotik = makhluk hidup; komponen abiotik = air, udara, tanah, cahaya, suhu, pH.',
            'Urutan rantai makanan: Produsen → Konsumen I → Konsumen II → Konsumen III → Dekomposer.',
            'Urutan satuan ekosistem: Individu → Populasi → Komunitas → Ekosistem → Bioma → Biosfer.',
            'Tiga simbiosis: mutualisme (+/+), komensalisme (+/0), parasitisme (+/−).',
            'Dekomposer (pengurai) seperti bakteri dan jamur mengembalikan zat hara ke tanah.',
          ],
          kosakata: [
            { istilah: 'Biotik', arti: 'Komponen hidup dalam ekosistem', contohKalimat: 'Ikan, mangrove, dan bangau adalah komponen biotik.' },
            { istilah: 'Abiotik', arti: 'Komponen tak hidup (fisik/kimia) dalam ekosistem', contohKalimat: 'Kadar garam air payau adalah faktor abiotik.' },
            { istilah: 'Produsen', arti: 'Organisme penghasil makanan lewat fotosintesis', contohKalimat: 'Pohon bakau dan fitoplankton berperan sebagai produsen.' },
            { istilah: 'Dekomposer', arti: 'Pengurai sisa makhluk hidup yang telah mati', contohKalimat: 'Jamur dan bakteri bertindak sebagai dekomposer.' },
            { istilah: 'Populasi', arti: 'Sekumpulan individu sejenis di tempat dan waktu tertentu', contohKalimat: 'Seratus ekor ikan bandeng di satu tambak membentuk populasi.' },
          ],
          tahukahKamu:
            'Hutan mangrove di pesisir timur Sidoarjo berfungsi ganda: melindungi tambak dari abrasi ombak sekaligus menjadi tempat berlindung anak udang dan kepiting.',
          rangkuman: [
            'Ekosistem tersusun atas interaksi komponen biotik dan abiotik.',
            'Rantai makanan mengalirkan energi dari produsen ke konsumen lalu pengurai.',
            'Keseimbangan ekosistem sangat dipengaruhi oleh perilaku manusia.',
          ],
          gambarFile: GENERATED_IMAGES.ipaEkosistem,
          gambarCaption: 'Ilustrasi ekosistem tambak bandeng dan mangrove khas pesisir Sidoarjo (Ilustrasi dibuat dengan AI — Gemini Nano Banana).',
          gambarPrompt: 'Ekosistem tambak payau mangrove dengan ikan bandeng dan burung kuntul',
          corePilgan: [
            {
              soal: 'Pada ekosistem tambak Sidoarjo: Fitoplankton → Ikan bandeng → Burung kuntul. Peran ikan bandeng adalah sebagai ....',
              benar: 'Konsumen tingkat I',
              salah: ['Produsen', 'Konsumen tingkat II', 'Dekomposer'],
              pembahasan: 'Fitoplankton adalah produsen, sehingga ikan bandeng yang memakannya adalah konsumen tingkat I.',
              level: 'mudah',
            },
            {
              soal: 'Hubungan antara tanaman anggrek yang menempel pada batang pohon mangga (pohon mangga tidak dirugikan) disebut simbiosis ....',
              benar: 'Komensalisme',
              salah: ['Mutualisme', 'Parasitisme', 'Predasi'],
              pembahasan: 'Anggrek mendapat tempat terkena cahaya matahari (+), sedangkan pohon mangga tidak dirugikan (0).',
              level: 'mudah',
            },
            {
              soal: 'Di sawah sekitar Porong, jika populasi ular menurun drastis akibat perburuan, kemungkinan langsung yang terjadi pada populasi tikus dan padi adalah ....',
              benar: 'Populasi tikus meningkat, hasil panen padi menurun',
              salah: ['Populasi tikus menurun, hasil panen padi meningkat', 'Tikus dan padi sama-sama punah seketika', 'Tidak ada perubahan pada sawah'],
              pembahasan: 'Ular adalah predator tikus. Jika ular berkurang, tikus berkembang pesat dan memakan lebih banyak padi.',
              level: 'sulit',
            },
          ],
        }),
        buildSubBab({
          id: 'ipa-6-2',
          mapelId: 'ipa',
          mapelNama: 'IPA',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Ekologi dan Keanekaragaman Hayati Indonesia',
          subBabNo: 2,
          subBabJudul: 'Keanekaragaman Hayati Indonesia & Konservasi',
          ...BUKU,
          halamanBuku: 'hlm. 177–191',
          cp: 'Memahami persebaran flora-fauna Indonesia serta upaya pelestarian (konservasi) in-situ dan ex-situ.',
          atp: 'Membedakan fauna Asiatis, Peralihan, dan Australis serta contoh konservasi in-situ dan ex-situ.',
          pemantik: [
            'Mengapa kanguru dan burung cenderawasih hanya hidup alami di Indonesia bagian timur, sedangkan harimau di bagian barat?',
            'Apa bedanya melestarikan hewan di taman nasional dengan di kebun binatang?',
          ],
          pengertian:
            'Keanekaragaman hayati (biodiversitas) adalah kekayaan variasi makhluk hidup pada tingkat gen, jenis, dan ekosistem. Konservasi adalah upaya terencana melestarikan makhluk hidup agar tidak punah.',
          contoh: [
            'Fauna Asiatis (Barat): gajah, harimau sumatra, badak bercula satu, orangutan.',
            'Fauna Peralihan (Tengah): komodo, anoa, babirusa, maleo.',
            'Fauna Australis (Timur): cenderawasih, kasuari, kanguru pohon, kuskus.',
          ],
          penerapan:
            'Tidak memelihara satwa langka dilindungi, mendukung wisata edukasi mangrove Sidoarjo, dan mengurangi polusi plastik.',
          penjelasan: [
            {
              subjudul: '1. Garis Wallace dan Garis Weber',
              paragraf:
                'Garis Wallace memisahkan wilayah Asiatis (Sumatra, Jawa, Kalimantan, Bali) dengan Peralihan (Sulawesi, Nusa Tenggara, Maluku). Garis Weber memisahkan Peralihan dengan Australis (Papua dan sekitarnya).',
            },
            {
              subjudul: '2. Konservasi In-Situ dan Ex-Situ',
              paragraf:
                'In-situ berarti pelestarian di habitat aslinya (Taman Nasional Baluran, Bromo Tengger Semeru, Cagar Alam, Suaka Margasatwa). Ex-situ berarti pelestarian di luar habitat aslinya (Kebun Binatang Surabaya, Kebun Raya Purwodadi).',
            },
          ],
          tabel: {
            judul: 'Persebaran Fauna Indonesia & Metode Konservasi',
            headers: ['Zona / Metode', 'Wilayah / Lokasi', 'Contoh Satwa / Tempat'],
            rows: [
              ['Asiatis (Barat)', 'Sumatra, Jawa, Kalimantan, Bali', 'Orangutan, badak jawa, harimau'],
              ['Peralihan (Tengah)', 'Sulawesi, NTB, NTT, Maluku', 'Komodo, anoa, babirusa, tarsius'],
              ['Australis (Timur)', 'Papua & Kepulauan Aru', 'Cenderawasih, kasuari, kuskus'],
              ['Konservasi In-Situ', 'Di dalam habitat asli', 'Taman Nasional Komodo, TN Baluran'],
              ['Konservasi Ex-Situ', 'Di luar habitat asli', 'Kebun Raya Purwodadi, Kebun Binatang Surabaya'],
            ],
          },
          hafalkan: [
            'Indonesia termasuk negara megabiodiversitas (sangat kaya flora dan fauna).',
            'Garis Wallace memisahkan fauna Asiatis (barat) dan Peralihan (tengah).',
            'Garis Weber memisahkan fauna Peralihan (tengah) dan Australis (timur).',
            'Hewan endemik adalah hewan asli yang hanya hidup di wilayah tertentu (misal: komodo di NTT).',
            'Konservasi in-situ: pelestarian di habitat asli (taman nasional, cagar alam, suaka margasatwa).',
            'Konservasi ex-situ: pelestarian di luar habitat asli (kebun binatang, kebun raya, bank benih).',
          ],
          kosakata: [
            { istilah: 'Endemik', arti: 'Spesies asli yang hanya ditemukan di suatu daerah tertentu', contohKalimat: 'Komodo dan anoa adalah satwa endemik Indonesia.' },
            { istilah: 'In-Situ', arti: 'Pelestarian makhluk hidup di habitat aslinya', contohKalimat: 'Taman Nasional Baluran adalah contoh konservasi in-situ.' },
            { istilah: 'Ex-Situ', arti: 'Pelestarian makhluk hidup di luar habitat aslinya', contohKalimat: 'Kebun Raya Purwodadi di Pasuruan termasuk konservasi ex-situ.' },
            { istilah: 'Garis Wallace', arti: 'Garis khayal pemisah fauna barat dan tengah Indonesia', contohKalimat: 'Garis Wallace melewati Selat Lombok dan Selat Makassar.' },
            { istilah: 'Reforestasi', arti: 'Penanaman kembali hutan yang telah gundul', contohKalimat: 'Reforestasi membantu mencegah tanah longsor.' },
          ],
          tahukahKamu:
            'Kebun Raya Purwodadi di Kabupaten Pasuruan (sekitar 1 jam dari Porong) adalah contoh konservasi tumbuhan ex-situ iklim kering terbesar di Jawa Timur.',
          rangkuman: [
            'Persebaran fauna Indonesia terbagi tiga: Asiatis, Peralihan, dan Australis.',
            'Pelestarian in-situ dilakukan di habitat asli; ex-situ di luar habitat asli.',
            'Menjaga kebersihan dan tidak memburu satwa langka melindungi biodiversitas.',
          ],
          gambarCaption: 'Ilustrasi zona konservasi alam dan flora fauna Indonesia.',
          gambarPrompt: 'Kawasan hutan tropis hijau dengan pohon tinggi, sungai jernih, dan jalur pejalan kaki edukatif',
          corePilgan: [
            {
              soal: 'Pelestarian tumbuhan di Kebun Raya Purwodadi (Pasuruan) dan satwa di Kebun Binatang Surabaya termasuk contoh konservasi ....',
              benar: 'Ex-situ (di luar habitat asli)',
              salah: ['In-situ (di habitat asli)', 'Eksploitasi', 'Abrasi'],
              pembahasan: 'Kebun raya dan kebun binatang memelihara spesies di luar habitat aslinya sehingga disebut ex-situ.',
              level: 'mudah',
            },
            {
              soal: 'Komodo, anoa, dan babirusa termasuk kelompok fauna Indonesia tipe ....',
              benar: 'Peralihan (Indonesia Tengah)',
              salah: ['Asiatis (Barat)', 'Australis (Timur)', 'Kutub'],
              pembahasan: 'Ketiga satwa endemik tersebut berada di wilayah tengah (Sulawesi dan Nusa Tenggara) di antara garis Wallace dan Weber.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'ipa-bab-7',
      no: 7,
      label: 'Bab 7',
      judul: 'Bumi dan Tata Surya',
      ringkas: 'Susunan Tata Surya, 8 planet, gerak rotasi & revolusi Bumi, fase Bulan, serta gerhana Matahari dan Bulan.',
      iconKey: 'orbit',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'ipa-7-1',
          mapelId: 'ipa',
          mapelNama: 'IPA',
          babNo: 7,
          babLabel: 'Bab 7',
          babJudul: 'Bumi dan Tata Surya',
          subBabNo: 1,
          subBabJudul: 'Sistem Tata Surya dan Karakteristik 8 Planet',
          ...BUKU,
          halamanBuku: 'hlm. 195–214',
          cp: 'Mendeskripsikan sistem tata surya, Matahari sebagai pusat, serta karakteristik planet dan benda langit.',
          atp: 'Mengurutkan 8 planet dari Matahari dan membedakan planet dalam (terestrial) dengan planet luar (jovian).',
          pemantik: [
            'Mengapa planet Venus justru lebih panas daripada Merkurius padahal Merkurius lebih dekat ke Matahari?',
            'Benda langit apa yang berada di antara orbit Mars dan Jupiter?',
          ],
          pengertian:
            'Tata Surya adalah sistem benda-benda langit yang terdiri atas Matahari sebagai bintang pusat beserta 8 planet, satelit alami, planet kerdil, asteroid, komet, dan meteoroid yang mengorbitnya karena gaya gravitasi.',
          contoh: [
            'Urutan 8 planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.',
            'Sabuk asteroid berada di antara orbit planet Mars dan Jupiter.',
            'Komet memiliki ekor bercahaya yang selalu menjauhi Matahari karena angin surya.',
          ],
          penerapan:
            'Memahami cuaca antariksa, pengamatan astronomi dasar, serta pentingnya atmosfer Bumi yang melindungi kita dari radiasi dan meteoroid.',
          penjelasan: [
            {
              subjudul: '1. Planet Dalam (Terestrial) vs Planet Luar (Jovian)',
              paragraf:
                'Planet dalam (Merkurius, Venus, Bumi, Mars) berukuran relatif kecil dan berpermukaan batuan padat. Planet luar (Jupiter, Saturnus, Uranus, Neptunus) berukuran raksasa dan tersusun dari gas serta es.',
            },
            {
              subjudul: '2. Benda Langit Lainnya',
              paragraf:
                'Asteroid adalah batuan angkasa; meteoroid yang terbakar di atmosfer Bumi tampak sebagai meteor (bintang jatuh), dan sisanya yang jatuh ke tanah disebut meteorit.',
            },
          ],
          tabel: {
            judul: 'Ciri Khas Delapan Planet Tata Surya',
            headers: ['Planet', 'Kelompok', 'Julukan / Ciri Utama'],
            rows: [
              ['Merkurius', 'Planet Dalam (Batuan)', 'Terkecil dan terdekat dari Matahari'],
              ['Venus', 'Planet Dalam (Batuan)', 'Terpanas (efek rumah kaca CO₂), Bintang Fajar'],
              ['Bumi', 'Planet Dalam (Batuan)', 'Memiliki air cair, atmosfer O₂, dan kehidupan'],
              ['Mars', 'Planet Dalam (Batuan)', 'Planet Merah (debu oksida besi)'],
              ['Jupiter', 'Planet Luar (Gas)', 'Planet terbesar di Tata Surya'],
              ['Saturnus', 'Planet Luar (Gas)', 'Memiliki sistem cincin es paling jelas'],
              ['Uranus', 'Planet Luar (Es)', 'Rotasi miring hampir rebah (±98°)'],
              ['Neptunus', 'Planet Luar (Es)', 'Terjauh dari Matahari, berwarna biru gelap'],
            ],
          },
          hafalkan: [
            'Urutan planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.',
            'Planet dalam (batuan): Merkurius, Venus, Bumi, Mars.',
            'Planet luar (gas/es): Jupiter, Saturnus, Uranus, Neptunus.',
            'Sabuk asteroid memisahkan orbit Mars dan Jupiter.',
            'Planet terpanas adalah Venus karena atmosfernya sangat tebal berisi gas karbon dioksida (CO₂).',
            'Planet terbesar adalah Jupiter; planet terkecil adalah Merkurius; Pluto adalah planet kerdil.',
          ],
          kosakata: [
            { istilah: 'Orbit', arti: 'Lintasan melengkung (elips) planet mengelilingi Matahari', contohKalimat: 'Bumi mengorbit Matahari selama satu tahun.' },
            { istilah: 'Gravitasi', arti: 'Gaya tarik-menarik antar benda bermassa di alam semesta', contohKalimat: 'Gravitasi Matahari menjaga planet tetap di orbitnya.' },
            { istilah: 'Komet', arti: 'Benda langit dari es dan debu berekor menjauhi Matahari', contohKalimat: 'Komet Halley muncul setiap sekitar 76 tahun.' },
            { istilah: 'Meteor', arti: 'Cahaya dari meteoroid yang habis terbakar di atmosfer Bumi', contohKalimat: 'Meteor sering disebut bintang jatuh.' },
            { istilah: 'Meteorit', arti: 'Batuan meteoroid yang berhasil mencapai permukaan Bumi', contohKalimat: 'Meteorit diteliti ilmuwan di laboratorium.' },
          ],
          tahukahKamu:
            'Venus berotasi dari timur ke barat (searah jarum jam / retrograde), sehingga di Venus Matahari tampak terbit dari barat!',
          rangkuman: [
            'Matahari adalah pusat Tata Surya yang mengikat 8 planet dengan gravitasi.',
            'Planet terbagi menjadi 4 planet dalam (batuan) dan 4 planet luar (raksasa gas/es).',
            'Bedakan meteoroid (di angkasa), meteor (terbakar di udara), dan meteorit (jatuh ke tanah).',
          ],
          gambarFile: GENERATED_IMAGES.ipaTataSurya,
          gambarCaption: 'Ilustrasi Matahari dan urutan delapan planet Tata Surya (Ilustrasi dibuat dengan AI — Gemini Nano Banana).',
          gambarPrompt: 'Diagram Tata Surya dengan Matahari dan delapan planet pada garis orbit elips tanpa teks',
          corePilgan: [
            {
              soal: 'Planet yang memiliki suhu permukaan paling panas di Tata Surya akibat efek rumah kaca ekstrem adalah ....',
              benar: 'Venus',
              salah: ['Merkurius', 'Mars', 'Jupiter'],
              pembahasan: 'Meskipun Merkurius paling dekat ke Matahari, atmosfer tebal CO₂ Venus memerangkap panas hingga ±460 °C.',
              level: 'sedang',
            },
            {
              soal: 'Sabuk asteroid utama di Tata Surya terletak di antara orbit planet ....',
              benar: 'Mars dan Jupiter',
              salah: ['Bumi dan Mars', 'Venus dan Bumi', 'Saturnus dan Uranus'],
              pembahasan: 'Sabuk asteroid memisahkan kelompok planet dalam (Mars) dan planet luar (Jupiter).',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'ipa-7-2',
          mapelId: 'ipa',
          mapelNama: 'IPA',
          babNo: 7,
          babLabel: 'Bab 7',
          babJudul: 'Bumi dan Tata Surya',
          subBabNo: 2,
          subBabJudul: 'Rotasi, Revolusi Bumi, Bulan, dan Gerhana',
          ...BUKU,
          halamanBuku: 'hlm. 215–230',
          cp: 'Menjelaskan akibat rotasi dan revolusi Bumi, pergerakan Bulan, serta proses terjadinya gerhana.',
          atp: 'Membedakan akibat rotasi dan revolusi Bumi serta posisi Matahari-Bumi-Bulan saat gerhana.',
          pemantik: [
            'Mengapa waktu di Sidoarjo (WIB) berbeda 1 jam dengan Bali (WITA) dan 2 jam dengan Papua (WIT)?',
            'Mengapa saat gerhana Matahari kita tidak boleh menatap langsung tanpa kacamata khusus?',
          ],
          pengertian:
            'Rotasi Bumi adalah perputaran Bumi pada porosnya (±24 jam), sedangkan revolusi Bumi adalah peredaran Bumi mengelilingi Matahari (±365¼ hari / 1 tahun) dengan kemiringan sumbu 23,5°.',
          contoh: [
            'Akibat rotasi: siang-malam, perbedaan waktu (WIB/WITA/WIT), gerak semu harian Matahari.',
            'Akibat revolusi: pergantian musim, perbedaan lamanya siang-malam, kalender Masehi.',
            'Pasang surut air laut yang dimanfaatkan petani tambak Sidoarjo dipengaruhi gravitasi Bulan.',
          ],
          penerapan:
            'Menggunakan kalender Masehi dan Hijriah, menyesuaikan jadwal pasang air laut tambak, serta memahami keamanan saat mengamati gerhana.',
          penjelasan: [
            {
              subjudul: '1. Gerhana Matahari vs Gerhana Bulan',
              paragraf:
                'Gerhana Matahari terjadi pada fase bulan baru ketika posisi Matahari – Bulan – Bumi segaris (bayangan Bulan jatuh ke Bumi). Gerhana Bulan terjadi pada fase purnama ketika posisi Matahari – Bumi – Bulan segaris.',
            },
            {
              subjudul: '2. Kalender Masehi dan Hijriah',
              paragraf:
                'Kalender Masehi (syamsiah) didasarkan pada revolusi Bumi (365/366 hari). Kalender Hijriah (kamariah) didasarkan pada revolusi Bulan terhadap Bumi (354/355 hari).',
            },
          ],
          tabel: {
            judul: 'Perbedaan Rotasi dan Revolusi Bumi',
            headers: ['Aspek', 'Rotasi Bumi', 'Revolusi Bumi'],
            rows: [
              ['Pengertian', 'Berputar pada porosnya sendiri', 'Mengelilingi Matahari'],
              ['Kala / Lama', '±24 jam (23 jam 56 menit)', '365¼ hari (1 tahun)'],
              ['Akibat Utama', 'Siang-malam & pembagian zona waktu', 'Pergantian musim & gerak semu tahunan'],
              ['Penanggalan', 'Dasar perhitungan jam harian', 'Dasar kalender Masehi (kabisat 4 tahun)'],
            ],
          },
          hafalkan: [
            'Kala rotasi Bumi ±24 jam; mengakibatkan siang-malam dan perbedaan 3 zona waktu Indonesia (WIB, WITA, WIT).',
            'Setiap selisih 15° bujur berbeda waktu 1 jam (360° ÷ 24 jam).',
            'Kala revolusi Bumi 365¼ hari; mengakibatkan pergantian musim (karena sumbu miring 23,5°).',
            'Gerhana Matahari: Matahari – Bulan – Bumi (terjadi siang hari, fase bulan baru).',
            'Gerhana Bulan: Matahari – Bumi – Bulan (terjadi malam hari, fase bulan purnama).',
            'Pasang surut air laut utama disebabkan oleh gaya gravitasi Bulan.',
          ],
          kosakata: [
            { istilah: 'Rotasi', arti: 'Perputaran benda langit pada sumbu/porosnya sendiri', contohKalimat: 'Rotasi Bumi menyebabkan pergantian siang dan malam.' },
            { istilah: 'Revolusi', arti: 'Peredaran benda langit mengelilingi benda lain', contohKalimat: 'Revolusi Bumi menjadi dasar kalender Masehi.' },
            { istilah: 'Umbra', arti: 'Bayangan inti yang paling gelap saat terjadi gerhana', contohKalimat: 'Gerhana total terjadi di wilayah yang terkena umbra.' },
            { istilah: 'Penumbra', arti: 'Bayangan kabur di sekitar bayangan inti gerhana', contohKalimat: 'Wilayah penumbra mengalami gerhana sebagian.' },
            { istilah: 'Tahun Kabisat', arti: 'Tahun yang berjumlah 366 hari (Februari 29 hari)', contohKalimat: 'Tahun 2024 dan 2028 adalah tahun kabisat.' },
          ],
          tahukahKamu:
            'Indonesia memiliki 3 zona waktu: WIB (termasuk Sidoarjo, UTC+7), WITA (UTC+8), dan WIT (UTC+9).',
          rangkuman: [
            'Rotasi = 24 jam (siang-malam, WIB/WITA/WIT); Revolusi = 365¼ hari (musim).',
            'Posisi gerhana Matahari: M–B–Bu; gerhana Bulan: M–Bu–B.',
            'Gravitasi Bulan memengaruhi pasang surut air laut dan tambak pesisir.',
          ],
          gambarFile: GENERATED_IMAGES.ipaTataSurya,
          gambarCaption: 'Ilustrasi lintasan orbit planet dan peredaran Bumi mengelilingi Matahari (Ilustrasi AI).',
          gambarPrompt: 'Diagram posisi Matahari Bumi dan Bulan saat gerhana Matahari dan gerhana Bulan',
          corePilgan: [
            {
              soal: 'Jika di Porong, Sidoarjo (WIB) menunjukkan pukul 07.00, maka di Makassar (WITA) dan Jayapura (WIT) secara berturut-turut menunjukkan pukul ....',
              benar: '08.00 WITA dan 09.00 WIT',
              salah: ['06.00 WITA dan 05.00 WIT', '08.00 WITA dan 10.00 WIT', '07.30 WITA dan 08.00 WIT'],
              pembahasan: 'WITA lebih cepat 1 jam dari WIB, dan WIT lebih cepat 2 jam dari WIB.',
              level: 'mudah',
            },
            {
              soal: 'Gerhana Bulan terjadi apabila posisi benda langit berada dalam satu garis lurus dengan urutan ....',
              benar: 'Matahari – Bumi – Bulan',
              salah: ['Matahari – Bulan – Bumi', 'Bumi – Matahari – Bulan', 'Bulan – Matahari – Bumi'],
              pembahasan: 'Saat gerhana Bulan, Bumi berada di tengah sehingga bayangan Bumi menutupi Bulan purnama.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
