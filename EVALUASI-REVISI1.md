# Evaluasi situs A dan B setelah revisi 1

Evaluasi ulang kedua aplikasi setelah tampilan diubah mengikuti `ACUAN-TAMPILAN.md` dan warna primary diganti #2C5BBF. Evaluasi pertama ada di `EVALUASI.md`. Dokumen ini identik di repo Eksperimen A dan B.

## 1. Siapa/kapan
- Penulis: agent evaluator QA (Claude Code) yang sama dengan evaluasi pertama, terpisah dari agent pembangun A dan B.
- Waktu uji: 5 Desember 2026, sekitar 09.05 sampai 09.21 WIB (cap waktu di aplikasi 09.10 sampai 09.18).
- Versi yang diuji (commit terakhir di repo lokal saat uji): A `0944ed1` "Ganti warna primary ke #2C5BBF...", B `a6f1b86` "Ganti sisa warna #3A7BF0 ke #2C5BBF...". Situs live tidak lagi memuat warna lama di CSS (dicek otomatis, 0 aturan).
- Evaluator tidak mengubah kode atau repo.

## 2. Sumber dan metode
Sumber:
- Checklist yang sama dengan evaluasi pertama (P1-P11, F1-F6, U1-U8, D1-D6, lihat lampiran `EVALUASI.md`) ditambah grup baru V1-V8 di lampiran dokumen ini.
- PRD.md (identik di kedua repo, dicek dengan `cmp`) dan ACUAN-TAMPILAN.md v1.0 (identik di kedua repo, dicek dengan `cmp`). B tetap tidak dinilai terhadap dokumen UX tambahannya.
- Situs A: https://mohammadfaizulilalbab.github.io/autoaudit-ws12-prd-only/
- Situs B: https://mohammadfaizulilalbab.github.io/autoaudit-ws12-prd-skill/
- File uji yang dibuat ulang dengan isi sama: dashboard-uji-baru.html, dashboard-uji-kedua.html, kosong.html, spasi.html, besar-600kb.html (672.026 byte), catatan.txt, script-uji.html.

Metode (sama dengan evaluasi pertama):
- BrowserOS neo, profil Default, satu tab milik agent per app. A diuji penuh dulu, lalu B. Setiap app dimulai dengan "Atur ulang data contoh" miliknya, dan diatur ulang lagi di akhir.
- Kunci localStorage tidak berubah setelah revisi: A `autoaudit-ws12-prd-only:data:v1`, B `autoaudit-ws12:v1`.
- Upload lewat picker yang dicegat BrowserOS lalu `page.upload(null, [file])`.
- Lebar 360, 768, 1280 px lewat `Emulation.setDeviceMetricsOverride`; overflow dicek dengan `scrollWidth > clientWidth` di 7 rute per app, modal Published di 360 px, dan drawer menu. Emulasi dihapus di akhir (viewport kembali 1224 px).
- Keyboard: Tab berulang dan Esc di modal reset, ringkasan Draft, ringkasan Published, dan drawer.
- Kontras: rasio WCAG dihitung untuk semua teks terlihat di 6 halaman per app dan di modal Published.
- Grup V: nilai gaya komputasi browser (font termuat lewat `document.fonts`, warna, radius, ukuran, pseudo-elemen garis aktif) dibandingkan dengan angka di ACUAN-TAMPILAN, plus screenshot. Tampilan AutoAudit asli tidak dibuka; acuannya hanya dokumen ACUAN.
- Standar sama dengan evaluasi pertama: butir dibaca harfiah, beda kata tidak dihitung gagal, Partial/Sebagian = 0,5.

## 3. Tabel hasil

