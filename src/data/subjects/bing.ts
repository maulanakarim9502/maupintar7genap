import type { MapelData } from '../../types/curriculum';
import { buildSubBab } from '../questionBuilder';

const BUKU = {
  bukuJudul: 'English for Nusantara untuk SMP/MTs Kelas VII',
  bukuPenulis: 'Ika Lestari Damayanti, Iyen Nurlaelawati, dkk.',
  bukuTahun: 2022,
};

export const BING_DATA: MapelData = {
  id: 'bing',
  nama: 'Bahasa Inggris',
  singkatan: 'B. Ing',
  accentHex: '#2563eb',
  blockTone: 'sky',
  deskripsi:
    'English for Nusantara: Chapter 4 (My School Activities: class schedule, online class, study habits) & Chapter 5 (This is My School: buildings, extracurricular, festival).',
  bukuUtama: `${BUKU.bukuJudul} (Kemendikbudristek, ${BUKU.bukuTahun})`,
  kurikulum: 'Kurikulum Merdeka Fase D · Semester Genap',
  verifikasi: true,
  babs: [
    {
      id: 'bing-ch-4',
      no: 4,
      label: 'Chapter 4',
      judul: 'My School Activities',
      ringkas: 'Class schedule, days & telling time, online class expressions, adverbs of frequency, and study habits.',
      iconKey: 'clock',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'bing-4-1',
          mapelId: 'bing',
          mapelNama: 'Bahasa Inggris',
          babNo: 4,
          babLabel: 'Chapter 4',
          babJudul: 'My School Activities',
          subBabNo: 1,
          subBabJudul: 'My Class Schedule, Days, & Telling Time',
          ...BUKU,
          halamanBuku: 'hlm. 151–178',
          cp: 'Memahami dan menyusun teks lisan/tulis sederhana terkait jadwal pelajaran, hari, dan waktu dalam Bahasa Inggris.',
          atp: 'Menyebutkan nama mata pelajaran, hari (preposition "on"), jam ("at"), serta bertanya-jawab tentang jadwal kelas.',
          pemantik: [
            'How do you say "Saya ada pelajaran IPA pada hari Selasa pukul 07.30" in English?',
            'Preposisi apa yang dipakai sebelum nama hari (Monday) dan sebelum jam (07.00)?',
          ],
          pengertian:
            'Class schedule adalah jadwal pelajaran sekolah dalam Bahasa Inggris yang menggabungkan nama hari (Monday–Saturday), nama mata pelajaran (school subjects), waktu (telling time), dan preposisi tepat (on untuk hari, at untuk jam).',
          contoh: [
            'Dialog: "When do you have Natural Sciences?" — "I have Natural Sciences on Tuesday at half past seven."',
            'I study in a junior high school in Porong, Sidoarjo. My flag ceremony is on Monday at seven o’clock.',
            '07.15 = a quarter past seven; 07.30 = half past seven; 07.45 = a quarter to eight.',
          ],
          penerapan:
            'Mampu membuat jadwal pelajaran dinding kamar dalam Bahasa Inggris dan menanyakan waktu pelajaran kepada teman.',
          penjelasan: [
            {
              subjudul: '1. Preposisi Waktu: ON dan AT',
              paragraf:
                'Gunakan "on" sebelum nama hari (on Monday, on Friday). Gunakan "at" sebelum angka jam (at 07.00, at half past nine). Gunakan "have" untuk I/You/We/They dan "has" untuk He/She/It.',
            },
            {
              subjudul: '2. Cara Membaca Jam (Telling Time)',
              paragraf:
                'Tepat = o’clock (07.00 = seven o’clock). Lewat = past (07.10 = ten past seven). Kurang = to (07.50 = ten to eight). 15 menit = a quarter. 30 menit = half past.',
            },
          ],
          tabel: {
            judul: 'Kosakata Mata Pelajaran & Cara Membaca Waktu',
            headers: ['English Term', 'Bahasa Indonesia', 'Contoh Penggunaan'],
            rows: [
              ['Natural Sciences (IPA)', 'Ilmu Pengetahuan Alam', 'We have Natural Sciences on Wednesday.'],
              ['Social Sciences (IPS)', 'Ilmu Pengetahuan Sosial', 'She has Social Sciences at 09.30.'],
              ['Civic Education', 'Pendidikan Pancasila', 'Civic Education is on Monday morning.'],
              ['Religious Education', 'Pendidikan Agama', 'I like Religious Education.'],
              ['Physical Education (PE)', 'PJOK / Olahraga', 'PE starts at a quarter past seven.'],
              ['Art and Culture', 'Seni dan Budaya', 'Art and Culture is on Friday.'],
            ],
          },
          hafalkan: [
            'Days: Monday (Senin), Tuesday (Selasa), Wednesday (Rabu), Thursday (Kamis), Friday (Jumat), Saturday (Sabtu), Sunday (Minggu).',
            'Gunakan "on" untuk hari (on Monday) dan "at" untuk jam (at seven o’clock).',
            '08.00 = eight o’clock; 08.15 = a quarter past eight; 08.30 = half past eight; 08.45 = a quarter to nine.',
            'I/You/We/They + have; He/She/It + has.',
            'Bertanya jadwal: "What time do you have English?" / "When do you have Maths?"',
            'AM = 00.00–11.59 (pagi/dini hari); PM = 12.00–23.59 (siang/sore/malam).',
          ],
          kosakata: [
            { istilah: 'Schedule', arti: 'Jadwal pelajaran atau kegiatan', contohKalimat: 'Here is my class schedule for grade seven.' },
            { istilah: 'Subject', arti: 'Mata pelajaran di sekolah', contohKalimat: 'My favorite subject is Mathematics.' },
            { istilah: 'A quarter', arti: 'Seperempat jam (15 menit)', contohKalimat: 'The break starts at a quarter past nine.' },
            { istilah: 'Half past', arti: 'Lewat tiga puluh menit (setengah)', contohKalimat: 'School starts at half past seven.' },
            { istilah: 'Flag ceremony', arti: 'Upacara bendera hari Senin', contohKalimat: 'We join the flag ceremony on Monday.' },
          ],
          tahukahKamu:
            'Kata "Wednesday" (Rabu) dalam Bahasa Inggris dibaca /wenz-dei/ — huruf "d" pertama tidak diucapkan!',
          rangkuman: [
            'Preposisi "on" untuk hari, "at" untuk jam.',
            'Past = lewat, To = kurang, A quarter = 15 menit, Half = 30 menit.',
            'Gunakan do/have untuk I/You/We/They dan does/has untuk He/She/It.',
          ],
          gambarCaption: 'Ilustrasi jadwal pelajaran mingguan dan jam dinding kelas.',
          gambarPrompt: 'Jam dinding bulat bersih di samping papan jadwal pelajaran berwarna cerah tanpa teks',
          corePilgan: [
            {
              soal: 'We have English class ... Thursday ... 08.30 AM. The correct prepositions are ....',
              benar: 'on – at',
              salah: ['at – on', 'in – on', 'on – in'],
              pembahasan: 'Nama hari (Thursday) memakai "on", sedangkan jam tepat (08.30) memakai "at".',
              level: 'mudah',
            },
            {
              soal: '"It is a quarter to ten" means the time is ....',
              benar: '09.45',
              salah: ['10.15', '10.45', '09.15'],
              pembahasan: '"A quarter to ten" berarti 15 menit menuju pukul 10, yaitu 09.45.',
              level: 'sedang',
            },
            {
              soal: 'Rina ... Social Sciences on Friday morning.',
              benar: 'has',
              salah: ['have', 'are', 'do'],
              pembahasan: 'Subjek orang ketiga tunggal (Rina / she) menggunakan kata kerja "has".',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'bing-4-2',
          mapelId: 'bing',
          mapelNama: 'Bahasa Inggris',
          babNo: 4,
          babLabel: 'Chapter 4',
          babJudul: 'My School Activities',
          subBabNo: 2,
          subBabJudul: 'My Online Class & Study Habits (Simple Present)',
          ...BUKU,
          halamanBuku: 'hlm. 179–202',
          cp: 'Menggunakan ungkapan permintaan sopan (Could you/Can you) dan adverb of frequency untuk menceritakan kebiasaan belajar.',
          atp: 'Menyusun kalimat Simple Present Tense dengan always, usually, often, sometimes, dan never.',
          pemantik: [
            'How do you describe your study habit using "always", "usually", or "never"?',
            'Bagaimana meminta izin menyalakan mikrofon dengan sopan saat kelas daring?',
          ],
          pengertian:
            'Study habits adalah kebiasaan belajar rutin yang dinyatakan menggunakan Simple Present Tense dan adverbs of frequency (kata keterangan kekerapan: always, usually, often, sometimes, seldom, never).',
          contoh: [
            'I always review my notes before sleeping. (always = selalu 100%)',
            'She usually writes down new vocabulary in her notebook. (usually = biasanya)',
            'Could you repeat that, please? / May I turn off my camera? (permintaan sopan).',
          ],
          penerapan:
            'Menceritakan jadwal belajar hafalan harian dalam Bahasa Inggris dan berkomunikasi sopan saat belajar daring.',
          penjelasan: [
            {
              subjudul: '1. Simple Present Tense (Rutinitas)',
              paragraf:
                'Untuk subjek I, You, We, They gunakan Verb 1 (study, read, write). Untuk subjek He, She, It tambahkan -s/-es (studies, reads, writes). Kalimat negatif memakai do not (don’t) atau does not (doesn’t).',
            },
            {
              subjudul: '2. Posisi Adverb of Frequency',
              paragraf:
                'Letakkan adverb of frequency SEBELUM kata kerja utama (I always study at night), tetapi SETELAH "to be" (He is always punctual).',
            },
          ],
          tabel: {
            judul: 'Adverbs of Frequency (Tingkat Kekerapan)',
            headers: ['Adverb', 'Arti', 'Perkiraan Frekuensi'],
            rows: [
              ['Always', 'Selalu', '100% (setiap saat)'],
              ['Usually', 'Biasanya', '±80–90%'],
              ['Often', 'Sering', '±60–70%'],
              ['Sometimes', 'Kadang-kadang', '±40–50%'],
              ['Seldom / Rarely', 'Jarang', '±10–20%'],
              ['Never', 'Tidak pernah', '0% (tidak pernah)'],
            ],
          },
          hafalkan: [
            'Always (selalu), Usually (biasanya), Often (sering), Sometimes (kadang-kadang), Never (tidak pernah).',
            'Simple Present: He/She/It + Verb-s/es (studies, watches, reads).',
            'Negatif: I/You/We/They + don’t + V1; He/She/It + doesn’t + V1.',
            'Permintaan sopan: "Could you mute your microphone, please?"',
            'Aturan kelas daring: Mute the mic, raise your hand, turn on the camera, respect others.',
            'I never cheat during an exam! (Saya tidak pernah menyontek saat ujian!).',
          ],
          kosakata: [
            { istilah: 'Study habit', arti: 'Kebiasaan atau rutinitas belajar', contohKalimat: 'Good study habits improve your score.' },
            { istilah: 'Punctual', arti: 'Tepat waktu / tidak terlambat', contohKalimat: 'She is always punctual for online class.' },
            { istilah: 'Mute / Unmute', arti: 'Mematikan / menyalakan suara mikrofon', contohKalimat: 'Please mute your mic when the teacher explains.' },
            { istilah: 'Take notes', arti: 'Mencatat poin-poin penting pelajaran', contohKalimat: 'I always take notes while reading.' },
            { istilah: 'Summarize', arti: 'Merangkum isi materi', contohKalimat: 'We summarize each chapter before the test.' },
          ],
          tahukahKamu:
            'Setelah kata "doesn’t" atau "don’t", kata kerja selalu kembali ke bentuk dasar (Verb 1), jadi benar: "She doesn’t study late", BUKAN "She doesn’t studies late".',
          rangkuman: [
            'Gunakan Simple Present Tense dan adverb of frequency untuk kebiasaan belajar.',
            'Subjek tunggal (He/She/It) memakai akhiran -s/-es pada kalimat positif.',
            'Gunakan "Could you... please?" untuk permintaan sopan.',
          ],
          gambarCaption: 'Ilustrasi siswa mencatat materi pelajaran secara rapi di meja belajar.',
          gambarPrompt: 'Siswa SMP mencatat di buku tulis dengan laptop kecil dan lampu meja belajar hangat',
          corePilgan: [
            {
              soal: 'Dito ... cheats during the exam because he believes in honesty.',
              benar: 'never',
              salah: ['always', 'often', 'usually'],
              pembahasan: 'Karena Dito percaya pada kejujuran, kata yang tepat adalah "never" (tidak pernah).',
              level: 'mudah',
            },
            {
              soal: 'Sari ... English vocabulary every evening before dinner.',
              benar: 'memorizes',
              salah: ['memorize', 'memorizing', 'memorized'],
              pembahasan: 'Rutinitas (every evening) memakai Simple Present Tense; subjek Sari (she) membutuhkan akhiran -s/-es (memorizes).',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'bing-ch-5',
      no: 5,
      label: 'Chapter 5',
      judul: 'This is My School',
      ringkas: 'School buildings & rooms, prepositions of place, extracurricular activities, and describing a school festival.',
      iconKey: 'school',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'bing-5-1',
          mapelId: 'bing',
          mapelNama: 'Bahasa Inggris',
          babNo: 5,
          babLabel: 'Chapter 5',
          babJudul: 'This is My School',
          subBabNo: 1,
          subBabJudul: 'School Buildings & Asking for Directions',
          ...BUKU,
          halamanBuku: 'hlm. 205–224',
          cp: 'Mendeskripsikan ruang-ruang di sekolah serta menanyakan dan memberi petunjuk arah sederhana.',
          atp: 'Menggunakan kosakata bangunan sekolah dan preposition of place (beside, between, behind, in front of, across from).',
          pemantik: [
            'How do you tell a visitor where the library or principal’s office is at your school?',
            'Apa bedanya "beside" dan "between"?',
          ],
          pengertian:
            'Describing school buildings adalah keterampilan menjelaskan nama ruangan di sekolah beserta letaknya menggunakan prepositions of place dan kalimat petunjuk arah (giving directions).',
          contoh: [
            'The library is beside the science laboratory. (Perpustakaan di samping lab IPA.)',
            'The canteen is between the mosque and the basketball court.',
            'Go straight, then turn left. The teachers’ room is across from the garden.',
          ],
          penerapan:
            'Mampu memandu tamu sekolah atau membaca denah lokasi dalam Bahasa Inggris dengan percaya diri.',
          penjelasan: [
            {
              subjudul: '1. There is vs There are',
              paragraf:
                'Gunakan "There is" untuk benda/ruangan tunggal (There is a clean library). Gunakan "There are" untuk benda jamak (There are twelve classrooms in my school).',
            },
            {
              subjudul: '2. Prepositions of Place',
              paragraf:
                'Beside/next to (di samping), between (di antara dua tempat), in front of (di depan), behind (di belakang), across from/opposite (di seberang).',
            },
          ],
          tabel: {
            judul: 'Prepositions of Place & Ruangan Sekolah',
            headers: ['Preposition / Room', 'Arti Bahasa Indonesia', 'Contoh Kalimat'],
            rows: [
              ['Library', 'Perpustakaan', 'We borrow books in the library.'],
              ['Science Laboratory', 'Laboratorium IPA', 'Students do experiments in the lab.'],
              ['Infirmary / Clinic', 'Ruang UKS', 'Rest in the infirmary if you feel sick.'],
              ['Beside / Next to', 'Di samping', 'Grade 7A is next to Grade 7B.'],
              ['Between', 'Di antara dua benda', 'The office is between the hall and library.'],
              ['Turn left / Turn right', 'Belok kiri / Belok kanan', 'Go straight and turn right at the corner.'],
            ],
          },
          hafalkan: [
            'Library (perpustakaan), Canteen (kantin), Laboratory (lab), Principal’s office (ruang kepsek), Infirmary (UKS), Courtyard (halaman).',
            'Beside / next to = di samping; Behind = di belakang; In front of = di depan.',
            'Between = di antara 2 tempat; Across from = di seberang.',
            'Go straight = jalan lurus; Turn left = belok kiri; Turn right = belok kanan.',
            'There is + singular (1 ruangan); There are + plural (lebih dari 1).',
            'Bertanya arah: "Excuse me, where is the teachers’ room?"',
          ],
          kosakata: [
            { istilah: 'Infirmary', arti: 'Ruang kesehatan sekolah (UKS)', contohKalimat: 'The nurse works in the school infirmary.' },
            { istilah: 'Across from', arti: 'Di seberang (berhadapan dipisah jalan/lapangan)', contohKalimat: 'The mosque is across from the field.' },
            { istilah: 'Courtyard', arti: 'Halaman tengah sekolah / lapangan upacara', contohKalimat: 'We stand neatly in the school courtyard.' },
            { istilah: 'Go straight', arti: 'Berjalan lurus ke depan', contohKalimat: 'Go straight past two classrooms.' },
            { istilah: 'Map / Plan', arti: 'Denah atau peta lokasi ruangan', contohKalimat: 'Look at the school map near the gate.' },
          ],
          tahukahKamu:
            'Untuk ruang guru lebih dari satu guru, tanda apostrof diletakkan setelah huruf s: "teachers’ room", bukan "teacher’s room".',
          rangkuman: [
            'Gunakan There is (tunggal) dan There are (jamak) saat mendeskripsikan sekolah.',
            'Preposisi tempat memperjelas posisi setiap ruangan pada denah.',
            'Awali pertanyaan arah dengan ungkapan sopan "Excuse me...".',
          ],
          gambarCaption: 'Ilustrasi denah gedung sekolah dengan perpustakaan, kelas, dan lapangan.',
          gambarPrompt: 'Denah sekolah tampak atas warna lembut: gedung kelas, lapangan hijau, taman pohon tanpa teks',
          corePilgan: [
            {
              soal: 'Look at the position: [Library] — [Lab] — [Canteen]. The Lab is ... the Library and the Canteen.',
              benar: 'between',
              salah: ['behind', 'in front of', 'under'],
              pembahasan: 'Karena Lab berada tepat di tengah dua ruangan, preposisi yang benar adalah "between".',
              level: 'mudah',
            },
            {
              soal: '... eighteen clean classrooms in my school in Sidoarjo.',
              benar: 'There are',
              salah: ['There is', 'It is', 'There has'],
              pembahasan: '"Eighteen classrooms" adalah bentuk jamak (plural), sehingga memakai "There are".',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'bing-5-2',
          mapelId: 'bing',
          mapelNama: 'Bahasa Inggris',
          babNo: 5,
          babLabel: 'Chapter 5',
          babJudul: 'This is My School',
          subBabNo: 2,
          subBabJudul: 'Extracurricular Activities & School Festival',
          ...BUKU,
          halamanBuku: 'hlm. 225–246',
          cp: 'Menyusun teks deskriptif pendek tentang kegiatan ekstrakurikuler dan festival sekolah.',
          atp: 'Mengidentifikasi struktur Descriptive Text (Identification & Description) dan kosakata ekstrakurikuler.',
          pemantik: [
            'What extracurricular activity do you join at school? Why do you like it?',
            'Apa dua bagian utama dari Descriptive Text?',
          ],
          pengertian:
            'Descriptive text adalah teks Bahasa Inggris yang menggambarkan suatu tempat, benda, orang, atau kegiatan (seperti ekstrakurikuler dan festival sekolah) secara khusus dan jelas.',
          contoh: [
            'Scout (Pramuka), Pencak Silat, Basketball, Choir (paduan suara), English Club, Science Club, Red Cross (PMR).',
            'Students join Scout on Friday afternoon in the school yard.',
            'During our school festival in Porong, we perform Remo dance and display batik artworks.',
          ],
          penerapan:
            'Mampu menulis paragraf pendek mempromosikan klub ekstrakurikuler atau acara pameran seni sekolah dalam Bahasa Inggris.',
          penjelasan: [
            {
              subjudul: '1. Struktur Descriptive Text',
              paragraf:
                '(1) Identification: mengenalkan topik/tempat/kegiatan yang akan digambarkan secara umum. (2) Description: merinci ciri-ciri, jadwal, tempat, kegiatan, dan suasananya.',
            },
            {
              subjudul: '2. Kata Sifat (Adjectives) untuk Mendeskripsikan',
              paragraf:
                'Gunakan adjectives seperti clean (bersih), spacious (luas), comfortable (nyaman), exciting (seru), creative (kreatif), neat (rapi).',
            },
          ],
          tabel: {
            judul: 'Kosakata Extracurricular Activities',
            headers: ['Extracurricular', 'Bahasa Indonesia', 'Aktivitas Utama'],
            rows: [
              ['Scout', 'Pramuka', 'Camping, knot tying, leadership'],
              ['Pencak Silat', 'Pencak Silat', 'Traditional martial arts practice'],
              ['Choir', 'Paduan Suara', 'Singing national and regional songs'],
              ['Traditional Dance', 'Tari Tradisional', 'Practicing Tari Remo & Banjar Kemuning'],
              ['Youth Red Cross', 'PMR', 'First aid and health awareness'],
            ],
          },
          hafalkan: [
            'Tujuan Descriptive Text: menggambarkan objek/tempat/kegiatan tertentu secara spesifik.',
            'Struktur Descriptive Text: (1) Identification, dan (2) Description.',
            'Descriptive Text menggunakan Simple Present Tense dan kata sifat (adjectives).',
            'Scout = Pramuka; Choir = Paduan Suara; Youth Red Cross = PMR; Painting = Melukis.',
            'Adjectives sekolah: spacious (luas), clean (bersih), shady (rindang), cozy (nyaman).',
            'Kalimat ajakan: "Let’s join the English Club every Thursday!"',
          ],
          kosakata: [
            { istilah: 'Extracurricular', arti: 'Kegiatan pengembangan bakat di luar jam pelajaran wajib', contohKalimat: 'I join the Science Club extracurricular.' },
            { istilah: 'Spacious', arti: 'Luas dan lega', contohKalimat: 'Our school hall is big and spacious.' },
            { istilah: 'Shady', arti: 'Rindang dan teduh karena banyak pohon', contohKalimat: 'We read books in the shady garden.' },
            { istilah: 'Perform', arti: 'Menampilkan / mementaskan seni di panggung', contohKalimat: 'They perform traditional dance at the festival.' },
            { istilah: 'Exhibition', arti: 'Pameran hasil karya siswa', contohKalimat: 'There is a student painting exhibition.' },
          ],
          tahukahKamu:
            'Pencak Silat telah ditetapkan UNESCO sebagai Warisan Budaya Takbenda Kemanusiaan asal Indonesia sejak tahun 2019.',
          rangkuman: [
            'Descriptive text terdiri atas Identification dan Description.',
            'Gunakan Simple Present Tense dan adjectives agar deskripsi hidup.',
            'Ekstrakurikuler melatih bakat, disiplin, dan kerja sama.',
          ],
          gambarCaption: 'Ilustrasi panggung festival seni dan pameran karya pelajar SMP.',
          gambarPrompt: 'Panggung festival sekolah cerah dengan dekorasi bendera segitiga warna-warni dan papan lukisan',
          corePilgan: [
            {
              soal: 'The generic structure of a Descriptive Text consists of ....',
              benar: 'Identification and Description',
              salah: ['Orientation and Complication', 'Goal and Steps', 'Title and Lead'],
              pembahasan: 'Struktur baku Descriptive Text adalah Identification (pengenalan) dan Description (rincian ciri).',
              level: 'mudah',
            },
            {
              soal: 'Our school garden has many big mango trees, so it is cool and ....',
              benar: 'shady',
              salah: ['noisy', 'dirty', 'crowded'],
              pembahasan: 'Banyak pohon besar membuat taman sejuk dan rindang/teduh (shady).',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
