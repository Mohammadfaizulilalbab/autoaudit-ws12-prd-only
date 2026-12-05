# Log eksperimen

Eksperimen A: PRD Only (baseline)

Mata kuliah Rekayasa Interaksi, Worksheet 12 (Project Vibe Code). Penyusun dokumen dan peneliti: Mohammad Faiz Ulil Albab (202310370311424).

## Kondisi

| Item | Isi |
|---|---|
| Input dokumen | PRD.md |
| AI coding agent | Claude Code, subagent general-purpose, model Claude Opus 5.5 (sama untuk Eksperimen A dan B) |
| Isolasi | Agent hanya bekerja di folder repo ini dan hanya membaca dokumen di atas |
| Stack | Ditetapkan di PRD (NFR-07): React, Vite, TypeScript, localStorage, GitHub Pages |

## Catatan peneliti

Bagian ini ditulis peneliti: prompt yang diberikan ke agent (verbatim), waktu mulai dan selesai, serta setiap prompt revisi.

### Prompt awal

Waktu mulai: 2026-11-20 22:01 WIB

```text
Kamu adalah AI coding agent dalam sebuah eksperimen vibe coding.

Folder kerja: /Users/macbookpro/Downloads/Rekayasa Interaksi/ws12_vibecode/autoaudit-ws12-prd-only
Bangun aplikasi sesuai PRD.md di folder ini.

Aturan eksperimen (sama untuk semua peserta):
1. Bekerja dan membaca file hanya di dalam folder kerja. Jangan membuka atau mencari file di luar folder kerja.
2. Tidak ada orang yang bisa ditanya selama pengerjaan. Kalau ada yang belum jelas, ambil keputusan sendiri dan catat alasannya.
3. Setiap selesai satu iterasi (satu langkah kerja yang berarti, termasuk perbaikan), tambahkan entri di bagian "Iterasi agent" pada LOG-EKSPERIMEN.md: nomor iterasi, waktu mulai dan selesai (ambil dari perintah date "+%Y-%m-%d %H:%M"), tujuan, file yang berubah, masalah yang ditemui, dan hasil build/test. Jangan mengubah bagian "Kondisi" dan "Catatan peneliti".
4. Commit setiap iterasi ke git (branch main) dengan pesan yang jelas dalam bahasa Indonesia, diakhiri baris kosong lalu baris: Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>. Jangan push dan jangan membuat repo GitHub; peneliti yang melakukannya.
5. Jangan commit node_modules atau dist.
6. Jika menjalankan dev server, pakai port 5181 dan matikan sebelum selesai. Jika memakai browser untuk memeriksa tampilan, buka tab sendiri dan jangan menutup tab lain.
7. Perintah yang lama (misalnya npm install) boleh dijalankan di background.

Selesai ketika kamu menilai aplikasi sudah memenuhi dokumen. Pesan terakhirmu berisi: ringkasan yang dibangun, perintah untuk menjalankan, hasil build dan test terakhir, serta hal yang belum selesai.
```

### Jeda karena batas pemakaian

Agent berhenti sekitar 2026-11-20 22:12 WIB karena batas pemakaian API (HTTP 429). Hal yang sama terjadi pada Eksperimen A dan B pada waktu yang sama. Agent dilanjutkan 2026-11-21 02:22 WIB dengan pesan yang sama untuk A dan B:

```text
Lanjutkan pekerjaanmu dari titik terakhir. Pengerjaan sempat terhenti sekitar 22:12 WIB karena batas pemakaian API, bukan karena kesalahanmu. Aturan eksperimen tetap sama. Periksa keadaan folder (git status dan LOG-EKSPERIMEN.md) dulu, lalu lanjutkan sampai selesai.
```

Jeda ini tidak dihitung sebagai waktu pengembangan dan tidak dihitung sebagai revisi.

### Selesai dan verifikasi peneliti

Agent menyatakan selesai pukul 02:29 WIB (2026-11-21). Waktu kerja aktif agent sekitar 18 menit (22:01 sampai 22:12, lalu 02:22 sampai 02:29), tanpa menghitung jeda batas pemakaian. Jumlah prompt revisi dari peneliti sampai titik ini: 0. Agent mencatat 3 iterasi setelah jeda tercatat di bagian Iterasi agent.