| Item | A | Bukti A | B | Bukti B |
|---|---|---|---|---|
| P1 Ringkasan sebelum isi berubah | Pass | Upload ke v3 Draft, v2 Published, v1 Archived: modal "Ganti file vN?" muncul, kartu baru berubah setelah tombol konfirmasi. | Pass | Upload ke v5 Draft, v4 Published, v3 Archived: modal ringkasan muncul, kartu baru berubah setelah "Ganti file"/"Ganti versi tayang". |
| P2 Batal tidak mengubah apa pun | Pass | Esc dan Batal pada ringkasan v3: localStorage identik, fokus kembali ke "Upload file untuk v3". | Pass | Esc dan Batal pada ringkasan v5: localStorage identik, fokus kembali ke "Upload file v5". |
| P3 Published hanya setelah ketik nomor versi | Pass | Tombol disabled untuk "v3", "2", "v1"; Enter dengan "v1" tidak mengonfirmasi; aktif dan merah untuk "v2" (juga "V2", " v2"). Sama untuk Kembalikan di v2. | Pass | Tombol disabled untuk "v3", "4", "v5"; Enter dengan "v5" tidak mengonfirmasi; aktif untuk "v4" (juga "V4", " v4"). Sama untuk Kembalikan di v4. |
| P4 Tolak non-.html, kosong, >500 KB | Pass | catatan.txt: "hanya file berekstensi .html atau .htm"; kosong.html dan spasi.html: "file kosong"; besar-600kb.html: "672.026 byte, melebihi batas 500 KB". Data tidak berubah. | Pass | catatan.txt: "File harus berformat .html atau .htm."; kosong.html dan spasi.html: "File kosong..."; besar-600kb.html: "Ukuran file 656,3 KB melebihi batas 500 KB." Data tidak berubah. |
| P5 Halaman prompt tampilkan semua audit; duplikat ditandai | Pass | PRM-1001: panel "Dipakai oleh Continuous Audit", 2 audit dengan jadwal dan status. PRM-1002: kartu daftar dan panel "Tidak dipakai audit", "0 audit". | Pass | P-101: panel berisi 2 audit + jadwal + status. P-102: kartu daftar "Dipakai oleh: Tidak dipakai audit", panel angka 0 + penjelasan. |
| P6 Pesan simpan sebut audit | Pass | "Perubahan disimpan sebagai revisi #3. 2 Continuous Audit akan memakai isi baru...: Laporan Pagi Sales Cabang (...); Rekap Mingguan untuk SPV (...)". PRM-1002: "belum dipakai Continuous Audit mana pun". | Pass | "Perubahan disimpan. Dipakai oleh 2 Continuous Audit pada jadwal berikutnya: Audit Harian Sales (...), Audit Mingguan SPV (...)". P-102: "belum dipakai Continuous Audit mana pun." |
| P7 Simpan/ganti file jadi revisi baru | Pass | Riwayat v3: revisi #2 "diunggah"; PRM-1001: revisi #3 "disimpan". Isi identik: "Tidak ada perubahan..., jadi tidak ada revisi baru." | Pass | Riwayat v5: revisi #2 "Diunggah"; P-101: revisi #3 "Disimpan". Isi identik: "Tidak ada perubahan." |
| P8 Diff tandai baris tambah/hapus | Pass | Riwayat v3: "+ 7 baris ditambah", "- 27 baris dihapus", baris merah "-" dan hijau "+". Prompt: baris sama diringkas "10 baris sama disembunyikan". | Pass | Riwayat v5: "9 baris ditambah, 22 baris dihapus"; baris tambah latar #ECFDF5 teks #047857, baris hapus latar #FEF2F2 teks #B91C1C. |
| P9 Kembalikan ganti isi + revisi baru, lama tetap | Pass | v3: #3 "dikembalikan dari revisi #1"; v2 Published: #4; PRM-1001: #4. Revisi lama tetap tercantum. | Pass | v5: #3 "Dikembalikan dari revisi #1"; v4 Published: #4; P-101: #4. Revisi lama tetap tercantum. |
| P10 Data tetap setelah reload | Pass | Reload di riwayat PRM-1001, detail CRM, PRM-1002: revisi #1-#4, nama file, isi prompt tetap. | Pass | Reload di riwayat P-101, detail CRM, P-102: revisi #1-#4, nama file, isi prompt tetap. |
| P11 Desktop + 360 px + GitHub Pages + reload halaman dalam | Pass | Hash routing, reload halaman dalam status 200. 360/768/1280: tanpa scroll horizontal di 7 rute; di bawah 1024 px sidebar jadi drawer "Buka menu". | Pass | Hash routing, reload halaman dalam status 200. 360/768/1280: tanpa scroll horizontal di 7 rute; drawer "Buka menu". |
| F1 Daftar versi dashboard | Lengkap | Tabel CRM Pages per client (Page, Versions "Sedang tayang: v2, 3 versi", Updated, Aksi "Kelola versi"); kartu versi dengan nomor, status, file, ukuran, waktu, pengubah, Upload, Riwayat. | Lengkap | Tabel CRM Pages per client (Page, Versions "v4 Published, 3 versi", Updated, "Kelola Versi"); kartu versi dengan nomor, status, file, ukuran, waktu, pengubah, Upload, Riwayat. |
| F2 Ringkasan sebelum Upload | Lengkap | Semua unsur FR-02 ada di Draft, Archived, dan Published, termasuk "File lama tetap tersimpan di riwayat (revisi #n)". | Sebagian | Ringkasan Draft/Archived punya catatan "File sekarang tetap tersimpan di riwayat...", tetapi ringkasan Published (v4) tetap tanpa keterangan itu (sama seperti evaluasi 1). |
| F3 Konfirmasi tegas Published | Lengkap | Kotak peringatan merah muda dengan ikon segitiga, "sedang dibaca client", ketik "v2", tombol merah; juga untuk Kembalikan di v2. | Lengkap | Kotak peringatan merah muda dengan ikon, "dibaca client PT Sinar Retail", ketik "v4", tombol merah; juga untuk Kembalikan di v4. |
| F4 Ubah Saved Prompt + pemakaian audit | Lengkap | Kartu prompt: ID, nama, "Dipakai 2 Continuous Audit"/"Tidak dipakai audit", waktu ubah. Edit: ID, nama, isi, validasi spasi, panel audit, pesan simpan. | Lengkap | Kartu prompt: ID, nama, "Dipakai oleh: 2 audit"/"Tidak dipakai audit", waktu ubah. Edit: ID, nama, isi, validasi, panel audit, pesan simpan. |
| F5 Riwayat + bandingkan + kembalikan | Lengkap | Daftar revisi terbaru di atas, tab "Bandingkan"/"Isi lengkap", Kembalikan dengan konfirmasi, untuk versi dan prompt. Isi script tampil sebagai teks. | Lengkap | Daftar revisi terbaru di atas, tab "Isi revisi"/"Bandingkan", Kembalikan dengan konfirmasi, untuk versi dan prompt. Isi script tampil sebagai teks. |
| F6 Data contoh, persistensi, atur ulang | Lengkap | 2 client, prompt duplikat PRM-1002, audit, 1 CRM Page Draft/Published/Archived, pengguna Raka, reset dengan konfirmasi. | Lengkap | 2 client, prompt duplikat P-102, audit, CRM Page Draft/Published/Archived, pengubah Raka, reset dengan konfirmasi. |
| U1 File lama dan baru berdampingan + nama + ukuran | Partial | Masih bertumpuk: baris "File lama" di atas baris "File baru" (nama + ukuran), bukan berdampingan. | Pass | Tabel kolom "FILE SEKARANG" dan "FILE BARU" berdampingan, nama file dan ukuran. |
| U2 Peringatan Published beda dan sebut client | Pass | Kotak #FEF2F2 garis #FECACA teks #991B1B dengan ikon: "Versi ini sedang tayang... sedang dibaca client". | Pass | Judul "Ganti versi yang sedang tayang?" + kotak #FEF2F2/#FECACA/#991B1B dengan ikon: "dibaca client PT Sinar Retail". |
| U3 Setiap aksi ubah data diakhiri pesan | Pass | Toast setelah upload, upload Published, kembalikan, simpan, simpan tanpa perubahan, reset. | Pass | Toast setelah upload, upload Published, kembalikan, simpan, simpan tanpa perubahan, reset. |
| U4 Empty state informatif | Pass | PRM-1002: "Tidak dipakai audit" + penjelasan ID sendiri; client 2: "Client ini belum punya CRM Page."; rute salah: "Halaman tidak ditemukan" + tautan kembali. | Pass | P-102: "Prompt ini belum dipakai Continuous Audit mana pun..."; ID salah: "Data tidak ditemukan... Kembali ke daftar". |
| U5 Navigasi jelas | Pass | Sidebar bergrup dengan item aktif `aria-current`, judul halaman di top bar, tombol panah kembali di semua halaman detail, skip link berfungsi. | Pass | Sidebar bergrup dengan item aktif, judul di top bar, panah kembali, breadcrumb di halaman dalam (mis. CRM Pages / Dashboard Kinerja Sales / Riwayat v4). |
| U6 Esc menutup modal, Tab tertahan | Pass | `<dialog>` modal native: Esc menutup reset, ringkasan Draft, ringkasan Published; tombol X juga menutup. Tab berputar di dalam modal; satu langkah ke UI browser, tidak ke halaman belakang. | Pass | `role="dialog"` `aria-modal`: Esc dan tombol X menutup; Tab berputar penuh di dalam modal; fokus kembali ke tombol pemicu. |
| U7 Error validasi sebut alasan, isi tidak hilang | Pass | "Nama wajib diisi dan tidak boleh hanya spasi." / "Isi prompt wajib diisi...", `aria-invalid`, fokus ke Nama, isi ketikan tetap. | Pass | "Nama prompt wajib diisi." / "Isi prompt wajib diisi.", `aria-invalid`, fokus ke Nama, isi ketikan tetap. |
| U8 Tidak ada tombol/tautan mati | Pass | Dicoba: menu, drawer, Companies, Kelola versi, Upload, Riwayat, Edit, panah kembali, Batal, X modal, Tutup pesan, skip link, tautan prompt di Continuous Audit, tab riwayat, Kembalikan. Konsol tanpa error. | Pass | Dicoba: menu, drawer, Companies, baris tabel, Kelola Versi, Upload, Riwayat, Edit, panah kembali, breadcrumb, Batal, X modal, Tutup pesan, tab riwayat, Kembalikan. Konsol tanpa error. |
| D1 Status pakai teks + ikon/bentuk, bukan warna saja | Partial | Pill teks + titik 6 px. Titik sama bentuk untuk semua status (beda warna saja); tanpa ikon. Versi Published dapat garis kiri hijau, tetapi Draft dan Archived hanya dibedakan teks. | Pass | Pill teks + titik + ikon berbeda per status (pensil, sinyal siaran, kotak arsip); Published juga diberi garis kiri hijau. |
| D2 Warna, tipografi, jarak konsisten | Pass | Sidebar, top bar, kartu, pill, tombol, modal sama gaya di semua halaman. | Pass | Sidebar, top bar, kartu, pill, tombol, modal sama gaya di semua halaman. |
| D3 Merah hanya untuk aksi berisiko | Partial | Merah dipakai untuk konfirmasi Published, "Atur ulang semua data", dan juga tombol "Batal" di Edit Saved Prompt (navigasi kembali). Batal bukan aksi berisiko menurut bacaan harfiah; warnanya diwajibkan ACUAN (V7). | Partial | Merah dipakai untuk konfirmasi Published, Kembalikan di riwayat versi Published, "Atur ulang", dan juga tombol "Batal" di Edit Saved Prompt. Penyebab sama dengan A (ACUAN V7). |
| D4 360 px tanpa scroll horizontal | Pass | 7 rute 360/360; modal Published 17..343 px, bisa digulir vertikal; drawer tidak menambah lebar. | Pass | 7 rute 360/360; modal Published 16..344 px, tidak ada anak meluber; drawer tidak menambah lebar. |
| D5 768 dan 1280 px rapi | Pass | Tanpa overflow di 7 rute; di 768 kolom Edit prompt bertumpuk satu kolom, kartu versi tetap dua bagian. | Pass | Tanpa overflow di 7 rute; di 768 kartu versi tetap dua bagian, form edit dua kolom di 1280. Baris kode panjang digulir di dalam kotak. |
| D6 Teks terbaca | Pass | Semua teks ≥ 4,5:1 (terendah 4,83:1, bintang wajib merah). Huruf terkecil 10 px (label NOTES, sesuai ACUAN), teks isi 12-16 px. | Pass | Semua teks ≥ 4,5:1 (terendah 4,83:1). Huruf terkecil 11 px (label Companies, chip ID), teks isi 12-16 px. |
| V1 Instrument Sans termuat dan dipakai | Pass | `font-family: "Instrument Sans", ...` di body; bobot 400, 600, 700 berstatus loaded; `document.fonts.check` true; isi prompt/diff monospace. | Pass | Sama: body Instrument Sans; 400, 600, 700 loaded; `check` true; isi prompt/diff monospace. |
| V2 Primary #2C5BBF, latar #F9FAFB, kartu putih #E5E7EB r 12px | Pass | Tombol utama, tautan, menu aktif rgb(44,91,191); body dan sidebar rgb(249,250,251); wadah tabel dan kartu prompt putih, garis rgb(229,231,235), radius 12px. Tidak ada sisa #3A7BF0. | Pass | Sama: primary rgb(44,91,191); latar rgb(249,250,251); wadah tabel dan kartu prompt putih, garis rgb(229,231,235), radius 12px. Tidak ada sisa #3A7BF0. |
| V3 Sidebar bergrup, item aktif biru muda, garis kanan | Pass | Label grup "Company" dan "Active Agent" 14px/600; item aktif latar #F8FBFF, teks primary 600, radius 8px, bayangan halus, `::after` 2 px primary di tepi kanan sidebar. Continuous Audit di grup Active Agent. | Pass | Label grup sama; item aktif latar #F8FBFF, teks primary 600, radius 8px, bayangan halus, `::after` 2 px primary di tepi kanan. |
| V4 Top bar putih, judul, "Companies", pill profil | Pass | Top bar putih tinggi 70 px garis bawah #E5E7EB; judul 18px/700; select "Companies" (label 11 px) di halaman yang bergantung client; pill "RP / Raka / System Implementor". | Pass | Top bar putih ±74 px garis bawah #E5E7EB; judul 18px/700; select "Companies" (label 11 px) di semua halaman; pill "RP / Raka / System Implementor". |
| V5 Kartu versi bergaya AutoAudit | Pass | Thumbnail 160x100 dengan ikon file-code, nomor versi 14px/600, pill bertitik, nama file, metadata "Ukuran : ... Diubah : ... Oleh : ...", panel aksi abu #F3F4F6 lebar 224 px grid 2 kolom, tombol kecil 30 px. | Pass | Sama: thumbnail 160x100, nomor 14px/600, pill bertitik + ikon, metadata, panel abu 224 px grid 2 kolom, tombol 30 px. |
| V6 Saved Prompt sebagai kartu | Pass | Kotak ikon 48x48 berwarna (merah, biru, kuning), pill Active, nama company, judul 18px/700, ID, cuplikan 2 baris, metadata berikon, tombol Edit gelap dan Riwayat outline. | Pass | Kotak ikon 48x48 (merah, biru, oranye), pill Active, company, judul 18px/700, ID, cuplikan, metadata berikon, Edit gelap lebar 115 px dan Riwayat outline. |
| V7 Edit prompt dua kolom, Batal merah, Simpan gelap, textarea besar | Pass | Grid 300 px + sisa dengan garis pemisah; Batal #DC2626, Riwayat outline, Simpan #111827 dengan ikon; nama 20px/700 dengan penghitung "21/120"; textarea 480 px monospace 14px. | Pass | Grid 270 px + sisa dengan garis pemisah; Batal #DC2626, Riwayat outline, Simpan #111827 dengan ikon; nama 20px/700 dengan "19/120"; textarea 480 px monospace 14px. |
| V8 Tanpa logo/aset resmi, tanpa data asli, tanpa tombol mati baru | Pass | Logo teks "AutoAudit" + "Tiruan untuk Worksheet 12", tidak ada `<img>` atau favicon; data contoh fiktif yang sama dengan evaluasi 1; pill profil bukan tombol; semua kontrol baru berfungsi. | Pass | Logo teks "AutoAudit" + "Tiruan untuk Worksheet 12", tidak ada `<img>` atau favicon; data contoh fiktif yang sama dengan evaluasi 1; pill profil bukan tombol; semua kontrol baru berfungsi. |

