# Catatan Verifikasi Kurikulum — Dunia Belajar Kotak (Kelas 7 Genap)

## 1. Dasar Acuan Resmi
- **Kurikulum Merdeka Fase D** (Keputusan Kepala BSKAP Kemendikbudristek No. 032/H/KR/2024).
- **Buku Teks Utama Kemendikbudristek Kelas VII** (Kurikulum Merdeka, Edisi 2021–2023) untuk seluruh mata pelajaran wajib dan pilihan.
- **Konteks Lokal:** Kecamatan Porong, Kabupaten Sidoarjo, Jawa Timur.

## 2. Cakupan Data Terverifikasi
- **12 Mata Pelajaran** (PAI, Pendidikan Pancasila, Bahasa Indonesia, Matematika, IPA, IPS, Bahasa Inggris, PJOK, Informatika, Seni Budaya, Prakarya [Pilihan Sekolah], dan Bahasa Jawa [Muatan Lokal]).
- **38 Bab · 76 Sub Bab** Semester Genap.
- **1.520 Soal Pilihan Ganda** (20 PG per sub bab, distribusi kunci A/B/C/D seimbang 5-5-5-5).
- **760 Soal Uraian** (10 uraian per sub bab, total skor 100, minimal 6 soal latihan tulis ulang).

## 3. Item yang Memerlukan Pengecekan Guru Lokal
1. **Modul Pendamping Kecamatan Porong:** Belum diunggah saat pembangunan aplikasi. Setiap sub bab mencantumkan catatan eksplisit `Modul pendamping Porong: belum tersedia`.
2. **Muatan Lokal Bahasa Jawa (`bjawa`):** Bertanda `verifikasi: false` pada data aplikasi. Urutan *wulangan* mengacu pada kerangka umum *Kirtya Basa VII* Jawa Timur — mohon guru mencocokkan dengan buku cetak edisi sekolah masing-masing.
3. **Prakarya (`prakarya`):** Bertanda `opsional: true` (diambil bila sekolah menyelenggarakan Prakarya berdampingan atau sebagai pilihan selain Seni Budaya).
4. **Matematika Bab 7 (Menggunakan Data / Statistika):** Menyertakan pengayaan pemaknaan grafik dan proporsi sederhana sesuai kebutuhan kelas 7 genap.
5. **Pendidikan Agama:** Default aplikasi memuat Pendidikan Agama Islam dan Budi Pekerti (PAI).

## 4. Transparansi Aset Visual AI
Aplikasi ini menggunakan 4 ilustrasi edukatif buatan AI yang disimpan secara lokal di `src/assets/images/`:
- Ekosistem pesisir/tambak Sidoarjo (IPA & IPS)
- Tata surya dan orbit planet (IPA)
- Budaya dan kerajinan lokal Porong, Sidoarjo (IPS)
- Ilustrasi alur algoritma dan pemrograman blok (Informatika)

Diagram teknis lainnya (sudut, statistika, piramida makanan, gizi seimbang, flowchart, aksara Jawa) dirender secara presisi menggunakan komponen SVG/HTML hemat tinta untuk cetak A4.

## 5. Cakupan Keamanan & Lockdown Ujian
- Sandi guru dan pusat cetak A4 diverifikasi **hanya di sisi server** menggunakan hash `scrypt` bersalt dan perbandingan `timingSafeEqual` (tidak pernah disimpan dalam teks biasa pada kode klien atau antarmuka).
- Lockdown browser menangani layar penuh wajib, Wake Lock, pemblokiran pintasan, pencegahan salin-tempel, deteksi pindah tab/split-screen/blur, penguncian otomatis tahan refresh, dan pengacakan ulang soal setelah pelanggaran.
- Karena batasan standar keamanan peramban web, pemblokiran notifikasi sistem dan aplikasi lain di tingkat OS dilengkapi dengan panduan aktivasi **Android Screen Pinning**, **iOS Guided Access**, **Chromebook Kiosk**, dan **Safe Exam Browser** di dalam Ruang Guru.
