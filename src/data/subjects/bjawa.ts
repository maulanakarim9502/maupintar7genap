import type { MapelData } from '../../types/curriculum';
import { buildSubBab } from '../questionBuilder';

const BUKU = {
  bukuJudul: 'Kirtya Basa / Mardika Basa lan Sastra Jawa SMP/MTs Kelas VII (Mulok Jatim)',
  bukuPenulis: 'Dinas Pendidikan Provinsi Jawa Timur / Tim Penulis Mulok Jatim',
  bukuTahun: 2022,
};

export const BJAWA_DATA: MapelData = {
  id: 'bjawa',
  nama: 'Muatan Lokal Bahasa Jawa',
  singkatan: 'B. Jawa',
  accentHex: '#b45309',
  blockTone: 'amber',
  deskripsi:
    'Muatan lokal wajib Jawa Timur: Teks Geguritan, Tembang Macapat / Kreasi (Pangkur & Kinanthi), serta Aksara Jawa (sandhangan) lan Unggah-Ungguh Basa.',
  bukuUtama: `${BUKU.bukuJudul}`,
  kurikulum: 'Kurikulum Merdeka Fase D · Mulok Wajib Jawa Timur · Semester Genap',
  verifikasi: false,
  babs: [
    {
      id: 'bjw-wul-4',
      no: 4,
      label: 'Wulangan 4',
      judul: 'Teks Geguritan (Puisi Jawa Modern)',
      ringkas: 'Pangerten geguritan, struktur fisik & batin, pamilihan tembung (diksi), lan maca geguritan kanthi ekspresif.',
      iconKey: 'feather',
      verifikasi: false,
      subBabs: [
        buildSubBab({
          id: 'bjw-4-1',
          mapelId: 'bjawa',
          mapelNama: 'Bahasa Jawa',
          babNo: 4,
          babLabel: 'Wulangan 4',
          babJudul: 'Teks Geguritan (Puisi Jawa Modern)',
          subBabNo: 1,
          subBabJudul: 'Pangerten, Titikan, lan Unsur Geguritan',
          ...BUKU,
          halamanBuku: 'Kirtya Basa VII Wulangan 5/6 (Ref. Mulok Jatim)',
          verifikasi: false,
          catatanVerifikasi: 'Urutan wulangan Mulok Bahasa Jawa antar penerbit Jatim (Kirtya Basa/Mardika Basa) perlu dicocokkan guru dengan buku pegangan sekolah.',
          cp: 'Memahami dan menganalisis struktur, unsur kebahasaan, serta pesan moral teks geguritan.',
          atp: 'Menjelaskan pengertian geguritan, ciri-cirinya, dan menemukan amanat dari geguritan bertema alam Sidoarjo.',
          pemantik: [
            'Apa bedane geguritan karo tembang macapat babagan aturan guru gatra, guru wilangan, lan guru lagu?',
            'Coba bayangake yen kowe nggawe geguritan babagan Kali Porong utawa tambak bandeng ing wayah esuk!',
          ],
          pengertian:
            'Geguritan yaiku karya sastra Jawa awujud puisi modhèrn (gagrag anyar) kang ora kaiket dening paugeran guru gatra, guru wilangan, lan guru lagu, nanging tetep ngutamakake kaendahan basa (diksi, purwakanthi, lan wirama).',
          contoh: [
            'Geguritan gagrag anyar: jumlah gatra (baris) lan pada (bait) bebas, ora kudu diwiwiti "Sun gegurit".',
            'Tema geguritan lokal: "Kali Porong Wayah Esuk", "Tambak Sidoarjo", "Pahlawan Pendidikan".',
            'Purwakanthi guru swara: "Adhem ayem tentrem ing desa" (swara vokal "e" dibolan-baleni).',
          ],
          penerapan:
            'Melatih kepekaan rasa bahasa Jawa, mencintai alam dan budaya Sidoarjo, serta berani tampil dalam lomba maca geguritan di sekolah.',
          penjelasan: [
            {
              subjudul: '1. Gagrag Lawas vs Gagrag Anyar',
              paragraf:
                'Geguritan gagrag lawas biasane diwiwiti tembung "Sun gegurit", cacahing gatra saben pada padha, lan pungkasane runtut. Geguritan gagrag anyar luwih bebas nanging tetep mentes lan endah.',
            },
            {
              subjudul: '2. Struktur Fisik lan Batin Geguritan',
              paragraf:
                'Struktur fisik: diksi (pamilihan tembung), purwakanthi (rima/bunyi), tipografi (wangun), lan lelewaning basa (majas). Struktur batin: tema, rasa, nada, lan amanat (piweling).',
            },
          ],
          tabel: {
            judul: 'Unsur Batin lan Fisik Geguritan',
            headers: ['Unsur', 'Kelompok', 'Tegese (Arti)'],
            rows: [
              ['Tema', 'Struktur Batin', 'Gagasan pokok kang dadi dhasare geguritan'],
              ['Amanat (Piweling)', 'Struktur Batin', 'Pesen becik kang dikirim panggurit marang pamaca'],
              ['Diksi', 'Struktur Fisik', 'Pamilihan tembung kang mentes lan endah'],
              ['Purwakanthi', 'Struktur Fisik', 'Gandhenge swara, sastra, utawa basa supaya runtut'],
            ],
          },
          hafalkan: [
            'Geguritan yaiku puisi Jawa gagrag anyar kang ora kaiket guru gatra, guru wilangan, lan guru lagu.',
            'Wong kang ngarang geguritan diarani panggurit.',
            'Struktur batin geguritan: tema, rasa/pangrasa, nada, lan amanat (piweling).',
            'Telung jinis purwakanthi: guru swara (vokal), guru sastra (konsonan), lan lumaksita (tembung).',
            'Gatra = larik/baris; Pada = bait.',
            'Parafrase yaiku ngowahi geguritan dadi wujud gancaran (prosa/cerita) supaya gampang dimangerteni.',
          ],
          kosakata: [
            { istilah: 'Panggurit', arti: 'Pengarang atau penulis geguritan', contohKalimat: 'Panggurit nulis rasa syukur marang alam.' },
            { istilah: 'Gatra', arti: 'Baris atau larik dalam puisi/tembang Jawa', contohKalimat: 'Pada kapisan dumadi saka patang gatra.' },
            { istilah: 'Pada', arti: 'Bait dalam geguritan atau tembang', contohKalimat: 'Geguritan iku duwe telung pada.' },
            { istilah: 'Piweling', arti: 'Amanat atau pesan moral', contohKalimat: 'Piweling geguritan iki yaiku sregep sinau.' },
            { istilah: 'Purwakanthi', arti: 'Pengulangan bunyi/huruf/kata yang indah', contohKalimat: 'Purwakanthi nambah wirama geguritan.' },
          ],
          tahukahKamu:
            'Ing basa Jawa, ngowahi geguritan dadi karangan gancaran (prosa) diarani "nggancarake geguritan" utawa parafrase.',
          rangkuman: [
            'Geguritan gagrag anyar bebas paugeran macapat nanging tetep endah.',
            'Unsur geguritan kapérang dadi struktur fisik lan struktur batin.',
            'Maca lan nggancarake geguritan mbantu mangerteni amanate.',
          ],
          gambarCaption: 'Ilustrasi buku puisi tradisional dan pena untuk menulis geguritan.',
          gambarPrompt: 'Buku catatan terbuka dengan pena bulu sederhana, daun melati, dan motif batik pinggir',
          corePilgan: [
            {
              soal: 'Geguritan gagrag anyar diarani puisi Jawa bebas amarga ....',
              benar: 'Ora kaiket dening guru gatra, guru wilangan, lan guru lagu',
              salah: ['Ora duwe tema lan amanat', 'Kudu ditembangake nganggo gamelan', 'Tansah diwiwiti tembung "Sun gegurit"'],
              pembahasan: 'Geguritan gagrag anyar bebas saka paugeran tembang macapat, nanging tetep mentes lan endah.',
              level: 'mudah',
            },
            {
              soal: 'Pesen becik kang arep disampekake panggurit marang pamaca diarani ....',
              benar: 'Amanat / piweling',
              salah: ['Tipografi', 'Pada', 'Paugeran'],
              pembahasan: 'Amanat utawa piweling yaiku pesan moral ing sajroning geguritan.',
              level: 'mudah',
            },
          ],
        }),
        buildSubBab({
          id: 'bjw-4-2',
          mapelId: 'bjawa',
          mapelNama: 'Bahasa Jawa',
          babNo: 4,
          babLabel: 'Wulangan 4',
          babJudul: 'Teks Geguritan (Puisi Jawa Modern)',
          subBabNo: 2,
          subBabJudul: 'Maca Endah lan Nulis Geguritan (4W)',
          ...BUKU,
          halamanBuku: 'Kirtya Basa VII (Ref. Mulok Jatim)',
          verifikasi: false,
          catatanVerifikasi: 'Sesuaikan contoh teks geguritan dengan buku Mulok yang dipakai di sekolah.',
          cp: 'Membaca indah geguritan dengan menerapkan teknik 4W dan menulis geguritan sederhana.',
          atp: 'Menjelaskan teknik wirama, wirasa, wiraga, lan wicara saat membaca geguritan.',
          pemantik: [
            'Apa bedane maca geguritan karo maca teks berita biasa?',
            'Kepriye polatan (ekspresi wajah) yen maca geguritan kang sedhih dibandingake karo kang semangat?',
          ],
          pengertian:
            'Maca endah geguritan yaiku ngandharake geguritan kanthi swara, penghayatan, lan obahing awak sing selaras supaya pamireng bisa ngrasakake isi lan amanate. Kunci utamane yaiku 4W: Wicara, Wirama, Wirasa, lan Wiraga.',
          contoh: [
            'Wicara: ngucapake vokal a/å (jejèg–miring) lan konsonan th/dh/t/d kanthi cetha.',
            'Wirama: dhuwur-cendheke swara, banter-alon, lan mandheg (jedha) nganggo tandha / utawa //.',
            'Wirasa & Wiraga: mimik wajah lan gerak tangan wajar, ora kaku lan ora kaluwihan.',
          ],
          penerapan:
            'Meningkatkan kepercayaan diri berbicara di depan kelas dalam Bahasa Jawa saat pelajaran maupun peringatan Hari Bahasa Ibu.',
          penjelasan: [
            {
              subjudul: '1. Patang Kunci Maca Geguritan (4W)',
              paragraf:
                'Wicara (lafal cetha), Wirama (intonasi/tempo/jedha), Wirasa (penghayatan emosi), lan Wiraga (solah bawa/ekspresi awak).',
            },
            {
              subjudul: '2. Langkah Nulis Geguritan',
              paragraf:
                'Temtokake tema (upamane sekolahku ing Porong), golek tembung-tembung kang endah, ronce dadi gatra lan pada, wenehi irah-irahan (judul), banjur waca lan dandanana.',
            },
          ],
          tabel: {
            judul: 'Teknik 4W nalika Maca Endah Geguritan',
            headers: ['Unsur 4W', 'Tegese (Arti)', 'Tuladha Praktik'],
            rows: [
              ['Wicara', 'Kejelasan pengucapan / artikulasi', 'Mbedakake "t" karo "th", "d" karo "dh"'],
              ['Wirama', 'Irama, intonasi, cepet-alon, jedha', 'Mandheg sedhela ing tandha (/), suwe ing (//)'],
              ['Wirasa', 'Penghayatan rasa/isi geguritan', 'Swara alus nalika sedhih, teges nalika semangat'],
              ['Wiraga', 'Gerak tubuh & ekspresi wajah (polatan)', 'Ngadeg jejeg, pandelengan mantep, ora gugup'],
            ],
          },
          hafalkan: [
            'Patang paugeran maca geguritan (4W): Wicara, Wirama, Wirasa, lan Wiraga.',
            'Wicara = cetha pangucapane (lafal/artikulasi).',
            'Wirama = munggah-mudhune swara (intonasi), tempo, lan jedha.',
            'Wirasa = panghayatan isi (sedhih, bungah, semangat, trenyuh).',
            'Wiraga = obahing awak, tangan, lan polatan (ekspresi rai) sing trep.',
            'Tandha andhegan: / (mandheg sedhela), // (mandheg rada suwe/pungkasan pada).',
          ],
          kosakata: [
            { istilah: 'Wicara', arti: 'Kejelasan lafal dan pengucapan kata', contohKalimat: 'Wicarane kudu cetha supaya keprungu tekan mburi.' },
            { istilah: 'Wirama', arti: 'Pengaturan irama, tinggi-rendah nada, dan tempo', contohKalimat: 'Wirama alon cocok kanggo geguritan sedhih.' },
            { istilah: 'Wirasa', arti: 'Penghayatan perasaan isi puisi', contohKalimat: 'Wirasa iku nyawane maca geguritan.' },
            { istilah: 'Wiraga', arti: 'Sikap tubuh, gerak, dan mimik wajah', contohKalimat: 'Wiragane kudu luwes, aja kaku.' },
            { istilah: 'Irah-irahan', arti: 'Judul suatu bacaan atau geguritan', contohKalimat: 'Irah-irahane geguritan iki "Esuk ing Porong".' },
          ],
          tahukahKamu:
            'Ing basa Jawa, bedane "d" karo "dh" ngowahi tegese tembung! Contone: "wedi" (takut) beda karo "wedhi" (pasir); "tutu" (tumbuk) beda karo "thuthu".',
          rangkuman: [
            'Kunci maca geguritan kang becik yaiku 4W (Wicara, Wirama, Wirasa, Wiraga).',
            'Gunakake tandha andhegan (jedha) supaya napas lan makna trep.',
            'Nulis geguritan diwiwiti nemtokake tema sing cedhak karo urip saben dina.',
          ],
          gambarCaption: 'Ilustrasi pelajar membaca geguritan dengan percaya diri di panggung kelas.',
          gambarPrompt: 'Siswa SMP memegang lembar puisi membaca dengan ekspresi ramah di depan kelas',
          corePilgan: [
            {
              soal: 'Nalika maca geguritan, pengaturan mimik wajah (polatan) lan gerak awak kang trep diarani ....',
              benar: 'Wiraga',
              salah: ['Wicara', 'Wirama', 'Diksi'],
              pembahasan: 'Wiraga (raga = badan) tegese obahing awak, tangan, lan ekspresi rai nalika tampil.',
              level: 'mudah',
            },
            {
              soal: 'Tembung "wedi" lan "wedhi" ing basa Jawa nduweni teges kang beda, yaiku ....',
              benar: 'wedi = takut; wedhi = pasir',
              salah: ['wedi = pasir; wedhi = takut', 'loro-lorone tegese banyu', 'wedi = panas; wedhi = adhem'],
              pembahasan: 'Artikulasi (wicara) konsonan d lan dh ing basa Jawa penting banget amarga mbedakake makna.',
              level: 'sedang',
            },
          ],
        }),
      ],
    },
    {
      id: 'bjw-wul-5',
      no: 5,
      label: 'Wulangan 5',
      judul: 'Tembang Macapat / Kreasi (Pangkur & Kinanthi)',
      ringkas: 'Mengenal 11 tembang macapat, paugeran (guru gatra, guru wilangan, guru lagu), dan pitutur luhur.',
      iconKey: 'music',
      verifikasi: false,
      subBabs: [
        buildSubBab({
          id: 'bjw-5-1',
          mapelId: 'bjawa',
          mapelNama: 'Bahasa Jawa',
          babNo: 5,
          babLabel: 'Wulangan 5',
          babJudul: 'Tembang Macapat / Kreasi (Pangkur & Kinanthi)',
          subBabNo: 1,
          subBabJudul: 'Paugeran Tembang Macapat (11 Jinis)',
          ...BUKU,
          halamanBuku: 'Kirtya Basa VII (Ref. Mulok Jatim)',
          verifikasi: false,
          catatanVerifikasi: 'Cek jenis tembang fokus di sekolah (umumnya Pangkur/Kinanthi/Pocung di kelas VII).',
          cp: 'Memahami paugeran (guru gatra, guru wilangan, guru lagu) dan makna filosofis tembang macapat.',
          atp: 'Menghitung guru gatra, guru wilangan, dan guru lagu pada sekar macapat Pangkur dan Kinanthi.',
          pemantik: [
            'Kenapa tembang macapat ana 11 jinis sing nggambarake uripe manungsa wiwit lair nganti seda?',
            'Kepriye carane ngetung guru wilangan (suku kata) ing saben larik tembang?',
          ],
          pengertian:
            'Tembang macapat yaiku puisi tradisional Jawa kang ditembangake lan kaiket telung paugeran baku: guru gatra (cacahing larik saben bait), guru wilangan (cacahing wanda/suku kata saben larik), lan guru lagu (tibaning swara vokal ing pungkasane larik).',
          contoh: [
            'Kinanthi (6 gatra): 8u, 8i, 8a, 8i, 8a, 8i — watake seneng, asih, lan pitutur.',
            'Pocung (4 gatra): 12u, 6a, 8i, 12a — watake santai, lucu/cangkriman.',
            'Pangkur (7 gatra): 8a, 11i, 8u, 7a, 12u, 8a, 8i — watake tegas, gagah, ngungkurake hawa nafsu.',
          ],
          penerapan:
            'Menghargai warisan sastra luhur Jawa serta mengambil nasihat moral (pitutur luhur) untuk membentuk akhlak mulia.',
          penjelasan: [
            {
              subjudul: '1. Telung Paugeran Baku Macapat',
              paragraf:
                'Guru gatra = jumlah baris per bait. Guru wilangan = jumlah suku kata (wanda) per baris. Guru lagu (dhong-dhing) = bunyi huruf vokal (a, i, u, e, o) di akhir setiap baris.',
            },
            {
              subjudul: '2. Sewelas (11) Tembang Macapat',
              paragraf:
                'Maskumambang, Mijil, Sinom, Kinanthi, Asmaradana, Gambuh, Dhandhanggula, Durma, Pangkur, Megatruh, lan Pocung.',
            },
          ],
          tabel: {
            judul: 'Paugeran Sawetara Tembang Macapat Penting',
            headers: ['Jeneng Tembang', 'Guru Gatra', 'Guru Wilangan & Guru Lagu'],
            rows: [
              ['Pocung', '4 gatra', '12u, 6a, 8i, 12a'],
              ['Gambuh', '5 gatra', '7u, 10u, 12i, 8u, 8o'],
              ['Kinanthi', '6 gatra', '8u, 8i, 8a, 8i, 8a, 8i'],
              ['Pangkur', '7 gatra', '8a, 11i, 8u, 7a, 12u, 8a, 8i'],
              ['Maskumambang', '4 gatra', '12i, 6a, 8i, 8a'],
            ],
          },
          hafalkan: [
            'Cacahing tembang macapat ana 11 (Maskumambang nganti Pocung).',
            'Guru gatra = cacahing larik (baris) saben sapada (sabait).',
            'Guru wilangan = cacahing wanda (suku kata) saben sagatra.',
            'Guru lagu = tibaning swara vokal (a, i, u, e, o) ing pungkasane gatra.',
            'Paugeran Kinanthi (6 gatra): 8u, 8i, 8a, 8i, 8a, 8i.',
            'Paugeran Pangkur (7 gatra): 8a, 11i, 8u, 7a, 12u, 8a, 8i.',
          ],
          kosakata: [
            { istilah: 'Guru Gatra', arti: 'Jumlah baris/larik dalam satu bait tembang', contohKalimat: 'Guru gatra tembang Pangkur ana pitu.' },
            { istilah: 'Guru Wilangan', arti: 'Jumlah suku kata (wanda) tiap satu baris', contohKalimat: 'Guru wilangan gatra kapisan Kinanthi ana wolu.' },
            { istilah: 'Guru Lagu', arti: 'Bunyi vokal terakhir pada setiap baris tembang', contohKalimat: 'Guru lagu uga diarani dhong-dhing.' },
            { istilah: 'Wanda', arti: 'Suku kata (contoh: si-na-u = 3 wanda)', contohKalimat: 'Tembung "Sidoarjo" dumadi saka patang wanda.' },
            { istilah: 'Pitutur Luhur', arti: 'Nasihat atau ajaran budi pekerti mulia', contohKalimat: 'Serat Wulangreh kebak pitutur luhur.' },
          ],
          tahukahKamu:
            'Kanthi filosofi Jawa, Mijil tegese lair, Sinom tegese enom, Kinanthi tegese dituntun, Pangkur tegese mungkur saka ala, lan Pocung tegese dipocong (seda).',
          rangkuman: [
            'Macapat kaiket guru gatra, guru wilangan, lan guru lagu.',
            'Ana 11 jinis tembang macapat sing ngemot filosofi uripe manungsa.',
            'Kinanthi duwe 6 gatra; Pangkur duwe 7 gatra; Pocung duwe 4 gatra.',
          ],
          gambarCaption: 'Ilustrasi alat musik gamelan pengiring tembang macapat Jawa.',
          gambarPrompt: 'Alat musik tradisional saron dan kendang sederhana berwarna kayu hangat dan emas',
          corePilgan: [
            {
              soal: 'Cacahing wanda (suku kata) ing saben sagatra tembang macapat diarani ....',
              benar: 'Guru wilangan',
              salah: ['Guru gatra', 'Guru lagu', 'Guru swara'],
              pembahasan: 'Guru wilangan = jumlah suku kata (wanda); guru gatra = jumlah baris; guru lagu = vokal akhir.',
              level: 'mudah',
            },
            {
              soal: 'Gatra "Mingkar-mingkuring angkara" (Pangkur) duwe guru wilangan lan guru lagu ....',
              benar: '8a',
              salah: ['7a', '9a', '8i'],
              pembahasan: 'Ming-kar-ming-ku-ring-ang-ka-ra = 8 wanda, swara pungkasan vokal "a" → 8a.',
              level: 'sedang',
            },
          ],
        }),
        buildSubBab({
          id: 'bjw-5-2',
          mapelId: 'bjawa',
          mapelNama: 'Bahasa Jawa',
          babNo: 5,
          babLabel: 'Wulangan 5',
          babJudul: 'Tembang Macapat / Kreasi (Pangkur & Kinanthi)',
          subBabNo: 2,
          subBabJudul: 'Pitutur Luhur Serat Wulangreh & Tembang Kreasi',
          ...BUKU,
          halamanBuku: 'Kirtya Basa VII (Ref. Mulok Jatim)',
          verifikasi: false,
          catatanVerifikasi: 'Sesuaikan laras slendro/pelog saat praktik nembang bersama guru.',
          cp: 'Menemukan pesan moral (pitutur luhur) dari tembang macapat serta mengenal tembang kreasi.',
          atp: 'Menjelaskan isi tembang Kinanthi/Pangkur Serat Wulangreh dan mengenali titi laras gamelan (slendro/pelog).',
          pemantik: [
            'Apa tegese pitutur "Padha gulangen ing kalbu, ing sasmita amrih lantip" ing tembang Kinanthi?',
            'Apa bedane tembang macapat klasik karo lagu kreasi Jawa modern?',
          ],
          pengertian:
            'Pitutur luhur tembang macapat yaiku piwulang budi pekerti ing sajroning tembang (kaya Serat Wulangreh anggitane Sri Susuhunan Pakubuwana IV) supaya nom-noman dadi pinter, jujur, andhap asor, lan bekti marang wong tuwa.',
          contoh: [
            'Kinanthi Serat Wulangreh: "Padha gulangen ing kalbu" (padha latihana atimu supaya landhep/cerdas).',
            'Titi laras gamelan: Slendro (1 2 3 5 6) lan Pelog (1 2 3 4 5 6 7).',
            'Lagu dolanan / kreasi: Gundhul Pacul, Rek Ayo Rek (khas Jawa Timur).',
          ],
          penerapan:
            'Ngelatih disiplin, ora seneng pamer, ngajeni guru lan wong tuwa, sarta nglestarekake seni tembang Jawa.',
          penjelasan: [
            {
              subjudul: '1. Makna Tembang Pangkur & Kinanthi',
              paragraf:
                'Kinanthi ngajak siswa nglatih ati lan pikiran, ngurangi turu lan mangan kang kaluwihan (prihatin/disiplin). Pangkur ngelingake supaya ngadohi hawa nafsu ala (angkara) lan njaga tata krama.',
            },
            {
              subjudul: '2. Laras Slendro lan Pelog',
              paragraf:
                'Laras yaiku urutan nada gamelan Jawa. Slendro duwe 5 nada (ji-ro-lu-ma-nem), tanpa 4 lan 7. Pelog duwe 7 nada (ji-ro-lu-pat-ma-nem-pi).',
            },
          ],
          tabel: {
            judul: 'Perbandingan Laras Slendro dan Pelog',
            headers: ['Laras', 'Susunan Nada (Titi Laras)', 'Sebutan Jawa'],
            rows: [
              ['Slendro', '1, 2, 3, 5, 6 (pentatonis)', 'ji, ro, lu, ma, nem'],
              ['Pelog', '1, 2, 3, 4, 5, 6, 7', 'ji, ro, lu, pat, ma, nem, pi'],
              ['Tembang Macapat', 'Kaiket 3 paugeran baku', 'Pangkur, Kinanthi, Pocung'],
              ['Tembang Kreasi', 'Irama luwih modern & bebas', 'Lagu dolanan & campursari edukatif'],
            ],
          },
          hafalkan: [
            'Serat Wulangreh dianggit dening Sri Susuhunan Pakubuwana IV (PB IV).',
            'Titi laras Slendro: 1, 2, 3, 5, 6 (ora ana nada 4 lan 7).',
            'Titi laras Pelog: 1, 2, 3, 4, 5, 6, 7.',
            'Sebutan angka nada: 1=ji, 2=ro, 3=lu, 4=pat, 5=ma, 6=nem, 7=pi.',
            'Watak Kinanthi: seneng, tresna asih, cocok kanggo pitutur lan crita asmara.',
            'Watak Pangkur: sereng, tegas, gagah, cocok kanggo pitutur kang mantep.',
          ],
          kosakata: [
            { istilah: 'Titi Laras', arti: 'Notasi angka pada lagu/tembang Jawa', contohKalimat: 'Wacanen titi laras tembang Kinanthi kanthi urut.' },
            { istilah: 'Kalbu', arti: 'Ati / hati nurani', contohKalimat: 'Gulangen ing kalbu tegese latihana atimu.' },
            { istilah: 'Lantip', arti: 'Tajam pikiran, cerdas, dan peka', contohKalimat: 'Sinau sregep ndadekake pikiran lantip.' },
            { istilah: 'Angkara', arti: 'Sifat murka, serakah, atau hawa nafsu buruk', contohKalimat: 'Tembang Pangkur ngajak ngadohi angkara.' },
            { istilah: 'Andhap Asor', arti: 'Rendah hati, sopan, dan tidak sombong', contohKalimat: 'Pelajar Jawa kudu nduweni watak andhap asor.' },
          ],
          tahukahKamu:
            'Cakupan nada gamelan Jawa bersifat pentatonis dan memiliki getaran khas yang telah mendunia hingga dipelajari di banyak universitas luar negeri.',
          rangkuman: [
            'Serat Wulangreh ngemot pitutur luhur babagan disiplin lan budi pekerti.',
            'Laras gamelan ana loro: Slendro (1-2-3-5-6) lan Pelog (1-2-3-4-5-6-7).',
            'Lagu kreasi Jawa njaga budaya tetep disenengi generasi muda.',
          ],
          gambarCaption: 'Ilustrasi notasi titi laras pentatonis Jawa.',
          gambarPrompt: 'Simbol notasi musik hangat dengan ornamen batik geometris sederhana',
          corePilgan: [
            {
              soal: 'Laras gamelan Jawa kang susunan nadane 1, 2, 3, 5, 6 (tanpa angka 4 lan 7) diarani laras ....',
              benar: 'Slendro',
              salah: ['Pelog', 'Diatonis mayor', 'Kromatis'],
              pembahasan: 'Laras Slendro dumadi saka 5 nada: ji (1), ro (2), lu (3), ma (5), nem (6).',
              level: 'sedang',
            },
            {
              soal: 'Tembung "andhap asor" kang tansah diwulangake ing tembang macapat tegese ....',
              benar: 'Rendah hati dan sopan santun',
              salah: ['Sombong lan gumedhe', 'Kesed sinau', 'Gampang nesu'],
              pembahasan: 'Andhap asor tegese rendah hati (tawaduk), sopan marang wong tuwa, guru, lan kanca.',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
    {
      id: 'bjw-wul-6',
      no: 6,
      label: 'Wulangan 6',
      judul: 'Aksara Jawa (Sandhangan) lan Unggah-Ungguh Basa',
      ringkas: '20 aksara nglegena (dentawyanjana), sandhangan swara/panyigeg, serta basa Ngoko lan Krama.',
      iconKey: 'languages',
      verifikasi: false,
      subBabs: [
        buildSubBab({
          id: 'bjw-6-1',
          mapelId: 'bjawa',
          mapelNama: 'Bahasa Jawa',
          babNo: 6,
          babLabel: 'Wulangan 6',
          babJudul: 'Aksara Jawa (Sandhangan) lan Unggah-Ungguh Basa',
          subBabNo: 1,
          subBabJudul: 'Aksara Jawa Nglegena & Sandhangan Swara/Panyigeg',
          ...BUKU,
          halamanBuku: 'Kirtya Basa VII (Ref. Mulok Jatim)',
          verifikasi: false,
          catatanVerifikasi: 'Gunakan font/tabel teks standar (bukan gambar AI) untuk keakuratan bentuk Aksara Jawa.',
          cp: 'Membaca dan menulis kata/kalimat sederhana beraksara Jawa menggunakan sandhangan.',
          atp: 'Mengidentifikasi 20 aksara nglegena, 5 sandhangan swara, dan 4 sandhangan panyigeg wanda.',
          pemantik: [
            'Apa sebabe aksara Jawa dhasar (ha, na, ca, ra, ka) diarani aksara nglegena?',
            'Sandhangan apa sing dienggo ngowahi swara "a" dadi "i" lan "u"?',
          ],
          pengertian:
            'Aksara Jawa (Hanacaraka / Dentawyanjana) dumadi saka 20 aksara dhasar (nglegena) kang kanthi gawan muni vokal "a". Kanggo ngowahi swara utawa mateni konsonan ing pungkasan, digunakake sandhangan.',
          contoh: [
            'Urutan 20 aksara: ha na ca ra ka | da ta sa wa la | pa dha ja ya nya | ma ga ba tha nga.',
            'Sandhangan swara: wulu (i), suku (u), pepet (ê), taling (é/è), taling tarung (o).',
            'Sandhangan panyigeg wanda: wignyan (-h), layar (-r), cecak (-ng), lan pangkon (mateni aksara).',
          ],
          penerapan:
            'Bisa maca papan jeneng dalan, sekolah, lan kantor pemerintahan ing Kabupaten Sidoarjo kang nganggo aksara Jawa.',
          penjelasan: [
            {
              subjudul: '1. Lima Sandhangan Swara',
              paragraf:
                'Wulu (i) ditulis ing ndhuwur; Suku (u) gandheng ing ngisor; Pepet (ê, kaya "sega") ing ndhuwur; Taling (é/è, kaya "sate") ing ngarep; Taling tarung (o, kaya "soto") ngapit ngarep-mburi.',
            },
            {
              subjudul: '2. Sandhangan Panyigeg Wanda (Penutup Suku Kata)',
              paragraf:
                'Wignyan kanggo sigeg -h (gajah), Layar kanggo sigeg -r (pasar), Cecak kanggo sigeg -ng (Porong), lan Pangkon kanggo mateni aksara pungkasan ukara.',
            },
          ],
          tabel: {
            judul: 'Tabel Sandhangan Swara lan Panyigeg Wanda',
            headers: ['Jeneng Sandhangan', 'Swara / Fungsi', 'Tuladha Tembung'],
            rows: [
              ['Wulu', 'Vokal i', 'siji, buku tulis, kali'],
              ['Suku', 'Vokal u', 'buku, guru, tuku'],
              ['Pepet', 'Vokal ê (pepet)', 'sega, telu, seger'],
              ['Taling', 'Vokal é / è', 'sate, lele, kene'],
              ['Taling tarung', 'Vokal o', 'soto, Porong, Sidoarjo'],
              ['Wignyan / Layar / Cecak', 'Sigeg -h / -r / -ng', 'gajah (-h), pasar (-r), Porong (-ng)'],
            ],
          },
          hafalkan: [
            'Aksara Jawa nglegena cacahe ana 20: ha na ca ra ka, da ta sa wa la, pa dha ja ya nya, ma ga ba tha nga.',
            'Sandhangan swara ana 5: wulu (i), suku (u), pepet (ê), taling (é/è), taling tarung (o).',
            'Sandhangan panyigeg ana 4: wignyan (-h), layar (-r), cecak (-ng), lan pangkon (paten).',
            'Tembung "Porong" nganggo sandhangan taling tarung (o) lan cecak (-ng).',
            'Sandhangan wyanjana ana 3: cakra (-ra-), keret (-rê-), pengkal (-ya-).',
            'Aturan penting: pepet ora kena dinggo aksara "ra" (ganti pa cerek) lan "la" (ganti nga lelet).',
          ],
          kosakata: [
            { istilah: 'Nglegena', arti: 'Aksara Jawa dasar (belum diberi sandhangan/pasangan)', contohKalimat: 'Cacahing aksara nglegena ana rong puluh.' },
            { istilah: 'Sandhangan', arti: 'Tanda pengubah bunyi vokal atau penutup konsonan aksara Jawa', contohKalimat: 'Wulu iku sandhangan kanggo swara i.' },
            { istilah: 'Cecak', arti: 'Sandhangan panyigeg bunyi "-ng" di atas aksara', contohKalimat: 'Tembung "Porong" ditutup nganggo cecak.' },
            { istilah: 'Layar', arti: 'Sandhangan panyigeg bunyi "-r" di atas aksara', contohKalimat: 'Tembung "pasar" nganggo layar.' },
            { istilah: 'Pangkon', arti: 'Tanda mematikan vokal aksara di akhir kata/kalimat', contohKalimat: 'Pangkon ora kena dienggo ing tengah ukara.' },
          ],
          tahukahKamu:
            'Papan nama jalan di Kabupaten Sidoarjo dan Surabaya mencantumkan huruf Latin sekaligus Aksara Jawa sebagai upaya pelestarian budaya lokal.',
          rangkuman: [
            '20 aksara nglegena bervokal dasar "a".',
            '5 sandhangan swara: wulu, suku, pepet, taling, taling tarung.',
            '4 sandhangan panyigeg: wignyan (-h), layar (-r), cecak (-ng), pangkon.',
          ],
          gambarCaption: 'Bagan teks baku 20 Aksara Jawa Nglegena (menggunakan teks HTML agar akurat, bukan gambar AI).',
          gambarPrompt: 'Bagan teks aksara Jawa (gunakan tabel HTML/SVG)',
          diagramType: 'aksara',
          corePilgan: [
            {
              soal: 'Sandhangan kanggo ngowahi swara dadi "-ng" ing pungkasane tembung "Porong" lan "bandeng" yaiku ....',
              benar: 'Cecak',
              salah: ['Layar', 'Wignyan', 'Suku'],
              pembahasan: 'Cecak = sigeg -ng; layar = sigeg -r; wignyan = sigeg -h.',
              level: 'mudah',
            },
            {
              soal: 'Tembung "sate" (é) lan "soto" (o) masing-masing mbutuhake sandhangan swara ....',
              benar: 'Taling lan taling tarung',
              salah: ['Wulu lan suku', 'Pepet lan wulu', 'Suku lan layar'],
              pembahasan: 'Swara é/è nganggo taling, dene swara o nganggo taling tarung.',
              level: 'sedang',
            },
          ],
        }),
        buildSubBab({
          id: 'bjw-6-2',
          mapelId: 'bjawa',
          mapelNama: 'Bahasa Jawa',
          babNo: 6,
          babLabel: 'Wulangan 6',
          babJudul: 'Aksara Jawa (Sandhangan) lan Unggah-Ungguh Basa',
          subBabNo: 2,
          subBabJudul: 'Unggah-Ungguh Basa (Ngoko & Krama Alus)',
          ...BUKU,
          halamanBuku: 'Kirtya Basa VII (Ref. Mulok Jatim)',
          verifikasi: false,
          catatanVerifikasi: 'Latihkan percakapan sopan sesuai dialek Jawa Timuran dan kaidah baku Krama Alus.',
          cp: 'Menggunakan unggah-ungguh basa Jawa (Ngoko Lugu, Ngoko Alus, Krama Lugu, Krama Alus) secara tepat.',
          atp: 'Membedakan ragam Ngoko dan Krama serta mempraktikkan kalimat sopan kepada guru dan orang tua.',
          pemantik: [
            'Yen matur marang Bapak/Ibu Guru njaluk ijin menyang kamar mandi, basa apa sing trep digunakake?',
            'Apa sebabe awake dhewe ora kena nganggo tembung "dhahar" kanggo awak dhewe?',
          ],
          pengertian:
            'Unggah-ungguh basa yaiku tata krama utawa undha-usuk panganggone basa Jawa miturut sapa kang diajak guneman (kanca sebaya, adhik, wong tuwa, utawa guru) kanggo nuduhake rasa kurmat lan sopan santun.',
          contoh: [
            'Ngoko Lugu (karo kanca raket): "Aku wis mangan sega pecel."',
            'Krama Alus (marang guru/wong tuwa): "Kula sampun nedha, Ibu sampun dhahar?"',
            'Aturan penting: "kula nedha" (aku makan), "Ibu dhahar" (Ibu makan) — Krama Inggil kanggo wong sing dikurmati!',
          ],
          penerapan:
            'Membiasakan berbicara santun kepada orang tua di rumah, guru di sekolah, dan orang yang lebih tua di lingkungan Porong.',
          penjelasan: [
            {
              subjudul: '1. Patang Tataran Unggah-Ungguh',
              paragraf:
                'Ngoko Lugu (kabeh ngoko), Ngoko Alus (ngoko kacampur krama inggil), Krama Lugu (kabeh krama madya), lan Krama Alus/Inggil (krama kacampur krama inggil — paling sopan kanggo wong tuwa/guru).',
            },
            {
              subjudul: '2. Larangan Nginggilake Awak Dhewe',
              paragraf:
                'Tembung Krama Inggil (dhahar, sare, tindak, kondur) mung dinggo wong liya sing dikurmati. Kanggo awak dhewe gunakake Krama Lugu/Andhap (nedha, tilem, kesah/bidhal, wangsul).',
            },
          ],
          tabel: {
            judul: 'Kosakata Ngoko, Krama Lugu, lan Krama Alus (Inggil)',
            headers: ['Ngoko', 'Krama Lugu (Awak Dhewe)', 'Krama Alus (Guru/Ortu)'],
            rows: [
              ['mangan', 'nedha', 'dhahar'],
              ['turu', 'tilem', 'sare'],
              ['lunga / mangkat', 'kesah / bidhal', 'tindak'],
              ['mulih', 'wangsul', 'kondur'],
              ['tuku', 'tumbas', 'mundhut'],
              ['omah', 'griya', 'dalem'],
            ],
          },
          hafalkan: [
            'Unggah-ungguh basa kapérang dadi: Ngoko Lugu, Ngoko Alus, Krama Lugu, lan Krama Alus.',
            'Karo kanca sakpantaran sing akrab nganggo Ngoko Lugu.',
            'Matur marang wong tuwa lan Bapak/Ibu Guru nganggo Krama Alus.',
            'Mangan → nedha (kula) / dhahar (Ibu). Turu → tilem (kula) / sare (Bapak).',
            'Mulih → wangsul (kula) / kondur (Guru). Lunga → kesah/bidhal (kula) / tindak (Guru).',
            'Tembung Krama Inggil ORA KENA dinggo ngalem awake dhewe.',
          ],
          kosakata: [
            { istilah: 'Krama Alus', arti: 'Ragam bahasa Jawa paling sopan untuk orang yang dihormati', contohKalimat: 'Siswa matur marang guru nganggo basa Krama Alus.' },
            { istilah: 'Ngoko Lugu', arti: 'Ragam bahasa Jawa akrab untuk teman sebaya/lebih muda', contohKalimat: 'Aku lan Raka guneman nganggo Ngoko Lugu.' },
            { istilah: 'Dhahar', arti: 'Makan (Krama Inggil untuk orang lain yang dihormati)', contohKalimat: 'Simbah nembe dhahar soto ayam.' },
            { istilah: 'Nedha', arti: 'Makan (Krama Lugu untuk diri sendiri)', contohKalimat: 'Kula sampun nedha wau enjing.' },
            { istilah: 'Matur', arti: 'Berbicara sopan kepada orang yang lebih tua', contohKalimat: 'Kula badhe matur dhateng Bu Guru.' },
          ],
          tahukahKamu:
            'Ukara "Nyuwun sewu, Bu, kula badhe nyuwun ijin dhateng wingking" minangka tuladha ukara Krama Alus kang sopan banget nalika ijin menyang kamar mandi ing sekolah.',
          rangkuman: [
            'Unggah-ungguh basa wujud nyata tata krama lan sopan santun.',
            'Bedakake tembung kanggo awak dhewe (krama lugu) lan wong tuwa/guru (krama alus).',
            'Lestarekake basa Jawa wiwit saka lingkungan kulawarga lan sekolah.',
          ],
          gambarCaption: 'Ilustrasi siswa berpamitan sopan kepada orang tua dan guru.',
          gambarPrompt: 'Siswa SMP Indonesia menyalami ibu dengan sopan sebelum berangkat ke sekolah',
          corePilgan: [
            {
              soal: 'Ukara Krama Alus kang PALING BENER nalika matur marang Ibu yaiku ....',
              benar: 'Bu, kula sampun nedha, menapa Ibu sampun dhahar?',
              salah: ['Bu, kula sampun dhahar, menapa Ibu sampun nedha?', 'Bu, aku wis dhahar, kowe wis mangan?', 'Bu, kula sampun sare, Ibu sampun tilem?'],
              pembahasan: 'Kanggo awak dhewe (kula) nganggo "nedha", dene kanggo Ibu nganggo Krama Inggil "dhahar".',
              level: 'sulit',
            },
            {
              soal: 'Tembung Krama Alus (Inggil) saka "mulih" kanggo Bapak Guru yaiku ....',
              benar: 'kondur',
              salah: ['wangsul', 'bali', 'tilem'],
              pembahasan: 'Mulih (ngoko) → wangsul (krama lugu/awak dhewe) → kondur (krama inggil/guru & wong tuwa).',
              level: 'mudah',
            },
          ],
        }),
      ],
    },
  ],
};