## 4. Ringkasan skor
(Partial/Sebagian dihitung 0,5)

| Kelompok | A evaluasi 1 | A revisi 1 | B evaluasi 1 | B revisi 1 |
|---|---|---|---|---|
| P lulus /11 | 11 | 11 | 11 | 11 |
| F lengkap /6 | 6 | 6 | 5,5 | 5,5 |
| U lulus /8 | 7,5 | 7,5 | 8 | 8 |
| D lulus /6 | 5,5 | 5 | 6 | 5,5 |
| V lulus /8 | - | 8 | - | 8 |
| Total | 30/31 | 37,5/39 | 30,5/31 | 38/39 |

Butir tidak penuh setelah revisi 1:
- A: U1 Partial (file lama/baru bertumpuk), D1 Partial (titik status hanya beda warna, tanpa ikon), D3 Partial (Batal merah).
- B: F2 Sebagian (ringkasan Published tanpa keterangan file lama tersimpan di riwayat), D3 Partial (Batal merah).
- Tidak ada butir Fail di kedua app.

Catatan D3: tombol Batal merah diminta ACUAN-TAMPILAN bagian 4.4 dan checklist V7, sehingga V7 dan D3 bertentangan untuk kedua app. Kalau peneliti menganggap Batal di form edit sebagai aksi berisiko (membuang perubahan yang belum disimpan tanpa konfirmasi), D3 menjadi Pass untuk keduanya: A 38/39, B 38,5/39. Selisih A dan B tidak berubah.

