import type { MapelData } from '../../types/curriculum';
import { buildSubBab } from '../questionBuilder';

const BUKU = {
  bukuJudul: 'Pendidikan Jasmani, Olahraga, dan Kesehatan untuk SMP Kelas VII',
  bukuPenulis: 'Muhajir & Agus Gunawan',
  bukuTahun: 2021,
};

export const PJOK_DATA: MapelData = {
  id: 'pjok',
  nama: 'Pendidikan Jasmani, Olahraga & Kesehatan',
  singkatan: 'PJOK',
  accentHex: '#ea580c',
  blockTone: 'orange',
  deskripsi:
    'Aktivitas gerak berirama, senam lantai (guling depan/belakang & keseimbangan), kebugaran jasmani, serta pola makan sehat, bergizi, dan seimbang.',
  bukuUtama: `${BUKU.bukuJudul} (Kemendikbudristek, ${BUKU.bukuTahun})`,
  kurikulum: 'Kurikulum Merdeka Fase D · Semester Genap',
  verifikasi: true,
  babs: [
    {
      id: 'pjok-bab-5',
      no: 5,
      label: 'Bab 5',
      judul: 'Aktivitas Gerak Berirama',
      ringkas: 'Gerak dasar langkah kaki dan ayunan lengan mengikuti irama musik, ketukan, atau hitungan.',
      iconKey: 'music',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'pjok-5-1',
          mapelId: 'pjok',
          mapelNama: 'PJOK',
          babNo: 5,
          babLabel: 'Bab 5',
          babJudul: 'Aktivitas Gerak Berirama',
          subBabNo: 1,
          subBabJudul: 'Gerak Dasar Langkah Kaki Senam Irama',
          ...BUKU,
          halamanBuku: 'hlm. 117–128',
          cp: 'Memahami dan mempraktikkan variasi gerak spesifik langkah kaki aktivitas gerak berirama.',
          atp: 'Menjelaskan teknik langkah biasa, langkah rapat, langkah keseimbangan, dan langkah depan.',
          pemantik: [
            'Apa yang membedakan senam pagi bersama di halaman sekolah dengan lari jarak pendek?',
            'Mengapa lutut harus sedikit mengeper saat melakukan gerak berirama?',
          ],
          pengertian:
            'Aktivitas gerak berirama (senam irama) adalah rangkaian gerakan tubuh yang dilakukan secara luwes, berkesinambungan, dan selaras dengan irama musik, nyanyian, tepukan, atau hitungan.',
          contoh: [
            'Langkah biasa (looppas): melangkah bergantian kiri-kanan dengan santai mengikuti hitungan.',
            'Langkah rapat (bijtrekpas): kaki belakang dirapatkan ke kaki depan tiap hitungan.',
            'Langkah keseimbangan (balanspas) dan langkah depan (galoppas).',
          ],
          penerapan:
            'Melakukan senam kebugaran jasmani bersama setiap Jumat pagi di sekolah untuk melatih jantung, kelenturan, dan kekompakan.',
          penjelasan: [
            {
              subjudul: '1. Tiga Unsur Utama Gerak Berirama',
              paragraf:
                'Keberhasilan senam irama ditentukan oleh ketepatan irama (kesesuaian gerak dengan ketukan), kelentukan/keluwesan tubuh, dan kontinuitas gerakan (tidak patah-patah).',
            },
            {
              subjudul: '2. Tahapan Pelaksanaan Senam',
              paragraf:
                'Selalu lakukan pemanasan (warming up) 5–10 menit, dilanjutkan gerakan inti, dan diakhiri pendinginan (cooling down) untuk mencegah cedera otot.',
            },
          ],
          tabel: {
            judul: 'Jenis Langkah Kaki pada Gerak Berirama',
            headers: ['Nama Langkah', 'Istilah Lain', 'Ciri Gerakan'],
            rows: [
              ['Langkah biasa', 'Looppas', 'Berjalan luwes, ujung kaki mengeper, badan tegak'],
              ['Langkah rapat', 'Bijtrekpas', 'Kaki kiri melangkah, kaki kanan dirapatkan'],
              ['Langkah keseimbangan', 'Balanspas', 'Berhenti sejenak menjaga keseimbangan tanpa jatuh'],
              ['Langkah depan', 'Galoppas', 'Melangkah cepat berurutan ke arah depan'],
            ],
          },
          hafalkan: [
            'Tiga hal penting gerak berirama: ketepatan irama, kelentukan (fleksibilitas), dan kontinuitas.',
            'Pengiring senam irama: musik, ketukan, hitungan (1–8), atau tepuk tangan.',
            'Langkah biasa = looppas; langkah rapat = bijtrekpas; langkah keseimbangan = balanspas.',
            'Sikap awal gerak langkah adalah berdiri tegak, pandangan lurus ke depan, kedua lengan di samping.',
            'Urutan sesi latihan aman: pemanasan → gerak inti → pendinginan.',
            'Lutut harus sedikit mengeper (tidak kaku) agar gerakan indah dan aman bagi sendi.',
          ],
          kosakata: [
            { istilah: 'Looppas', arti: 'Gerakan langkah biasa pada senam irama', contohKalimat: 'Pemanasan diawali dengan teknik looppas.' },
            { istilah: 'Kontinuitas', arti: 'Kesinambungan gerakan yang mengalir tanpa terputus', contohKalimat: 'Kontinuitas membuat senam terlihat harmonis.' },
            { istilah: 'Fleksibilitas', arti: 'Kelentukan otot dan persendian tubuh', contohKalimat: 'Peregangan meningkatkan fleksibilitas tubuh.' },
            { istilah: 'Pemanasan', arti: 'Gerakan ringan awal untuk menaikkan suhu otot', contohKalimat: 'Pemanasan wajib dilakukan sebelum olahraga inti.' },
            { istilah: 'Pendinginan', arti: 'Gerakan relaksasi akhir menurunkan denyut jantung', contohKalimat: 'Pendinginan mencegah pegal berlebihan.' },
          ],
          tahukahKamu:
            'Induk organisasi senam di Indonesia adalah PERSANI (Persatuan Senam Indonesia).',
          rangkuman: [
            'Gerak berirama memadukan langkah kaki, ayunan lengan, dan irama.',
            'Tiga unsur pokok: ketepatan irama, kelentukan, dan kontinuitas.',
            'Selalu mulai dengan pemanasan dan akhiri dengan pendinginan.',
          ],
          gambarCaption: 'Ilustrasi pelajar melakukan senam gerak berirama di lapangan sekolah.',
          gambarPrompt: 'Siswa SMP berpakaian olahraga melakukan gerakan senam irama serentak di lapangan hijau',
          corePilgan: [
            {
              soal: 'Tiga unsur utama yang harus diperhatikan dalam aktivitas gerak berirama adalah ....',
              benar: 'Ketepatan irama, kelentukan tubuh, dan kontinuitas gerak',
              salah: ['Kecepatan penuh, kekuatan angkat, dan teriakan', 'Tinggi lompatan, berat badan, dan sepatu mahal', 'Tahan napas, tenaga maksimal, dan diam kaku'],
              pembahasan: 'Senam irama menekankan kesesuaian dengan irama, kelentukan/keluwesan, dan kontinuitas gerakan.',
              level: 'mudah',
            },
            {
              soal: 'Istilah lain dari gerak langkah biasa pada senam irama adalah ....',
              benar: 'Looppas',
              salah: ['Bijtrekpas', 'Balanspas', 'Roll depan'],
              pembahasan: 'Looppas adalah langkah biasa, bijtrekpas langkah rapat, dan balanspas langkah keseimbangan.',
              level: 'sedang',
            },
          ],
        }),
        buildSubBab({
          id: 'pjok-5-2',
          mapelId: 'pjok',
          mapelNama: 'PJOK',
          babNo: 5,
          babLabel: 'Bab 5',
          babJudul: 'Aktivitas Gerak Berirama',
          subBabNo: 2,
          subBabJudul: 'Ayunan Lengan dan Kombinasi Gerak Berirama',
          ...BUKU,
          halamanBuku: 'hlm. 129–138',
          cp: 'Memadukan gerak langkah kaki dengan ayunan satu atau dua lengan mengikuti irama.',
          atp: 'Menjelaskan variasi ayunan lengan serta manfaat kombinasi gerak berirama bagi kesehatan.',
          pemantik: [
            'Mengapa mengayunkan lengan bersamaan dengan melangkah melatih koordinasi otak dan tubuh?',
            'Bagaimana cara menjaga kekompakan saat senam berkelompok?',
          ],
          pengertian:
            'Kombinasi gerak berirama adalah penggabungan serasi antara variasi langkah kaki dengan ayunan satu lengan atau dua lengan (ke depan-belakang, ke samping, atau silang) mengikuti hitungan 1–8.',
          contoh: [
            'Ayunan satu lengan ke depan dan belakang bergantian.',
            'Ayunan dua lengan ke samping kanan dan kiri bersamaan langkah rapat.',
            'Kombinasi langkah samping (side step) dengan tepuk tangan di atas kepala.',
          ],
          penerapan:
            'Meningkatkan koordinasi saraf-otot, menjaga postur tubuh tetap tegak, serta menumbuhkan rasa percaya diri saat tampil beregu.',
          penjelasan: [
            {
              subjudul: '1. Prinsip Ayunan Lengan',
              paragraf:
                'Ayunan berpusat pada sendi bahu, lengan rileks namun tetap lurus terkontrol, jari-jari tangan rapat, dan pandangan mengikuti arah gerakan.',
            },
            {
              subjudul: '2. Manfaat bagi Kesehatan Jantung',
              paragraf:
                'Senam irama berdurasi 20–30 menit termasuk olahraga aerobik yang sangat baik untuk melatih daya tahan jantung dan paru-paru.',
            },
          ],
          tabel: {
            judul: 'Variasi Ayunan Lengan Senam Irama',
            headers: ['Gerakan', 'Poros Gerak', 'Arah Gerakan'],
            rows: [
              ['Ayunan 1 lengan depan-belakang', 'Sendi bahu', 'Bergantian maju-mundur setinggi bahu'],
              ['Ayunan 1 lengan ke samping', 'Sendi bahu', 'Membuka ke kanan/kiri sambil mengeper'],
              ['Ayunan 2 lengan depan-belakang', 'Kedua bahu', 'Serentak ke depan lalu ke belakang'],
              ['Ayunan 2 lengan silang depan', 'Kedua bahu', 'Menyilang di depan dada lalu terbuka'],
            ],
          },
          hafalkan: [
            'Poros utama gerakan ayunan lengan adalah sendi bahu.',
            'Senam irama dapat dilakukan dengan hitungan 1×8, 2×8, hingga 4×8.',
            'Senam irama termasuk latihan aerobik yang menyehatkan jantung dan paru-paru.',
            'Koordinasi adalah kemampuan memadukan dua atau lebih gerakan secara serasi.',
            'Mengatur napas teratur mencegah cepat lelah selama senam.',
            'Kekompakan kelompok dicapai lewat mendengarkan irama yang sama.',
          ],
          kosakata: [
            { istilah: 'Koordinasi', arti: 'Kemampuan menyatukan beberapa gerakan berbeda secara rapi', contohKalimat: 'Kombinasi kaki dan tangan melatih koordinasi.' },
            { istilah: 'Aerobik', arti: 'Latihan fisik berirama yang memakai oksigen secara optimal', contohKalimat: 'Senam irama adalah contoh latihan aerobik.' },
            { istilah: 'Poros Gerak', arti: 'Titik tumpu atau sendi pusat putaran gerakan', contohKalimat: 'Sendi bahu menjadi poros ayunan lengan.' },
            { istilah: 'Tempo', arti: 'Cepat lambatnya ketukan musik pengiring', contohKalimat: 'Pemanasan memakai musik bertempo sedang.' },
            { istilah: 'Postur', arti: 'Sikap atau posisi tubuh saat berdiri dan bergerak', contohKalimat: 'Senam rutin menjaga postur tubuh tetap tegak.' },
          ],
          tahukahKamu:
            'Senam irama (rhythmic gymnastics) menggunakan alat seperti pita, simpai, bola, gada, dan tali dipertandingkan di Olimpiade sejak 1984.',
          rangkuman: [
            'Ayunan lengan berporos pada sendi bahu dengan gerakan luwes.',
            'Kombinasi langkah dan ayunan melatih koordinasi serta kebugaran jantung.',
            'Gunakan tempo sedang untuk pemanasan dan tempo lebih cepat untuk inti.',
          ],
          gambarCaption: 'Ilustrasi ayunan lengan terkoordinasi dengan hitungan irama.',
          gambarPrompt: 'Pelajar melakukan peregangan ayunan kedua lengan ke samping di atas matras taman',
          corePilgan: [
            {
              soal: 'Bagian tubuh yang menjadi poros atau pusat gerak saat melakukan ayunan lengan adalah ....',
              benar: 'Sendi bahu',
              salah: ['Pergelangan kaki', 'Lutut', 'Leher'],
              pembahasan: 'Ayunan lengan ke depan, belakang, maupun samping digerakkan dari sendi bahu.',
              level: 'mudah',
            },
            {
              soal: 'Menggabungkan langkah kaki rapat dengan ayunan dua lengan secara bersamaan terutama melatih ....',
              benar: 'Koordinasi gerak',
              salah: ['Daya ledak lempar', 'Kecepatan sprint 100 m', 'Kekuatan cengkeraman'],
              pembahasan: 'Memadukan gerak kaki, lengan, dan ketukan musik melatih koordinasi saraf dan otot.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'pjok-bab-6',
      no: 6,
      label: 'Bab 6',
      judul: 'Aktivitas Senam Lantai',
      ringkas: 'Teknik dasar keseimbangan, guling depan (forward roll), guling belakang, dan keselamatan di atas matras.',
      iconKey: 'activity',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'pjok-6-1',
          mapelId: 'pjok',
          mapelNama: 'PJOK',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Aktivitas Senam Lantai',
          subBabNo: 1,
          subBabJudul: 'Guling Depan (Forward Roll) dan Keselamatan Matras',
          ...BUKU,
          halamanBuku: 'hlm. 141–150',
          cp: 'Memahami dan mempraktikkan gerak spesifik keseimbangan dan guling depan dengan aman.',
          atp: 'Menjelaskan urutan teknik guling depan dan bagian tubuh yang pertama menyentuh matras.',
          pemantik: [
            'Mengapa saat guling depan dagu harus ditempelkan ke dada dan yang menyentuh matras adalah tengkuk, bukan ubun-ubun kepala?',
            'Mengapa senam lantai wajib menggunakan matras yang empuk?',
          ],
          pengertian:
            'Senam lantai adalah latihan senam yang dilakukan di atas lantai beralaskan matras. Guling depan (forward roll) adalah gerakan menggulingkan badan ke depan melalui tengkuk, punggung, pinggang, dan panggul bagian belakang.',
          contoh: [
            'Guling depan awalan jongkok (paling mudah bagi pemula kelas 7).',
            'Guling depan awalan berdiri di atas matras.',
            'Sikap pesawat terbang untuk melatih keseimbangan satu kaki.',
          ],
          penerapan:
            'Melatih kelenturan tulang belakang, keberanian, keseimbangan tubuh, serta refleks aman saat terjatuh.',
          penjelasan: [
            {
              subjudul: '1. Urutan Guling Depan Awalan Jongkok',
              paragraf:
                'Jongkok menghadap matras, letakkan kedua telapak tangan selebar bahu, angkat panggul, tempelkan dagu ke dada, masukkan kepala di antara kedua lengan, gulingkan badan mulai dari tengkuk → punggung → pinggang → peluk lutut hingga kembali jongkok.',
            },
            {
              subjudul: '2. Kesalahan Umum yang Harus Dihindari',
              paragraf:
                'Bertumpu pada puncak kepala (berisiko cedera leher), tangan terlalu sempit/lebar, atau badan tidak membulat sehingga gulingan miring ke samping.',
            },
          ],
          tabel: {
            judul: 'Tahapan Teknik Guling Depan yang Aman',
            headers: ['Tahap', 'Posisi Tubuh Benar', 'Kesalahan yang Dihindari'],
            rows: [
              ['Awalan', 'Jongkok/berdiri, kedua tangan selebar bahu', 'Tangan terlalu jauh dari kaki'],
              ['Tumpuan Kepala', 'Dagu menempel dada; tengkuk menyentuh matras', 'Bertumpu pada dahi/ubun-ubun'],
              ['Mengguling', 'Punggung membulat seperti bola', 'Punggung datar/kaku sehingga miring'],
              ['Akhiran', 'Peluk kedua lutut, jongkok lalu berdiri seimbang', 'Jatuh telentang ke belakang'],
            ],
          },
          hafalkan: [
            'Alat wajib pengaman senam lantai adalah matras (busa tebal).',
            'Bagian tubuh pertama menyentuh matras saat mengguling ke depan adalah TENGKUK (bukan ubun-ubun).',
            'Dagu WAJIB ditempelkan ke dada agar leher aman dan punggung membulat.',
            'Urutan perkenaan matras: tengkuk → punggung → pinggang → panggul belakang.',
            'Sikap akhir guling depan adalah jongkok dengan kedua lengan lurus ke depan.',
            'Latihan senam lantai selalu dilakukan di bawah pengawasan guru PJOK.',
          ],
          kosakata: [
            { istilah: 'Matras', arti: 'Alas busa empuk pelindung benturan dalam senam lantai', contohKalimat: 'Pastikan matras rata dan tidak licin sebelum latihan.' },
            { istilah: 'Tengkuk', arti: 'Bagian belakang leher di atas punggung', contohKalimat: 'Saat guling depan, tumpuan gulingan dimulai dari tengkuk.' },
            { istilah: 'Forward Roll', arti: 'Istilah bahasa Inggris untuk guling depan', contohKalimat: 'Siswa berlatih forward roll awalan jongkok.' },
            { istilah: 'Keseimbangan', arti: 'Kemampuan mempertahankan posisi tubuh agar tidak jatuh', contohKalimat: 'Sikap pesawat terbang melatih keseimbangan.' },
            { istilah: 'Peregangan', arti: 'Latihan mengulur otot dan sendi sebelum bergerak', contohKalimat: 'Peregangan leher penting sebelum senam lantai.' },
          ],
          tahukahKamu:
            'Ukuran standar lapangan senam lantai dalam kejuaraan resmi internasional adalah 12 meter × 12 meter.',
          rangkuman: [
            'Guling depan diawali jongkok/berdiri dan selalu menggunakan matras.',
            'Tengkuk (bukan puncak kepala) yang menyentuh matras pertama kali.',
            'Dagu menempel dada membuat tubuh membulat dan melindungi leher.',
          ],
          gambarCaption: 'Ilustrasi matras senam lantai dan keamanan latihan di ruang olahraga.',
          gambarPrompt: 'Matras senam biru tebal terhampar rapi di lantai aula olahraga sekolah yang bersih',
          corePilgan: [
            {
              soal: 'Saat melakukan guling depan (forward roll), bagian tubuh yang pertama kali menyentuh matras setelah kedua telapak tangan adalah ....',
              benar: 'Tengkuk (leher bagian belakang)',
              salah: ['Ubun-ubun kepala', 'Dahi', 'Siku tangan'],
              pembahasan: 'Bertumpu pada ubun-ubun berbahaya bagi leher; dagu harus menempel dada agar tengkuk menyentuh matras lebih dulu.',
              level: 'mudah',
            },
            {
              soal: 'Agar gulingan ke depan tidak miring ke kiri atau ke kanan, maka posisi kedua tangan tumpuan harus ....',
              benar: 'Selebar bahu dengan dorongan seimbang kiri dan kanan',
              salah: ['Satu tangan saja yang menumpu', 'Diletakkan di belakang pinggang', 'Menyilang di depan lutut'],
              pembahasan: 'Dorongan kedua tangan yang tidak seimbang menyebabkan arah gulingan berbelok.',
              level: 'sedang',
            },
          ],
        }),
        buildSubBab({
          id: 'pjok-6-2',
          mapelId: 'pjok',
          mapelNama: 'PJOK',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Aktivitas Senam Lantai',
          subBabNo: 2,
          subBabJudul: 'Guling Belakang, Sikap Lilin, dan Keseimbangan',
          ...BUKU,
          halamanBuku: 'hlm. 151–160',
          cp: 'Memahami gerak spesifik guling belakang (backward roll) dan sikap lilin beserta cara membantu teman.',
          atp: 'Menjelaskan posisi tangan saat guling belakang serta penopang tubuh pada sikap lilin.',
          pemantik: [
            'Di mana posisi kedua telapak tangan sebelum mengguling ke belakang?',
            'Mengapa dalam sikap lilin kedua kaki harus dirapatkan lurus ke atas?',
          ],
          pengertian:
            'Guling belakang (backward roll) adalah menggulingkan badan ke arah belakang melalui panggul, pinggang, punggung, dan tengkuk. Sikap lilin adalah gerak keseimbangan tidur telentang lalu mengangkat kedua kaki lurus rapat ke atas bertumpu pada pundak.',
          contoh: [
            'Guling belakang dengan telapak tangan menghadap ke atas di samping telinga.',
            'Sikap lilin dengan kedua tangan menopang pinggang agar tidak goyah.',
            'Berdiri satu kaki membentuk sikap pesawat terbang selama 10–15 detik.',
          ],
          penerapan:
            'Memperkuat otot perut, punggung, dan lengan serta melatih saling tolong-menolong (spotting) secara aman saat praktik olahraga.',
          penjelasan: [
            {
              subjudul: '1. Kunci Guling Belakang',
              paragraf:
                'Jongkok membelakangi matras, dagu menempel dada, kedua telapak tangan ditekuk di samping telinga menghadap ke atas. Jatuhkan panggul ke belakang, gulingkan punggung membulat, lalu dorong matras dengan kedua tangan hingga mendarat jongkok.',
            },
            {
              subjudul: '2. Teknik Sikap Lilin',
              paragraf:
                'Tidur telentang, angkat kedua kaki rapat lurus ke atas, topang pinggang dengan kedua tangan (siku menempel matras), tumpuan utama pada pundak dan kepala bagian belakang.',
            },
          ],
          tabel: {
            judul: 'Ringkasan Gerakan Senam Lantai Lanjutan',
            headers: ['Gerakan', 'Tumpuan Utama', 'Sikap Akhir'],
            rows: [
              ['Guling Belakang', 'Panggul → punggung → tengkuk & tolakan tangan', 'Jongkok seimbang, tangan ke depan'],
              ['Sikap Lilin', 'Pundak / bahu dengan tangan menopang pinggang', 'Menurunkan kaki perlahan kembali telentang'],
              ['Sikap Pesawat Terbang', 'Satu kaki tumpu terkuat', 'Berdiri tegak rapat'],
              ['Guling Lenting (pengenalan)', 'Tengkuk dan lecutan kedua kaki', 'Berdiri lenting (butuh bimbingan guru)'],
            ],
          },
          hafalkan: [
            'Guling belakang = backward roll; posisi awal membelakangi matras.',
            'Telapak tangan saat guling belakang berada di samping telinga menghadap ke atas.',
            'Urutan perkenaan guling belakang: panggul → pinggang → punggung → tengkuk.',
            'Tumpuan utama sikap lilin adalah pundak/bahu (dibantu siku menopang pinggang).',
            'Sikap lilin melatih keseimbangan serta kekuatan otot perut.',
            'Saat membantu teman (spotting), berdirilah di samping matras untuk mendorong pinggul/punggung secara lembut.',
          ],
          kosakata: [
            { istilah: 'Backward Roll', arti: 'Gerakan berguling ke arah belakang di atas matras', contohKalimat: 'Tolakan kedua tangan memudahkan backward roll.' },
            { istilah: 'Sikap Lilin', arti: 'Gerak mengangkat kedua kaki rapat lurus ke atas bertumpu pundak', contohKalimat: 'Tahan sikap lilin selama delapan hitungan.' },
            { istilah: 'Spotting', arti: 'Bantuan pengamanan dari guru/teman saat praktik senam', contohKalimat: 'Guru memberikan spotting di sisi matras.' },
            { istilah: 'Tolakan', arti: 'Dorongan kuat tangan atau kaki untuk memindahkan tubuh', contohKalimat: 'Tolakan tangan membantu melewati kepala.' },
            { istilah: 'Pundak', arti: 'Bagian bahu atas yang menjadi tumpuan sikap lilin', contohKalimat: 'Pundak menempel kuat di matras saat sikap lilin.' },
          ],
          tahukahKamu:
            'Posisi kaki lebih tinggi dari jantung pada sikap lilin membantu melancarkan aliran darah balik menuju jantung selama dilakukan dengan napas tenang.',
          rangkuman: [
            'Guling belakang memerlukan tolakan kedua tangan di samping telinga.',
            'Sikap lilin bertumpu pada pundak dengan kedua tangan menopang pinggang.',
            'Jangan menahan napas terlalu lama saat melakukan keseimbangan.',
          ],
          gambarCaption: 'Ilustrasi sikap keseimbangan di atas matras senam lantai.',
          gambarPrompt: 'Pelajar melakukan latihan keseimbangan satu kaki di atas matras olahraga bersih',
          corePilgan: [
            {
              soal: 'Saat melakukan sikap lilin, bagian tubuh yang menjadi tumpuan utama adalah ....',
              benar: 'Pundak / bahu (dibantu tangan menopang pinggang)',
              salah: ['Dahi dan hidung', 'Kedua lutut', 'Ujung jari kaki'],
              pembahasan: 'Sikap lilin bertumpu pada pundak dan kedua siku yang menopang pinggang agar leher tetap aman.',
              level: 'mudah',
            },
            {
              soal: 'Posisi kedua telapak tangan yang benar sebelum mengguling pada guling belakang adalah ....',
              benar: 'Di samping telinga dengan telapak menghadap ke atas',
              salah: ['Lurus di depan dada', 'Memegang pergelangan kaki', 'Dilipat di belakang punggung'],
              pembahasan: 'Telapak tangan di samping telinga menghadap ke atas agar siap menolak matras saat punggung berguling.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'pjok-bab-7',
      no: 7,
      label: 'Bab 7',
      judul: 'Aktivitas Kebugaran Jasmani',
      ringkas: 'Komponen kebugaran terkait kesehatan (daya tahan, kekuatan, kelentukan, komposisi tubuh) dan cara melatihnya.',
      iconKey: 'heart',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'pjok-7-1',
          mapelId: 'pjok',
          mapelNama: 'PJOK',
          babNo: 7,
          babLabel: 'Bab 7',
          babJudul: 'Aktivitas Kebugaran Jasmani',
          subBabNo: 1,
          subBabJudul: 'Komponen Kebugaran Jasmani Terkait Kesehatan',
          ...BUKU,
          halamanBuku: 'hlm. 163–172',
          cp: 'Memahami konsep dan latihan komponen kebugaran jasmani terkait kesehatan.',
          atp: 'Menyebutkan jenis latihan kekuatan otot (push-up, sit-up, back-up, squat) serta daya tahan jantung.',
          pemantik: [
            'Apa bedanya orang yang "sehat" dengan orang yang "bugar"?',
            'Latihan apa yang tepat untuk melatih kekuatan otot perut dan otot lengan di rumah tanpa alat mahal?',
          ],
          pengertian:
            'Kebugaran jasmani adalah kemampuan tubuh seseorang untuk melakukan aktivitas sehari-hari secara efisien tanpa mengalami kelelahan yang berarti, serta masih memiliki cadangan tenaga untuk kegiatan mendadak.',
          contoh: [
            'Daya tahan jantung-paru: jogging pagi, bersepeda, lompat tali (skipping), berenang.',
            'Kekuatan otot: push-up (lengan & dada), sit-up (perut), back-up (punggung), squat (tungkai/kaki).',
            'Kelentukan (fleksibilitas): mencium lutut, peregangan bahu.',
          ],
          penerapan:
            'Berolahraga ringan minimal 30 menit sebanyak 3–5 kali seminggu agar konsentrasi belajar meningkat dan tidak mudah mengantuk di kelas.',
          penjelasan: [
            {
              subjudul: '1. Empat Komponen Terkait Kesehatan',
              paragraf:
                'Daya tahan jantung-paru (kardiorespirasi), kekuatan otot (strength), daya tahan otot (muscular endurance), kelentukan (flexibility), dan komposisi tubuh ideal.',
            },
            {
              subjudul: '2. Menghitung Denyut Nadi',
              paragraf:
                'Denyut nadi dapat diraba di pergelangan tangan (arteri radialis) atau samping leher (arteri karotis). Rumus denyut nadi maksimal (DNM) = 220 − usia.',
            },
          ],
          rumus: {
            judul: 'Rumus Denyut Nadi Maksimal (DNM)',
            isi: 'DNM = 220 − Usia (tahun)    |    Zona latihan sehat = 60% – 85% × DNM',
            keterangan: 'Untuk siswa usia 13 tahun, DNM = 220 − 13 = 207 denyut per menit.',
          },
          tabel: {
            judul: 'Bentuk Latihan dan Otot / Komponen Sasaran',
            headers: ['Bentuk Latihan', 'Komponen Kebugaran', 'Otot / Organ Sasaran'],
            rows: [
              ['Push-up', 'Kekuatan & daya tahan otot', 'Otot lengan (trisep), bahu, dan dada'],
              ['Sit-up / Plank', 'Kekuatan & daya tahan otot', 'Otot perut (abdomen)'],
              ['Back-up', 'Kekuatan otot', 'Otot punggung'],
              ['Squat / Naik-turun bangku', 'Kekuatan & daya tahan otot', 'Otot paha dan tungkai kaki'],
              ['Jogging / Skipping', 'Daya tahan kardiorespirasi', 'Jantung dan paru-paru'],
            ],
          },
          hafalkan: [
            'Kebugaran jasmani = mampu beraktivitas tanpa kelelahan berarti + punya cadangan tenaga.',
            'Push-up melatih otot lengan/dada; sit-up melatih otot perut; back-up melatih otot punggung.',
            'Squat jump / naik-turun bangku melatih kekuatan otot tungkai kaki.',
            'Jogging, bersepeda, dan renang melatih daya tahan jantung dan paru-paru.',
            'Rumus Denyut Nadi Maksimal (DNM) = 220 − usia.',
            'Kelentukan (flexibility) dilatih dengan peregangan (stretching) statis maupun dinamis.',
          ],
          kosakata: [
            { istilah: 'Kardiorespirasi', arti: 'Daya tahan sistem jantung dan paru-paru', contohKalimat: 'Lari santai rutin meningkatkan kardiorespirasi.' },
            { istilah: 'Strength', arti: 'Kekuatan otot menahan atau mengangkat beban', contohKalimat: 'Push-up melatih strength otot lengan.' },
            { istilah: 'Denyut Nadi', arti: 'Detakan pembuluh arteri akibat pompa jantung per menit', contohKalimat: 'Hitung denyut nadi istirahat selama 60 detik.' },
            { istilah: 'Stretching', arti: 'Peregangan otot untuk menjaga kelentukan sendi', contohKalimat: 'Lakukan stretching setelah duduk belajar lama.' },
            { istilah: 'Komposisi Tubuh', arti: 'Perbandingan massa lemak dan massa otot/tulang dalam tubuh', contohKalimat: 'Olahraga dan makan seimbang menjaga komposisi tubuh.' },
          ],
          tahukahKamu:
            'Denyut nadi istirahat normal remaja SMP berkisar antara 60 hingga 100 kali per menit.',
          rangkuman: [
            'Push-up (lengan), sit-up (perut), back-up (punggung), squat (tungkai).',
            'DNM = 220 − usia; ukur nadi di pergelangan tangan atau leher.',
            'Olahraga teratur meningkatkan kebugaran sekaligus fokus belajar.',
          ],
          gambarCaption: 'Ilustrasi latihan kebugaran jasmani siswa di lapangan sekolah.',
          gambarPrompt: 'Ikon peralatan kebugaran: tali skipping, botol air minum, sepatu lari, dan stopwatch',
          corePilgan: [
            {
              soal: 'Jika seorang siswa kelas 7 berusia 13 tahun, berapakah Denyut Nadi Maksimal (DNM)-nya?',
              benar: '207 denyut/menit',
              salah: ['197 denyut/menit', '213 denyut/menit', '180 denyut/menit'],
              pembahasan: 'DNM = 220 − usia = 220 − 13 = 207 denyut per menit.',
              level: 'mudah',
            },
            {
              soal: 'Pasangan latihan dan otot sasaran yang tepat adalah ....',
              benar: 'Back-up untuk melatih otot punggung',
              salah: ['Sit-up untuk melatih otot telinga', 'Push-up untuk melatih otot betis', 'Mencium lutut untuk melatih jantung'],
              pembahasan: 'Back-up melatih otot punggung, sit-up otot perut, dan push-up otot lengan/dada.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'pjok-7-2',
          mapelId: 'pjok',
          mapelNama: 'PJOK',
          babNo: 7,
          babLabel: 'Bab 7',
          babJudul: 'Aktivitas Kebugaran Jasmani',
          subBabNo: 2,
          subBabJudul: 'Pengukuran Kebugaran & Prinsip Latihan FITT',
          ...BUKU,
          halamanBuku: 'hlm. 173–182',
          cp: 'Mengetahui cara mengukur tingkat kebugaran jasmani sederhana dan prinsip latihan aman.',
          atp: 'Menjelaskan prinsip FITT dan jenis tes kebugaran (kecepatan, kelincahan, lari jarak sedang).',
          pemantik: [
            'Mengapa lari zig-zag (shuttle run) digunakan untuk mengukur kelincahan?',
            'Apa kepanjangan dari prinsip latihan FITT?',
          ],
          pengertian:
            'Pengukuran kebugaran jasmani adalah tes sederhana untuk mengetahui tingkat daya tahan, kekuatan, kecepatan, dan kelincahan tubuh, sedangkan prinsip FITT (Frequency, Intensity, Time, Type) adalah panduan menyusun program latihan yang aman.',
          contoh: [
            'Lari bolak-balik (shuttle run) dan lari zig-zag mengukur kelincahan (agility).',
            'Lari jarak pendek 50/60 meter mengukur kecepatan (speed).',
            'Lari 800 m (putri) / 1.000 m (putra) mengukur daya tahan jantung-paru.',
          ],
          penerapan:
            'Menyusun jadwal olahraga mingguan pribadi yang terukur, tidak memaksakan beban terlalu berat mendadak, dan cukup tidur 8–9 jam.',
          penjelasan: [
            {
              subjudul: '1. Prinsip FITT',
              paragraf:
                'Frequency (berapa kali per minggu: 3–5×), Intensity (ringan/sedang/berat), Time (durasi: 20–60 menit), dan Type (jenis olahraga sesuai tujuan).',
            },
            {
              subjudul: '2. Istirahat dan Hidrasi',
              paragraf:
                'Otot berkembang justru saat istirahat dan tidur cukup. Minum air putih yang cukup sebelum, saat jeda, dan sesudah olahraga mencegah dehidrasi terutama di cuaca hangat Sidoarjo.',
            },
          ],
          tabel: {
            judul: 'Prinsip Latihan FITT untuk Remaja SMP',
            headers: ['Huruf', 'Kepanjangan', 'Anjuran untuk Siswa Kelas 7'],
            rows: [
              ['F', 'Frequency (Frekuensi)', '3 – 5 kali dalam seminggu'],
              ['I', 'Intensity (Intensitas)', 'Sedang (masih bisa berbicara singkat saat jogging)'],
              ['T', 'Time (Durasi/Waktu)', '30 – 60 menit per sesi'],
              ['T', 'Type (Jenis Latihan)', 'Jogging, sepeda, renang, senam, permainan bola'],
            ],
          },
          hafalkan: [
            'Prinsip FITT: Frequency (frekuensi), Intensity (intensitas), Time (waktu), Type (jenis).',
            'Shuttle run (lari bolak-balik) dan lari zig-zag melatih kelincahan (agility).',
            'Lari sprint 50 m melatih kecepatan (speed).',
            'Indeks Massa Tubuh (IMT) = Berat badan (kg) ÷ [Tinggi badan (m)]².',
            'Kebutuhan tidur sehat remaja SMP sekitar 8–9 jam per malam.',
            'Minum air putih mencegah dehidrasi saat berolahraga di cuaca panas.',
          ],
          kosakata: [
            { istilah: 'Agility', arti: 'Kelincahan mengubah arah gerak dengan cepat tanpa jatuh', contohKalimat: 'Shuttle run efektif meningkatkan agility.' },
            { istilah: 'Shuttle Run', arti: 'Tes lari bolak-balik memindahkan benda/melewati garis', contohKalimat: 'Siswa mengikuti tes shuttle run di lapangan.' },
            { istilah: 'Dehidrasi', arti: 'Kondisi tubuh kekurangan cairan', contohKalimat: 'Bawa botol minum agar terhindar dari dehidrasi.' },
            { istilah: 'IMT', arti: 'Indeks Massa Tubuh untuk menilai status berat badan ideal', contohKalimat: 'IMT dihitung dari berat dan tinggi badan.' },
            { istilah: 'Overtraining', arti: 'Latihan berlebihan tanpa istirahat yang cukup', contohKalimat: 'Overtraining dapat memicu cedera dan kelelahan.' },
          ],
          tahukahKamu:
            'WHO merekomendasikan anak dan remaja usia 5–17 tahun melakukan aktivitas fisik intensitas sedang hingga berat rata-rata 60 menit per hari.',
          rangkuman: [
            'Gunakan prinsip FITT agar olahraga teratur dan aman.',
            'Shuttle run mengukur kelincahan; lari jarak sedang mengukur daya tahan.',
            'Air putih dan tidur cukup sama pentingnya dengan latihan fisik.',
          ],
          gambarCaption: 'Ilustrasi lintasan lari zig-zag (shuttle run) dengan kerucut latihan.',
          gambarPrompt: 'Lima kerucut olahraga oranye tersusun zig-zag di atas rumput lapangan hijau',
          corePilgan: [
            {
              soal: 'Bentuk tes kebugaran jasmani berupa lari bolak-balik (shuttle run) bertujuan melatih dan mengukur ....',
              benar: 'Kelincahan (agility)',
              salah: ['Kelentukan leher', 'Kekuatan jari', 'Keseimbangan tidur'],
              pembahasan: 'Mengubah arah lari dengan cepat saat shuttle run mengukur kelincahan (agility).',
              level: 'mudah',
            },
            {
              soal: 'Dalam prinsip latihan FITT, huruf pertama "F" (Frequency) menunjukkan ....',
              benar: 'Berapa kali latihan dilakukan dalam seminggu',
              salah: ['Harga sepatu yang dipakai', 'Makanan kesukaan atlet', 'Tinggi badan peserta'],
              pembahasan: 'Frequency adalah jumlah sesi latihan dalam satu minggu (dianjurkan 3–5 kali).',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'pjok-bab-8',
      no: 8,
      label: 'Bab 8',
      judul: 'Pola Makan Sehat, Bergizi, dan Seimbang',
      ringkas: 'Zat gizi makro & mikro, pedoman Isi Piringku, serta bahaya kekurangan dan kelebihan gizi.',
      iconKey: 'apple',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'pjok-8-1',
          mapelId: 'pjok',
          mapelNama: 'PJOK',
          babNo: 8,
          babLabel: 'Bab 8',
          babJudul: 'Pola Makan Sehat, Bergizi, dan Seimbang',
          subBabNo: 1,
          subBabJudul: 'Enam Zat Gizi Utama dan Fungsinya',
          ...BUKU,
          halamanBuku: 'hlm. 217–228',
          cp: 'Menganalisis fungsi zat gizi makanan serta menyusun menu sehat bergizi seimbang.',
          atp: 'Mengelompokkan karbohidrat, protein, lemak, vitamin, mineral, dan air beserta contoh sumber lokal.',
          pemantik: [
            'Ikan bandeng dan tempe sangat mudah didapat di Sidoarjo. Zat gizi utama apa yang terkandung di dalamnya?',
            'Mengapa sarapan sebelum berangkat sekolah sangat penting?',
          ],
          pengertian:
            'Makanan bergizi seimbang adalah susunan pangan sehari-hari yang mengandung zat gizi dalam jenis dan jumlah sesuai kebutuhan tubuh: karbohidrat, protein, lemak, vitamin, mineral, dan air.',
          contoh: [
            'Zat tenaga (karbohidrat & lemak): nasi, kentang, jagung, roti, alpukat, minyak zaitun.',
            'Zat pembangun (protein): ikan bandeng, telur, ayam, udang (hewani); tahu, tempe, kacang (nabati).',
            'Zat pengatur (vitamin & mineral): bayam, wortel, jeruk, pepaya, pisang, susu.',
          ],
          penerapan:
            'Membiasakan sarapan sehat, membawa bekal makanan bergizi ke sekolah, dan mengurangi minuman tinggi gula serta jajanan berpemanis buatan.',
          penjelasan: [
            {
              subjudul: '1. Triguna Makanan',
              paragraf:
                'Makanan memiliki tiga fungsi pokok (Triguna): (1) Sumber tenaga (karbohidrat & lemak), (2) Zat pembangun untuk pertumbuhan remaja (protein), dan (3) Zat pengatur proses tubuh (vitamin, mineral, air).',
            },
            {
              subjudul: '2. Vitamin Larut Lemak vs Larut Air',
              paragraf:
                'Vitamin A, D, E, dan K larut dalam lemak. Vitamin B dan C larut dalam air sehingga perlu diasup secara rutin setiap hari.',
            },
          ],
          tabel: {
            judul: 'Enam Zat Gizi Utama dan Contoh Sumbernya',
            headers: ['Zat Gizi', 'Fungsi Utama', 'Contoh Sumber Pangan'],
            rows: [
              ['Karbohidrat', 'Sumber tenaga utama tubuh', 'Nasi, jagung, ubi, singkong, roti'],
              ['Protein', 'Membangun & memperbaiki sel tubuh', 'Ikan bandeng, telur, tahu, tempe'],
              ['Lemak', 'Cadangan energi & pelarut vitamin ADEK', 'Alpukat, kacang-kacangan, ikan, minyak'],
              ['Vitamin', 'Mengatur fungsi organ & daya tahan', 'Wortel (A), jeruk (C), sinar pagi (D)'],
              ['Mineral', 'Pembentukan tulang, gigi, & sel darah', 'Kalsium (susu), zat besi (bayam/hati)'],
              ['Air', 'Mengatur suhu & mengangkut zat gizi', 'Air putih bersih (min. 8 gelas/hari)'],
            ],
          },
          hafalkan: [
            'Enam zat gizi utama: karbohidrat, protein, lemak, vitamin, mineral, dan air.',
            'Triguna makanan: zat tenaga (karbohidrat/lemak), pembangun (protein), pengatur (vitamin/mineral).',
            'Vitamin larut lemak: A, D, E, K. Vitamin larut air: B dan C.',
            'Vitamin A baik untuk mata; Vitamin C untuk daya tahan tubuh; Vitamin D & kalsium untuk tulang.',
            'Zat besi (bayam, daging, hati) mencegah anemia (kurang darah).',
            'Anjuran minum air putih sekitar 8 gelas (±2 liter) per hari.',
          ],
          kosakata: [
            { istilah: 'Triguna Makanan', arti: 'Tiga fungsi utama makanan: tenaga, pembangun, pengatur', contohKalimat: 'Menu bekal harus memenuhi triguna makanan.' },
            { istilah: 'Protein Hewani', arti: 'Protein yang berasal dari hewan (ikan, telur, daging)', contohKalimat: 'Ikan bandeng kaya akan protein hewani dan omega-3.' },
            { istilah: 'Protein Nabati', arti: 'Protein yang berasal dari tumbuhan (tempe, tahu, kacang)', contohKalimat: 'Tempe adalah sumber protein nabati yang terjangkau.' },
            { istilah: 'Anemia', arti: 'Kekurangan sel darah merah/hemoglobin karena kurang zat besi', contohKalimat: 'Makan sayur hijau membantu mencegah anemia.' },
            { istilah: 'Kalori', arti: 'Satuan energi yang dihasilkan oleh makanan', contohKalimat: 'Kebutuhan kalori remaja disesuaikan dengan aktivitas.' },
          ],
          tahukahKamu:
            'Ikan bandeng khas Sidoarjo memiliki kandungan protein tinggi dan asam lemak omega-3 yang sangat baik untuk perkembangan otak pelajar!',
          rangkuman: [
            'Tubuh memerlukan enam zat gizi: karbohidrat, protein, lemak, vitamin, mineral, air.',
            'Remaja kelas 7 sedang masa pertumbuhan sehingga butuh cukup protein.',
            'Vitamin A, D, E, K larut lemak; vitamin B dan C larut air.',
          ],
          gambarCaption: 'Skema porsi sehat "Isi Piringku" (Kemenkes RI).',
          gambarPrompt: 'Diagram porsi piring makan seimbang berisi nasi, lauk ikan, sayur, dan buah',
          diagramType: 'gizi',
          corePilgan: [
            {
              soal: 'Kelompok vitamin yang larut dalam lemak adalah ....',
              benar: 'Vitamin A, D, E, dan K',
              salah: ['Vitamin B dan C', 'Vitamin A, B, dan C', 'Hanya vitamin C'],
              pembahasan: 'Vitamin A, D, E, dan K larut dalam lemak (mudah dihafal: ADEK), sedangkan B dan C larut dalam air.',
              level: 'mudah',
            },
            {
              soal: 'Zat gizi utama pada ikan bandeng, telur, tahu, dan tempe yang berfungsi sebagai zat pembangun adalah ....',
              benar: 'Protein',
              salah: ['Karbohidrat', 'Serat', 'Garam'],
              pembahasan: 'Protein berfungsi membangun sel baru, mendukung pertumbuhan tinggi, dan memperbaiki jaringan rusak.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'pjok-8-2',
          mapelId: 'pjok',
          mapelNama: 'PJOK',
          babNo: 8,
          babLabel: 'Bab 8',
          babJudul: 'Pola Makan Sehat, Bergizi, dan Seimbang',
          subBabNo: 2,
          subBabJudul: 'Pedoman "Isi Piringku" & Pengaruh Gizi bagi Kesehatan',
          ...BUKU,
          halamanBuku: 'hlm. 229–238',
          cp: 'Menerapkan pedoman gizi seimbang ("Isi Piringku") dan mencegah gangguan gizi.',
          atp: 'Menjelaskan proporsi Isi Piringku, 4 pilar gizi seimbang, serta batas konsumsi gula-garam-lemak.',
          pemantik: [
            'Mengapa semboyan lama "4 Sehat 5 Sempurna" kini disempurnakan menjadi "Pedoman Gizi Seimbang / Isi Piringku"?',
            'Apa bahaya terlalu sering mengonsumsi makanan cepat saji dan minuman boba tinggi gula?',
          ],
          pengertian:
            'Isi Piringku adalah panduan resmi Kementerian Kesehatan RI untuk satu kali porsi makan: ½ piring diisi sayur dan buah, ½ piring lagi diisi makanan pokok (2/3) dan lauk pauk (1/3), disertai cuci tangan, air putih, dan aktivitas fisik.',
          contoh: [
            'Bekal seimbang: nasi (pokok), bandeng goreng/presto + tempe (lauk), tumis kangkung (sayur), potongan pepaya (buah).',
            'Batas aman harian GGL (Gula 4 sdm, Garam 1 sdt, Lemak 5 sdm).',
            'Membaca label nilai gizi dan tanggal kedaluwarsa sebelum membeli jajanan kemasan.',
          ],
          penerapan:
            'Mencuci tangan dengan sabun sebelum makan, membatasi camilan terlalu asin/manis, dan memantau berat badan secara berkala.',
          penjelasan: [
            {
              subjudul: '1. Empat Pilar Gizi Seimbang',
              paragraf:
                '(1) Mengonsumsi aneka ragam pangan, (2) Membiasakan perilaku hidup bersih dan sehat (PHBS), (3) Melakukan aktivitas fisik, dan (4) Memantau berat badan normal secara teratur.',
            },
            {
              subjudul: '2. Dampak Gizi Kurang dan Gizi Lebih',
              paragraf:
                'Kekurangan gizi menyebabkan tubuh lemah, stunting, mudah sakit, dan sulit fokus belajar. Kelebihan gizi (terutama gula/lemak) memicu obesitas dan risiko diabetes di usia muda.',
            },
          ],
          tabel: {
            judul: 'Porsi Panduan "Isi Piringku" Kemenkes RI',
            headers: ['Bagian Piring', 'Komposisi', 'Contoh Menu Lokal'],
            rows: [
              ['1/3 Piring (2/3 dr ½)', 'Makanan Pokok', 'Nasi putih/merah, jagung, kentang'],
              ['1/6 Piring (1/3 dr ½)', 'Lauk Pauk', 'Ikan bandeng, telur, ayam, tempe, tahu'],
              ['1/3 Piring (2/3 dr ½)', 'Sayuran', 'Sayur asem, bayam, capcay, kangkung'],
              ['1/6 Piring (1/3 dr ½)', 'Buah-buahan', 'Pisang, pepaya, jeruk, semangka'],
            ],
          },
          hafalkan: [
            'Isi Piringku: 50% sayur & buah, 50% makanan pokok & lauk pauk.',
            'Empat pilar gizi seimbang: pangan beragam, hidup bersih (PHBS), aktivitas fisik, pantau berat badan.',
            'Rumus batas aman GGL per hari: Gula 4 sdm (50 g), Garam 1 sdt (5 g), Lemak 5 sdm (67 g) → G4 G1 L5.',
            'Obesitas adalah penumpukan lemak berlebih akibat asupan kalori melebihi energi yang dibakar.',
            'Stunting adalah gangguan pertumbuhan tinggi badan akibat kekurangan gizi kronis.',
            'Selalu cek tanggal kedaluwarsa dan izin edar BPOM pada kemasan makanan.',
          ],
          kosakata: [
            { istilah: 'Obesitas', arti: 'Kelebihan berat badan karena penumpukan lemak berlebih', contohKalimat: 'Kurang gerak dan banyak gula dapat memicu obesitas.' },
            { istilah: 'Stunting', arti: 'Gangguan tumbuh kembang akibat kekurangan gizi jangka panjang', contohKalimat: 'Asupan protein hewani mencegah stunting.' },
            { istilah: 'PHBS', arti: 'Perilaku Hidup Bersih dan Sehat', contohKalimat: 'Cuci tangan pakai sabun adalah bagian dari PHBS.' },
            { istilah: 'GGL', arti: 'Singkatan dari Gula, Garam, dan Lemak', contohKalimat: 'Ingat anjuran G4 G1 L5 untuk membatasi GGL.' },
            { istilah: 'BPOM', arti: 'Badan Pengawas Obat dan Makanan Republik Indonesia', contohKalimat: 'Pastikan camilan kemasan terdaftar di BPOM.' },
          ],
          tahukahKamu:
            'Kemenkes RI memperkenalkan kode mudah hafal "G4 G1 L5": maksimal 4 sendok makan gula, 1 sendok teh garam, dan 5 sendok makan minyak/lemak per hari.',
          rangkuman: [
            'Isi Piringku menyeimbangkan porsi karbohidrat, protein, sayur, dan buah.',
            'Gizi seimbang wajib didukung olahraga, cuci tangan, dan minum air putih.',
            'Batasi gula, garam, dan lemak dengan aturan G4 G1 L5.',
          ],
          gambarCaption: 'Skema porsi seimbang Isi Piringku dan anjuran G4 G1 L5.',
          gambarPrompt: 'Piring sehat dibagi empat bagian sayur buah nasi dan ikan',
          diagramType: 'gizi',
          corePilgan: [
            {
              soal: 'Menurut pedoman "Isi Piringku" Kemenkes RI, setengah (50%) dari piring makan sebaiknya diisi oleh ....',
              benar: 'Sayuran dan buah-buahan',
              salah: ['Nasi dan mi instan saja', 'Gorengan dan kerupuk', 'Permen dan minuman manis'],
              pembahasan: 'Setengah piring diisi sayur (2/3) dan buah (1/3); setengah lainnya makanan pokok dan lauk pauk.',
              level: 'mudah',
            },
            {
              soal: 'Arti anjuran "G4 G1 L5" untuk batas maksimal konsumsi harian adalah ....',
              benar: 'Gula 4 sdm, Garam 1 sdt, Lemak 5 sdm',
              salah: ['Gula 4 gelas, Garam 1 mangkuk, Lemak 5 botol', 'Gula 1 sdm, Garam 4 sdm, Lemak 5 kg', 'Gandum 4 kg, Gula 1 kg, Lauk 5 porsi'],
              pembahasan: 'Batas harian dewasa/remaja: 4 sendok makan gula, 1 sendok teh garam, dan 5 sendok makan lemak/minyak.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