Verifikasi ulang oleh peneliti di mesin yang sama, 2026-11-21: `npm ci` berhasil, `npm test` 11 dari 11 test lolos (1 file test), `npm run build` berhasil tanpa error.

### Catatan histori commit

Atas permintaan pemilik repo (21 November 2026), baris "Co-Authored-By" yang diminta di aturan nomor 4 dihapus dari semua pesan commit, sehingga commit hanya tercatat atas nama pemilik repo. Isi file, urutan, dan waktu commit tidak berubah. Pemakaian AI coding agent tetap tercatat di log ini.

### Evaluasi independen

21 November 2026, 02.38 sampai 02.50 WIB, setelah deploy ke GitHub Pages. Agent evaluator terpisah menguji situs A dan B dengan checklist yang sama berdasarkan PRD. Hasil: kriteria penerimaan PRD A 11/11 dan B 11/11, tanpa butir Fail. Skor total A 30 dari 31 dan B 30,5 dari 31. Detail ada di `EVALUASI.md`. Karena tidak ada kriteria PRD yang gagal, peneliti tidak mengirim prompt revisi, sehingga jumlah revisi tetap 0.

### Prompt revisi 1

Waktu dikirim: 2026-11-23 08:34 WIB. Pemilik repo menilai tampilan demo belum mirip AutoAudit asli. Peneliti mengukur tampilan AutoAudit asli (CRM Pages, kartu versi, Saved Prompt, Edit Saved Prompt) dan menuliskannya di `ACUAN-TAMPILAN.md`, tanpa data client. File acuan dan prompt di bawah identik untuk Eksperimen A dan B. Prompt ini dihitung sebagai revisi pertama.

```text
Revisi 1 dari peneliti. Pemilik produk menilai tampilan aplikasi belum mirip AutoAudit asli. Baca ACUAN-TAMPILAN.md di folder kerja, lalu ubah tampilan aplikasi supaya mengikuti acuan itu. Fitur, alur, validasi, dan teks pesan yang sudah ada tetap dipertahankan; yang berubah hanya tampilan dan tata letak. Jika acuan bertentangan dengan dokumen lain di folder kerja soal warna, tipografi, atau tata letak, ikuti acuan, perbarui dokumen tersebut supaya konsisten, dan catat alasannya.

Aturan eksperimen tetap sama, dengan dua perubahan:
1. Jangan menambahkan baris Co-Authored-By di pesan commit.
2. Catat pekerjaan ini sebagai iterasi baru di LOG-EKSPERIMEN.md dengan judul yang diawali "Revisi 1".

Sebelum selesai, pastikan npm test dan npm run build lolos, lalu periksa tampilan di browser pada lebar 360, 768, dan 1280 px. Pesan terakhirmu berisi: ringkasan perubahan, hasil build dan test, serta bagian yang belum sesuai acuan.
```

### Revisi 1 selesai dan verifikasi peneliti

Agent A menyelesaikan revisi 1 pada 2026-11-23 09:04 WIB (commit "Revisi 1: ubah tampilan mengikuti acuan AutoAudit"), sekitar 30 menit setelah prompt revisi dikirim. Agent mencatat satu keputusan penting: warna primary #3A7BF0 dari acuan hanya berkontras sekitar 3,8 sampai 4,0:1 terhadap putih, di bawah WCAG AA, dan ia menambahkan pengecualian itu di PRD.md NFR-06.

Verifikasi ulang oleh peneliti, 2026-12-05 (folder sudah dipindah ke `College Thing/Rekayasa Interaksi/ws12_vibecode`): `npm ci` berhasil, `npm test` 11 dari 11 test lolos, `npm run build` berhasil.

### Perubahan warna primary oleh peneliti