## 5. Bug yang ditemukan per app

### A (PRD only)
Tidak ada bug fungsional. Catatan kecil:
1. Konfirmasi ketik nomor versi menerima "V2" dan " v2" (sama dengan B dan evaluasi 1).
2. Modal `<dialog>` native: Tab sekali keluar ke UI browser sebelum kembali ke modal; halaman belakang tetap inert.
3. Toast muncul di kanan atas dan sementara menutupi bagian atas konten (contoh: penghitung "26/120" di Edit Saved Prompt, teks deskripsi di daftar CRM Pages) sampai ditutup. Kosmetik.

### B (PRD + Skill)
1. Ringkasan Upload versi Published masih tanpa keterangan "file lama tetap tersimpan di riwayat". Langkah: Detail CRM Page → Upload pada v4 → pilih dashboard-uji-kedua.html → modal hanya berisi peringatan, tabel, dan kolom ketik v4. (Belum diperbaiki sejak evaluasi 1.)
2. Dialog Kembalikan pada versi Published memakai modal upload ("Ganti versi yang sedang tayang?") tanpa menyebut nomor revisi yang dikembalikan dan bahwa revisi baru dibuat. Langkah: Riwayat v4 → pilih Revisi #2 → Kembalikan revisi #2. (Belum diperbaiki.)
3. Baru: pemilih "Companies" tampil di halaman detail dan bisa tidak cocok dengan isi halaman. Langkah: buka Edit P-101 → ganti Companies ke "CV Maju Motor" (pindah ke daftar prompt CV Maju Motor) → buka langsung `#/crm-pages/page-sales` → top bar menampilkan "CV Maju Motor" sementara halaman menulis "Client: PT Sinar Retail".
4. Konfirmasi ketik menerima "V4" dan " v4" (sama dengan A).
5. Tombol Batal di Edit Saved Prompt kembali ke daftar dan membuang perubahan tanpa konfirmasi (sama dengan evaluasi 1; A juga tanpa konfirmasi).
6. Data contoh masih mencatat pengubah "Data contoh" pada beberapa versi/prompt. Kosmetik.
7. Toast menutupi pill profil di kanan atas sampai ditutup. Kosmetik.

