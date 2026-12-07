import type { MapelData } from '../../types/curriculum';
import { buildSubBab } from '../questionBuilder';

const BUKU = {
  bukuJudul: 'Pendidikan Agama Islam dan Budi Pekerti untuk SMP Kelas VII',
  bukuPenulis: 'Rudi Ahmad Suryadi & Sumiyati',
  bukuTahun: 2021,
};

export const PAI_DATA: MapelData = {
  id: 'pai',
  nama: 'Pendidikan Agama Islam & Budi Pekerti',
  singkatan: 'PAI',
  agamaDefault: 'Islam',
  agamaLainTersedia: ['Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'],
  accentHex: '#059669',
  blockTone: 'emerald',
  deskripsi:
    'Tadabur alam semesta (Al-Anbiya: 30 & Al-A’raf: 54), iman kepada malaikat, menghindari gibah & tabayun, rukhsah ibadah, dan peradaban Islam di Andalusia.',
  bukuUtama: `${BUKU.bukuJudul} (Kemendikbudristek, ${BUKU.bukuTahun})`,
  kurikulum: 'Kurikulum Merdeka Fase D · Semester Genap',
  verifikasi: true,
  babs: [
    {
      id: 'pai-bab-6',
      no: 6,
      label: 'Bab 6',
      judul: 'Alam Semesta sebagai Tanda Kekuasaan Allah Swt.',
      ringkas: 'Memahami Q.S. al-Anbiya/21:30, Q.S. al-A’raf/7:54, hukum tajwid gunnah, dan menjaga kelestarian alam.',
      iconKey: 'globe',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'pai-6-1',
          mapelId: 'pai',
          mapelNama: 'PAI & Budi Pekerti',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Alam Semesta sebagai Tanda Kekuasaan Allah Swt.',
          subBabNo: 1,
          subBabJudul: 'Membaca & Memahami Q.S. al-Anbiya/21:30 dan al-A’raf/7:54',
          ...BUKU,
          halamanBuku: 'hlm. 129–139',
          cp: 'Memahami ayat Al-Qur’an dan hadis tentang penciptaan alam semesta serta hukum bacaan gunnah.',
          atp: 'Membaca, mengidentifikasi bacaan gunnah, dan menjelaskan isi kandungan Q.S. al-Anbiya/21:30 serta al-A’raf/7:54.',
          pemantik: [
            'Pernahkah kamu mengamati aliran Sungai Porong atau tambak bandeng saat pagi hari? Siapa yang mengatur keseimbangan air dan matahari?',
            'Mengapa Al-Qur’an menegaskan bahwa setiap makhluk hidup berasal dari air?',
          ],
          pengertian:
            'Q.S. al-Anbiya/21:30 dan Q.S. al-A’raf/7:54 adalah ayat Al-Qur’an yang menjelaskan penciptaan langit, bumi, air sebagai sumber kehidupan, serta pergantian siang dan malam sebagai bukti kekuasaan Allah Swt.',
          contoh: [
            'Air Sungai Porong dan air hujan mengairi sawah serta tambak bandeng di Kabupaten Sidoarjo.',
            'Hukum bacaan gunnah pada huruf nun bertasydid (نّ) dan mim bertasydid (مّ) dibaca mendengung 2–3 harakat.',
            'Pergantian siang untuk belajar di sekolah dan malam untuk beristirahat di rumah.',
          ],
          penerapan:
            'Membiasakan membaca Al-Qur’an dengan tajwid benar (khususnya gunnah) serta bersyukur atas nikmat alam dengan menjaga kebersihan air dan lingkungan sekolah di Porong.',
          penjelasan: [
            {
              subjudul: '1. Kandungan Q.S. al-Anbiya/21:30',
              paragraf:
                'Ayat ini menyatakan bahwa langit dan bumi dahulu merupakan satu kesatuan yang padu (ratqan), lalu Allah memisahkannya (fataqnahuma). Selain itu, Allah menjadikan segala sesuatu yang hidup berasal dari air.',
              poin: [
                'Langit dan bumi awalnya menyatu lalu dipisahkan oleh kekuasaan Allah Swt.',
                'Air merupakan unsur pokok bagi seluruh makhluk hidup (manusia, hewan, tumbuhan).',
                'Manusia diajak berpikir ilmiah sekaligus beriman kepada Sang Pencipta.',
              ],
            },
            {
              subjudul: '2. Kandungan Q.S. al-A’raf/7:54 & Hukum Gunnah',
              paragraf:
                'Allah Swt. menciptakan langit dan bumi dalam enam masa (sittati ayyam), mengatur matahari, bulan, dan bintang agar tunduk pada perintah-Nya. Saat membaca ayat tersebut, perhatikan bacaan gunnah yang berdengung di pangkal hidung (khaisyum).',
            },
          ],
          tabel: {
            judul: 'Ringkasan Pokok Bahasan Ayat Penciptaan Alam',
            headers: ['Surah & Ayat', 'Pokok Isi Kandungan', 'Pelajaran bagi Siswa'],
            rows: [
              ['Q.S. al-Anbiya/21:30', 'Langit dan bumi semula padu lalu dipisahkan; makhluk hidup dari air', 'Menghemat air dan gemar belajar sains'],
              ['Q.S. al-A’raf/7:54', 'Penciptaan langit-bumi dalam enam masa; pengaturan siang-malam', 'Disiplin waktu antara belajar dan ibadah'],
              ['Gunnah (نّ / مّ)', 'Huruf nun atau mim bertasydid dibaca mendengung 2 harakat', 'Membaca Al-Qur’an tartil dan teliti'],
              ['Khalifah fi al-Ard', 'Peran manusia sebagai pengelola dan penjaga bumi', 'Tidak membuang sampah ke sungai'],
            ],
          },
          hafalkan: [
            'Q.S. al-Anbiya/21:30 menjelaskan langit dan bumi awalnya padu lalu dipisahkan oleh Allah Swt.',
            'Semua makhluk hidup dijadikan Allah Swt. dari air (al-ma’).',
            'Q.S. al-A’raf/7:54 menjelaskan penciptaan langit dan bumi dalam enam masa (sittati ayyam).',
            'Matahari, bulan, dan bintang beredar teratur karena tunduk pada perintah Allah Swt.',
            'Gunnah terjadi apabila ada huruf nun bertasydid (نّ) atau mim bertasydid (مّ).',
            'Cara membaca gunnah yaitu mendengung dari rongga hidung (khaisyum) selama 2–3 harakat.',
          ],
          kosakata: [
            { istilah: 'Gunnah', arti: 'Bacaan dengung pada huruf nun atau mim bertasydid', contohKalimat: 'Lafaz inna (إِنَّ) dibaca gunnah dengan dengung lembut.' },
            { istilah: 'Sittati Ayyam', arti: 'Enam masa atau enam tahapan penciptaan alam semesta', contohKalimat: 'Langit dan bumi diciptakan dalam sittati ayyam.' },
            { istilah: 'Tadabur Alam', arti: 'Merenungi ciptaan Allah untuk menambah keimanan', contohKalimat: 'Siswa melakukan tadabur alam di kawasan mangrove Sidoarjo.' },
            { istilah: 'Khaisyum', arti: 'Rongga pangkal hidung tempat keluarnya suara dengung', contohKalimat: 'Makhraj bacaan gunnah berasal dari khaisyum.' },
            { istilah: 'Ratqan', arti: 'Suatu kesatuan yang padu sebelum dipisahkan', contohKalimat: 'Dalam Q.S. al-Anbiya:30 langit dan bumi dahulu bersifat ratqan.' },
          ],
          tahukahKamu:
            'Sekitar 70% permukaan bumi tertutup air, dan sekitar 60% tubuh manusia tersusun atas air—selaras dengan pesan Al-Qur’an bahwa air adalah sumber kehidupan.',
          rangkuman: [
            'Q.S. al-Anbiya/21:30 menegaskan penyatuan awal langit-bumi serta pentingnya air.',
            'Q.S. al-A’raf/7:54 menerangkan enam masa penciptaan dan keteraturan benda langit.',
            'Hukum gunnah berlaku pada nun bertasydid dan mim bertasydid.',
            'Meneliti alam semesta dapat memperkuat iman dan rasa syukur.',
          ],
          gambarCaption: 'Ilustrasi ekosistem perairan dan tanaman bakau sebagai tanda kebesaran Allah Swt. (ilustrasi AI).',
          gambarPrompt: 'Pemandangan alam pagi hari dengan sungai jernih, sawah hijau, dan matahari terbit',
          corePilgan: [
            {
              soal: 'Menurut Q.S. al-Anbiya/21:30, unsur utama yang dijadikan Allah Swt. sebagai sumber segala sesuatu yang hidup adalah ....',
              benar: 'Air',
              salah: ['Api', 'Besi', 'Pasir'],
              pembahasan: 'Pada Q.S. al-Anbiya/21:30 disebutkan "wa ja’alna minal-ma’i kulla syai’in hayy" yang artinya Kami jadikan dari air segala sesuatu yang hidup.',
              level: 'mudah',
            },
            {
              soal: 'Dalam Q.S. al-A’raf/7:54, berapa lama tahapan penciptaan langit dan bumi oleh Allah Swt.?',
              benar: 'Enam masa (sittati ayyam)',
              salah: ['Tiga masa', 'Lima masa', 'Sembilan masa'],
              pembahasan: 'Q.S. al-A’raf/7:54 secara tegas menyebut penciptaan langit dan bumi dalam enam masa (sittati ayyam).',
              level: 'mudah',
            },
            {
              soal: 'Saat membaca lafaz إِنَّ (inna) dan ثُمَّ (tsumma), hukum tajwid yang berlaku adalah ....',
              benar: 'Gunnah',
              salah: ['Izhar halqi', 'Qalqalah kubra', 'Mad wajib muttasil'],
              pembahasan: 'Huruf nun bertasydid (نّ) dan mim bertasydid (مّ) wajib dibaca gunnah (mendengung 2–3 harakat).',
              level: 'sedang',
            },
            {
              soal: 'Di dekat sekolahmu di Porong terdapat saluran air yang mulai dipenuhi sampah plastik. Sikap yang paling sesuai dengan Q.S. al-Anbiya/21:30 adalah ....',
              benar: 'Mengajak teman kerja bakti membersihkan saluran dan membuang sampah pada tempatnya',
              salah: ['Membiarkan saja karena bukan tugas siswa', 'Ikut membuang bungkus jajanan ke selokan', 'Menutup saluran air agar tidak terlihat'],
              pembahasan: 'Memahami air sebagai sumber kehidupan menuntut kita menjaga kebersihan sungai dan saluran air.',
              level: 'sulit',
            },
          ],
        }),
        buildSubBab({
          id: 'pai-6-2',
          mapelId: 'pai',
          mapelNama: 'PAI & Budi Pekerti',
          babNo: 6,
          babLabel: 'Bab 6',
          babJudul: 'Alam Semesta sebagai Tanda Kekuasaan Allah Swt.',
          subBabNo: 2,
          subBabJudul: 'Semangat Menuntut Ilmu & Melestarikan Lingkungan',
          ...BUKU,
          halamanBuku: 'hlm. 140–149',
          cp: 'Memahami hadis tentang keutamaan menuntut ilmu serta perilaku cinta ilmu dan peduli lingkungan.',
          atp: 'Menjelaskan isi hadis menuntut ilmu dan menerapkan sikap pelestarian alam dalam kehidupan sehari-hari.',
          pemantik: [
            'Mengapa menuntut ilmu dimudahkan jalannya menuju surga?',
            'Bagaimana ilmu pengetahuan membantu warga Sidoarjo menjaga hasil tambak dan lingkungan?',
          ],
          pengertian:
            'Menuntut ilmu adalah kewajiban setiap muslim untuk memahami agama dan alam semesta, sehingga mampu mengelola bumi secara bijak, adil, dan lestari.',
          contoh: [
            'Rajin membaca buku IPA untuk memahami cara menjaga kualitas air tambak di Sidoarjo.',
            'Menanam pohon pelindung di halaman sekolah dan mengurangi botol plastik sekali pakai.',
            'Hadir tepat waktu di kelas dan menghormati guru saat menjelaskan pelajaran.',
          ],
          penerapan:
            'Menjadikan kegiatan belajar di sekolah sebagai ibadah dengan niat tulus, sekaligus mempraktikkan hemat listrik, hemat air, dan peduli kebersihan kelas.',
          penjelasan: [
            {
              subjudul: '1. Hadis Keutamaan Menuntut Ilmu',
              paragraf:
                'Rasulullah saw. bersabda bahwa siapa saja yang menempuh jalan untuk mencari ilmu, maka Allah akan memudahkan baginya jalan menuju surga (H.R. Muslim). Ilmu adalah cahaya yang membedakan mana yang benar dan mana yang salah.',
            },
            {
              subjudul: '2. Adab Menuntut Ilmu & Syukur atas Alam',
              paragraf:
                'Orang berilmu wajib bersikap rendah hati (tawaduk), jujur saat ujian, serta menggunakan ilmunya untuk kemaslahatan bersama, bukan merusak lingkungan.',
              poin: [
                'Meluruskan niat karena Allah Swt.',
                'Berdoa sebelum dan sesudah belajar.',
                'Menghormati guru dan menyayangi teman.',
                'Mengamalkan ilmu untuk menjaga kebersihan alam.',
              ],
            },
          ],
          tabel: {
            judul: 'Perbandingan Sikap Cinta Ilmu dan Peduli Alam',
            headers: ['Bidang Sikap', 'Perilaku Terpuji', 'Manfaat Nyata'],
            rows: [
              ['Di Kelas', 'Mencatat materi, bertanya sopan, jujur saat ulangan', 'Pemahaman kuat dan prestasi jujur'],
              ['Di Rumah', 'Mengulang hafalan dan mematikan lampu siang hari', 'Ingatan tajam dan hemat energi'],
              ['Di Lingkungan', 'Menanam tanaman dan memilah sampah organik', 'Udara sejuk dan mengurangi banjir'],
              ['Di Media Digital', 'Mencari sumber belajar resmi dan menyaring informasi', 'Terhindar dari berita bohong'],
            ],
          },
          hafalkan: [
            'Menuntut ilmu adalah kewajiban bagi setiap muslim laki-laki dan perempuan.',
            'H.R. Muslim: barang siapa menempuh jalan mencari ilmu, Allah mudahkan jalannya menuju surga.',
            'Ilmu agama dan ilmu alam (sains) saling melengkapi untuk mengenal kebesaran Allah Swt.',
            'Adab menuntut ilmu meliputi niat ikhlas, sungguh-sungguh, sabar, dan hormat kepada guru.',
            'Kejujuran dalam ujian adalah wujud nyata keberkahan ilmu.',
            'Menjaga kelestarian air, udara, dan tanaman adalah bentuk syukur kepada Allah Swt.',
          ],
          kosakata: [
            { istilah: 'Tawaduk', arti: 'Sikap rendah hati dan tidak sombong meski berilmu tinggi', contohKalimat: 'Pelajar yang tawaduk selalu menghargai pendapat teman.' },
            { istilah: 'Amanah', arti: 'Dapat dipercaya dalam menjalankan tugas dan tanggung jawab', contohKalimat: 'Menjaga alam adalah amanah bagi manusia.' },
            { istilah: 'Ikhtiar', arti: 'Usaha sungguh-sungguh untuk mencapai tujuan yang baik', contohKalimat: 'Belajar rutin setiap malam adalah bentuk ikhtiar.' },
            { istilah: 'Istikamah', arti: 'Tetap teguh dan konsisten dalam kebaikan', contohKalimat: 'Ia istikamah membaca buku 20 menit setiap hari.' },
            { istilah: 'Mufsid', arti: 'Pihak yang berbuat kerusakan di muka bumi', contohKalimat: 'Islam melarang manusia bersikap mufsid terhadap lingkungan.' },
          ],
          tahukahKamu:
            'Ilmuwan muslim klasik seperti Ibnu Sina (kedokteran) dan Al-Khawarizmi (aljabar) terinspirasi oleh perintah Al-Qur’an untuk meneliti alam semesta.',
          rangkuman: [
            'Menuntut ilmu bernilai ibadah dan memudahkan jalan menuju surga.',
            'Pelajar harus memadukan kecerdasan intelektual dengan akhlak mulia.',
            'Ilmu bermanfaat harus digunakan untuk melestarikan lingkungan sekitar.',
          ],
          gambarCaption: 'Ilustrasi pelajar merawat tanaman dan membaca buku dengan gembira.',
          gambarPrompt: 'Siswa SMP Indonesia berseragam rapi menanam bibit pohon dan membaca buku di taman sekolah',
          corePilgan: [
            {
              soal: 'Menurut hadis riwayat Muslim, balasan bagi orang yang menempuh jalan untuk menuntut ilmu adalah ....',
              benar: 'Dimudahkan jalannya menuju surga oleh Allah Swt.',
              salah: ['Dibebaskan dari kewajiban salat', 'Langsung mendapat kekayaan melimpah', 'Tidak perlu bekerja sama dengan orang lain'],
              pembahasan: 'H.R. Muslim menegaskan bahwa siapa menempuh jalan mencari ilmu, Allah memudahkan baginya jalan menuju surga.',
              level: 'mudah',
            },
            {
              soal: 'Sikap yang tepat ketika siswa sudah menguasai materi pelajaran lebih cepat daripada temannya adalah ....',
              benar: 'Bersikap tawaduk dan bersedia membantu teman belajar',
              salah: ['Meremehkan teman yang masih kesulitan', 'Memberi contekan saat ujian berlangsung', 'Berhenti belajar karena merasa paling pintar'],
              pembahasan: 'Ilmu yang berkah melahirkan sikap tawaduk (rendah hati) dan peduli membantu teman memahami materi sebelum ujian.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'pai-bab-7',
      no: 7,
      label: 'Bab 7',
      judul: 'Mawas Diri dan Intropeksi dalam Menjalani Kehidupan',
      ringkas: 'Iman kepada malaikat Allah Swt., nama dan tugas 10 malaikat, serta hikmah beriman kepada malaikat.',
      iconKey: 'shield',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'pai-7-1',
          mapelId: 'pai',
          mapelNama: 'PAI & Budi Pekerti',
          babNo: 7,
          babLabel: 'Bab 7',
          babJudul: 'Mawas Diri dan Intropeksi dalam Menjalani Kehidupan',
          subBabNo: 1,
          subBabJudul: 'Iman kepada Malaikat dan Sifat-Sifatnya',
          ...BUKU,
          halamanBuku: 'hlm. 155–164',
          cp: 'Memahami rukun iman kedua: iman kepada malaikat Allah Swt. beserta sifat-sifatnya.',
          atp: 'Menjelaskan pengertian iman kepada malaikat serta membedakan sifat malaikat, manusia, dan jin.',
          pemantik: [
            'Jika kita sadar setiap ucapan dan perbuatan selalu dicatat malaikat, bagaimana sikap kita saat tidak ada guru di kelas?',
            'Apa perbedaan penciptaan malaikat dengan manusia?',
          ],
          pengertian:
            'Iman kepada malaikat adalah meyakini dengan sepenuh hati bahwa Allah Swt. menciptakan malaikat dari cahaya (nur) sebagai makhluk gaib yang selalu taat dan tidak pernah bermaksiat kepada-Nya.',
          contoh: [
            'Mengerjakan ujian di aplikasi dengan jujur meski di rumah tidak ada guru yang mengawasi.',
            'Mengembalikan uang kembalian jajan yang berlebih kepada penjual di kantin sekolah.',
            'Menjaga lisan dari kata-kata kasar karena yakin dicatat oleh malaikat.',
          ],
          penerapan:
            'Menumbuhkan kesadaran mawas diri (muraqabah) bahwa setiap amal baik maupun buruk selalu diawasi Allah Swt. melalui para malaikat-Nya.',
          penjelasan: [
            {
              subjudul: '1. Kedudukan Iman kepada Malaikat',
              paragraf:
                'Iman kepada malaikat merupakan rukun iman yang kedua setelah iman kepada Allah Swt. Jumlah malaikat sangat banyak dan hanya Allah yang mengetahuinya, namun umat Islam wajib mengetahui 10 malaikat utama.',
            },
            {
              subjudul: '2. Perbedaan Malaikat, Jin, dan Manusia',
              paragraf:
                'Malaikat diciptakan dari cahaya, tidak memiliki hawa nafsu, tidak makan dan minum, serta selalu bertasbih. Berbeda dengan manusia yang diciptakan dari tanah dan memiliki akal serta nafsu untuk diuji ketaatannya.',
            },
          ],
          tabel: {
            judul: 'Perbandingan Malaikat, Manusia, dan Jin',
            headers: ['Makhluk', 'Asal Penciptaan', 'Sifat Utama'],
            rows: [
              ['Malaikat', 'Cahaya (nur)', 'Gaib, selalu taat, tidak bernafsu, tidak makan/minum'],
              ['Manusia', 'Tanah (saripati tanah)', 'Nyata, berakal dan bernafsu, ada yang taat ada yang lalai'],
              ['Jin', 'Api yang sangat panas', 'Gaib, berakal dan bernafsu, ada yang muslim dan kafir'],
              ['Iblis/Setan', 'Api (golongan jin)', 'Sombong dan menggoda manusia menuju keburukan'],
            ],
          },
          hafalkan: [
            'Iman kepada malaikat adalah rukun iman yang kedua.',
            'Malaikat diciptakan Allah Swt. dari cahaya (nur) dan bersifat gaib.',
            'Malaikat selalu taat, tidak pernah durhaka, dan tidak memiliki hawa nafsu.',
            'Malaikat tidak makan, tidak minum, tidak tidur, dan tidak berjenis kelamin.',
            'Malaikat dapat berubah wujud atas izin Allah Swt. dan senantiasa bertasbih.',
            'Dalil iman kepada malaikat antara lain Q.S. al-Anbiya/21:19 dan Q.S. al-Baqarah/2:285.',
          ],
          kosakata: [
            { istilah: 'Nur', arti: 'Cahaya yang menjadi asal penciptaan malaikat', contohKalimat: 'Malaikat diciptakan oleh Allah Swt. dari nur.' },
            { istilah: 'Gaib', arti: 'Sesuatu yang tidak dapat dilihat oleh pancaindra manusia biasa', contohKalimat: 'Keberadaan malaikat termasuk perkara gaib yang wajib diimani.' },
            { istilah: 'Mawas Diri', arti: 'Sikap hati-hati dan memeriksa diri sendiri sebelum bertindak', contohKalimat: 'Beriman kepada malaikat membuat kita selalu mawas diri.' },
            { istilah: 'Muhasabah', arti: 'Introspeksi atau mengevaluasi amal perbuatan diri sendiri', contohKalimat: 'Sebelum tidur, biasakan bermuhasabah atas perbuatan hari ini.' },
            { istilah: 'Tasbih', arti: 'Menyucikan Allah Swt. dengan ucapan Subhanallah', contohKalimat: 'Para malaikat tidak pernah lelah bertasbih.' },
          ],
          tahukahKamu:
            'Kata "malaikat" adalah bentuk jamak dari bahasa Arab "malak" yang berarti utusan atau penyampai risalah.',
          rangkuman: [
            'Malaikat adalah makhluk gaib dari cahaya yang selalu taat kepada Allah.',
            'Beriman kepada malaikat mendorong sikap jujur, disiplin, dan hati-hati.',
            'Perbedaan utama malaikat dengan manusia terletak pada asal penciptaan dan nafsu.',
          ],
          gambarCaption: 'Ilustrasi simbol cahaya dan catatan amal sebagai refleksi sikap jujur dan mawas diri.',
          gambarPrompt: 'Pelajar SMP belajar jujur di meja belajar yang terang dan rapi dengan buku catatan',
          corePilgan: [
            {
              soal: 'Iman kepada malaikat Allah Swt. termasuk rukun iman yang ke-....',
              benar: 'Dua',
              salah: ['Satu', 'Tiga', 'Empat'],
              pembahasan: 'Urutan rukun iman: (1) Allah, (2) Malaikat, (3) Kitab, (4) Rasul, (5) Hari Akhir, (6) Qada dan Qadar.',
              level: 'mudah',
            },
            {
              soal: 'Pernyataan berikut yang menunjukkan perbedaan sifat malaikat dan manusia adalah ....',
              benar: 'Malaikat tidak memiliki hawa nafsu dan selalu taat, sedangkan manusia memiliki nafsu',
              salah: ['Malaikat diciptakan dari api, sedangkan manusia dari cahaya', 'Malaikat memerlukan makan dan tidur setiap hari', 'Manusia bersifat gaib sedangkan malaikat terlihat mata'],
              pembahasan: 'Malaikat diciptakan dari nur (cahaya) tanpa hawa nafsu sehingga selalu patuh pada perintah Allah Swt.',
              level: 'sedang',
            },
          ],
        }),
        buildSubBab({
          id: 'pai-7-2',
          mapelId: 'pai',
          mapelNama: 'PAI & Budi Pekerti',
          babNo: 7,
          babLabel: 'Bab 7',
          babJudul: 'Mawas Diri dan Intropeksi dalam Menjalani Kehidupan',
          subBabNo: 2,
          subBabJudul: 'Nama, Tugas 10 Malaikat, dan Hikmahnya',
          ...BUKU,
          halamanBuku: 'hlm. 165–175',
          cp: 'Mengidentifikasi nama dan tugas 10 malaikat Allah Swt. serta mengamalkan hikmahnya.',
          atp: 'Menghafal 10 malaikat beserta tugasnya dan menghubungkannya dengan perilaku jujur dan disiplin.',
          pemantik: [
            'Malaikat siapa yang mencatat amal kebaikan dan keburukan manusia setiap hari?',
            'Bagaimana keyakinan pada tugas Malaikat Mikail menumbuhkan rasa syukur atas hujan di Sidoarjo?',
          ],
          pengertian:
            'Sepuluh malaikat wajib diketahui adalah para malaikat yang memiliki tugas khusus dari Allah Swt., mulai dari menyampaikan wahyu, membagi rezeki, mencatat amal, hingga menjaga surga dan neraka.',
          contoh: [
            'Rajin bersedekah dan bersyukur atas rezeki hasil panen/tambak (teladan iman kepada Mikail).',
            'Jujur saat mengerjakan soal ujian online tanpa membuka tab lain (iman kepada Raqib dan Atid).',
            'Mempersiapkan bekal amal saleh dan rajin salat (iman kepada Izrail, Munkar, dan Nakir).',
          ],
          penerapan:
            'Memperbanyak amal saleh agar catatan Malaikat Raqib lebih berat, serta menjauhi perbuatan curang agar tidak menambah catatan Malaikat Atid.',
          penjelasan: [
            {
              subjudul: '1. Daftar 10 Malaikat dan Tugasnya',
              paragraf:
                'Setiap malaikat menjalankan tugasnya dengan tepat tanpa pernah terlambat atau salah sasaran: Jibril (wahyu), Mikail (rezeki/hujan), Israfil (sangkakala), Izrail (mencabut nyawa), Munkar & Nakir (menanya di alam kubur), Raqib (mencatat amal baik), Atid (mencatat amal buruk), Malik (penjaga neraka), dan Ridwan (penjaga surga).',
            },
            {
              subjudul: '2. Hikmah Beriman kepada Malaikat',
              paragraf:
                'Keimanan ini mendorong seseorang menjadi lebih disiplin, optimis berusaha mencari rezeki halal, berani berkata benar, dan tidak putus asa ketika menghadapi kesulitan.',
            },
          ],
          tabel: {
            judul: 'Tabel 10 Malaikat Allah Swt. dan Tugasnya',
            headers: ['Nama Malaikat', 'Tugas Utama', 'Sikap Cerminan Siswa'],
            rows: [
              ['Jibril', 'Menyampaikan wahyu kepada nabi dan rasul', 'Rajin membaca dan mengamalkan Al-Qur’an'],
              ['Mikail', 'Membagi rezeki dan menurunkan hujan', 'Berikhtiar halal dan bersyukur'],
              ['Israfil', 'Meniup sangkakala pada hari kiamat', 'Waspada dan rajin beribadah'],
              ['Izrail', 'Mencabut nyawa setiap makhluk hidup', 'Memanfaatkan waktu untuk kebaikan'],
              ['Munkar & Nakir', 'Menanyakan amal manusia di alam kubur', 'Teguh menjaga iman dan salat'],
              ['Raqib & Atid', 'Mencatat amal baik (Raqib) dan amal buruk (Atid)', 'Jujur saat ujian dan menjaga lisan'],
              ['Malik & Ridwan', 'Menjaga pintu neraka (Malik) dan surga (Ridwan)', 'Menjauhi maksiat dan gemar beramal saleh'],
            ],
          },
          hafalkan: [
            'Jibril bertugas menyampaikan wahyu; Mikail bertugas membagikan rezeki dan mengatur hujan.',
            'Israfil bertugas meniup sangkakala; Izrail bertugas mencabut nyawa.',
            'Munkar dan Nakir bertugas menanyai manusia di alam kubur.',
            'Raqib mencatat amal kebaikan; Atid mencatat amal keburukan.',
            'Malik menjaga pintu neraka; Ridwan menjaga pintu surga.',
            'Hikmah utama: jujur, mawas diri, rajin beramal saleh, dan menjauhi perbuatan tercela.',
          ],
          kosakata: [
            { istilah: 'Wahyu', arti: 'Firman Allah Swt. yang diturunkan kepada nabi dan rasul', contohKalimat: 'Malaikat Jibril menyampaikan wahyu Al-Qur’an.' },
            { istilah: 'Ruhul Amin', arti: 'Julukan Malaikat Jibril yang berarti roh yang tepercaya', contohKalimat: 'Jibril juga dikenal dengan gelar Ruhul Amin.' },
            { istilah: 'Sangkakala', arti: 'Terompet tanda datangnya hari kiamat dan kebangkitan', contohKalimat: 'Malaikat Israfil menunggu perintah meniup sangkakala.' },
            { istilah: 'Barzakh', arti: 'Alam kubur sebagai perantara dunia dan akhirat', contohKalimat: 'Munkar dan Nakir bertugas di alam barzakh.' },
            { istilah: 'Amal Saleh', arti: 'Perbuatan baik yang dilandasi iman dan ikhlas', contohKalimat: 'Malaikat Raqib mencatat setiap amal saleh manusia.' },
          ],
          tahukahKamu:
            'Malaikat Malik disebut secara langsung namanya dalam Al-Qur’an pada Surah az-Zukhruf ayat 77.',
          rangkuman: [
            'Terdapat 10 malaikat yang wajib diketahui nama dan tugasnya.',
            'Iman kepada Raqib dan Atid secara langsung melatih kejujuran pelajar.',
            'Setiap tugas malaikat mengajarkan tanggung jawab dan keikhlasan.',
          ],
          gambarCaption: 'Ilustrasi pohon kebaikan sebagai pengingat memperbanyak amal saleh.',
          gambarPrompt: 'Buku catatan kebaikan terbuka di atas meja kayu dengan daun hijau segar dan cahaya hangat',
          corePilgan: [
            {
              soal: 'Pasangan malaikat yang bertugas mencatat amal kebaikan dan amal keburukan manusia adalah ....',
              benar: 'Raqib dan Atid',
              salah: ['Munkar dan Nakir', 'Malik dan Ridwan', 'Israfil dan Izrail'],
              pembahasan: 'Malaikat Raqib mencatat amal baik, sedangkan Malaikat Atid mencatat amal buruk.',
              level: 'mudah',
            },
            {
              soal: 'Dina selalu menyisihkan sebagian uang jajannya untuk kotak infak dan bersyukur atas rezeki orang tuanya. Perilaku ini mencerminkan iman kepada Malaikat ....',
              benar: 'Mikail',
              salah: ['Israfil', 'Malik', 'Munkar'],
              pembahasan: 'Malaikat Mikail bertugas membagikan rezeki dari Allah Swt. sehingga kita terdorong bersyukur dan gemar berbagi.',
              level: 'sedang',
            },
            {
              soal: 'Malaikat yang mendapat gelar Ruhul Qudus dan Ruhul Amin serta bertugas menyampaikan wahyu adalah ....',
              benar: 'Jibril',
              salah: ['Mikail', 'Ridwan', 'Izrail'],
              pembahasan: 'Jibril bergelar Ruhul Amin (roh yang tepercaya) dan bertugas menyampaikan wahyu.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'pai-bab-8',
      no: 8,
      label: 'Bab 8',
      judul: 'Menghindari Gibah dan Melaksanakan Tabayun',
      ringkas: 'Bahaya gibah di dunia nyata & media sosial, serta pentingnya tabayun (cek fakta) sebelum menyebarkan berita.',
      iconKey: 'message',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'pai-8-1',
          mapelId: 'pai',
          mapelNama: 'PAI & Budi Pekerti',
          babNo: 8,
          babLabel: 'Bab 8',
          babJudul: 'Menghindari Gibah dan Melaksanakan Tabayun',
          subBabNo: 1,
          subBabJudul: 'Pengertian, Bahaya, dan Cara Menghindari Gibah',
          ...BUKU,
          halamanBuku: 'hlm. 181–190',
          cp: 'Memahami larangan gibah dalam Q.S. al-Hujurat/49:12 dan dampaknya terhadap persaudaraan.',
          atp: 'Menjelaskan pengertian gibah, membedakannya dengan fitnah, dan mempraktikkan cara menghindarinya.',
          pemantik: [
            'Apa perbedaan membicarakan keburukan teman yang benar-benar terjadi dengan yang dikarang-karang?',
            'Mengapa komentar negatif di grup chat kelas bisa termasuk gibah?',
          ],
          pengertian:
            'Gibah adalah membicarakan keburukan atau aib orang lain yang memang ada pada dirinya di saat orang tersebut tidak hadir, dan ia tidak suka jika hal itu dibicarakan.',
          contoh: [
            'Menggunjing kekurangan fisik atau nilai teman sekelas di belakangnya.',
            'Menulis komentar menyindir aib orang lain di grup pesan atau media sosial.',
            'Menyebarkan tangkapan layar kesalahan teman untuk bahan tertawaan.',
          ],
          penerapan:
            'Menjaga lisan dan jari saat bermedia sosial dengan membiasakan berkata baik, mengalihkan pembicaraan saat ada gosip, dan menasihati teman secara pribadi.',
          penjelasan: [
            {
              subjudul: '1. Perbedaan Gibah dan Fitnah',
              paragraf:
                'Jika keburukan yang dibicarakan memang benar ada pada diri seseorang, itu disebut gibah. Jika tidak benar atau bohong, itu disebut fitnah (buhtan) yang dosanya jauh lebih besar.',
            },
            {
              subjudul: '2. Perumpamaan dalam Q.S. al-Hujurat/49:12',
              paragraf:
                'Allah Swt. mengumpamakan pelaku gibah seperti orang yang memakan daging saudaranya sendiri yang telah mati—sebuah gambaran betapa menjijikkan dan tercelanya perbuatan tersebut.',
            },
          ],
          tabel: {
            judul: 'Perbandingan Gibah, Fitnah, dan Nasihat Baik',
            headers: ['Istilah', 'Kebenaran Fakta', 'Tujuan & Hukumnya'],
            rows: [
              ['Gibah', 'Sesuai fakta (aib nyata)', 'Mencela di belakang; haram dan merusak ukhuwah'],
              ['Fitnah (Buhtan)', 'Tidak sesuai fakta (bohong)', 'Menjatuhkan nama baik; dosa besar'],
              ['Namimah', 'Mengadu domba dua pihak', 'Memecah belah persahabatan; dilarang keras'],
              ['Nasihat (Tausiyah)', 'Sesuai fakta dengan lembut', 'Memperbaiki kebaikan secara tertutup; terpuji'],
            ],
          },
          hafalkan: [
            'Gibah adalah membicarakan aib orang lain yang benar terjadi saat ia tidak ada.',
            'Fitnah adalah menuduhkan keburukan yang tidak benar (bohong) kepada orang lain.',
            'Q.S. al-Hujurat/49:12 melarang prasangka buruk (suuzan), tajassus, dan gibah.',
            'Pelaku gibah diumpamakan seperti memakan daging saudaranya yang sudah mati.',
            'Pemicu gibah antara lain iri hati, dengki, marah, dan ingin merasa lebih hebat.',
            'Cara menghindari gibah: mengingat aib diri sendiri, husnuzan, dan berkumpul dengan teman baik.',
          ],
          kosakata: [
            { istilah: 'Gibah', arti: 'Menggunjing aib nyata orang lain di belakangnya', contohKalimat: 'Islam melarang gibah baik secara lisan maupun lewat tulisan.' },
            { istilah: 'Buhtan', arti: 'Kebohongan atau fitnah terhadap seseorang', contohKalimat: 'Menyebarkan tuduhan palsu termasuk buhtan.' },
            { istilah: 'Tajassus', arti: 'Mencari-cari kesalahan atau memata-matai aib orang lain', contohKalimat: 'Kita harus menjauhi sikap tajassus terhadap privasi teman.' },
            { istilah: 'Husnuzan', arti: 'Berbaik sangka kepada Allah dan sesama manusia', contohKalimat: 'Husnuzan menjaga hati tetap tenang dan damai.' },
            { istilah: 'Ukhuwah', arti: 'Rasa persaudaraan dan persatuan yang erat', contohKalimat: 'Menjaga lisan dapat memperkuat ukhuwah di kelas.' },
          ],
          tahukahKamu:
            'Rasulullah saw. bersabda: "Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam" (H.R. Bukhari dan Muslim).',
          rangkuman: [
            'Gibah dan fitnah sama-sama merusak keharmonisan pergaulan.',
            'Q.S. al-Hujurat/49:12 melarang suuzan, tajassus, dan gibah.',
            'Bijak berkata dan bermedia sosial adalah kunci menghindari gibah.',
          ],
          gambarCaption: 'Ilustrasi siswa berdiskusi sopan dan saling menghargai di lingkungan sekolah.',
          gambarPrompt: 'Tiga siswa SMP Indonesia berbicara ramah dan saling tersenyum di koridor sekolah bersih',
          corePilgan: [
            {
              soal: 'Dalam Q.S. al-Hujurat/49:12, orang yang melakukan gibah diumpamakan seperti ....',
              benar: 'Memakan daging saudaranya yang sudah mati',
              salah: ['Membakar kayu kering di hutan', 'Menulis di atas air yang mengalir', 'Menutup mata di siang hari'],
              pembahasan: 'Q.S. al-Hujurat/49:12 menggambarkan gibah seperti memakan daging saudara sendiri yang telah wafat.',
              level: 'mudah',
            },
            {
              soal: 'Apabila seseorang menyebarkan kabar buruk tentang teman yang ternyata tidak benar terjadi, perbuatan itu disebut ....',
              benar: 'Fitnah (buhtan)',
              salah: ['Tabayun', 'Tawaduk', 'Husnuzan'],
              pembahasan: 'Keburukan yang tidak sesuai fakta merupakan fitnah atau buhtan.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'pai-8-2',
          mapelId: 'pai',
          mapelNama: 'PAI & Budi Pekerti',
          babNo: 8,
          babLabel: 'Bab 8',
          babJudul: 'Menghindari Gibah dan Melaksanakan Tabayun',
          subBabNo: 2,
          subBabJudul: 'Melaksanakan Tabayun dan Saring Sebelum Sharing',
          ...BUKU,
          halamanBuku: 'hlm. 191–199',
          cp: 'Memahami perintah tabayun dalam Q.S. al-Hujurat/49:6 pada era informasi digital.',
          atp: 'Menerapkan langkah tabayun terhadap berita di media sosial maupun percakapan sehari-hari.',
          pemantik: [
            'Apa yang harus kamu lakukan jika menerima pesan berantai tentang libur sekolah mendadak di Sidoarjo?',
            'Mengapa banyak pertengkaran bermula dari informasi yang belum dicek kebenarannya?',
          ],
          pengertian:
            'Tabayun adalah sikap teliti memeriksa, meneliti, dan mengonfirmasi kebenaran suatu berita atau informasi sebelum memercayai dan menyebarkannya kepada orang lain.',
          contoh: [
            'Menanyakan langsung ke wali kelas sebelum menyebarkan kabar perubahan jadwal ujian.',
            'Memeriksa situs resmi pemerintah/BMKG sebelum meneruskan pesan cuaca ekstrem di Porong.',
            'Mendengarkan penjelasan dari kedua belah pihak saat ada teman yang berselisih.',
          ],
          penerapan:
            'Membiasakan prinsip "saring sebelum sharing" agar tidak menjadi penyebar hoaks di grup WhatsApp keluarga maupun sekolah.',
          penjelasan: [
            {
              subjudul: '1. Dalil Perintah Tabayun',
              paragraf:
                'Allah Swt. memerintahkan dalam Q.S. al-Hujurat/49:6 agar orang beriman memeriksa dengan teliti (fatabayyanu) setiap berita yang dibawa orang fasik supaya tidak menimpakan musibah kepada suatu kaum karena ketidaktahuan.',
            },
            {
              subjudul: '2. Langkah Praktis Tabayun Digital',
              paragraf:
                'Jangan mudah terpancing judul sensasional. Periksa siapa pengirimnya, bandingkan dengan media resmi terpercaya, periksa tanggal kejadiannya, dan tahan diri untuk tidak meneruskan pesan yang meragukan.',
            },
          ],
          tabel: {
            judul: 'Langkah Cek Fakta (Tabayun) Informasi',
            headers: ['Tahap', 'Tindakan yang Dilakukan', 'Contoh Penerapan'],
            rows: [
              ['1. Cek Sumber', 'Pastikan pengirim atau situs resmi tepercaya', 'Cek laman resmi sekolah atau Kemendikbud'],
              ['2. Cek Isi & Waktu', 'Baca utuh, bukan hanya judul; periksa tanggal', 'Memastikan bukan foto kejadian tahun lalu'],
              ['3. Konfirmasi', 'Tanyakan langsung ke pihak yang berwenang', 'Bertanya sopan kepada guru BK/wali kelas'],
              ['4. Tahan Sebar', 'Jangan teruskan jika belum pasti benar', 'Menghapus pesan berantai tanpa sumber jelas'],
            ],
          },
          hafalkan: [
            'Tabayun berarti meneliti dan memastikan kebenaran suatu berita sebelum bertindak.',
            'Dasar hukum tabayun terdapat pada Q.S. al-Hujurat/49:6.',
            'Tujuan tabayun adalah mencegah fitnah, salah paham, dan penyesalan di kemudian hari.',
            'Hoaks adalah informasi bohong atau tidak akurat yang sengaja disebarkan.',
            'Empat langkah tabayun: cek sumber, baca utuh, konfirmasi, dan jangan asal sebar.',
            'Orang yang bertabayun menjaga persatuan dan kedamaian di sekolah dan masyarakat.',
          ],
          kosakata: [
            { istilah: 'Tabayun', arti: 'Memeriksa dan mencari kejelasan atas suatu informasi', contohKalimat: 'Siswa bijak selalu melakukan tabayun sebelum percaya gosip.' },
            { istilah: 'Hoaks', arti: 'Berita bohong atau informasi yang direkayasa', contohKalimat: 'Pesan berantai tanpa sumber resmi sering kali berupa hoaks.' },
            { istilah: 'Klarifikasi', arti: 'Penjelasan untuk meluruskan informasi yang keliru', contohKalimat: 'Ketua kelas meminta klarifikasi sebelum mengambil keputusan.' },
            { istilah: 'Valid', arti: 'Sahih, benar, dan dapat dibuktikan dengan data', contohKalimat: 'Pengumuman resmi sekolah merupakan informasi yang valid.' },
            { istilah: 'Fasik', arti: 'Orang yang keluar dari ketaatan atau tidak jujur', contohKalimat: 'Berita dari orang fasik wajib diperiksa kebenarannya.' },
          ],
          tahukahKamu:
            'Menyebarkan berita bohong yang merugikan orang lain tidak hanya dilarang agama, tetapi juga memiliki sanksi hukum di Indonesia.',
          rangkuman: [
            'Tabayun mencegah kita menuduh orang yang tidak bersalah.',
            'Q.S. al-Hujurat/49:6 memerintahkan ketelitian dalam menerima kabar.',
            'Saring sebelum sharing melindungi diri dan orang lain dari hoaks.',
          ],
          gambarCaption: 'Ilustrasi kaca pembesar memeriksa kebenaran berita digital (tabayun).',
          gambarPrompt: 'Tablet menampilkan dokumen informasi yang diperiksa dengan kaca pembesar dan tanda centang hijau',
          corePilgan: [
            {
              soal: 'Perintah Allah Swt. untuk bertabayun saat menerima berita tercantum dalam ....',
              benar: 'Q.S. al-Hujurat/49:6',
              salah: ['Q.S. al-Anbiya/21:30', 'Q.S. al-Ikhlas/112:1', 'Q.S. al-Ma’un/107:3'],
              pembahasan: 'Q.S. al-Hujurat/49:6 berisi perintah "fatabayyanu" (maka telitilah kebenarannya).',
              level: 'mudah',
            },
            {
              soal: 'Di grup kelas beredar kabar bahwa besok sekolah diliburkan tanpa tanda tangan kepala sekolah. Tindakan tabayun yang benar adalah ....',
              benar: 'Mengonfirmasi kebenaran kabar tersebut kepada wali kelas terlebih dahulu',
              salah: ['Langsung meneruskan ke semua grup keluarga', 'Memutuskan tidak berangkat sekolah tanpa bertanya', 'Menertawakan teman yang tetap belajar'],
              pembahasan: 'Konfirmasi kepada pihak berwenang (wali kelas) merupakan wujud nyata tabayun.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'pai-bab-9',
      no: 9,
      label: 'Bab 9',
      judul: 'Rukhsah: Kemudahan dari Allah Swt. dalam Beribadah',
      ringkas: 'Pengertian rukhsah, keringanan dalam salat (jamak & qasar), puasa, zakat, dan haji.',
      iconKey: 'compass',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'pai-9-1',
          mapelId: 'pai',
          mapelNama: 'PAI & Budi Pekerti',
          babNo: 9,
          babLabel: 'Bab 9',
          babJudul: 'Rukhsah: Kemudahan dari Allah Swt. dalam Beribadah',
          subBabNo: 1,
          subBabJudul: 'Pengertian Rukhsah dan Keringanan dalam Salat',
          ...BUKU,
          halamanBuku: 'hlm. 205–214',
          cp: 'Memahami konsep rukhsah dalam salat (jamak, qasar, dan salat orang sakit).',
          atp: 'Menjelaskan syarat dan tata cara salat jamak takdim, jamak takhir, dan qasar.',
          pemantik: [
            'Saat keluarga bepergian jauh dari Porong menuju Jakarta atau Bali, bagaimana cara tetap menjaga salat lima waktu?',
            'Apakah salat fardu boleh ditinggalkan saat sedang sakit?',
          ],
          pengertian:
            'Rukhsah adalah keringanan atau kemudahan hukum ibadah yang diberikan Allah Swt. kepada hamba-Nya karena adanya uzur (halangan syar’i) seperti perjalanan jauh, sakit, atau kondisi darurat.',
          contoh: [
            'Musafir dari Sidoarjo menuju Yogyakarta (lebih dari ±80–89 km) boleh menjamak dan mengqasar salat.',
            'Menggabungkan salat Zuhur dan Asar di waktu Zuhur (jamak takdim).',
            'Orang yang tidak mampu berdiri boleh salat sambil duduk atau berbaring.',
          ],
          penerapan:
            'Menjalankan salat dengan penuh tanggung jawab dalam situasi apa pun—baik saat perjalanan wisata edukasi sekolah maupun ketika sakit—tanpa meninggalkannya.',
          penjelasan: [
            {
              subjudul: '1. Salat Jamak (Takdim & Takhir)',
              paragraf:
                'Salat jamak adalah menggabungkan dua salat fardu dalam satu waktu: Zuhur dengan Asar, serta Magrib dengan Isya. Salat Subuh tidak dapat dijamak. Jamak takdim dilakukan di waktu salat pertama, sedangkan jamak takhir di waktu salat kedua.',
            },
            {
              subjudul: '2. Salat Qasar dan Jamak Qasar',
              paragraf:
                'Salat qasar adalah meringkas salat fardu yang berjumlah 4 rakaat (Zuhur, Asar, Isya) menjadi 2 rakaat. Salat Magrib (3 rakaat) dan Subuh (2 rakaat) tidak bisa diqasar.',
            },
          ],
          tabel: {
            judul: 'Jenis Keringanan (Rukhsah) dalam Salat Fardu',
            headers: ['Jenis Rukhsah', 'Pengertian Singkat', 'Salat yang Dapat Dilakukan'],
            rows: [
              ['Jamak Takdim', 'Menggabung 2 salat di waktu pertama', 'Zuhur+Asar (di waktu Zuhur), Magrib+Isya (di waktu Magrib)'],
              ['Jamak Takhir', 'Menggabung 2 salat di waktu kedua', 'Zuhur+Asar (di waktu Asar), Magrib+Isya (di waktu Isya)'],
              ['Qasar', 'Meringkas 4 rakaat menjadi 2 rakaat', 'Zuhur, Asar, dan Isya saja'],
              ['Tayamum', 'Bersuci dengan debu suci pengganti wudu', 'Saat tidak ada air atau sakit tidak boleh kena air'],
            ],
          },
          hafalkan: [
            'Rukhsah adalah keringanan ibadah dari Allah Swt. karena adanya uzur syar’i.',
            'Salat yang boleh dijamak: Zuhur dengan Asar, dan Magrib dengan Isya.',
            'Salat yang boleh diqasar (diringkas jadi 2 rakaat): Zuhur, Asar, dan Isya.',
            'Salat Subuh tidak boleh dijamak maupun diqasar; Magrib boleh dijamak tapi tidak boleh diqasar.',
            'Syarat musafir: perjalanan jauh (minimal ±80,64 km) dan bukan untuk maksiat.',
            'Dalil kemudahan ibadah: Q.S. al-Baqarah/2:185 ("Allah menghendaki kemudahan bagimu").',
          ],
          kosakata: [
            { istilah: 'Rukhsah', arti: 'Keringanan atau kelonggaran hukum dalam beribadah', contohKalimat: 'Salat qasar adalah bentuk rukhsah bagi musafir.' },
            { istilah: 'Musafir', arti: 'Orang yang sedang melakukan perjalanan jauh', contohKalimat: 'Musafir mendapat keringanan menjamak dan mengqasar salat.' },
            { istilah: 'Jamak Takdim', arti: 'Menggabungkan dua salat pada waktu salat yang pertama', contohKalimat: 'Kami salat Zuhur dan Asar secara jamak takdim di masjid rest area.' },
            { istilah: 'Qasar', arti: 'Meringkas salat empat rakaat menjadi dua rakaat', contohKalimat: 'Salat Isya dapat diqasar menjadi dua rakaat saat safar.' },
            { istilah: 'Uzur Syar’i', arti: 'Halangan yang dibenarkan menurut aturan agama Islam', contohKalimat: 'Sakit berat termasuk uzur syar’i dalam ibadah.' },
          ],
          tahukahKamu:
            'Jarak Sidoarjo–Yogyakarta sekitar 320 km, jauh melampaui batas minimal jarak safar (±80,64 km) sehingga memenuhi syarat jamak dan qasar.',
          rangkuman: [
            'Islam adalah agama yang memudahkan dan tidak memberatkan umatnya.',
            'Salat jamak menggabungkan dua salat; qasar meringkas 4 rakaat menjadi 2 rakaat.',
            'Subuh tidak bisa dijamak/diqasar; Magrib tetap 3 rakaat.',
          ],
          gambarCaption: 'Ilustrasi musafir beristirahat di masjid saat perjalanan jauh.',
          gambarPrompt: 'Masjid sederhana bersih di tepi jalan raya dengan taman hijau dan langit biru cerah',
          corePilgan: [
            {
              soal: 'Keluarga Raka berangkat dari Porong ke Semarang pukul 12.15 WIB. Mereka melaksanakan salat Zuhur 2 rakaat lalu Asar 2 rakaat pada waktu Zuhur. Salat tersebut disebut ....',
              benar: 'Jamak takdim qasar',
              salah: ['Jamak takhir sempurna', 'Salat sunah safar', 'Jamak takhir qasar'],
              pembahasan: 'Dilakukan di waktu pertama (Zuhur) berarti jamak takdim, dan diringkas 2 rakaat berarti qasar.',
              level: 'sulit',
            },
            {
              soal: 'Salat fardu yang TIDAK boleh diqasar adalah ....',
              benar: 'Subuh dan Magrib',
              salah: ['Zuhur dan Asar', 'Asar dan Isya', 'Zuhur dan Isya'],
              pembahasan: 'Hanya salat 4 rakaat (Zuhur, Asar, Isya) yang boleh diqasar menjadi 2 rakaat.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'pai-9-2',
          mapelId: 'pai',
          mapelNama: 'PAI & Budi Pekerti',
          babNo: 9,
          babLabel: 'Bab 9',
          babJudul: 'Rukhsah: Kemudahan dari Allah Swt. dalam Beribadah',
          subBabNo: 2,
          subBabJudul: 'Rukhsah dalam Puasa, Zakat, Haji, dan Hikmahnya',
          ...BUKU,
          halamanBuku: 'hlm. 215–224',
          cp: 'Memahami rukhsah dalam ibadah puasa, zakat, dan haji beserta hikmahnya.',
          atp: 'Menjelaskan ketentuan qada dan fidyah puasa serta syarat kemudahan zakat dan haji.',
          pemantik: [
            'Bagaimana cara mengganti puasa Ramadan bagi orang yang sedang sakit atau sudah lanjut usia?',
            'Mengapa ibadah haji hanya diwajibkan bagi yang mampu (istita’ah)?',
          ],
          pengertian:
            'Rukhsah juga berlaku pada puasa (boleh berbuka lalu mengganti dengan qada atau fidyah), zakat (diwajibkan bagi yang mencapai nisab dan haul), serta haji (wajib sekali seumur hidup bagi yang mampu).',
          contoh: [
            'Siswa yang sakit demam tinggi saat Ramadan boleh berbuka lalu mengqada di hari lain setelah sembuh.',
            'Lansia yang sudah tidak kuat berpuasa menggantinya dengan membayar fidyah kepada fakir miskin.',
            'Keluarga yang belum mampu secara ekonomi tidak wajib berhaji.',
          ],
          penerapan:
            'Memahami kemudahan syariat agar ibadah dijalankan dengan gembira, ikhlas, tidak berlebihan, dan tetap disiplin mengganti kewajiban yang tertinggal.',
          penjelasan: [
            {
              subjudul: '1. Qada dan Fidyah Puasa Ramadan',
              paragraf:
                'Orang sakit yang masih diharapkan sembuh dan musafir wajib mengganti puasa di luar Ramadan (qada). Adapun orang tua renta atau sakit menahun yang tidak mampu lagi berpuasa wajib membayar fidyah, yaitu memberi makan satu orang miskin untuk setiap hari puasa yang ditinggalkan.',
            },
            {
              subjudul: '2. Kemudahan Zakat dan Haji',
              paragraf:
                'Zakat fitrah dapat dibayarkan berupa makanan pokok (beras) atau uang senilai beras menurut sebagian ulama demi kemudahan mustahik. Haji hanya wajib bagi yang istita’ah (mampu fisik, biaya, dan keamanan perjalanan).',
            },
          ],
          tabel: {
            judul: 'Rukhsah pada Puasa, Zakat, dan Haji',
            headers: ['Ibadah', 'Pihak Mendapat Rukhsah', 'Ketentuan Pengganti/Syarat'],
            rows: [
              ['Puasa', 'Sakit sementara & musafir', 'Mengganti di hari lain (qada)'],
              ['Puasa', 'Lansia renta / sakit menahun', 'Membayar fidyah (memberi makan fakir miskin)'],
              ['Zakat Mal', 'Harta belum mencapai nisab', 'Tidak wajib membayar zakat mal'],
              ['Haji', 'Belum mampu fisik/biaya/aman', 'Tidak wajib (menunggu istita’ah)'],
            ],
          },
          hafalkan: [
            'Qada adalah mengganti puasa Ramadan di hari lain sejumlah hari yang ditinggalkan.',
            'Fidyah adalah memberi makan satu orang miskin per hari puasa yang ditinggalkan.',
            'Sakit sementara dan musafir mengganti puasa dengan qada.',
            'Lansia renta dan sakit menahun mengganti puasa dengan fidyah.',
            'Zakat hanya wajib atas harta halal yang mencapai nisab (batas minimal) dan haul (1 tahun).',
            'Haji hanya diwajibkan sekali seumur hidup bagi muslim yang istita’ah (mampu).',
          ],
          kosakata: [
            { istilah: 'Qada', arti: 'Mengganti ibadah wajib di luar waktunya karena uzur', contohKalimat: 'Budi mengqada dua hari puasa setelah sembuh.' },
            { istilah: 'Fidyah', arti: 'Denda memberi makan fakir miskin sebagai pengganti puasa', contohKalimat: 'Kakek yang sudah renta membayar fidyah berupa beras.' },
            { istilah: 'Nisab', arti: 'Batas minimal jumlah harta yang wajib dizakati', contohKalimat: 'Zakat emas wajib jika telah mencapai nisab 85 gram.' },
            { istilah: 'Haul', arti: 'Masa kepemilikan harta selama satu tahun penuh', contohKalimat: 'Tabungan wajib dizakati bila memenuhi nisab dan haul.' },
            { istilah: 'Istita’ah', arti: 'Kemampuan fisik, finansial, dan keamanan untuk berhaji', contohKalimat: 'Syarat wajib haji salah satunya adalah istita’ah.' },
          ],
          tahukahKamu:
            'Kadar satu fidyah setara dengan 1 mud makanan pokok (sekitar 0,6–0,75 kg beras) per hari puasa yang ditinggalkan.',
          rangkuman: [
            'Rukhsah membuktikan kasih sayang Allah Swt. kepada hamba-Nya.',
            'Pengganti puasa terdiri atas qada dan fidyah sesuai kondisi uzurnya.',
            'Zakat dan haji memiliki syarat kemampuan agar tidak memberatkan.',
          ],
          gambarCaption: 'Ilustrasi berbagi paket beras kepada sesama sebagai wujud fidyah dan zakat.',
          gambarPrompt: 'Paket bahan pangan beras dan buah disusun rapi untuk berbagi kepada masyarakat',
          corePilgan: [
            {
              soal: 'Seorang kakek berusia 85 tahun sudah tidak sanggup berpuasa Ramadan secara fisik. Kewajiban penggantinya adalah ....',
              benar: 'Membayar fidyah kepada fakir miskin',
              salah: ['Mengqada di bulan Syawal', 'Salat jamak qasar', 'Membayar zakat pertanian'],
              pembahasan: 'Orang lanjut usia yang tidak mampu berpuasa lagi mendapat rukhsah membayar fidyah.',
              level: 'mudah',
            },
            {
              soal: 'Jika Sinta tidak berpuasa 3 hari karena sakit demam lalu sembuh setelah Ramadan, maka ia wajib ....',
              benar: 'Mengqada puasa sebanyak 3 hari di luar Ramadan',
              salah: ['Tidak perlu mengganti sama sekali', 'Mengganti 6 hari berturut-turut', 'Mengganti dengan salat duha'],
              pembahasan: 'Orang sakit yang sembuh wajib mengqada sejumlah hari puasa yang ditinggalkan.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'pai-bab-10',
      no: 10,
      label: 'Bab 10',
      judul: 'Andalusia: Kota Peradaban Islam di Barat (756–1031 M)',
      ringkas: 'Sejarah Bani Umayyah di Andalusia (Spanyol), kejayaan ilmu pengetahuan, dan nilai yang dapat diteladani.',
      iconKey: 'landmark',
      verifikasi: true,
      subBabs: [
        buildSubBab({
          id: 'pai-10-1',
          mapelId: 'pai',
          mapelNama: 'PAI & Budi Pekerti',
          babNo: 10,
          babLabel: 'Bab 10',
          babJudul: 'Andalusia: Kota Peradaban Islam di Barat (756–1031 M)',
          subBabNo: 1,
          subBabJudul: 'Berdirinya Bani Umayyah di Andalusia dan Kemajuannya',
          ...BUKU,
          halamanBuku: 'hlm. 231–240',
          cp: 'Memahami sejarah pertumbuhan ilmu pengetahuan masa Bani Umayyah di Andalusia.',
          atp: 'Menjelaskan latar belakang berdirinya Bani Umayyah di Andalusia dan pusat peradaban Cordoba.',
          pemantik: [
            'Tahukah kamu bahwa kota Cordoba di Spanyol dahulu menjadi pusat perpustakaan dan universitas dunia?',
            'Siapakah tokoh pendiri Bani Umayyah di Andalusia?',
          ],
          pengertian:
            'Andalusia adalah wilayah Semenanjung Iberia (kini Spanyol dan Portugal) tempat berdirinya Daulah Bani Umayyah II (756–1031 M) oleh Abdurrahman ad-Dakhil dengan ibu kota Cordoba yang sangat maju.',
          contoh: [
            'Masjid Agung Cordoba dan Istana Al-Hamra di Granada yang terkenal keindahan arsitekturnya.',
            'Perpustakaan Cordoba pada masa Al-Hakam II yang menyimpan ratusan ribu buku.',
            'Kota Cordoba sudah memiliki lampu penerangan jalan dan saluran air bersih sejak abad ke-10.',
          ],
          penerapan:
            'Menghargai warisan sejarah dengan aktif mengunjungi perpustakaan sekolah dan situs sejarah lokal seperti Candi Pari di Porong.',
          penjelasan: [
            {
              subjudul: '1. Pendirian dan Masa Keemasan',
              paragraf:
                'Pada tahun 756 M, Abdurrahman I (ad-Dakhil) berhasil mendirikan pemerintahan Bani Umayyah di Andalusia. Puncak kejayaan dicapai pada masa Abdurrahman III (an-Nasir) dan Al-Hakam II pada abad ke-10 M.',
            },
            {
              subjudul: '2. Kota Cordoba dan Granada',
              paragraf:
                'Cordoba berkembang menjadi kota megah yang menjadi rujukan pelajar dari berbagai negeri, termasuk Eropa. Toleransi antarumat beragama dan tradisi literasi tumbuh subur.',
            },
          ],
          tabel: {
            judul: 'Tokoh Pemimpin Penting Bani Umayyah di Andalusia',
            headers: ['Pemimpin', 'Masa/Peran', 'Capaian Utama'],
            rows: [
              ['Abdurrahman I (ad-Dakhil)', 'Pendiri (756 M)', 'Membangun Masjid Cordoba dan stabilitas pemerintahan'],
              ['Abdurrahman II', 'Pengembang ilmu', 'Mengundang ilmuwan dan membangun sarana kota'],
              ['Abdurrahman III (an-Nasir)', 'Khalifah pertama (929 M)', 'Puncak kejayaan, membangun Kota Az-Zahra'],
              ['Al-Hakam II', 'Pelindung literasi', 'Memperluas Perpustakaan Cordoba hingga ratusan ribu jilid'],
            ],
          },
          hafalkan: [
            'Bani Umayyah di Andalusia berdiri pada tahun 756 M hingga 1031 M.',
            'Pendirinya adalah Abdurrahman I yang bergelar ad-Dakhil (Sang Penakluk/Pendatang).',
            'Ibu kota peradaban Bani Umayyah di Andalusia adalah Cordoba (Spanyol).',
            'Puncak kejayaan terjadi pada masa Abdurrahman III (an-Nasir) dan Al-Hakam II.',
            'Peninggalan terkenal: Masjid Cordoba, Kota Az-Zahra, dan Istana Al-Hamra (Granada).',
            'Faktor utama kemajuan: kecintaan pada buku, dukungan pemerintah, dan toleransi.',
          ],
          kosakata: [
            { istilah: 'Andalusia', arti: 'Sebutan wilayah Islam di Semenanjung Iberia (Spanyol-Portugal)', contohKalimat: 'Andalusia menjadi gerbang ilmu pengetahuan ke Eropa.' },
            { istilah: 'Ad-Dakhil', arti: 'Gelar Abdurrahman I yang berarti pendatang yang berhasil masuk', contohKalimat: 'Abdurrahman ad-Dakhil mendirikan Bani Umayyah II.' },
            { istilah: 'Cordoba', arti: 'Ibu kota kejayaan Bani Umayyah di Andalusia', contohKalimat: 'Cordoba memiliki perpustakaan terbesar pada masanya.' },
            { istilah: 'Literasi', arti: 'Kemampuan dan budaya membaca, menulis, serta mengolah ilmu', contohKalimat: 'Budaya literasi di Andalusia sangat tinggi.' },
            { istilah: 'Peradaban', arti: 'Kemajuan lahir dan batin suatu masyarakat di bidang ilmu dan budaya', contohKalimat: 'Islam membangun peradaban yang gemilang di Barat.' },
          ],
          tahukahKamu:
            'Pada masa Al-Hakam II, Perpustakaan Cordoba dilaporkan memiliki sekitar 400.000 jilid buku di saat perpustakaan lain di Eropa baru memiliki ratusan buku.',
          rangkuman: [
            'Abdurrahman ad-Dakhil mendirikan Bani Umayyah di Andalusia tahun 756 M.',
            'Cordoba menjadi pusat ilmu, arsitektur, dan perpustakaan dunia.',
            'Kemajuan tercapai karena pemimpin mencintai ilmu pengetahuan dan toleransi.',
          ],
          gambarCaption: 'Ilustrasi arsitektur lengkung klasik dan perpustakaan bersejarah Andalusia.',
          gambarPrompt: 'Halaman perpustakaan klasik dengan lengkungan bata merah bergaris putih dan rak buku kayu rapi',
          corePilgan: [
            {
              soal: 'Pendiri pemerintahan Bani Umayyah di Andalusia pada tahun 756 M adalah ....',
              benar: 'Abdurrahman ad-Dakhil',
              salah: ['Harun ar-Rasyid', 'Salahuddin al-Ayyubi', 'Umar bin Khattab'],
              pembahasan: 'Abdurrahman I yang bergelar ad-Dakhil berhasil mendirikan Daulah Bani Umayyah di Andalusia tahun 756 M.',
              level: 'mudah',
            },
            {
              soal: 'Ibu kota yang menjadi pusat kemajuan ilmu pengetahuan dan perpustakaan Bani Umayyah di Andalusia adalah ....',
              benar: 'Cordoba',
              salah: ['Bagdad', 'Damaskus', 'Kairo'],
              pembahasan: 'Cordoba di Spanyol menjadi ibu kota dan pusat peradaban Bani Umayyah di Barat.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'pai-10-2',
          mapelId: 'pai',
          mapelNama: 'PAI & Budi Pekerti',
          babNo: 10,
          babLabel: 'Bab 10',
          babJudul: 'Andalusia: Kota Peradaban Islam di Barat (756–1031 M)',
          subBabNo: 2,
          subBabJudul: 'Ilmuwan Muslim Andalusia dan Nilai Teladan',
          ...BUKU,
          halamanBuku: 'hlm. 241–250',
          cp: 'Mengidentifikasi kontribusi ilmuwan Andalusia serta meneladani semangat keilmuan dan toleransi.',
          atp: 'Menyebutkan ilmuwan muslim Andalusia beserta bidangnya dan mengambil pelajaran bagi pelajar masa kini.',
          pemantik: [
            'Siapakah ilmuwan Andalusia yang merintis ilmu bedah modern dan merancang alat-alat operasi?',
            'Kebiasaan apa dari ilmuwan Andalusia yang bisa kita tiru sebagai pelajar SMP?',
          ],
          pengertian:
            'Ilmuwan muslim Andalusia adalah para cendekiawan dari berbagai bidang—kedokteran, astronomi, filsafat, sejarah, dan fikih—yang karyanya diterjemahkan ke berbagai bahasa dan memajukan ilmu pengetahuan dunia.',
          contoh: [
            'Az-Zahrawi (Abulcasis) menulis kitab kedokteran dan merancang ratusan alat bedah.',
            'Abbas bin Firnas melakukan eksperimen awal teknologi penerbangan dan pembuatan kaca.',
            'Ibnu Rusyd (Averroes) ahli filsafat, kedokteran, dan hukum Islam asal Cordoba.',
          ],
          penerapan:
            'Menumbuhkan rasa ingin tahu ilmiah, gemar membaca buku dan mencatat, serta saling menghormati antar teman berbeda latar belakang di kelas.',
          penjelasan: [
            {
              subjudul: '1. Tokoh Cendekiawan Andalusia',
              paragraf:
                'Andalusia melahirkan banyak tokoh besar seperti Abbas bin Firnas (sains/penerbangan), Az-Zahrawi (ilmu bedah), Ibnu Hazm (fikih & sastra), Ibnu Bajjah, Ibnu Tufail, dan Ibnu Rusyd (filsafat & kedokteran).',
            },
            {
              subjudul: '2. Pelajaran bagi Pelajar SMP',
              paragraf:
                'Kemajuan Andalusia mengajarkan bahwa kemajuan bangsa lahir dari gemar membaca, persatuan, kerja keras, dan keterbukaan belajar. Sebaliknya, perpecahan membuat peradaban melemah.',
            },
          ],
          tabel: {
            judul: 'Ilmuwan Muslim Andalusia dan Bidangnya',
            headers: ['Nama Ilmuwan', 'Bidang Keahlian', 'Karya / Kontribusi Terkenal'],
            rows: [
              ['Az-Zahrawi', 'Kedokteran & Bedah', 'Kitab at-Tasrif; merancang alat bedah medis'],
              ['Abbas bin Firnas', 'Sains, Astronomi & Teknik', 'Uji coba alat terbang awal & planetarium'],
              ['Ibnu Rusyd', 'Filsafat, Fikih & Medis', 'Bidayatul Mujtahid; dikenal sebagai Averroes'],
              ['Ibnu Hazm', 'Fikih, Sejarah & Sastra', 'Penulis produktif ratusan judul kitab'],
            ],
          },
          hafalkan: [
            'Az-Zahrawi adalah Bapak Ilmu Bedah Modern penulis kitab at-Tasrif.',
            'Abbas bin Firnas dikenal sebagai perintis eksperimen penerbangan di Andalusia.',
            'Ibnu Rusyd ahli filsafat, fikih, dan kedokteran yang dikenal di Barat sebagai Averroes.',
            'Ibnu Hazm adalah ulama besar ahli fikih, sejarah, dan sastra dari Cordoba.',
            'Semangat teladan: gemar membaca, kreatif berinovasi, tekun, dan toleran.',
            'Penyebab kemunduran Andalusia antara lain perpecahan internal dan lemahnya persatuan.',
          ],
          kosakata: [
            { istilah: 'Cendekiawan', arti: 'Orang yang berilmu luas dan tajam pikirannya', contohKalimat: 'Banyak cendekiawan dunia belajar di Cordoba.' },
            { istilah: 'Toleransi', arti: 'Sikap saling menghargai perbedaan dengan damai', contohKalimat: 'Toleransi menjaga kerukunan antarwarga sekolah.' },
            { istilah: 'Inovasi', arti: 'Pembaruan atau penemuan cara baru yang bermanfaat', contohKalimat: 'Alat bedah Az-Zahrawi merupakan inovasi besar.' },
            { istilah: 'At-Tasrif', arti: 'Ensiklopedia kedokteran dan bedah karya Az-Zahrawi', contohKalimat: 'Kitab at-Tasrif digunakan sebagai rujukan medis berabad-abad.' },
            { istilah: 'Averroes', arti: 'Nama panggilan Ibnu Rusyd dalam literatur Eropa', contohKalimat: 'Pemikiran Averroes banyak dikaji di universitas Eropa.' },
          ],
          tahukahKamu:
            'Benang jahit bedah yang dapat larut dalam tubuh manusia (catgut) pertama kali diperkenalkan oleh Az-Zahrawi lebih dari seribu tahun lalu.',
          rangkuman: [
            'Ilmuwan Andalusia berjasa besar pada kedokteran, sains, fikih, dan filsafat.',
            'Persatuan dan kecintaan pada ilmu adalah kunci kejayaan peradaban.',
            'Pelajar masa kini meneladani mereka lewat disiplin membaca dan berkarya jujur.',
          ],
          gambarCaption: 'Ilustrasi simbol sains klasik: astrolab, buku catatan, dan kompas.',
          gambarPrompt: 'Meja studi klasik berisi globe sederhana, gulungan kertas, kompas kuningan, dan tumpukan buku',
          corePilgan: [
            {
              soal: 'Ilmuwan muslim Andalusia yang menulis kitab at-Tasrif dan dijuluki perintis ilmu bedah modern adalah ....',
              benar: 'Az-Zahrawi',
              salah: ['Ibnu Khaldun', 'Al-Gazali', 'Imam Bukhari'],
              pembahasan: 'Az-Zahrawi (Abulcasis) menulis at-Tasrif berisi panduan dan gambar ratusan alat bedah.',
              level: 'sedang',
            },
            {
              soal: 'Pelajaran paling penting dari kemunduran peradaban Andalusia yang perlu diterapkan di sekolah adalah ....',
              benar: 'Menjaga persatuan dan menghindari perpecahan antarteman',
              salah: ['Berhenti membaca buku pelajaran', 'Menutup diri dari kerja sama', 'Mengabaikan sejarah masa lalu'],
              pembahasan: 'Perpecahan internal melemahkan peradaban, sehingga persatuan dan kerja sama harus selalu dijaga.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
  ],
};