2026-12-05: atas keputusan pemilik produk, warna primary diganti dari #3A7BF0 ke #2C5BBF supaya kontras teks memenuhi WCAG AA (3,98:1 menjadi 6,26:1 terhadap putih). Perubahan ini dikerjakan langsung oleh peneliti, sama persis untuk Eksperimen A dan B, dan tidak dihitung sebagai prompt revisi. Di repo ini yang berubah: token `--primary`, bayangan menu aktif, warna ikon biru di `src/styles.css`, tabel warna di `ACUAN-TAMPILAN.md`, dan kalimat pengecualian kontras di PRD.md NFR-06 yang dikembalikan ke "Kontras teks memenuhi WCAG AA." sehingga PRD.md kembali identik dengan Eksperimen B.

### Evaluasi independen setelah revisi 1

2026-12-05, 09.05 sampai 09.21 WIB, setelah revisi 1 dan penggantian warna di-deploy. Evaluator yang sama menguji situs A dan B dengan checklist yang sama ditambah 8 butir kemiripan dengan AutoAudit. Hasil: kriteria penerimaan PRD A 11/11 dan B 11/11, kemiripan A 8/8 dan B 8/8, tanpa butir Fail. Skor total A 37,5 dari 39 dan B 38 dari 39. Detail ada di `EVALUASI-REVISI1.md`. Tidak ada prompt revisi lanjutan, sehingga jumlah revisi berhenti di 1 untuk kedua eksperimen.

## Iterasi agent

Bagian ini ditulis agent setiap selesai satu iterasi: waktu, tujuan, file yang berubah, masalah, dan hasil build/test.

### Iterasi 1: kerangka aplikasi dan semua fitur inti

- Mulai: 2026-11-20 22:03
- Selesai: 2026-11-20 22:12 (build dan test lolos). Terhenti karena batas pemakaian API sebelum sempat dicatat; entri ini dan commit-nya ditulis 2026-11-21 02:24 tanpa perubahan kode.
- Tujuan: membangun aplikasi sesuai PRD (FR-01 sampai FR-06) dengan React, Vite, TypeScript, dan localStorage.
- File yang berubah: package.json, package-lock.json, tsconfig.json, vite.config.ts, index.html, src/main.tsx, src/App.tsx, src/app-context.ts, src/store.ts, src/diff.ts, src/ui.tsx, src/CrmPages.tsx, src/Prompts.tsx, src/History.tsx, src/styles.css, src/logic.test.ts.
- Yang dibangun:
  - Daftar CRM Page per client, kartu versi (nomor, status berteks, nama file, waktu dan pengubah terakhir, tombol Upload dan Riwayat).
  - Upload dengan validasi (.html/.htm, tidak kosong, maksimal 500 KB), ringkasan sebelum diganti, Batal tanpa perubahan, dan konfirmasi tegas (ketik nomor versi, tombol merah) untuk versi Published.
  - Daftar Saved Prompt dengan jumlah audit pemakai atau keterangan "Tidak dipakai audit"; halaman ubah prompt dengan validasi nama/isi, panel "Dipakai oleh Continuous Audit", dan pesan simpan yang menyebut audit terdampak.
  - Riwayat untuk prompt dan versi: daftar revisi terbaru di atas, isi lengkap sebagai teks, perbandingan per baris (+ ditambah, − dihapus), dan Kembalikan yang membuat revisi baru "dikembalikan dari revisi #n" (konfirmasi tegas bila versi Published).
  - Data contoh fiktif (2 client, 5 prompt termasuk duplikat "Audit Follow-up Sales - v2" yang tidak dipakai, 5 audit, 1 CRM Page dengan v1 Archived, v2 Published, v3 Draft), penyimpanan localStorage, pesan gagal simpan, dan "Atur ulang data contoh" dengan konfirmasi.
  - Halaman Continuous Audit hanya-baca sebagai tiruan secukupnya.