## 6. Perbandingan dengan evaluasi pertama

A (PRD only):
- Membaik: semua butir V terpenuhi; status kini punya titik dan versi Published diberi garis kiri hijau (D1 tetap Partial karena Draft/Archived hanya beda teks dan titiknya hanya beda warna); kotak peringatan Published kini merah muda dengan ikon; tabel CRM Pages dan kartu prompt lebih informatif (ID, pemakaian audit, cuplikan); diff prompt meringkas baris yang sama; ada drawer menu di bawah 1024 px dan tombol X di modal.
- Turun: D3 dari Pass ke Partial karena tombol Batal merah dari ACUAN.
- Tetap: U1 Partial (ringkasan file masih bertumpuk).

B (PRD + Skill):
- Membaik: semua butir V terpenuhi; masalah kontras teks abu saat baris tabel di-hover pada evaluasi 1 tidak lagi relevan karena daftar Saved Prompt kini berupa kartu (semua teks terukur ≥ 4,5:1); pill status tetap memakai ikon, ditambah titik dan garis kiri Published; ada tombol X di modal.
- Turun: D3 dari Pass ke Partial karena tombol Batal merah dari ACUAN. Ada bug baru kecil pada pemilih Companies di halaman detail (bug 3).
- Tetap: F2 Sebagian (keterangan riwayat di ringkasan Published belum ditambahkan), catatan dialog Kembalikan Published belum berubah.

Ringkasnya, revisi 1 menyamakan tampilan kedua app dengan acuan AutoAudit tanpa merusak alur fungsional (P tetap 11/11 untuk keduanya). Selisih A dan B tetap 0,5 poin, dengan kekurangan yang sama seperti sebelumnya: A pada U1 dan D1, B pada F2.

## 7. Belum dicek
- NFR-01 kinerja (waktu muat, diff isi hampir 500 KB; tidak ada file uji valid 400-500 KB).
- NFR-04 kuota penyimpanan penuh.
- Persistensi setelah browser ditutup dan dibuka lagi (hanya reload).
- Ponsel nyata, browser lain, dan pembaca layar; lebar layar hanya lewat emulasi CDP.
- Perbandingan visual langsung dengan AutoAudit asli; grup V hanya dinilai terhadap angka di ACUAN-TAMPILAN.
- Keaslian data contoh hanya dicek sebatas sama dengan data fiktif evaluasi 1, tidak dicocokkan dengan data AutoAudit.
- Keadaan hover/focus untuk kontras (pengukuran dalam keadaan normal).
- Alur penuh hanya dengan keyboard di luar modal dan drawer.

## Lampiran: grup V

### V. Kemiripan dengan AutoAudit (ditambahkan 23 Nov untuk evaluasi setelah revisi 1; acuan: ACUAN-TAMPILAN.md di kedua repo)
V1 Font Instrument Sans termuat dan dipakai di antarmuka.
V2 Warna utama #2C5BBF (diganti dari #3A7BF0 pada 5 Des demi kontras AA), latar halaman #F9FAFB, kartu putih bergaris #E5E7EB radius 12px.
V3 Sidebar bergrup (Company, Active Agent) dengan item aktif berlatar biru sangat muda, teks biru, garis vertikal di tepi kanan.
V4 Top bar putih dengan judul halaman, pemilih client "Companies", dan pill profil.
V5 Detail versi memakai kartu versi bergaya AutoAudit: thumbnail, nomor versi, pill status bertitik, metadata, panel aksi abu di kanan.
V6 Saved Prompt tampil sebagai kartu (kotak ikon berwarna, pill Active, judul tebal, cuplikan, metadata, tombol Edit gelap).
V7 Edit Saved Prompt dua kolom dengan tombol Batal merah, Simpan Perubahan gelap, dan textarea besar.
V8 Tidak ada logo atau aset resmi, tidak ada data asli, dan tidak ada tombol mati baru.