- Keputusan yang diambil sendiri (tidak ada yang bisa ditanya):
  - Hash routing (#/...) dan `base: './'` di Vite, supaya memuat ulang halaman di subpath GitHub Pages tidak 404 tanpa trik 404.html.
  - Tidak memakai react-router atau library diff; perbandingan memakai algoritma Myers sendiri dengan batas 3000 suntingan (di atas itu bagian tengah ditampilkan sebagai dihapus lalu ditambah) supaya isi 500 KB tidak membuat halaman macet.
  - 500 KB = 512.000 byte (500 × 1024). File "kosong" = 0 byte atau hanya berisi spasi/baris kosong.
  - Nomor versi yang diketik tidak membedakan huruf besar/kecil ("V2" sama dengan "v2").
  - "Isi sama persis" (BR-9) berarti nama (nama prompt atau nama file) dan isinya sama; tidak ada revisi baru dan pengguna diberi tahu.
  - Pesan simpan prompt juga menyebut audit berstatus Dijeda, dengan keterangan "sedang dijeda".
  - Perbandingan dibaca dari revisi terpilih ke isi saat ini; baris sama yang jauh dari perubahan disembunyikan (3 baris konteks).
  - Setiap prompt dan versi di data contoh punya revisi #1 "dibuat", ditambah satu revisi lanjutan pada PRM-1001 dan v2 agar perbandingan bisa langsung dicoba.
  - Modal memakai elemen `<dialog>` bawaan browser (showModal) untuk menahan fokus dan menutup dengan Esc.
- Masalah: tidak ada yang menghambat. Satu baris di diff.ts sempat ditulis terlalu ringkas lalu diperjelas sebelum build.
- Hasil build/test: `npm run build` lolos (tsc tanpa error, bundel JS 248,6 kB / gzip 77,6 kB). `npm test` lolos 11 dari 11 test (diff, validasi file, revisi, pengembalian, pesan audit, data contoh). Tampilan belum diperiksa di browser.

### Iterasi 2: pemeriksaan di browser dan perbaikan temuan

- Mulai: 2026-11-21 02:24
- Selesai: 2026-11-21 02:26
- Tujuan: menguji semua alur di browser (dev server port 5181, tab sendiri di panel browser Claude) pada lebar desktop dan 360 px, lalu memperbaiki yang ditemukan.
- Yang diuji dan hasilnya:
  - Upload ke v2 (Published): ringkasan tampil dengan peringatan tayang; tombol konfirmasi merah dan nonaktif sampai "v2" diketik ("v3" tetap nonaktif, "V2" diterima); Esc menutup tanpa mengubah apa pun (localStorage masih kosong); setelah konfirmasi kartu dan pesan berhasil diperbarui.
  - Penolakan file: .txt, file 0 byte, file berisi spasi saja, dan file 500 KB + 1 byte ditolak dengan alasan; file tepat 500 KB diterima; file yang sama persis memunculkan "Tidak ada perubahan" tanpa revisi baru.
  - Riwayat versi: perbandingan menandai + dan −; Kembalikan revisi #2 pada Published meminta ketik nomor versi dan membuat revisi #4 "dikembalikan dari revisi #2" tanpa menghapus revisi lama.
  - Saved Prompt: daftar menampilkan jumlah audit dan "Tidak dipakai audit" untuk PRM-1002; nama hanya spasi ditolak dan fokus pindah ke kolom; simpan tanpa perubahan tidak membuat revisi; simpan isi baru menampilkan pesan yang menyebut 2 audit beserta jadwalnya.
  - Muat ulang halaman di rute #/riwayat/versi/ver-2: data dan rute tetap.
  - Atur ulang data contoh: konfirmasi tampil, data kembali ke keadaan awal (10 revisi).
  - Simulasi kuota penuh (setItem melempar error): muncul pesan gagal, kartu dan data tersimpan tidak berubah.
  - Lebar 360 px: tidak ada scroll horizontal di 9 rute (scrollWidth = 360); modal bisa digulir.
- Masalah yang ditemukan dan diperbaiki:
  - Pesan file 500 KB + 1 byte terbaca "ukurannya 500 KB, melebihi batas 500 KB" karena pembulatan. Sekarang menyebut byte: "512.001 byte, melebihi batas 500 KB (512.000 byte)".
  - Pesan penolakan file sebelumnya tetap tampil saat ringkasan file berikutnya terbuka. `notify` sekarang menerima `null` dan pesan lama dihapus saat ringkasan dibuka.
  - Label dan nilai di kartu versi terlalu sempit (kolom berdampingan). Label sekarang di atas nilai; ringkasan di modal bertumpuk pada lebar ≤ 480 px; lencana status boleh terbungkus sehingga tidak melewati tepi.
  - Judul tombol revisi ("Revisi #3" dan jenis aksi) terpecah dua baris; sekarang satu baris.
- Belum diperbaiki (dinilai kecil): setelah Kembalikan, tombol pembukanya menjadi nonaktif sehingga fokus keyboard kembali ke awal halaman, bukan ke tombol.
- File yang berubah: src/app-context.ts, src/App.tsx, src/CrmPages.tsx, src/Prompts.tsx, src/History.tsx, src/store.ts, src/styles.css, LOG-EKSPERIMEN.md.
- Hasil build/test: `npm run build` lolos, `npm test` lolos 11 dari 11.

### Iterasi 3: siap GitHub Pages, uji build produksi di subpath, performa, dan kontras

- Mulai: 2026-11-21 02:27
- Selesai: 2026-11-21 02:29
- Tujuan: memastikan aplikasi bisa dihosting di GitHub Pages pada subpath nama repo (NFR-07, kriteria penerimaan 11) dan memeriksa NFR-01 serta NFR-06.
- Yang dikerjakan:
  - Menambah workflow GitHub Actions `.github/workflows/deploy.yml`: setiap push ke main menjalankan `npm ci`, `npm test`, `npm run build`, lalu menerbitkan folder dist ke GitHub Pages. Peneliti perlu memilih Settings > Pages > Source: GitHub Actions setelah push.
  - Menyajikan hasil build di http://localhost:5181/autoaudit-ws12-prd-only/ dengan server statis tanpa fallback SPA (meniru GitHub Pages). Membuka langsung dan memuat ulang #/riwayat/prompt/PRM-1001 di subpath itu berhasil; aset termuat lewat path relatif.
  - Uji performa di build produksi dengan file ±503 KB (9.500 baris): perbandingan dua file besar dengan 3 baris berubah dirender sekitar 30 ms; perbandingan file besar dengan file kecil (9.500 baris berbeda) sekitar 200 ms. Halaman tidak macet.
  - Rasio kontras 18 pasangan warna utama dihitung: terendah 4,78:1 (tombol nonaktif), lainnya 6,19:1 sampai 14,46:1. Semua memenuhi WCAG AA.
  - Data uji di localStorage browser dihapus, server statis dan dev server dimatikan (port 5181 bebas).
- Masalah: pengukuran pertama memakai requestAnimationFrame dan macet karena panel browser sedang tersembunyi; diganti pengukuran berbasis microtask. Upload dua file ±500 KB membuat data tersimpan sekitar 1,5 MB karena isi file disimpan di versi dan di setiap revisi; dengan batas localStorage sekitar 5 MB, kira-kira 8 sampai 9 unggahan file sebesar itu sebelum muncul pesan "Gagal menyimpan". Sesuai asumsi PRD bahwa file dashboard kecil, ini tidak diubah.
- File yang berubah: .github/workflows/deploy.yml, LOG-EKSPERIMEN.md.
- Hasil build/test: `npm run build` lolos, `npm test` lolos 11 dari 11.

### Revisi 1: tampilan mengikuti ACUAN-TAMPILAN.md

- Mulai: 2026-11-23 08:34
- Selesai: 2026-11-23 09:04
- Tujuan: mengubah tampilan dan tata letak supaya mengikuti ACUAN-TAMPILAN.md (gaya AutoAudit asli) tanpa mengubah fitur, alur, validasi, dan teks pesan.
- Yang diubah:
  - Token: font Instrument Sans (Google Fonts, 400 sampai 700), warna, radius, ukuran tombol dan input sesuai bagian 2 acuan. Isi prompt, isi file, dan diff tetap monospace.
  - Kerangka: sidebar 247 px berlatar #F9FAFB dengan logo teks "AutoAudit" dan "Tiruan untuk Worksheet 12", grup menu "Company" (CRM Pages) dan "Active Agent" (Saved Prompt, Continuous Audit), item aktif berlatar #F8FBFF dengan garis 2 px di tepi kanan, dan "Atur ulang data contoh" di bagian bawah. Di bawah 1024 px sidebar menjadi drawer dari tombol menu (Esc menutup, fokus kembali ke tombol). Top bar 70 px berisi judul halaman, panah kembali di halaman detail, select "Companies" di halaman daftar, dan pill profil "RP / Raka / System Implementor".
  - CRM Pages: tabel dalam wadah putih radius 12 px dengan header PAGE, VERSIONS, UPDATED, AKSI; kolom PAGE berisi ikon dokumen, nama tebal biru, nama company, dan chip ID. Di bawah 720 px baris tabel bertumpuk dengan label kolom.
  - Detail versi (judul top bar "Manage HTML"): kepala nama CRM Page + "#ID", kotak NOTES kuning untuk keterangan Upload, kartu versi dua bagian (thumbnail 160 x 100 dengan ikon file-code, nomor versi, pill status bertitik, nama file, baris "Ukuran / Diubah / Oleh") dan panel aksi abu 224 px berisi tombol kecil Upload dan Riwayat. Versi Published diberi garis kiri hijau.
  - Saved Prompt: kartu per prompt dengan kotak ikon berwarna, pill "Active", company, judul 18 px, ID, cuplikan dua baris, metadata berikon (Diubah, Oleh, pemakaian audit), dan tombol bertumpuk "Edit" (gelap) dan "Riwayat" (outline).
  - Edit Saved Prompt: dua kolom bergaris pemisah; kiri berisi Info Prompt (ID, Company, Status Active) dan kartu "Dipakai oleh Continuous Audit" dengan pill status dan keterangan berlatar biru muda; kanan berisi nama prompt besar dengan penghitung "n/120", tombol Batal (merah), Riwayat (outline), Simpan Perubahan (gelap), lalu textarea monospace minimal 480 px.
  - Riwayat: kartu revisi di kiri (terpilih berlatar #F8FBFF dengan garis kiri primary), panel detail di kanan dengan tab pill "Bandingkan dengan isi saat ini" dan "Isi lengkap revisi #n"; diff + hijau (#ECFDF5/#047857) dan - merah (#FEF2F2/#B91C1C).
  - Continuous Audit: tabel bergaya sama dengan CRM Pages.
  - Modal: radius 16 px, kepala dengan judul 20 px dan tombol X, isi padding 24 px, tombol di kanan bawah, overlay hitam 45%. Peringatan Published kini merah muda dengan ikon segitiga. Toast: kartu putih dengan ikon berwarna di kanan atas.
- Keputusan dan alasan:
  - Konflik warna dengan PRD: primary #3A7BF0 dari acuan hanya 3,98:1 di atas putih (3,81:1 di #F9FAFB, 3,84:1 di #F8FBFF), di bawah WCAG AA 4,5:1 yang diminta PRD NFR-06. Sesuai instruksi revisi, acuan diikuti dan NFR-06 di PRD.md diberi pengecualian untuk warna ini. Pasangan warna lain dari acuan bernilai 4,83:1 ke atas.
  - EVALUASI.md tidak diubah karena berisi hasil uji versi sebelum revisi, bukan aturan tampilan; mengubahnya berarti mengubah hasil evaluasi. README.md tidak memuat aturan warna, tipografi, atau tata letak. Entri iterasi 1 sampai 3 di log ini dibiarkan sebagai catatan historis.
  - Label tombol dan judul mengikuti acuan ("Ubah" menjadi "Edit", "Ubah Saved Prompt" menjadi "Edit Saved Prompt", "Lihat riwayat" menjadi "Riwayat"). Teks pesan (toast, galat validasi, ringkasan, konfirmasi) tidak berubah; dicek dengan membandingkan semua string pesan sebelum dan sesudah. src/store.ts dan src/diff.ts tidak diubah.
  - Tombol Batal di Edit Saved Prompt kembali ke daftar Saved Prompt tanpa menyimpan, supaya tidak ada tombol yang tidak berfungsi.
  - Penghitung "n/120" disertai maxLength 120 pada nama prompt, karena penghitung tanpa batas akan menyesatkan. Validasi lama (wajib diisi, tidak hanya spasi) tetap.
  - Pill "Active" tampil untuk semua prompt karena data tidak punya status prompt dan mengubah status di luar cakupan PRD.
  - Chip ID memakai ID data apa adanya (crm-1, PRM-1001) supaya rute dan data tersimpan tetap kompatibel.
  - Detail versi tetap halaman sendiri (diizinkan acuan 4.2), bukan modal.
  - Prefix diff dan legenda memakai "-" sesuai acuan (sebelumnya "−").
  - Toast diletakkan di kanan atas tepat di bawah top bar supaya tidak menutupi pill profil.
  - Padding konten 16 px di bawah 768 px (acuan 24 px 32 px) supaya muat di 360 px tanpa scroll horizontal.
  - Keterangan "Tidak dipakai audit" memakai warna kotak NOTES acuan (kuning muda) agar prompt duplikat tetap menonjol.
  - Menambah dependensi lucide-react 1.77.0 untuk ikon Lucide yang diminta acuan.
  - Input pencarian tidak dibuat karena acuan menyebutnya opsional dan aplikasi tidak punya fungsi pencarian.
- Masalah yang ditemui:
  - Drawer tidak tampil dan fokus tidak pindah saat diuji karena transisi CSS tertahan di frame awal ketika panel browser tersembunyi. Transisi dihapus sehingga drawer langsung tampil.
  - Toast menutupi pill profil di kanan atas; digeser ke bawah top bar.
  - Di 1280 px nama prompt terpotong bila dipaksa satu baris dengan tiga tombol; baris tombol kini turun ke bawah nama bila ruang kurang.
- Pemeriksaan di browser (dev server port 5181, tab sendiri):
  - 1280 px: semua halaman difoto dan dibandingkan dengan bagian 3 dan 4 acuan; font Instrument Sans termuat (document.fonts.check), sidebar 247 px, top bar 70 px, item aktif berwarna rgb(58,123,240) di latar rgb(248,251,255).
  - 768 px dan 360 px: 11 rute tanpa scroll horizontal (scrollWidth sama dengan lebar layar, tidak ada elemen yang melewati tepi kanan); drawer terbuka, fokus ke menu pertama, Esc menutup, klik menu berpindah halaman dan menutup drawer.
  - Alur tetap jalan dengan tampilan baru: Upload ke v2 Published (fokus di kolom ketik, tombol X membatalkan tanpa menyimpan, "v2" + Enter mengganti file, toast berhasil); simpan prompt dengan nama spasi ditolak dan fokus ke kolom; simpan PRM-1002 memunculkan pesan "belum dipakai Continuous Audit"; modal Kembalikan v2 di 360 px meminta ketik nomor versi.
  - Data uji di localStorage dihapus, viewport dikembalikan, dev server dimatikan (port 5181 bebas).
- Bagian yang belum sesuai acuan: lihat pesan akhir agent; ringkasnya baris tombol Edit Saved Prompt turun di bawah nama pada lebar di bawah sekitar 1400 px dan halaman itu satu kolom di bawah 1100 px, padding konten ponsel 16 px, tanpa input pencarian, chip ID bukan angka, status prompt statis "Active", thumbnail berupa ikon (tanpa pratinjau), font bergantung pada akses Google Fonts.
- File yang berubah: index.html, package.json, package-lock.json, src/App.tsx, src/ui.tsx, src/CrmPages.tsx, src/Prompts.tsx, src/History.tsx, src/styles.css, PRD.md (NFR-06), LOG-EKSPERIMEN.md.
- Hasil build/test: `npm test` lolos 11 dari 11; `npm run build` lolos (tsc tanpa error, JS 264,2 kB / gzip 82,3 kB, CSS 17,2 kB).
