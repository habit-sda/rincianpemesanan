/* ============================================================
   Service Worker — Habit
   Cache app-shell dasar supaya bisa dibuka offline / lebih cepat.
   Naikkan CACHE_VERSION setiap kali file HTML/CSS/JS utama diubah,
   supaya pengguna otomatis dapat versi terbaru.
   ============================================================ */
const CACHE_VERSION = "v646"; // v646 -- index.html v2.95.74: menu CS menampilkan logo dan nama web. // v645 -- index.html v2.95.73: isi Pack Halawa 24 saset untuk HPP. // v644 -- index.html v2.95.72: tanda & catatan perkiraan di HPP dihapus. // v643 -- index.html v2.95.71: tulisan total dobel di HPP dihapus. // v642 -- index.html v2.95.70: judul kolom HPP diperjelas. // v641 -- index.html v2.95.69: kolom tabel HPP dirapikan. // v640 -- index.html v2.95.68: tabel HPP lebih besar & jelas. // v639 -- index.html v2.95.67: satuan di Qty + berat per karton di HPP. // v638 -- index.html v2.95.66: nama produk tampil utama di HPP & Rekap Pesanan. // v637 -- tombol HPP: ikon garis, lebih terbaca. // v636 -- index.html v2.95.65: tombol Unduh jadi HPP (dihitung dari nota yang sedang diisi), Kalkulator HPP terpisah dihapus. // v634 -- tabel HPP (kalkulator & Rekap) di HP jadi kartu per varian, semua angka terlihat tanpa geser. // v633 -- index.html v2.95.63: + menu Kalkulator HPP (Referensi B) & ikon salin gaya Claude. // v632 -- index.html v2.95.63: HPP per saset di Rekap Pesanan + variabel nota per baris + isi saset/pouch per karton. // v631 -- index.html v2.95.62: kartu Orderan web oranye lembut. // v630 -- index.html v2.95.61: tombol ✕ kosongkan kolom. // v629 -- index.html v2.95.60: ikon salin alamat sejajar baris terakhir. // v628 -- index.html v2.95.59: 3 ikon salin penerima (nama, HP, alamat lengkap). // v627 -- index.html v2.95.58: satu ikon salin penerima.
// sebelumnya: // v626 -- index.html v2.95.57: ikon salin di Penerima // v625 -- index.html v2.95.55 (riwayat update kembali di dalam index.html) // v624 -- index.html v2.95.56: riwayat update lama dipindah ke catatan-perubahan.html // v619 -- index.html v2.95.52: menu Orderan web (kode pesanan web -> harga, alamat, rekomendasi ongkir). // v618 -- index.html v2.95.51: tombol CS (pilih Halawa/Shoya). // v617 -- index.html v2.95.50: ikon Pesanan web tidak dobel di komputer. // v616 -- index.html v2.95.49: ikon Pesanan web selalu tampil setelah masuk. // v615 -- index.html v2.95.48: ikon Pesanan web per CS + No. HP di Daftar CS. // v614 -- index.html v2.95.47: Tempel Pesanan mengenali "Kode pesanan: H…" (tanpa link). // v613 -- index.html v2.95.46: buka pesanan web (webref) tetap jalan setelah login + muat ulang. // v612 -- index.html v2.95.45: kode Ref pesanan web ikut terkirim ke Worker (pasangan Worker Rincian v597 + Logistik v1.50.0). // v611 -- index.html v2.95.44: kode SKU otomatis di Master Data produk + Tempel Pesanan mengenali tautan pesanan halawa.id/p & shoya.id/p (pasangan Worker Rincian v596). // v610 -- index.html: susunan total di gambar nota (kelebihan bayar sebelumnya). // v609 -- index.html v2.95.43: menu samping CS Shoya terbuka di komputer. // v608 -- index.html v2.95.42: izin kamera untuk bingkai CS Shoya. // v607 -- index.html v2.95.41: halaman CS Shoya penuh di komputer. // v606 -- index.html v2.95.40: CS Shoya di dalam aplikasi. // v605 -- index.html v2.95.39: laporan cek masuk otomatis CS Shoya. // v604 -- index.html v2.95.38: kartu CS Shoya di Beranda. // v603 -- index.html v2.95.37: KODE TRANSAKSI (DDMMYY+abjad) di footer nota, Rekap Pesanan (bawah nama CS) & CSV, pencarian by kode (pasangan Worker Rincian v580 + Worker Logistik v1.26.97 -- DEPLOY LOGISTIK DULU, LALU RINCIAN, LALU app). // v602 -- v602 -- index.html v2.95.36: tombol "Hapus hafalan AI" memakai popup app + batas waktu 20 detik (pasangan Worker Rincian v577). // v601 -- index.html: Tempel Pesanan menampilkan asal hasil per baris + tombol Hapus hafalan AI. // v600 -- index.html: Tempel Pesanan ikut mengirim Kode Singkat produk ke Worker (HA, HS500, dst. langsung dikenali). // v599 -- index.html v2.95.35 (peringatan tarif Master Ekspedisi beda dengan tarif web). /* v598 */ // v598 -- index.html v2.95.34 (Cek tarif web: kotak per ekspedisi, Referensi A). /* v597 */ // v597 -- index.html v2.95.33 (tombol Kirim: "Menyiapkan gambar…" utuh, dirapatkan bila sempit). /* v596 */ // v596 -- index.html v2.95.32 (tulisan tombol Kirim tidak terpotong di HP). /* v595 */ // v595 -- index.html v2.95.31 (status di tombol Kirim, JPEG di belakang layar, diagnosa per menu & waktu kirim). /* v594 */ // v594 -- index.html v2.95.30 (foto produk nota disiapkan saat produk dipilih). /* v593 */ // v593 -- index.html v2.95.29 (render gambar ringan bawaan; draft otomatis tidak menahan ketik/tutup popup). /* v592 */ // v592 -- index.html v2.95.28 (kartu Diagnosa Kecepatan pindah ke Pengaturan > Tampilan & tema). /* v591 */ // v591 -- index.html v2.95.27 (Diagnosa Kecepatan per perangkat + uji Render ringan). /* v590 */ // v590 -- index.html v2.95.26 (popup di HP ringan: resize keyboard diabaikan, tanpa blur). /* v589 */ // v589 -- index.html v2.95.25 (saran Nama Customer memakai indeks). /* v588 */ // v588 -- index.html v2.95.24 (tombol Ke atas & daftar ekspedisi tidak membebani HP). /* v587 */ // v587 -- index.html v2.95.23 (ketik/hapus nama di Salin & Kirim ringan di HP). /* v586 */ // v586 -- index.html v2.95.22 (kartu tarif web seragam + 2 tombol salin). /* v585 */ // v585 -- index.html v2.95.21 (mengetik nama & pilih ekspedisi lebih ringan di HP). /* v584 */ // v584 -- index.html v2.95.20 (cek tarif Putra Maluku Express di form pesanan). /* v583 */ // v583 -- index.html v2.95.19 (label ketepatan ekspedisi per kota di Input Nama). /* v582 */ // v582 -- index.html v2.95.18 (halaman dibuka dari simpanan perangkat lalu diperbarui di belakang layar; kirim rincian lebih cepat). /* v581 */ // v581 -- index.html v2.95.17 (Tracking: tombol Lacak menyalin resi; Rekap Pesanan tampil instan dari data tersimpan lalu diperbarui diam-diam; tombol "Ke atas" disamakan dengan Logistik). /* v580 */ // v580 -- index.html v2.95.16 (tombol "Ke atas" bercincin hijau + scrollbar tipis). /* v579 */ // v579 -- index.html v2.95.15 (Tracking: tombol Lacak menampilkan tanda "Resi tersalin"). /* v578 */ // v578 -- index.html v2.95.14 (cek tarif LSJ Cargo di form pesanan). /* v577 */ // v577 -- index.html v2.95.13 (Tracking: tanggal di depan hari ini = rencana; sandar bertanggal hari ini belum pasti). /* v576 */ // v576 -- index.html v2.95.12 (Tracking: kapal sudah sandar tidak lagi tampil berlayar; baris Estimasi tidak mengalahkan kabar nyata). /* v575 */ // v575 -- index.html v2.95.11 (cek tarif Laris Cargo di form pesanan). /* v574 */ // v574 -- index.html v2.95.10 (nama dropship per customer di Master Nama, tersambung ke Input Nama & Salin & Kirim). /* v573 */ // v573 -- index.html v2.95.9 (tombol salin angka tarif ekspedisi; perbaikan simpan CS di Master Nama). // v572 -- index.html v2.95.8 (Tracking: keterangan di bawah bilah rute dihilangkan)
/* v571 -- */ // v571 -- index.html v2.95.7 (Tracking: animasi jalur laut darat -> laut -> darat disamakan dengan web Logistik v1.22.61)
/* v570 -- */ // v570 -- index.html v2.95.6 (Tracking: kendaraan berbalik arah & hilang perlahan setelah paket diterima)
/* v568 -- */ // v568 -- index.html v2.95.4 (Input Nama: customer Dropship ikut terdeteksi, Salin & Kirim terisi otomatis)
/* v567 -- */ // v567 -- index.html v2.95.3 (Tracking: tampilan desktop tidak mengecil lagi)
/* v566 -- */ // v566 -- index.html v2.95.2 (Tracking: tombol salin di Rincian perjalanan)
/* v565 -- */ // v565 -- index.html v2.95.1 (Tracking: posisi Verifikasi No)
/* v564 -- */ // v564 -- index.html v2.95.0 (Tracking: info tambahan di kartu)
/* v563 -- */ // v563 -- index.html v2.94.99 (Tracking: tampilan daftar pengiriman baru)
/* v562 -- */ // v562 -- index.html v2.94.98: fix 362 hari palsu + transisi kendaraan mobil/truk <-> kapal di popup Tracking // v561 -- index.html v2.94.97 (Tracking: animasi kapal untuk tujuan luar pulau)
/* v560 -- */ // v560 -- index.html v2.94.96 (Tracking: saklar animasi tampilan luar, dari Pengaturan Logistik)
/* v559 -- */ // v559 -- index.html v2.94.95 (Tracking: animasi Luxio)
/* v553 -- */ // v553 -- index.html v2.94.89 (perbaikan titik pertama riwayat di Rincian perjalanan)
/* v552 -- */ // v552 -- index.html v2.94.88 (Rincian perjalanan: tampilan baru sesuai referensi desain + animasi)
/* v551 -- */ // v551 -- index.html v2.94.87 (Rincian perjalanan: Salin gambar jadi ikon di judul popup, tombol bawah dirapikan)
/* v550 -- */ // v550 -- index.html v2.94.86 (Rincian perjalanan: Verifikasi No + tombol salin)
/* v549 -- */ // v549 -- index.html v2.94.85 (Tracking: Cek resi & Lacak hanya di popup Detail tracking)
/* v548 -- */ // v548 -- index.html v2.94.84 (Salin gambar: judul "Rincian perjalanan" dihapus dari gambar)
/* v547 -- */ // v547 -- index.html v2.94.83 (Tracking: Lokasi terakhir jadi tombol -> popup Detail tracking; tombol Detail tracking besar dihapus)
/* v546 -- index.html v2.94.82 (Detail tracking: tombol Salin gambar, tanpa Rincian pemesanan, teks jelas) */
/* v545 -- index.html v2.94.81 (Rincian perjalanan & pemesanan di Tracking) */
/* v540 -- (app v2.94.78) Tombol salin detail (Tujuan, Nama ekspedisi, Min, Berat, Estimasi, Rp) di setiap kartu ekspedisi form pesanan. Pasangan Worker Logistik v1.22.18. Hanya index.html. Alur normal. */
/* v539 -- (app v2.94.77) Master ekspedisi sama persis dengan Logistik: no. akun (EKS-xxx) menggantikan kode E.. di Master Data > Ekspedisi; Hapus Data tidak lagi menghapus ekspedisi; pencocokan lewat no. akun. Butuh Worker Logistik v1.22.17 + Worker Rincian v554. Hanya index.html. Alur normal. */
/* v538 -- (app v2.94.76) Logo ekspedisi juga tampil di mode Manual (kolom pilih ekspedisi + daftar dropdown, desktop & wizard HP). Butuh Worker Rincian v553 + Logistik v1.22.15. Hanya index.html. Alur normal. */
/* v537 -- (app v2.94.75) Pilihan ekspedisi di form Rincian Pemesanan menampilkan logo ekspedisi dari Master Data Logistik (inisial bila kosong). Riwayat customer butuh Worker Logistik v1.22.14. Hanya index.html. Alur normal. */
/* v536 -- (app v2.94.74) Tracking: pengiriman yang masih "Menunggu resi diupload" kini berlabel "Belum dikirim"; yang sudah ada resi tapi belum diterima berlabel "Dalam perjalanan" (bukan "Belum diterima" / "Belum"); badge status memakai ikon 📦 / 🚚 / ✅; "Belum dikirim" berwarna ungu agar beda dari "Dalam perjalanan" (oranye). Web Logistik ikut berubah (Worker Logistik v1.22.12). Hanya index.html. Alur normal. */
/* v535 -- (app v2.94.74) Master Data: saklar baru "Notifikasi Pesanan Diterima" (DM Min Ha ke CS pembuat rincian saat pengiriman ditandai Diterima di Tracking Logistik). Butuh Worker Rincian v552 + Logistik v1.22.12. Hanya index.html. Alur normal. */
/* v534 -- (app v2.94.73) Tracking: chip jam pembaruan lokasi punya panah rincian (jenis, diperbarui oleh, jam). Butuh Worker Logistik v1.22.9. Hanya index.html. Alur normal. */
/* v533 -- (app v2.94.72) Tracking: chip jam pembaruan lokasi oleh Logistik (hari, jam, x jam lalu; hijau/kuning/merah). Butuh Worker Logistik v1.22.9. Hanya index.html. Alur normal. */
/* v532 -- (app v2.94.71) Tracking: label chip \"Konfirmasi\" diganti \"Verifikasi No\". Hanya index.html. Alur normal. */
/* v531 -- (app v2.94.71) Tracking: chip "🔑 Konfirmasi 1234" (nomor konfirmasi ekspedisi, ketuk = salin) di bawah no. resi. Butuh Worker Logistik v1.22.8. Hanya index.html. Alur normal. */
/* v530 -- (app v2.94.70) Tracking: "Tiba" jadi "Diterima"; tombol Cek resi / Lacak pindah ke bawah Lokasi terakhir (web). Hanya index.html. Alur normal. */
/* v529 -- (app v2.94.69) Tracking: nama dropship tampil di tiap pengiriman (chip 📦) + kolom cari menerima nama dropship + tombol saring Dropship. Butuh Worker Logistik v1.21.28 + Rincian v549. Hanya index.html. Alur normal. */
/* v528 -- (app v2.94.68) Tracking: kolom Ekspedisi & resi dirapikan; resi disalin hanya lewat tombol ikon. Hanya index.html. Alur normal. */
/* v527 -- (app v2.94.67) Tracking: tombol salin kecil (ikon) di samping no. resi, web & HP. Hanya index.html. Alur normal. */
/* v526 -- (app v2.94.66) Tracking: toast saat Buka lacak / salin resi juga menampilkan 4 digit HP pengirim (cadangan bila ekstensi Lacak Resi tidak mengisi form ekspedisi). Hanya index.html. Alur normal. */
/* v525 -- (app v2.94.65) Tanpa dialog "Keluar dari situs?" di Tracking / Rekap / Follow Up (draft nota di belakangnya sudah tersimpan otomatis). Hanya index.html. Alur normal. */
/* v524 -- (app v2.94.64) Tracking: kolom Bayar dihapus (web & HP). Hanya index.html. Alur normal. */
/* v523 -- (app v2.94.63) Menu baru Tracking (hanya lihat): cari 1 nama customer (autocomplete) -> semua pengirimannya dari Tracking follow up Logistik; tampilan HP sama dgn Logistik. Butuh Worker Rincian v548 + Logistik v1.21.21. Hanya index.html. Alur normal. */
/* v522 -- (app v2.94.62) Chip pintasan bubble chat Bot PH & Min Ha disamakan dengan keyboard bot di HP per ID (butuh Worker Rincian v547 + Logistik v1.21.9). Hanya index.html. Alur normal. */
/* v521 -- (app v2.94.61) Tombol 🔄 Sinkron di Pengaturan > Ekspedisi (tarik daftar & nama ekspedisi terbaru dari Logistik sekarang). Butuh Worker Rincian v545. Alur normal. */
/* v520 -- (app v2.94.60) Tombol tarif web per ekspedisi (Baraka, Sentral, 313 Express, Calista), hasil satu daftar urut termurah. Hanya index.html. Alur normal. */
/* v519 -- (app v2.94.59) Saklar "Pembaca grup resi" (Min Ha / Bot PH) di Master Data > Topik Grup Resi. Hanya index.html. Alur normal. */
/* v518 -- (app v2.94.58) Baris "Update <tanggal>" di pilihan ekspedisi (butuh Logistik v1.13.1). Hanya index.html. Alur normal. */
/* v517 -- (app v2.94.57) Tanda sumber tarif (Tarif tersimpan / Web) di bawah harga pilihan ekspedisi. Hanya index.html. Alur normal. */
/* v516 -- (app v2.94.56) Satu label Termurah untuk seluruh pilihan ekspedisi + tarif web. Hanya index.html. Alur normal. */
/* v515 -- (app v2.94.55) Satu tombol "Cek tarif web" (Baraka + Sentral Cargo, urut termurah). Hanya index.html. Alur normal. */
/* v514 -- (app v2.94.54) Cek Sentral Cargo di menu Ekspedisi (butuh Worker Rincian v539 + Logistik v1.13.0 + Jembatan v1.4). Hanya index.html. Alur normal. */
/* v513 -- (app v2.94.53) Master Ekspedisi mengikuti Logistik (butuh Worker Rincian v538 + Logistik v1.12.0). Hanya index.html. Alur normal. */
/* v512 -- (app v2.94.52) Nama customer tidak lagi dicetak di gambar "Rincian pemesanan". Hanya index.html. Alur normal. */
/* v511 -- (app v2.94.51) Hasil Cek Baraka / Raja Ongkir bisa diketuk untuk mengisi Ekspedisi & Ongkir. Hanya index.html. Alur normal. */
/* v510 -- (app v2.94.50) Tombol pintasan Bot PH "Cek Raja Ongkir". Hanya index.html. Alur normal. */
/* v509 -- (app v2.94.49) Raja Ongkir untuk Karton (butuh Logistik v1.10.11) + pesan tarif lebih manusiawi. Hanya index.html. Alur normal. */
/* v508 -- (app v2.94.48) Warna digabung ke Menu Bantuan + tema Bantuan WhatsApp. Hanya index.html. Alur normal. */
/* v507 -- (app v2.94.47) Pilihan warna chat berupa bulatan kecil + 1 pratinjau. Hanya index.html. Alur normal. */
/* v506 -- (app v2.94.46) Pratinjau warna chat terlihat saat warna dipilih. Hanya index.html. Alur normal. */
/* v505 -- (app v2.94.45) Bantuan & chat gaya daftar baris tanpa Mode Edit. Hanya index.html. Alur normal. */
/* v504 -- (app v2.94.44) Petunjuk singkat di form Edit Master Nama Pelanggan. Hanya index.html. Alur normal. */
/* v503 -- (app v2.94.43) Tanpa dialog/muat ulang pembaruan selama layar masuk; dialog versi baru sesudah masuk. Hanya index.html. Alur normal. */
/* v502 -- (app v2.94.42) Lupa PIN: "Cek ulang ID Anda"; layar masuk tanpa dialog muat ulang bawaan browser. Hanya index.html. Alur normal. */
/* v501 -- (app v2.94.41) Layar masuk berbingkai di PC (Ref B). Hanya index.html. Alur normal. */
/* v500 -- (app v2.94.40) Lupa PIN: peringatan "ID Telegram Anda tidak terdaftar." (butuh Worker Rincian v528). Hanya index.html. Alur normal. */
/* v499 -- (app v2.94.39) Lupa PIN: tanpa nama bot & tombol Buka Telegram. Hanya index.html. Alur normal. */
/* v498 -- (app v2.94.38) Judul "Login to Rp" di layar masuk. Hanya index.html. Alur normal. */
/* v497 -- (app v2.94.37) Tombol Lupa PIN di layar masuk (butuh Worker Rincian v525). Alur normal. */
/* v496 -- (app v2.94.36) Layar masuk gaya sederhana (hanya logo). Hanya index.html. Alur normal. */
/* v495 -- (app v2.94.35) Desain layar masuk baru. Hanya index.html. Alur normal. */
/* v494 -- (app v2.94.34) Turnstile di layar login + Master Data dijaga di Worker (butuh Worker Rincian v524). Alur normal. */
/* v493 -- (app v2.94.33) Salin & Kirim menolak nama yang hanya berisi (KOTA). Hanya index.html. Alur normal. */
/* v492 -- (app v2.94.32) Salin & Kirim: spasi + kursor di depan (KOTA). Hanya index.html. Alur normal. */
/* v491 -- (app v2.94.31) KAB hanya bila ada kota bernama sama. Hanya index.html. Alur normal. */
/* v490 -- (app v2.94.30) Label kota di Salin & Kirim: Kota X -> X, Kabupaten X -> KAB X. Hanya index.html. Alur normal. */
/* v489 -- (app v2.94.29) Pilihan Input Nama/Manual kembali ke kartu besar. Hanya index.html. Alur normal. */
/* v488 -- (app v2.94.28) Ringkasan ekspedisi terpilih di atas tombol Lihat review (HP). Hanya index.html. Alur normal. */
/* v487 -- (app v2.94.27) Pilihan Cari nama/kota diingat; perbaikan mode gelap. Hanya index.html. Alur normal. */
/* v486 -- (app v2.94.26) Pilih Ekspedisi web = gaya HP; Cari kota -> nama kota otomatis ke Salin & Kirim. Hanya index.html. Alur normal. */
/* v485 -- (app v2.94.25) Langkah Kirim HP: sakelar ringkas, Cari nama/Cari kota, keadaan kosong rapi. Hanya index.html. Alur normal. */
/* v484 -- (app v2.94.24) Pilihan ekspedisi (Input Nama) lebih rapi di HP. Hanya index.html. Alur normal. */
/* v483 -- (app v2.94.23) Halaman Pengaturan PC rata tengah. Hanya index.html. Alur normal. */
/* v482 -- (app v2.94.22) Master Produk & Master Nama Pelanggan versi HP: daftar ringkas, ketuk untuk buka. Hanya index.html. Alur normal. */
/* v481 -- (app v2.94.21) Pengaturan (Master Data) tampil sebagai halaman biasa, bukan popup. Hanya index.html. Alur normal. */
/* v480 -- (app v2.94.20) Menu Pengaturan di menu samping PC dipindah ke paling bawah. Hanya index.html. Alur normal. */
/* v479 -- (app v2.94.19) Menu Pengaturan (Master Data) khusus administrator di menu samping (PC) & Aksi cepat (HP); gestur rahasia dihapus. Butuh Worker Rincian v520. Alur normal. */
/* v478 -- (app v2.94.18) Tombol salin ID Telegram di footer kini memberi tanda (centang + "ID disalin"). Hanya index.html. Alur normal. */
/* v477 -- (app v2.94.17) Footer Beranda PC rata tengah terhadap kolom kiri. Hanya index.html. Alur normal. */
/* v476 -- (app v2.94.16) Footer PC gaya website (rata tengah, tanpa kartu). Hanya index.html. Alur normal. */
/* v475 -- (app v2.94.15) Footer PC jadi satu baris tipis. Hanya index.html. Alur normal. */
/* v474 -- (app v2.94.14) Footer ditata ulang (logo, kotak Versi & ID berdampingan, tanpa label Terbaru). Hanya index.html. Alur normal. */
/* v473 -- (app v2.94.13) Footer di HP diperkecil (lebih ringkas). Hanya index.html. Alur normal. */
/* v472 -- (app v2.94.12) Footer baru (kartu profil aplikasi + logo Habit, ID Telegram + Salin, tombol Cek pembaruan & Keluar); tautan Riwayat Update di Beranda disembunyikan. Hanya index.html. Alur normal. */
/* v471 -- (app v2.94.11) Bayangan kotak di bawah saklar ON/OFF Master Data (HP) dihapus. Hanya index.html. Alur normal (patch kecil). v470 tetap di FORCE_ACTIVATE agar HP yang belum update tetap pulih. */
/* v470 -- (app v2.94.10) PERBAIKAN: di HP Master Data terbuka sendiri & tidak bisa ditutup (CSS display:block menimpa atribut hidden). Dipaksa aktif supaya HP yang terjebak langsung pulih. */
/* v469 -- (app v2.94.9) Semua tombol Master Data abu-abu saat Mode Edit belum aktif. Hanya index.html. Alur pembaruan normal (patch kecil, tidak dipaksa). */
/* v468 -- (app v2.94.8) Keterangan ON / OFF pada saklar & centang Master Data; saklar abu-abu saat Mode Edit belum aktif. Hanya index.html. Alur pembaruan normal (patch kecil diterapkan diam-diam, tidak dipaksa). */
/* v467 -- (app v2.94.7) Notifikasi DM Min Ha juga di Chat Bot Min Ha (butuh Worker Rincian v519) + Master Data dirombak per kategori (menu samping di PC, daftar -> halaman di HP), keterangan diringkas, semua tombol hanya aktif saat Mode Edit. Hanya index.html. */
/* v466 -- (app v2.94.6) Dialog muat ulang buatan sendiri (F5/Ctrl+R saat ada isian), muat ulang oleh app tanpa dialog bawaan browser, versi sistem di footer layar masuk. Hanya index.html. */
/* v465 -- (app v2.94.5) Placeholder kolom ID Telegram (layar masuk & ID Telegram Saya) diganti teks umum, contoh angka dihapus. Hanya index.html. */
/* v464 -- (app v2.94.4) Login: PIN tidak lagi masuk otomatis saat 6 digit terisi; wajib tekan tombol Masuk (atau Enter). Hanya index.html. */
/* v459 -- (app v2.94.3) Login ID + PIN pribadi (tanpa kode Telegram). Hanya index.html (butuh Worker Rincian v516). */
/* v458 -- (app v2.94.2) Login: muat ulang setelah masuk/keluar tanpa dialog peringatan browser. Hanya index.html. */
/* v457 -- (app v2.94.1) Login otomatis masuk saat 6 digit terisi + dukungan PIN darurat (butuh Worker Rincian v512). Hanya index.html. */
/* v456 -- (app v2.94.0) Halaman login ID Telegram + kode (token 5 jam, 1 perangkat); Mini App masuk otomatis. Hanya index.html (butuh Worker Rincian v511). Rute /auth/* adalah POST lintas domain sehingga tidak pernah disentuh service worker ini. */
/* v455 -- (app v2.93.32) Tombol Cek Baraka / Cek Retail di Chat Bot PH mengikuti toggle "Tampilkan di form pesanan" (butuh Logistik v1.10.6). Hanya index.html. */
/* v454 -- (app v2.93.31) Tombol Cek Baraka / Cek Retail di Chat Bot PH tersembunyi bila fiturnya dimatikan di Logistik (butuh Logistik v1.10.5). Hanya index.html. */
/* v453 -- (app v2.93.30) Tombol pintasan Chat Bot PH disamakan dengan bot Telegram (Cari, Cek Baraka, Cek Retail). Hanya index.html. */
/* v452 -- (app v2.93.29) Chat Bot PH disamakan dengan Min Ha (pintasan perintah, tombol kirim ikon) + kirim gambar (foto daftar tarif) lewat ikon klip. Hanya index.html. */
/* v451 -- (app v2.93.28) Sapaan Chat Bot Min Ha & PH: "Assalamualaikum {nama Telegram} ada yang bisa {bot} bantu?". Hanya index.html. */
/* v450 -- (app v2.93.27) Raja Ongkir (retail) kini juga dicek di tab Custom (produk Pack ada di Custom); syarat semua produk Pack tetap. Hanya index.html. */
/* v449 -- (app v2.93.26) Rekomendasi Raja Ongkir (retail) di menu Ekspedisi > Input Nama, khusus penjualan Pack. Hanya index.html. */
/* v448 -- (app v2.93.25) Tombol "Cek Baraka" di menu Ekspedisi > Input Nama (ikut hilang bila Baraka dimatikan di Logistik). Hanya index.html. */
/* v447 -- (app v2.93.24) Kartu sapaan bermaskot di Chat Bot Min Ha & PH saat chat kosong. Hanya index.html. */
/* v446 -- (app v2.93.23) Latar chat "Min Ha" (merah/emas/krem) + tombol kirim gambar gaya chat profesional (klip bulat, tombol kirim ikon, tempel & seret gambar). Hanya index.html. */
/* v445 -- (app v2.93.22) PERBAIKAN PEMBARUAN: dialog "versi baru" tidak lagi muncul terus-menerus & "Cek Pembaruan" benar-benar memuat versi terbaru.
   Penyebab yang ditutup di sw.js: (1) halaman HTML (index.html / "./" / navigasi) dulu dilayani CACHE-DULU (stale-while-revalidate), jadi setelah
   "Perbarui Sekarang" + reload yang tampil masih index.html LAMA (versi baru baru muncul di reload berikutnya) -> app mengira masih ada update -> dialog
   muncul lagi. Sekarang HTML = JARINGAN-DULU (revalidasi ke server, lewati cache HTTP), cache hanya cadangan saat offline. (2) caches.match() dulu mencari di
   SEMUA cache, termasuk cache versi baru yang belum aktif -> halaman lama bisa kecampur berkas baru. Sekarang hanya membaca CACHE_NAME sendiri.
   (3) index.html wajib berhasil diunduh saat install (sebelumnya kegagalan diabaikan -> worker baru bisa aktif dengan cache kosong). (4) penyimpanan cache di
   latar belakang kini dijaga event.waitUntil. (5) balasan pesan GET_VERSION utk diagnosa. Sisi index.html: footer = Riwayat Update teratas, tombol update
   memuat ulang sungguhan. Versi ini DIPAKSA aktif (lihat FORCE_ACTIVATE_VERSIONS) supaya HP yang masih terjebak dialog lama langsung keluar dari siklusnya.
   Tidak butuh Worker baru. */
/* v442 -- (app v2.93.19) Tombol Bantuan mengambang: Chat Bot Min Ha (@Rp_habit_bot) di dalam app dengan pengaturan sama seperti Chat Bot PH (warna, tulisan, hapus pesan, notifikasi), urutan pilihan bisa digeser (Master Data > Tampilan), ikon tiap pilihan bisa diganti lewat link gambar. Butuh Worker Rincian v504 (rute /minha/chat/*). Hanya index.html.  */
/* v441 -- (app v2.93.18) Tombol Bantuan mengambang: 7 pilihan warna latar Chat Bot PH (Master Data > Tampilan), ikon tombol bisa diganti link gambar, judul & keterangan tiap pilihan bisa diubah, tampilan lebih ramah & mudah dibaca (huruf/area ketuk lebih besar, pratinjau). Tidak butuh perubahan Worker. Hanya index.html. */
/* v440 -- (app v2.93.17) Tombol Bantuan mengambang: notif angka juga di tombol pilihan, panel Bantuan WhatsApp, opsi tampil di HP (sisi & tinggi), tombol Hapus pesan Chat Bot PH. Butuh Worker Rincian v501 & Logistik v1.7.7. Hanya index.html. */
/* v439 -- (app v2.93.16) Tombol Bantuan mengambang khusus web: menu Bantuan (link Master Data) + chat langsung dgn bot PH (Logistik) di dalam app; sakelar di Master Data > Tampilan. Butuh Worker Rincian v500 & endpoint /int/chat/* di Worker Logistik. Hanya index.html. */
/* v435 -- (app v2.93.14) Input Nama: alamat (kecamatan/kab/kota) yang ditulis bebas di nama customer ikut terbaca; label sumber tujuan "dari alamat di nama". Butuh Worker Rincian v496 & Logistik v1.7.2. Hanya index.html. */
/* v434 -- (app v2.93.13) Input Nama: ekspedisi yang biasa dipakai customer tetap tampil walau tarif kab/kota hanya ada per kecamatan. Hanya index.html. */
/* v433 -- (app v2.93.12) Input Nama: dialog konfirmasi kecamatan customer (tarif Logistik per kecamatan), tombol Ganti kecamatan. Butuh Worker Rincian v495 & Logistik v1.6.4. Hanya index.html. */
/* v431 -- (app v2.93.11) Master Nama: semua tombol ubah-data (Edit, Sembunyikan, Pulihkan, alias, kartu saran) wajib lewat Mode Edit. Hanya index.html. */
/* v430 -- (app v2.93.10) Input Nama: kotak peringatan nama lama (alias) & kemungkinan sudah terdaftar identik dgn popup Salin & Kirim. Hanya index.html. */
/* v429 -- (app v2.93.9) Input Nama: centang hijau di kolom Nama customer & Cari kota/kecamatan saat terisi; baris tujuan pakai ✅. Hanya index.html. */
/* v428 -- (app v2.93.8) Input Nama: cari kota/kecamatan langsung (tanpa nama customer) -> rekomendasi ekspedisi + total ongkir. Hanya index.html. */
/* v427 -- (app v2.93.7) Kartu ekspedisi riwayat customer: Ongkir per Kg & Minimal kg jadi kotak berlabel, tanggal terakhir dipakai format "21 Nov 2026". Hanya index.html. */
/* v426 -- (app v2.93.6) Kartu ekspedisi riwayat customer: info "ongkir Rp… · berat … kg" dihapus dari baris keterangan (tersisa Ongkir per Kg + min kg). Hanya index.html. */
/* v425 -- (app v2.93.6) Input Nama: kartu ekspedisi dari riwayat customer — label "Ongkir per Kg" (bukan "rata²"), kata "rata-rata" dihapus, ditambah "min X kg" dari kolom Minimal kg tarif di Logistik (ongkir ditagih sesuai minimal). Index.html + Worker Logistik (min_kg di /int/tujuan). */
/* v424 -- (app v2.93.5) Input Nama: teks keterangan di atas daftar ekspedisi riwayat customer dihapus (fungsi tidak berubah). Hanya index.html. */
/* v423 -- (app v2.93.4) Input Nama: bila kota tidak ketemu, pakai riwayat customer (kota paling sering + ekspedisi biasa, ⭐ termurah di riwayat, estimasi ongkir dari rata-rata Rp/kg). BUTUH Worker Logistik v1.5.1. */
/* v422 -- (app v2.93.3) Nota desain baru: nama pelanggan tampil di bawah judul "Rincian pemesanan", di atas tanggal. Render server (Worker) perlu menampilkan field customerName juga. */
/* v421 -- (app v2.93.2) RESET ikut mengosongkan nama customer di menu Ekspedisi > Input Nama. Hanya index.html. */
/* v420 -- (app v2.93.1) Menu Ekspedisi desktop: judul "Pilih Ekspedisi"; autocomplete Input Nama lebih andal (+ panah/Enter); dialog "Yakin kirim dengan nama baru?" saat nama diganti padahal ekspedisi dipilih dari rekomendasi (ekspedisi dihapus kalau lanjut). Hanya index.html. */
/* v419 -- (app v2.93.0) Menu Ekspedisi: tombol Input Nama / Manual (rekomendasi ekspedisi + total ongkir dari D1 Logistik, ⭐ termurah, ❤️ sering dipakai), nama customer tersambung dua arah dgn popup Salin & Kirim. Butuh Worker Rincian v491 + Worker Logistik v1.5.0. */
/* v418 -- Piutang: kolom jumlah hari jatuh tempo (wajib) di popup Kirim ke grup. Hanya index.html. */
/* v415 -- Rekap Pesanan: indikator "sudah diterima customer" jadi badge rumah 🏠 (biru); "di ekspedisi" tetap 🚚 hijau. Hanya index.html. */
/* v414 -- Rekap Pesanan: indikator "Terkirim" (✅ diterima customer / 🚚 di ekspedisi + jam) di kolom Ekspedisi (tabel & kartu HP) + kolom "Pengiriman" di ekspor CSV. Butuh Worker v466. */
/* v413 -- Follow Up: status "Belum dilapor CS" (butuh Worker v465): kartu "Belum Dilapor CS" (ex "Terlewat 2 Minggu"), badge "⚠️ belum dilapor CS" di tabel/kartu, keterangan di popup detail. Tanpa Worker v465 kartu memakai cadangan jadwalAsli. */
/* v412 -- Follow Up: kartu "Terlewat 2 Minggu" (& kotak Potensi "Terlewat") dihitung dari jadwal ASLI (jadwalAsli), bukan r.sisa<0 yang sejak v438 tidak pernah negatif. Hanya index.html; Worker tidak berubah. */
/* v411 -- (app v2.92.0) Kartu baru Master Data > Finance: saklar "Pengingat Invoice Belum Dibuat (DM ke CS)" (setting invoicePengingatEnabled). Butuh Worker v464. */
const CACHE_NAME = "habit-" + CACHE_VERSION;
/* v410 -- (app v2.91.2) Perbaikan tampilan Master Data > Tampilan: dropdown "Kecepatan gerak" (running text Belum Lunas) diberi lebar tetap supaya teks di sebelahnya tidak terperas. Murni CSS/frontend.
   */
/* v409 -- (app v2.91.2) Beranda/Rekap Pesanan/Follow Up memenuhi layar walau sidebar penuh (batas 1500px dipertahankan hanya utk form Penjualan/Custom saat sidebar penuh). Murni CSS/frontend.
   */
/* v408 -- (app v2.91.1) Sidebar mode ikon: konten otomatis memenuhi layar (batas lebar 1500px dilepas saat body.sidebar-collapsed). Murni CSS/frontend.
   */
/* v407 -- (app v2.91.0) Beranda desktop: running text pesanan BELUM LUNAS (belum ada pembayaran / bayar sebagian) milik CS yang sedang login + popup daftar; pengaturan nyala/mati & kecepatan di Master Data > Tampilan. Memakai endpoint Worker yang sudah ada (/cs-names, /rekap-pesanan-7hari), tidak butuh Worker baru. Sinkron antar-perangkat butuh Worker menyimpan key settings unpaidTickerEnabled & unpaidTickerSpeed.
   */
/* v406 -- (app v2.90.0) Burger menu: sidebar desktop bisa diciutkan jadi strip ikon 64px (tooltip nama menu), konten ikut melebar; pilihan diingat. Murni frontend.
   */
/* v405 -- (app v2.89.0) Sidebar desktop bisa dibuka/ditutup lewat tombol burger (☰) di header; pilihan diingat (localStorage). Murni frontend, tidak butuh Worker baru.
   */
/* v404 -- (app v2.88.0) Perbaikan lebar dropdown kategori ekspedisi + Master Data: kartu "Konfirmasi Pengiriman" (pengingat belum dikonfirmasi + jamnya, konfirmasi otomatis dari resi). BUTUH Worker v463.
   */
/* v403 -- (app v2.87.0) Master Data > Ekspedisi: kategori Mitra/Internal (data lama otomatis Mitra, kategori wajib dipilih saat tambah ekspedisi baru). BUTUH Worker v462 untuk tombol konfirmasi pengiriman & baris "Pengiriman" di Rekap Invoice.
   */
/* v402 -- (app v2.86.0) Menu Follow Up dibagi 2 tab: "Follow Up" & "Forecast" (kartu Forecast Penjualan Qty pindah ke tab sendiri). Murni frontend.
   */
/* v401 -- (app v2.85.0) Forecast Penjualan Qty (Karton & Pack): angka utama = NILAI HARAPAN (bukan pesimis), rumus dipilih otomatis lewat
   uji mundur (backtest) tiap data baru + kalibrasi otomatis, rentang = error historis nyata, komponen customer baru, panel "Uji akurasi".
   BUTUH Worker v457 (avgKarton/avgPack 3 desimal + parameter BG/NBD per baris); tanpa Worker baru tetap jalan, uji mundur memakai Prob. Aktif = 100%. */
/* v400 -- Kartu Forecast: bagian "Metode" (ringkasan 1 baris + penjelasan langkah per langkah, bisa dilipat). Murni frontend.
   */
/* v399 -- Follow Up: kartu Forecast & Potensi bisa dibuka/tutup (ketuk judul); default tertutup di HP dgn ringkasan 1-2 baris. Murni frontend.
   */
/* v398 -- Forecast Penjualan Qty: angka utama = skenario PESIMIS (tertimbang keyakinan); optimis jadi batas atas rentang.
   */
/* v397 -- Forecast bulan depan: bar tanpa label % (membingungkan), bar = forecast vs bulan berjalan.
   */
/* v396 -- Forecast Penjualan Qty: tambah Keyakinan (%) + Rentang konservatif-optimis (Prob. Aktif x konsistensi ritme order). Murni frontend.
   */
/* v395 -- Follow Up: kartu baru "Forecast Penjualan Qty" (Karton & Pack) bulan berjalan vs realisasi s/d hari ini + bulan depan. Murni frontend (butuh Worker v454 utk pemisahan Pack).
   */
/* v394 -- Menu Follow Up: (1) kartu/filter baru "Terlewat 2 Minggu Terakhir" (jadwal follow up lewat 1-14 hari)
   (2) panel "Potensi Qty Penjualan" dalam Karton & Pack + kolom Rata² Karton/Pack di tabel, kartu mobile & popup detail.
   BUTUH Worker v454 (kolom qty_karton/qty_pack); tanpa Worker baru, Pack tampil 0 & semua qty dihitung sbg Karton. */
/* v393 -- (app v2.84.0) (1) Perbaikan bug tombol Kirim mati di popup
   "Kirim ke Grup Telegram" saat Dropship: nama penerima yang dipilih dari
   dropdown riwayat di-set lewat JS tanpa event "input", jadi
   updateSendBtnState() tidak jalan & tombol tetap disabled. (2) Popup
   Kirim ke Grup Telegram bisa di-scroll (judul & tombol tetap di tempat).
   Murni frontend, tidak butuh Worker baru. */
/* v377 -- (app v2.83.0) Perbaikan bug tombol RESET: "Kelebihan bayar"
   kelihatan tidak ikut ter-reset. Nilainya sebenarnya sudah jadi 0, tapi
   (1) tanda merah/hijau field Kelebihan bayar, Ongkir/Kg & Ongkir Manual
   tidak ikut di-refresh (nilai di-set lewat JS, event "input" tidak
   jalan), dan (2) di desktop kolom Kelebihan bayar di step Pengiriman
   tidak di-render ulang kalau kursor masih di dalamnya, jadi angka lama
   tetap tampil. doReset() sekarang refresh indikator & lepas fokus dulu.
   Murni frontend, tidak butuh Worker baru. Alur normal (popup
   "Perbarui Sekarang"), tidak dipaksa. */
/* v376 -- Sinkron dgn Worker Rincian Pemesanan v403 (perbaikan bug status
   pembayaran yang belum mengurangi "kelebihan bayar sebelumnya"). Gambar
   nota (kedua desain, lama & baru): angka besar di baris "Total
   pembayaran"/"Grand Total" sekarang menampilkan angka KURANG BAYAR
   (bukan lagi Grand Total kotor) kalau ada kelebihan bayar sebelumnya
   yang masih menyisakan kurang bayar. Tidak ada kelebihan sebelumnya
   (atau sudah Lunas/Kembalian) -> tetap Grand Total seperti biasa, tidak
   berubah. Butuh Worker v403 juga supaya field baru ini (headlineTxt)
   ikut dipakai saat nota dirender lewat server (toggle "Render nota lewat
   server"). */
/* v375 -- Perbaikan bug: kartu "Preview nota" di langkah Review (wizard
   Pengiriman, tampil di HP maupun desktop) tidak pernah menampilkan baris
   Ekspedisi -- daftar ringkasannya cuma Total qty/Total berat/Subtotal/
   Ongkir/Diskon Ongkir, barisnya memang tidak pernah ditulis. Gambar nota
   PNG asli (hasil Unduh/Bagikan/Kirim) SUDAH BENAR dari dulu, jadi ini
   murni salah tampil di layar preview sebelum download -- bikin user
   kira pilihan ekspedisinya tidak tersimpan. Ditambahkan baris "Ekspedisi"
   persis di bawah "Total berat" (urutan sama dgn di gambar nota asli).
   Murni frontend, tidak butuh Worker baru. SENGAJA TIDAK dipaksa (bukan
   darurat/keamanan) -- pakai alur normal (popup "Perbarui Sekarang"). */
/* v374 -- Perbaikan performa Rekap Pesanan, terutama terasa di HP:
   (1) signature pembanding "data berubah atau tidak" (dipakai auto-refresh
   tiap 30 detik) sebelumnya JSON.stringify() SELURUH baris -- sekarang
   cuma gabungan beberapa field pendek yang memang jadi penanda perubahan
   (anchorId/lastActivityAtMs/manualInvoiced/resi/fieldsChanged), hasil
   banding sama persis tapi jauh lebih murah dihitung; (2) kolom pencarian
   sekarang di-debounce 300ms (sebelumnya render ulang penuh tiap 1 huruf
   diketik); (3) tabel desktop & kartu mobile sekarang saling skip sesuai
   layout yang sedang aktif (sebelumnya keduanya SELALU dibangun penuh
   walau salah satunya disembunyikan CSS) -- otomatis dibangun ulang kalau
   breakpoint dilewati (resize/putar layar). Murni optimisasi, TIDAK ada
   perubahan hasil tampilan/data. Tidak butuh Worker baru. */
/* v373 -- Indikator "teks" di kolom Resi Rekap Pesanan (beda dari resi
   foto asli) -- pasangan fitur "sudah kirim/sudah diambil sendiri" (grup
   Resi, tombol pilih nama) di Worker v385. Butuh Worker baru juga. */
/* v372 -- Perbaikan bug: tag "NEW" (penanda pesanan pertama) sempat
   dibuang sebelum sempat dikirim ke grup -- sekarang tampil lagi persis
   sesuai maksudnya (cuma di order pertama, otomatis hilang sendiri di
   order berikutnya). Murni frontend, tidak butuh Worker baru (Worker
   sudah benar sebelumnya). */
/* v371 -- Filter "Resi" baru di Rekap Pesanan (Semua/Sudah dibuat/Belum
   dibuat resi), muncul otomatis begitu 1 ekspedisi spesifik dipilih di
   filter Ekspedisi di sampingnya. Murni frontend, tidak butuh Worker baru. */
/* v370 -- Rekap Pesanan: jendela tampilan dinaikkan dari maks 25 hari
   jadi 90 hari. Pilih >25 hari otomatis dapat banner penjelasan + garis
   pemisah di tabel (desktop & mobile) -- supaya rentang yang cuma
   berisi pesanan belum selesai (yang sudah Lunas+Resi terhapus otomatis
   setelah 25 hari, kebijakan retensi tidak berubah) tidak terlihat
   seperti data bolong/hilang. Butuh Worker versi baru juga (batas &
   field completedOrderRetentionDays). */
/* v369 -- Kartu baru "Notifikasi Terjadwal Hari Ini" di Dashboard Master
   Data: menampilkan sukses/gagal PERSIS per notifikasi terjadwal
   (khususnya Follow Up ke CS) -- data ini sudah lama dikirim server tapi
   belum pernah ditampilkan, jadi sebelumnya mustahil tahu dari app kalau
   ternyata semua percobaan kirim gagal walau status bilang "terkirim". */
/* v368 -- Ikon 🏷️ (Rekap Pesanan) dipindah ke baris terpisah di bawah
   angka QTY, bukan sejajar di samping -- angka utama tampil bersih. */
/* v367 -- Tooltip badge 🏷️ (Rekap Pesanan) dirapikan: 1 produk = 1 baris,
   bukan digabung koma dalam 1 baris panjang yang melebar. */
/* v366 -- Badge baru 🏷️ di kolom QTY Rekap Pesanan: muncul kalau ada
   produk dalam pesanan yang belum punya "Kode Singkat" (qty-nya ikut ke
   total tapi tidak tampil di kolom varian manapun) -- hover/tahan-tap
   buat lihat nama produk & qty persisnya. Murni frontend, tidak butuh
   Worker baru (datanya sudah dikirim, cuma belum ditampilkan). */
/* v365 -- Badge "● diupdate" di Rekap Pesanan dipendekkan: waktu relatif
   singkat ("12m lalu") menggantikan tanggal+jam lengkap yang bikin kolom
   melebar -- detail lengkap tetap ada lewat hover/tahan-tap. Worker versi
   baru juga (guard timestamp basi/1970 dari data transisi). */
/* v364 -- Badge "● diupdate" di Rekap Pesanan (tabel desktop & kartu
   mobile) sekarang menampilkan jam/menit/detik/tanggal pasti perubahan,
   bukan cuma tulisan "diupdate" polos. Butuh Worker versi baru juga
   (markFieldChanged/getFieldChangesForOrders sekarang menyimpan &
   mengembalikan timestamp, bukan cuma penanda ya/tidak). */
/* v363 -- Master Nama CS: field "Nama CS" saat "✏️ Edit" sekarang punya
   dropdown saran nama (sama seperti di Master Nama Pelanggan), supaya
   gampang pilih nama yang mau digabungkan. */
/* v362 -- Perbaikan performa besar: 2 fitur di Master Nama Pelanggan
   (saran penggabungan nama mirip & isi otomatis CS) yang sebelumnya
   auto-scan SELURUH riwayat pesanan tiap tab dibuka, sekarang jadi
   tombol manual. Master Nama CS (Worker) juga disederhanakan -- tidak
   ada lagi auto-scan nama baru berkala, gabung nama cuma lewat rename
   manual. Lihat catatan getCsMasterList di Worker_Rincian_Pemesanan.js. */
/* v361 -- Keamanan: Kode Akses (APP_SECRET) tidak lagi hardcode di
   source index.html. Sekarang diisi manual per HP/browser lewat menu
   "Kode Akses" di footer (1 popup gabungan dengan "ID Telegram Saya"),
   tersimpan di localStorage. Worker (raspy-limit-ba21) TIDAK berubah --
   cuma cara klien menyimpan & mengirim kuncinya yang berubah. */
/* v360 -- Tombol "↻ Reset" (proxy ke RESET global) sekarang tampil juga
   di HP, diletakkan paling bawah bar aksi -- di bawah "Lanjut ke
   pengiriman" -- baik di Mode Tabel (sebelumnya cuma tampil di desktop/
   tablet) maupun Mode Kasir (bottom sheet keranjang, tombol baru). Desktop/
   tablet tidak berubah. */
/* v359 -- Fitur baru: Master Nama CS (Master Data > Tampilan, di bawah
   "Daftar CS") -- semua nama CS yang pernah tercatat di riwayat pesanan
   sekarang bisa dilihat, diedit/digabung (sinkron ke Rekap Pesanan,
   Follow Up, Master Nama Pelanggan, & Daftar CS sekaligus), atau
   disembunyikan (soft-hide, bisa dipulihkan). Lihat getCsMasterList/
   cascadeCsRewrite di Worker_Rincian_Pemesanan.js. Selain itu, format
   caption "Revisi Pemesanan" saat Salin & Kirim diubah: nama customer
   (dikasih awalan "✒️") sekarang di baris paling atas, baris "Revisi
   Pemesanan" (tanpa emoji 🔄 lagi) dipindah ke bawahnya -- urutan baris
   lain (Rp/CS/Pengirim) tidak berubah. */
/* v358 -- Notifikasi Logistik pakai nama produk lengkap + satuan (bukan
   kode singkatan). Pesan DM ke bot (masuk & keluar, chat pribadi saja)
   sekarang terhapus otomatis 48 jam setelah dikirim -- lihat
   scheduleDmMessageDeletion/cleanupExpiredDmMessages di
   Worker_Rincian_Pemesanan.js. */
/* v357 -- Audit keamanan data: kolom Rp di customer_order_log (riwayat
   Follow Up, permanen) sekarang dibersihkan otomatis setelah 90 hari
   (tanggal/Qty/ekspedisi/CS tetap utuh -- Follow Up tidak terganggu).
   Saran ekspedisi customer biasa dipindah ke sumber permanen ini juga,
   supaya pelanggan siklus panjang tetap dapat rekomendasi akurat. Lihat
   scrubOldCustomerOrderLogMoney/getUsualEkspedisiFromOrderLog di
   Worker_Rincian_Pemesanan.js. */
/* v356 -- Saran ekspedisi (popup Kirim ke Grup Telegram) sekarang butuh
   3x berturut-turut (bukan 1x), sadar Dropship (cek nama penerima, bukan
   customer), dan diprioritaskan di bawah peringatan alias/duplikat (maks
   1 hint tampil bersamaan). Lihat computeUsualEkspedisi di
   Worker_Rincian_Pemesanan.js. */
/* v355 -- Fitur baru: riwayat nama penerima Dropship per customer,
   tersimpan D1 (tanpa halaman Master Data terpisah), muncul sbg dropdown
   di field Nama Penerima saat checkbox Dropship dicentang. Lihat
   addDropshipRecipient/getDropshipRecipients di
   Worker_Rincian_Pemesanan.js. */
/* v354 -- Performa: foto produk (desain nota "baru") di-preload di waktu
   idle (app pertama dibuka & tiap pindah tab), bukan baru diunduh pas
   klik Kirim -- mengurangi jeda render nota. Notifikasi Logistik "Kirim
   Sebelum Lunas" juga tidak lagi menahan respons kirim ke Telegram. */
/* v353 -- Fitur baru: kolom "Probabilitas Masih Aktif" di Follow Up,
   model statistik BG/NBD (Fader-Hardie-Lee 2005), TERPISAH dari prediksi
   median gap yang sudah ada (tidak diubah). Lihat computeFollowUpData di
   Worker_Rincian_Pemesanan.js. */
/* v352 -- Badge "adalah nama LAMA" di dropdown Kirim ke Grup Telegram:
   latar jadi hijau pudar, nama yang diketik ditebalkan. */
/* v351 -- Fitur baru: dialog "Kirim Sebelum Lunas / Setelah Lunas" saat
   checkbox "Pesan u/ Inventory" dicentang. Notifikasi resmi "siap
   diproses" ke Logistik TIDAK berubah sama sekali (tetap nunggu ACC
   Finance) -- ini cuma tambahan opsional. Lihat sendRincianToGroup di
   Worker_Rincian_Pemesanan.js. */
/* v350 -- Follow Up: indikator keyakinan prediksi (tinggi/sedang/rendah)
   berdasar konsistensi histori gap tiap customer -- rumus median TIDAK
   diubah (sudah dikonfirmasi dekat-optimal lewat backtest), murni
   tambahan transparansi. Lihat computeFollowUpData di
   Worker_Rincian_Pemesanan.js. */
/* v349 -- Follow Up: label kolom "Rata Jarak" diganti jadi "Median Jarak"
   (isinya memang median, bukan mean -- tidak ada logika/angka yang
   berubah, murni perbaikan label). */
/* v348 -- Dropdown saran nama (Kirim ke Grup Telegram) sekarang ikut
   mencari nama LAMA/alias, dengan penanda jelas biar CS tahu itu bukan
   nama aktif. */
/* v347 -- Perbaikan false-positive di peringatan "Customer ini kemungkinan
   sudah terdaftar" (Kirim ke Grup Telegram) -- bagian kota dalam kurung
   tidak lagi ikut dibandingkan, cuma bagian nama. */
/* v346 -- Notifikasi Follow Up ke CS: pengecualian overlap Daftar
   Logistik dihapus khusus di fitur ini -- lihat perbaikan di
   Worker_Rincian_Pemesanan.js (checkFollowUpDmNotif). */
/* v345 -- Perbaikan teks kartu "Notifikasi Follow Up ke CS" supaya sesuai
   perilaku backend yang baru diperbaiki (mode broadcast, bukan per-CS
   lagi) -- lihat perbaikan besar di Worker_Rincian_Pemesanan.js
   (checkFollowUpDmNotif). */
/* v344 -- Rekap Pesanan: badge kecil "● diupdate" sekarang nempel PERSIS
   di kolom field yang baru berubah (Status/Resi/Invoice/KG/Ekspedisi/
   Varian&Qty), bukan cuma penanda umum. Disimpan di Upstash (BUKAN KV/D1
   -- murni data tampilan, hilang otomatis setelah 3 jam). */
/* v343 -- Perbaikan bug lanjutan (laporan "masih freeze begitu app
   dibuka lagi, selalu balik ke Rekap Pesanan"): ternyata ada fitur
   "pulihkan tampilan terakhir setelah reload" (localStorage
   notaHalawa_lastView) yang bikin app OTOMATIS lompat ke Rekap Pesanan/
   Follow Up begitu dibuka lagi -- lalu LANGSUNG fetch+render tabel penuh
   dari nol, PERSIS bersamaan dgn index.html (~1MB, satu file besar)
   yang masih diparse/dieksekusi browser saat boot. 2 beban berat itu
   numpuk di detik paling kritis -> kemungkinan kuat inilah penyebab
   freeze yang dilaporkan. Sekarang reload/buka-ulang app SELALU balik
   ke Beranda dulu utk 2 halaman itu (bukan lagi otomatis lompat) --
   pemulihan tampilan "wiz" (form Grosir/Custom yang lagi diisi) TIDAK
   berubah, tetap dipulihkan seperti biasa krn itu murni data lokal,
   tidak ada fetch jaringan sama sekali. SENGAJA TIDAK dipaksa (bukan
   darurat/keamanan) -- pakai alur normal (popup "Versi Baru Tersedia"). */
/* v342 -- Fitur baru "Pesan u/ Inventory" (dulu "Keterangan Tambahan") di
   popup "Kirim ke Grup Telegram": checkbox baru di samping "Dropship"
   (1 baris, rapi), field-nya textarea (lebih tinggi, isinya catatan
   bebas buat Logistik) yang cuma muncul kalau dicentang. Isinya TIDAK
   pernah masuk caption/nota (tidak bocor ke customer) -- cuma dibaca
   ulang & ditaruh sbg baris terakhir "Pesan dari CS: ..." di DM "siap
   diproses" ke Logistik (dikirim begitu Finance klik Konfirmasi DAN
   status sudah Lunas 100%). DM Logistik itu juga sekarang menampilkan
   baris alias customer ("↳ dulu: ...") kalau ada, persis di bawah nama.
   BARU JUGA -- "auto-isi saat Revisi Pemesanan dicentang": begitu
   checkbox Revisi dicentang & nama customer terisi, sistem cek endpoint
   baru /revisi-autofill -- kalau customer itu punya rincian lama (di
   bawah 48 jam) yang punya data Dropship dan/atau Pesan u/ Inventory,
   field-nya otomatis ke-isi ulang (CS tidak perlu ngetik ulang info yang
   sama). Lewat 48 jam, dianggap basi & tidak ikut ke-autofill lagi.
   SENGAJA TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal
   (popup "Versi Baru Tersedia"). */
/* v341 -- Perbaikan bug: menu "Rekap Pesanan" bisa freeze/macet total
   (harus force close dari recent apps) begitu HP dibuka lagi setelah
   sempat diminimize/pindah app lain. Penyebab: listener visibilitychange
   (fetch immediate begitu halaman terlihat lagi) TIDAK me-reset timer
   setInterval 30 detik (startAutoRefresh) -- padahal browser mobile
   menahan (throttle) setInterval selagi halaman disembunyikan, jadi
   timer yang tertahan itu bisa ikut "kejar setoran" persis di momen yang
   sama dengan fetch immediate, keduanya (fetch+hitung ulang ringkasan
   dari SELURUH baris+render ulang tabel) numpuk di saat paling sibuk
   (app baru resume) -> main thread terkunci beberapa detik. Sekarang
   startAutoRefresh() dipanggil ulang setelah fetch immediate selesai,
   countdown 30 detik mulai bersih dari momen resume, timer lama tidak
   akan sempat menembak dobel. SENGAJA TIDAK dipaksa (bukan darurat/
   keamanan) -- pakai alur normal (popup "Versi Baru Tersedia"). */
/* v340 -- Optimasi lanjutan "render nota di bawah 1 detik" (Kirim ke Grup
   Telegram): (1) ensureHtml2Canvas() sekarang JUGA dipicu lewat
   requestIdleCallback begitu app dibuka -- bukan cuma ditunggu sampai CS
   pertama kali klik Kirim/Unduh/Bagikan -- supaya download ~200KB
   html2canvas numpang di waktu browser nganggur, bukan bersaing dgn
   interaksi pertama CS. (2) renderCanvas() sekarang ikut menunggu
   document.fonts.ready (paralel dgn precache foto produk) sebelum
   menggambar nota -- jaga-jaga font Roboto belum sempat siap kalau CS
   langsung kirim dalam hitungan detik setelah app dibuka, yang bisa bikin
   lebar kolom nama produk (dihitung di atas asumsi Roboto) meleset dari
   font fallback yang sempat kepakai. (3) Dropdown saran nama di popup
   "Kirim ke Grup Telegram" sekarang menampilkan lagi baris "↳ dulu: ..."
   (nama alias) -- SEBELUMNYA (lihat catatan v-lama di HISTORY index.html)
   fitur ini pernah dicabut karena ambigu (sumbernya nameHistory, daftar
   nama flat, jadi alias yang tampil bisa salah sambung ke nama yang
   cuma kebetulan mengandung substring yang sama). Sekarang sumbernya
   diganti ke customerRecords (objek lengkap {name, cs, aliases[]}, SAMA
   PERSIS dgn yang sudah lama aman dipakai dropdown Master Nama/Rekap
   Pesanan/Follow Up) -- alias yang tampil di sini dijamin menempel ke
   record yang memang cocok, bukan hasil lookup terpisah yang gampang
   salah sambung seperti dulu. SENGAJA TIDAK dipaksa (bukan darurat/
   keamanan) -- pakai alur normal (popup "Versi Baru Tersedia"). */
/* v339 -- Menu Rekap Pesanan: filter rentang tanggal (dari-sampai)
   ditambahkan di sebelah dropdown "Semua Hari" -- 2 input tanggal +
   tombol ✕ pembersih, min/max kalender otomatis mengikuti data yang
   benar-benar ada. Filter jalan di browser (dateKeyDariRow, perbandingan
   string YYYY-MM-DD), 0 tambahan kuota baca KV. SENGAJA TIDAK dipaksa
   (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang"). */
/* v338 -- Perbaikan bug: popup "Versi Baru Tersedia" bisa muncul
   berulang-ulang untuk versi yang sama. handleNewWorkerInstalled()
   SEBELUMNYA menulis localStorage (LS_KEY) begitu update terdeteksi,
   padahal user belum tentu klik terapkan / reload-nya belum tentu mulus
   -- localStorage jadi tidak sinkron dgn versi yang BENAR-BENAR aktif,
   memicu popup berulang. Sekarang localStorage HANYA ditulis oleh
   checkStartupVersionChange() (baca versi asli dari DOM), sedangkan
   dedup popup dalam 1 sesi tab pakai variabel di memori. SENGAJA TIDAK
   dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang"). */
/* v337 -- 2 perubahan:
   1) Teks pengaturan menu "Rekap Pesanan" di Master Data diperbaiki:
      tidak lagi mengklaim "cuma tampil di versi desktop" (sekarang juga
      ada di HP lewat "Aksi cepat"), dan penjelasan retensi data
      diperjelas: order Lunas+resi ada disimpan 25 hari, order yang belum
      selesai disimpan sampai 90 hari (sesuai ORDER_RETENTION_DAYS /
      ORDER_RETENTION_DAYS_INCOMPLETE di Worker).
   2) Rekap Pesanan dipaginasi (25 baris/halaman, tabel desktop & kartu
      mobile) -- tombol Sebelumnya/Selanjutnya muncul otomatis kalau
      hasil filter >25 baris. Baris TOTAL, ringkasan, dan Ekspor CSV/PDF
      tetap menghitung/menyertakan SEMUA baris hasil filter (PDF sengaja
      merender ulang penuh sesaat sebelum cetak, lalu kembali ke tampilan
      berhalaman setelahnya).
   SENGAJA TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal
   (popup "Perbarui Sekarang"). */
/* v336 -- Menu Rekap Pesanan: kolom pencarian nama sekarang juga
   mencocokkan nama alias (nama lama), sama pola dgn Follow Up. Pakai
   rkAliasLookup yang SUDAH ADA, tidak ada perubahan Worker. SENGAJA
   TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup
   "Perbarui Sekarang"). */
/* v335 -- Menu Follow Up: kolom pencarian nama sekarang juga mencocokkan
   nama alias (nama lama), bukan cuma nama aktif customer. Pakai
   fuAliasLookup yang SUDAH ADA, tidak ada perubahan Worker. SENGAJA
   TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup
   "Perbarui Sekarang"). */
/* v334 -- Baris "↳ dulu: ..." di dropdown saran nama popup "Kirim ke
   Grup Telegram" dihapus lagi -- dinilai ambigu di konteks pencocokan
   substring. Kotak peringatan alias (exact-match) TIDAK berubah, tetap
   ada. Dropdown saran nama di Master Nama sendiri juga tidak berubah.
   SENGAJA TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal
   (popup "Perbarui Sekarang"). */
/* v333 -- Teks "A.N." pada info Dropship dikembalikan jadi "a.n." (huruf
   kecil seperti semula) di badge kartu mobile Rekap Pesanan & tooltip
   tabel desktop. Worker_Rincian_Pemesanan.js juga ikut dikembalikan
   (caption "a.n." yang dikirim ke grup Telegram) -- perlu deploy ulang
   Worker terpisah. SENGAJA TIDAK dipaksa (bukan darurat/keamanan) --
   pakai alur normal (popup "Perbarui Sekarang"). */
/* v332 -- Teks "a.n." pada info Dropship diseragamkan jadi "A.N." di
   badge kartu mobile Rekap Pesanan & tooltip tabel desktop. Worker_
   Rincian_Pemesanan.js juga ikut diubah (caption "A.N." yang dikirim ke
   grup Telegram) -- perlu deploy ulang Worker terpisah. SENGAJA TIDAK
   dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang"). */
/* v331 -- Rekap Pesanan (kartu mobile): badge "📦 Dropship" sekarang
   menampilkan nama penerima langsung di badge-nya ("📦 Dropship · a.n.
   {nama}"), bukan cuma badge polos. SENGAJA TIDAK dipaksa (bukan
   darurat/keamanan) -- pakai alur normal (popup "Perbarui Sekarang"). */
/* v330 -- 2 perubahan:
   1) Master Nama: keterangan "Tekan Enter untuk simpan" muncul begitu
      mode edit/tambah alias aktif (baik lewat ketuk teks alias maupun
      tombol "+ Tambah").
   2) Nama alias (nama lama) sekarang ikut ditampilkan di 4 tempat baru:
      Rekap Pesanan (tabel & kartu mobile), popup "Perlu Dihubungi",
      subtitle popup "Riwayat Pembelian", dan dropdown saran nama di
      popup Kirim ke Grup Telegram + Master Nama sendiri. Semua pakai
      endpoint /customer-names yang SUDAH ADA, 0 endpoint baru.
   SENGAJA TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal
   (popup "Perbarui Sekarang"). */
/* v329 -- Menu Follow Up: nama alias (nama lama) sekarang ditampilkan
   di tabel desktop, kartu mobile, dan popup Detail Customer -- baris
   kecil "↳ dulu: ..." di bawah nama kalau customer itu tercatat punya
   alias di Master Nama. Dipakai endpoint yang SUDAH ADA (/customer-
   names), dimuat lepas (tidak menghambat tabel utama), tidak ada
   perubahan Worker. SENGAJA TIDAK dipaksa (bukan darurat/keamanan) --
   pakai alur normal (popup "Perbarui Sekarang"). */
/* v328 -- Master Nama Pelanggan: tombol baru "+ Tambah" di sebelah chip
   nama lama -- sekarang bisa tambah alias secara manual kapan saja,
   tidak perlu nunggu kartu saran ketidaksinkronan. Pakai endpoint yang
   SUDAH ADA (POST /customer-names/add-alias, sama dgn tombol "🔄
   Sinkronkan"), tidak ada perubahan Worker. SENGAJA TIDAK dipaksa (bukan
   darurat/keamanan) -- pakai alur normal (popup "Perbarui Sekarang"). */
/* v327 -- Menu Follow Up, popup Detail Customer Bagian C: label "kali
   order" pada kartu "Jumlah order prediksi" diganti jadi "kali order
   lagi" supaya jelas ini proyeksi order KE DEPAN, bukan total order yang
   sudah terjadi. Perubahan teks murni, tidak ada perubahan logika.
   SENGAJA TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal
   (popup "Perbarui Sekarang"). */
/* v326 -- Menu Follow Up: bagian "Riwayat Order Lunas" di popup Detail
   Customer (daftar tanggal + qty tiap order) disembunyikan atas
   permintaan user. Bagian A/B/C dan Grafik Riwayat tidak terpengaruh --
   masih pakai data r.riwayat yang sama seperti sebelumnya. SENGAJA TIDAK
   dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang"). */
/* v325 -- Master Nama Pelanggan: nama alias (nama lama) sekarang bisa
   diedit di tempat, bukan cuma dihapus. Ketuk teks alias di chip (garis
   putus-putus di bawahnya) -> jadi input kecil, Enter/blur = simpan lewat
   endpoint BARU POST /customer-names/edit-alias (Worker_Rincian_
   Pemesanan.js), Escape = batal. Endpoint baru ini rename 1 alias di
   tempat (bukan hapus+tambah) supaya atomik. SENGAJA TIDAK dipaksa
   (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang"). */
/* v324 -- Popup "Kirim ke Grup Telegram" (index.html):
   1) Fitur baru: peringatan nama lama/alias -- kalau nama yang diketik
      persis sama dgn alias tercatat (customer sudah ganti nama lewat
      "Sinkronkan Nama Customer"), muncul kotak kuning + tombol "Pakai
      nama baru". Data alias diambil dari field `customers` yang SUDAH
      dikirim GET /customer-names (endpoint lama, tidak ada endpoint
      baru/perubahan Worker).
   2) Kotak "Customer ini kemungkinan sudah terdaftar" sekarang punya
      tombol "Pakai nama ini".
   3) Perbaikan bug: kedua kotak peringatan di atas sekarang gantian
      tampil dgn dropdown saran nama (dropdown diprioritaskan selagi
      terbuka), supaya tidak saling menutupi lagi.
   SENGAJA TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal
   (popup "Perbarui Sekarang"). */
/* v323 -- Label field "Nama Penerima" di popup Dropship (Kirim ke Grup
   Telegram) diganti jadi "Nama Penerima Dropship" -- perubahan teks
   murni, tidak ada perubahan logika. SENGAJA TIDAK dipaksa (bukan
   darurat/keamanan) -- pakai alur normal (popup "Perbarui Sekarang"). */
/* v322 -- 2 perubahan di index.html:
   1) Popup "Kirim ke Grup Telegram" -- preview "Dikirim sebagai" sekarang
      resolve ke username/nama tampilan Telegram asli (lewat endpoint
      /resolve-sender yang sudah ada di worker), bukan angka ID mentah
      lagi. Tombol "Ubah" di sebelahnya dihapus (pengaturan ID Telegram
      tetap bisa lewat menu "ID Telegram Saya" di footer).
   2) Field "Nama CS" di form Edit Master Nama Pelanggan -- rekomendasi
      diganti dari <datalist> bawaan browser jadi dropdown kustom sendiri
      (pola & styling SAMA PERSIS dgn dropdown "Nama Customer" yang sudah
      ada), supaya tampilannya konsisten di semua perangkat/browser.
   SENGAJA TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal
   (popup "Perbarui Sekarang"). */
/* v321 -- Rekap Pesanan: urutan default sekarang berdasarkan AKTIVITAS
   TERAKHIR (lastActivityAt -- field yang sudah lama ada & otomatis
   ke-update tiap ada perubahan pesanan: bukti transfer masuk, status
   berubah, dst), bukan cuma kapan pesanan DIBUAT lagi. Jadi pesanan yang
   baru saja ada perubahan naik ke paling atas. 0 kuota KV/D1 tambahan --
   murni baca ulang field yang sudah ada di data yang sama. */
/* v320 -- Bump ulang (permintaan "update dropship tidak muncul") --
   TIDAK ADA perubahan kode index.html sejak v319 (fitur Dropship sudah
   ada & sudah dicek lagi, tetap utuh) -- ini murni memaksa service
   worker deteksi "ada versi baru" lagi, buat kasus v319 kemarin belum
   sempat ke-cache/ke-deploy dgn benar di sisi hosting. Kalau setelah
   deploy v320 ini checkbox "📦 Dropship" MASIH tidak muncul, penyebabnya
   BUKAN cache lagi -- lihat catatan troubleshooting di changelog respons.
   SENGAJA TIDAK dipaksa (skipWaiting) -- pakai alur normal popup
   "Perbarui Sekarang", sama seperti v319. */
/* v319 -- Fitur baru: Dropship. Popup "Kirim ke Grup Telegram" sekarang
   punya checkbox "📦 Dropship" -- dicentang, muncul field "Nama Penerima"
   (nama penerima akhir barang, BEDA dari Nama Customer yang tetap jadi
   kunci sistem/reseller). Nama Customer TIDAK PERNAH diubah oleh fitur
   ini. Kalau dropship diisi, caption nota yang dikirim ke grup dapat 1
   blok tambahan "📦 Dropship / a.n. {Nama Penerima}" (di TENGAH caption,
   baris PALING BAWAH tetap "Pengirim {nama}" seperti sebelumnya -- jadi
   Monitor Utama tidak perlu diubah). Tabel Rekap Pesanan (desktop & kartu
   mobile) menampilkan badge kecil "📦 Dropship" di BAWAH nama customer
   kalau pesanan itu dropship. */
/* v318 -- Perbaikan bug popup "Kirim ke Grup Telegram": warning "⚠️
   Customer ini kemungkinan sudah terdaftar" SEBELUMNYA tetap muncul walau
   nama customer BARU SAJA dipilih langsung dari kotak rekomendasi nama
   (bukan diketik manual) -- padahal itu bukan potensi duplikat sama
   sekali (memang sengaja pilih customer yang sudah terdaftar), jadi
   warning-nya cuma membingungkan CS. Sekarang checkDuplicateNameWarning()
   otomatis skip/sembunyikan warning ini kalau nama sedang berasal dari
   klik kotak rekomendasi (pickedFromSuggestion true) -- warning tetap
   muncul normal seperti biasa kalau nama diketik manual dan ternyata
   mirip/sama dengan yang sudah terdaftar. */
/* v317 -- Audit & perbaikan bug: 4 popup (#followup-detail-overlay "Detail
   Customer", #followup-contact-overlay "Perlu Dihubungi", #followup-chart-overlay
   "Grafik Riwayat", #md-nama-sync-overlay "Sinkronkan Nama Customer") SENGAJA
   dibuat lepas dari class .md-overlay/.calc-overlay (posisi & z-index kustom
   lewat inline style), tapi akibatnya TIDAK IKUT TERDETEKSI oleh 2 mekanisme
   generik yang selama ini cuma memantau ".md-overlay, .calc-overlay":
   1) Kunci scroll body (setupOverlayScrollLock) -- scroll halaman belakang
      tidak terkunci selagi salah satu dari 4 popup ini terbuka di HP.
   2) Tombol/gesture Back Telegram Mini App (findOpenOverlay) -- YANG PALING
      SERIUS: menekan back Telegram saat salah satu popup ini terbuka TIDAK
      menutup popup itu dulu (beda dari tujuan fitur ini), melainkan langsung
      history.back() -- dan kalau itu langkah sejarah pertama, Mini App-nya
      bisa langsung KETUTUP TOTAL. Diperbaiki dgn menambahkan ID ke-4 popup
      ini eksplisit ke 3 titik selector terkait, plus aria-label="Tutup"/
      "Batal" pada tombol tutup masing-masing supaya tombol back Telegram
      memanggil fungsi tutup ASLINYA (bukan cuma hidden=true paksa).
   SENGAJA TIDAK dipaksa (baru kena kalau user pas menekan back Telegram
   selagi salah satu dari 4 popup spesifik ini terbuka, bukan tiap saat app
   dibuka) -- pakai alur normal (popup "Perbarui Sekarang"). */
/* v316 -- Audit & perbaikan bug: semua popup konfirmasi (window.showResetConfirm,
   dipakai utk konfirmasi hapus produk/ekspedisi/CS, hapus alias nama, sembunyikan
   customer, reset PIN, batal edit produk, dsb) SEBELUMNYA ketutupan/tampil di
   BELAKANG panel Master Data karena z-index-nya (1000, warisan dari .calc-overlay)
   lebih rendah dari z-index panel Master Data (.md-panel = 1250) dan sub-popupnya
   (.md-overlay = 1300) -- akibatnya tombol "Batal"/"Ya" di popup konfirmasi jadi
   tidak kelihatan/tidak bisa diklik saat dipanggil dari dalam menu Master Data.
   Diperbaiki dgn menaikkan z-index #reset-confirm-overlay ke 10050 (paling
   tinggi di seluruh app) supaya SELALU tampil paling depan di menu mana pun.
   SENGAJA TIDAK dipaksa (bukan bikin app sama sekali tidak bisa dipakai, cuma
   1 popup konfirmasi tertentu di dalam Master Data) -- pakai alur normal
   (popup "Perbarui Sekarang"). */
/* v315 -- 3 perubahan di halaman Follow Up & Master Nama Pelanggan:
   1) Hilangkan kolom "Order Lunas" & "Belum Lunas" dari tabel menu
      Follow Up (kolom lain tidak berubah).
   2) Hilangkan tombol "📥 Jalankan Impor Sekarang" (impor riwayat
      pesanan lama) di Master Nama Pelanggan beserta kode JS-nya --
      fitur ini cuma dipakai 1x dan sudah tidak diperlukan lagi.
   3) Field "Nama Customer" saat edit baris di Master Nama sekarang
      punya dropdown saran nama customer kustom (desain sendiri,
      BUKAN <datalist> bawaan browser) supaya tampilannya konsisten
      di semua perangkat -- memudahkan saat mau menyamakan/
      menggabungkan nama customer yang mirip. */
/* v314 -- Fitur baru (sekali pakai): tombol "📥 Jalankan Impor Sekarang"
   di Master Nama Pelanggan untuk memasukkan riwayat pesanan lama (file
   Excel ERP, 65 customer, 1.841 invoice, periode 2021-2026) ke Rincian
   Pemesanan/Follow Up + Master Nama, CS diisi "Mila Paramita" (sesuai
   instruksi user, file sumber tidak punya kolom CS). Semua invoice lama
   dianggap Lunas (instruksi user). Baris yang customer+tanggalnya SUDAH
   ADA di sistem (mis. sudah tercatat otomatis lewat bot Telegram)
   OTOMATIS DILEWATI, tidak dobel. Aman diklik berkali-kali (idempotent).
   Endpoint & tombol ini boleh dihapus kapan-kapan setelah dipastikan
   sukses & tidak dipakai lagi. SENGAJA TIDAK dipaksa (bukan darurat) --
   pakai alur normal (popup "Perbarui Sekarang"). */
/* v313 -- Perbaikan: rekomendasi (datalist) di field "Nama CS" pada form
   Edit Master Nama Pelanggan sebelumnya HANYA mengambil dari "Daftar CS"
   yang didaftarkan manual di Master Data -- padahal banyak nama CS yang
   SUDAH terpakai di data customer (mis. hasil auto-resolve username
   Telegram spt "@ulva_lailatul" dari fitur auto-isi CS v307) tidak
   pernah didaftarkan manual, jadi tidak pernah muncul sbg rekomendasi
   walau sudah jelas dipakai di tempat lain. Sekarang rekomendasi
   digabung dari 2 sumber: Daftar CS resmi + semua nama CS yang sudah
   ada di data Master Nama saat ini. SENGAJA TIDAK dipaksa (bukan
   darurat) -- pakai alur normal (popup "Perbarui Sekarang"). */
/* v312 -- Hasil audit menyeluruh sistem (cek sintaks JS, keseimbangan tag
   HTML, ID/endpoint duplikat, referensi fungsi, dan alur async) -- ketemu
   1 bug nyata: RACE CONDITION di tab Master Nama Pelanggan. loadNames()
   dan autofillCsAndReload() (fitur baru v307) sebelumnya dipanggil
   "lepas" tanpa saling menunggu, padahal keduanya menulis ke variabel
   data customer & merender ulang daftar. Kalau kebetulan response
   autofill datang LEBIH DULU drpd response daftar nama biasa (soal
   timing jaringan, bisa beda2 tiap saat), hasil autofill CS bisa
   KETIMPA BALIK data lama (CS kosong lagi) di layar -- padahal di
   server datanya sudah benar. Sekarang urutannya dipastikan (loadNames
   selesai dulu, baru autofill jalan) supaya hasil akhir SELALU benar,
   tidak tergantung untung-untungan jaringan. Sisanya (endpoint, ID
   HTML, struktur tag) diperiksa bersih, tidak ada bug lain ditemukan.
   SENGAJA TIDAK dipaksa (bukan darurat) -- pakai alur normal (popup
   "Perbarui Sekarang"). */
/* v311 -- Hasil audit lanjutan (murni sisi Worker + pengerasan kecil sisi
   app, TIDAK ada perubahan tampilan): (1) key KV baru "customerNameMismatchIgnored"
   (tombol "✕ Abaikan") didaftarkan ke D1_PREFIXES -- sebelumnya kelewatan
   sehingga masih numpang KV mentah, tidak konsisten dgn customerNameHistory/
   customerMasterV2 yang sudah dimigrasikan. (2) Guard anti-dobel-klik di
   tombol "🔄 Sinkronkan" (kartu saran Master Nama) -- klik cepat 2x sebelumnya
   berpotensi membuka popup pemilihan nama dua kali sekaligus. SENGAJA TIDAK
   dipaksa (bukan darurat) -- pakai alur normal (popup "Perbarui Sekarang"). */
/* v310 -- PERBAIKAN BUG (regresi dari v308): popup "Sinkronkan Nama
   Customer" yang baru ditambahkan v308 sempat NYANGKUT TAMPIL TERUS di
   Beranda sejak app dibuka, tidak bisa ditutup (tombol "Batal" tidak
   merespons). Penyebabnya: elemen popup itu ditulis dengan atribut
   `hidden` BERBARENGAN inline style `display:flex` di tag yang sama --
   inline style menang lawan aturan bawaan `[hidden]{display:none}`,
   jadi atribut hidden-nya kalah & popup selalu tampil dari awal (bukan
   cuma saat tombol "🔄 Sinkronkan" diklik). Karena muncul di luar alur
   normal, tombol Batal-nya juga belum sempat "dipasangi" fungsi apa
   pun. Sekarang ditambahkan override CSS eksplisit (pola yang sama
   persis sudah dipakai popup Follow Up) supaya `hidden` menang lagi.
   PENTING (walau bukan darurat keamanan) krn bug ini bikin Beranda
   sama sekali tidak bisa dipakai. */
/* v309 -- PENTING (tapi tidak dipaksa) -- audit menyeluruh & ganti SEMUA
   sisa dialog bawaan browser (confirm()/alert()) yang belum sempat
   dikonversi ke popup kustom, karena dialog bawaan itu DIBLOKIR TOTAL
   di dalam WebView Telegram (bikin tombolnya kelihatan "tidak
   berfungsi", padahal kodenya jalan normal). Titik paling kritis yang
   ikut kena: tombol "Lupa PIN? Reset ke PIN bawaan" (SATU-SATUNYA jalur
   pemulihan kalau lupa PIN Master Data) dan "Reset ke PIN bawaan" di
   tab Keamanan -- sebelumnya kalau dibuka dari Telegram, tombol ini
   bisa terlihat sama sekali tidak merespons. Titik lain yang ikut
   diganti: Hapus Produk/Ekspedisi, Batalkan perubahan Daftar Produk,
   Sembunyikan/Hapus alias di Master Nama Pelanggan (termasuk 2 tombol
   di kartu saran ketidaksinkronan yang baru ditambahkan v307/v308),
   plus 9 pesan error/validasi (alert()) diganti jadi notifikasi
   non-blocking yang sudah dipakai di tempat lain. Semua popup
   konfirmasi ini SEKARANG pakai komponen yang sama (window.
   showResetConfirm) yang sudah lama dipakai tombol RESET & toggle
   status Invoice, supaya konsisten 1 komponen di seluruh app. */
/* v308 -- (1) Popup custom "Sinkronkan Nama Customer" (bukan confirm()
   bawaan browser) di kartu saran Master Nama Pelanggan: user sekarang
   memilih sendiri nama mana (Master Nama lama / nama transaksi baru)
   yang mau dipakai sbg nama aktif saat "🔄 Sinkronkan". (2) Tombol baru
   "✕ Abaikan" di kartu saran yang sama -- pasangan nama yang MEMANG
   beda orang tidak akan terus-menerus muncul lagi di rekomendasi
   (tersimpan permanen di server, tidak mengubah data customer apa
   pun). (3) Perbaikan konsistensi kecil: label "byUser" di log
   keanggotaan bot Telegram sekarang ikut memakai nama tampilan penuh
   (first name + last name) kalau username tidak ada, bukan cuma first
   name -- konsisten dgn label pengirim CS di tempat lain. SENGAJA
   TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup
   "Versi Baru Tersedia"). */
/* v307 -- (1) Perbaikan bug kartu saran "tidak sinkron" di Master Nama
   > Master Nama Pelanggan: SEBELUMNYA nama kota dalam kurung ikut
   dibandingkan saat mendeteksi kemiripan nama, jadi banyak saran ngawur
   cuma gara-gara kebetulan satu kota (mis. "FATKHI (MALANG)" vs "AMINAH
   KHANEMAN (MALANG)"). Sekarang kota dipisah dulu, cuma bagian nama yang
   dibandingkan, plus kartu ringkasan klik-filter (Total/Kemiripan
   Tinggi/Perlu Ditinjau/Kemiripan Tipis) gaya sama seperti kartu Follow
   Up. (2) Ganti nama customer lewat "✏️ Edit" di Master Nama sekarang
   LANGSUNG tersinkron ke Follow Up & Rekap Pesanan (sebelumnya ada bug
   lupa purge cache, jadi bisa telat muncul). (3) Nama CS yang masih
   kosong di Master Nama sekarang OTOMATIS terisi dari riwayat transaksi
   customer itu (customer_order_log) tiap tab Master Nama dibuka -- yang
   sudah terisi (otomatis maupun diedit manual) tidak akan pernah ditimpa
   balik lagi, aman diedit manual kapan saja lewat "✏️ Edit". (4) Field
   "Nama CS" di form Edit sekarang punya rekomendasi otomatis (datalist)
   dari Daftar CS terdaftar. SENGAJA TIDAK dipaksa (bukan darurat/
   keamanan) -- pakai alur normal (popup "Versi Baru Tersedia"). */
/* v306 -- Pintasan baru "Grup Telegram" (long-press ikon di homescreen)
   pakai icon Telegram identik (biru #1e96e8 + logo kertas terbang,
   sama seperti tombol "Buka Payment Telegram" di Aksi cepat). Karena
   spec App Shortcuts mewajibkan url dalam scope app sendiri (tidak
   boleh langsung ke t.me), pintasan ini lewat
   ?shortcut=telegram lalu index.html yang men-klik tombol Aksi Cepat
   yang SUDAH ADA (id="home-actionrow-telegram", ditambahkan di sini)
   -- yang lalu membuka t.me di tab/app terpisah seperti biasa. Tidak
   ada logic baru, cuma memicu tombol lama. SENGAJA TIDAK dipaksa
   (bukan darurat/keamanan) -- pakai alur normal (popup "Versi Baru
   Tersedia"). */
/* v305 -- Optimasi performa: html2canvas (library ~200KB, sebelumnya
   di-load BLOCKING lewat <script src> di <head> -- diunduh & di-parse
   di SETIAP app dibuka walau cuma dipakai saat generate gambar
   nota/kwitansi) sekarang LAZY-LOAD lewat ensureHtml2Canvas() -- baru
   diunduh persis pas pertama kali dipakai, dipanggil paralel dengan
   kerja lain (pre-cache foto produk, susun HTML nota) supaya tidak
   nambah jeda terasa. Ditambah <link rel="preconnect"> ke
   cdnjs.cloudflare.com & fonts.gstatic.com supaya koneksi ke domain
   eksternal itu sudah "disiapkan" browser lebih awal, bukan nunggu
   DNS+TLS baru pas file-nya dibutuhkan. Efeknya kerasa di app dibuka
   PERTAMA kali / abis update -- Beranda & pindah antar menu SUDAH
   ringan dari sananya (cuma toggle CSS antar panel, bukan render
   ulang), jadi ini murni percepat proses paling awal (download+parse
   sebelum app siap dipakai sama sekali). SENGAJA TIDAK dipaksa (bukan
   darurat/keamanan) -- pakai alur normal (popup "Versi Baru
   Tersedia"). */
/* v304 -- Nama aplikasi diganti dari "Habit" jadi "Rp" DI SEBAGIAN
   tempat saja (bukan rebranding total): judul tab browser, teks logo
   Beranda, judul file saat share Rincian Pemesanan/Kwitansi, dan
   field "name"/"short_name"/"description" di manifest.json (penentu
   nama saat di-install di Android/Chrome/desktop -- utk iOS sudah
   lebih dulu "Rp" sejak versi 2.24, lihat Riwayat Update). SENGAJA
   TETAP "Habit" (permintaan eksplisit, tidak ikut diganti): judul +
   logo di sidebar (blok "Habit / Halawa Bintang Utama" atas sidebar),
   dan footer utama tempat gestur PIN rahasia disentuh 3x -- termasuk
   keterangannya di Master Data. Juga TIDAK diganti (murni identifier
   internal, tidak pernah tampil ke user): nama file
   habit-logo.png/habit-hero.png, nama class CSS habit-sidebar-*, dan
   prefix cache "habit-" di CACHE_NAME (variabel ini). SENGAJA TIDAK
   dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup "Versi
   Baru Tersedia"). */
/* v303 -- App Shortcuts: 2 pintasan baru "Penjualan (Grosir)" & "Custom"
   yang muncul saat long-press ikon app di homescreen Android/Chrome
   (dibaca dari manifest.json field "shortcuts", url ?shortcut=penjualan
   / ?shortcut=custom). index.html menambahkan loader kecil di akhir
   file (sebelum </body>) yang tinggal memicu klik tombol [data-open-tab]
   yang SUDAH ADA di Beranda -- tidak ada logic navigasi baru. Ikon
   pintasan (icon-grosir-192.png, icon-custom-192.png) identik dengan
   ikon lingkaran hijau/biru di kartu Beranda, ditambahkan ke
   CORE_ASSETS supaya ikut ke-cache offline. Tidak berlaku di iOS Safari
   (keterbatasan WebKit, tidak mendukung shortcut PWA). SENGAJA TIDAK
   dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup "Versi
   Baru Tersedia"). */
/* v302 -- Kunci-Edit di 6 bagian Master Data (Ekspedisi&Logistik,
   Tampilan, Rumus, Keamanan, Finance, Master Nama Pelanggan), pola sama
   spt "Daftar Produk" -- terkunci default, wajib "Mode Edit" dulu utk
   ubah. Plus kode singkat produk (HA/HS dkk) sekarang selalu huruf
   besar (index.html & Worker_Rincian_Pemesanan.js), label kartu "Qty
   Customer" -> "Total Customer", DAN cadangan otomatis render nota
   lewat server (v301, sempat lolos ketinggalan di build ini -- SUDAH
   digabung ulang manual, tidak lagi hilang). SENGAJA TIDAK dipaksa
   (bukan darurat/keamanan) -- pakai alur normal (popup "Versi Baru
   Tersedia", lihat versi 2.32.0 di Riwayat Update index.html). */
/* v300 -- opsi baru "Render Nota Lewat Server" (Master Data > Tampilan,
   nonaktif secara default): gambar Rincian Pemesanan bisa dirender via
   Browserless.io (server) alih-alih html2canvas di HP CS -- draft
   autosave ikut jadi lebih ringan (kirim data mentah, bukan gambar
   penuh). Dipasangkan dgn perubahan Worker_Rincian_Pemesanan.js
   (endpoint /send-bukti & /save-draft terima `notaData`, plus kartu
   kuota Browserless baru di Monitor Utama). SENGAJA TIDAK dipaksa
   (bukan darurat/keamanan) -- pakai alur normal (popup "Versi Baru
   Tersedia", lihat versi 2.31.0 di Riwayat Update index.html). */
/* v299 -- Master Data > kartu baru "🗂️ Topik Grup Resi": ID topik
   "Tagihan" & "Resi Aja" sekarang diatur di sini (bukan cuma env var
   Cloudflare) -- fleksibel diubah tiap kali ganti grup, tidak perlu
   sentuh kode. Dipasangkan dgn perubahan worker.js (routing pesan grup
   resi baca settings ini, plus fitur pelacakan tagihan ekspedisi belum
   dibayar via D1 -- 0 dampak ke kuota KV). SENGAJA TIDAK dipaksa (bukan
   darurat/keamanan) -- pakai alur normal (popup "Versi Baru Tersedia"). */
/* v298 -- perbaikan bug: tombol back fisik/gesture HP langsung menutup
   aplikasi saat lagi buka menu "Rekap Pesanan"/"Follow Up" (kedua
   halaman itu sebelumnya tidak pernah menambah entri riwayat browser
   saat dibuka). Sekarang keduanya ikut history.pushState/popstate,
   pola SAMA dgn navigasi Beranda<->tab yang sudah ada, jadi tombol back
   mundur satu langkah dulu ke tampilan sebelumnya. SENGAJA TIDAK dipaksa
   (bukan darurat/keamanan) -- pakai alur normal (popup "Versi Baru
   Tersedia", lihat versi 2.30.1 di Riwayat Update index.html). */
/* v297 -- tabel Rekap Pesanan (desktop) dirapikan: kolom "Hari" dihapus,
   & ditambah tombol toggle "Sembunyikan/Tampilkan Varian" utk sembunyikan
   sementara kolom-kolom varian produk (khusus tampilan desktop -- kartu
   mobile & Ekspor CSV tidak berubah). SENGAJA TIDAK dipaksa (bukan
   darurat/keamanan) -- pakai alur normal (popup "Versi Baru Tersedia",
   lihat versi 2.30.0 di Riwayat Update index.html). */
/* v296 -- index.html digabung ulang dari 2 jalur perubahan yang sempat
   berkembang terpisah: (1) kartu "Kesehatan Durable Object (Dedupe)" di
   Master Data -- status DO ORDER_LOCKS, pesan error asli, fallback ke KV,
   dari sisi user; digabung dgn (2) tampilan KARTU mobile utk Rekap
   Pesanan & Follow Up + pintu masuk "Aksi cepat" di Beranda (v295, lihat
   catatan di bawah). Murni penggabungan, tidak ada fitur yang saling
   menimpa/terhapus. SENGAJA TIDAK dipaksa (bukan darurat/keamanan) --
   pakai alur normal (popup "Perbarui Sekarang"). */
/* v295 -- menu "Rekap Pesanan" & "Follow Up" sekarang punya tampilan KARTU
   khusus layar mobile (sebelumnya cuma tabel dgn scroll horizontal spt di
   desktop, jadi kedua menu ini efektif tidak kepakai di HP karena memang
   belum ada pintu masuknya di sana). Ditambahkan juga 2 tombol baru di
   Beranda > "Aksi cepat" (khusus tampil di mobile, DISEMBUNYIKAN lagi di
   desktop lewat CSS supaya tidak dobel dgn menu yang sudah ada di
   sidebar) sebagai pintu masuk ke kedua menu ini di HP -- sebelumnya
   sama sekali tidak bisa dibuka dari mobile karena sidebar cuma muncul
   di layar ≥901px. Data yang ditampilkan di kartu SAMA PERSIS dgn tabel
   (dibaca dari fungsi render yang sama), termasuk tombol toggle Invoice
   di Rekap Pesanan & tombol "Hubungi" cepat di Follow Up. SENGAJA TIDAK
   dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang"). */
/* ---- PAKSA UPDATE (SEKALI PAKAI) ----
   Versi yang tercantum di sini akan langsung aktif sendiri begitu ter-install
   (skipWaiting otomatis) TANPA menunggu user klik "Perbarui Sekarang" di
   popup — begitu aktif, index.html otomatis reload halaman (lihat listener
   "controllerchange" di index.html). BUKAN perubahan perilaku permanen —
   versi yang TIDAK dimasukkan ke daftar ini (seperti v279 sekarang) otomatis
   pakai alur normal (popup persetujuan / auto-patch diam-diam seperti
   biasa). Kalau suatu saat butuh paksa update lagi, tambahkan versi barunya
   ke Set ini.
   PERINGATAN: user yang lagi isi form/nota bisa ke-reload tiba-tiba begitu
   halaman ini aktif (progres yang belum disimpan bisa hilang) — pakai
   fitur ini seperlunya saja, bukan kebiasaan tiap deploy.
   v294 -- fitur "Kirim Bukti Nota ke grup Telegram": daftar sugesti nama
   customer (riwayat dari server) sekarang muncul begitu ketik 1 huruf
   saja (SEBELUMNYA baru muncul mulai 3 huruf). Perilaku lain tidak
   berubah (tetap cocokkan ke riwayat nama, tetap buang tag "NEW" di
   akhir nama, tetap maksimal 6 hasil ditampilkan). SENGAJA TIDAK
   dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang").
   v293 -- menu Rekap Pesanan sekarang punya filter "Ekspedisi" (dropdown
   baru, pola sama dgn filter CS/Status/Hari yang sudah ada) -- pilih 1
   nama ekspedisi, tabel otomatis ikut tersaring. Saat filter ini aktif,
   muncul kartu ringkasan baru: Qty Customer (jumlah nama unik), Total
   KG, & Total Ongkir dari pesanan yang sedang tampil. Worker_Rincian_
   Pemesanan.js juga ikut diperbarui: tiap baris Rekap Pesanan sekarang
   ikut kirim nilai Ongkir (Rp) hasil estimasi (ongkirTotal > ongkirManual
   > ratePerKg x berat) -- TIDAK menambah kuota baca/tulis KV sama sekali
   (angka ini dihitung dari data pesanan yang memang sudah kebaca, bukan
   query terpisah). Kolom Ongkir ikut ditambahkan di ekspor CSV. Pesanan
   lama (sebelum update ini) belum punya data Ongkir tersimpan, jadi
   dihitung 0 -- ditandai di kartu ringkasan, bukan bug. SENGAJA TIDAK
   dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang").
   v286 -- Master Data Customer: tombol "🗑️ Hapus" nama customer sekarang
   BENERAN BERFUNGSI (sebelumnya endpoint /customer-names/delete belum
   ada di worker, jadi tombol ini gagal/error). Sekarang hapus 1 nama di
   sini JUGA menghapus PERMANEN riwayat pesanan Lunas customer itu di
   menu Follow Up (pola repeat-order/grafik riwayat) -- supaya customer
   yang dihapus dari Master Data langsung hilang juga dari Follow Up,
   sesuai permintaan user. Rincian Pemesanan/Rekap Pesanan yang sudah
   terkirim TIDAK ikut berubah/terhapus -- yang dihapus cuma catatan
   Follow Up-nya. Popup konfirmasi hapus juga diperjelas supaya user
   sadar ini tindakan permanen sebelum klik. SENGAJA TIDAK dipaksa
   (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang").
   v285 -- 2 perubahan: (1) menu Follow Up -- muat otomatis begitu kartu
   ini dibuka DIHAPUS TOTAL atas permintaan user; sekarang tabel/statistik
   tetap kosong (ada pesan "Data belum dimuat") sampai user sendiri klik
   tombol "🔄 Muat ulang" -- tidak ada lagi panggilan ke server hanya
   karena membuka halaman Follow Up; (2) popup "Grafik Riwayat" (Follow
   Up) -- warna ketiga mode grafik (Qty per Order / Jarak Antar Order /
   Kumulatif Qty) diseragamkan jadi nuansa hijau (sebelumnya campur biru/
   cokelat/hijau tua), dan label angka di atas batang/garis dibuat lebih
   jelas terbaca (kotak putih di baliknya lebih pekat + garis tepi tipis).
   SENGAJA TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal
   (popup "Perbarui Sekarang").
   v284 -- 3 perubahan: (1) auto-refresh diam-diam (interval 30 detik +
   refresh saat tab dibuka lagi) di menu Follow Up DIHAPUS TOTAL atas
   permintaan user -- data sekarang cuma dimuat saat kartu dibuka pertama
   kali atau saat user sendiri klik tombol "🔄 Muat ulang"; (2) menu Rekap
   Pesanan sekarang punya batas sesi 2 jam -- kalau halaman dibiarkan
   terbuka terus-menerus lebih dari 2 jam, auto-refresh otomatis berhenti
   & muncul popup custom (bukan alert/confirm bawaan browser) minta user
   klik "🔄 Muat Ulang Sekarang" utk lanjut (hitungan 2 jam mulai dari 0
   lagi) atau "Nanti" utk nutup popup tanpa refresh; (3) khusus versi
   mobile, kartu "Rincian Pemesanan" (Penjualan & Custom) sekarang
   menampilkan bar ringkas "Total Qty" & "Total Berat" di atas daftar
   produk -- muncul di Mode Tabel (atas daftar kartu) maupun Mode Kasir
   (atas grid produk), angkanya murni salinan dari total yang sudah
   dihitung calc() (sumber sama dgn kartu Ringkasan Pesanan desktop),
   tidak tampil di desktop lebar (≥901px) supaya tidak dobel dengan kartu
   Ringkasan Pesanan yang sudah ada di sana. SENGAJA TIDAK dipaksa (bukan
   darurat/keamanan) -- pakai alur normal (popup "Perbarui Sekarang").
   v279 -- 3 perbaikan: (1) bug body.classList "showing-rekap" &
   "showing-followup" bisa nyangkut AKTIF BERBARENGAN kalau pindah dari
   Follow Up ke Rekap Pesanan (atau sebaliknya) tanpa lewat Beranda dulu --
   sekarang openRekapPesanan()/openFollowUp() saling melepas class
   halaman lain sebelum mengaktifkan class-nya sendiri, jadi Follow Up
   tidak lagi macet tidak bisa dibuka lagi setelah buka Rekap Pesanan;
   (2) kolom "Customer" di tabel Follow Up sekarang sticky (dikunci) di
   sisi kiri waktu tabel digeser kanan/kiri, pola sama dgn kolom Customer
   di RepeatOrder_Calculator.html -- kolom kanan (Status, Qty Rata², dst)
   sekarang bisa diakses tanpa kehilangan konteks nama customer-nya;
   (3) judul kolom "Aksi" di tabel Rekap Pesanan diganti jadi "Invoice"
   (isinya tetap tombol toggle Sudah/Belum di Invoice, tidak berubah).
   SENGAJA TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal
   (popup "Perbarui Sekarang").
   v278 -- menu Follow Up dilengkapi supaya fiturnya identik dgn
   RepeatOrder_Calculator.html: popup detail customer sekarang ada Bagian
   A/B/C (parameter, prediksi 8 order berikutnya, prediksi stok bulan ini),
   tombol "Grafik Riwayat" (chart qty/gap/kumulatif), dan kotak ringkasan
   ke-5 "Est. Qty Stok Bulan Ini". SENGAJA TIDAK dipaksa (bukan
   darurat/keamanan) -- pakai alur normal (popup "Perbarui Sekarang").
   v277 -- perbaikan bug popup Follow Up ("Segera Perlu Dihubungi" & detail
   customer) nyangkut tetap tampil / tidak konsisten ke-hidden -- overlay-nya
   punya atribut "hidden" BARENGAN inline style="display:flex", yang bikin
   [hidden]{display:none} bawaan browser kalah spesifisitas lawan inline
   style. Ditambal dgn override CSS eksplisit (pola sama dgn
   .calc-overlay[hidden]/.md-overlay[hidden] yg sudah ada). SENGAJA TIDAK
   dipaksa (bukan darurat/keamanan, cuma fitur baru yg belum lama dipakai
   siapa pun) -- pakai alur normal (popup "Perbarui Sekarang") supaya user
   yang lagi isi form tidak tiba-tiba ke-reload dan kehilangan progres.
   v283 -- kartu Rekap Pesanan sekarang dapat fitur SAMA PERSIS dgn Follow
   Up (v280-v282): auto-refresh diam-diam tiap 30 detik selama kartu
   terbuka (berhenti begitu keluar/tab disembunyikan), anti-kedip (tabel
   TIDAK disentuh kalau data server sama persis dgn yg tampil), info
   "diperbarui X menit yang lalu" di sebelah tombol "🔄 Muat ulang" (hijau
   = normal, merah = update terakhir gagal). Worker (Worker_Rincian_
   Pemesanan.js) juga ikut diperbarui: cache 90 detik Rekap Pesanan
   sekarang dibuang otomatis begitu ada pesanan baru/edit/toggle invoice
   (bukan cuma nunggu TTL habis) -- SAMA SEKALI TIDAK menambah kuota tulis
   KV (Cache API beda layanan total dari KV). SENGAJA TIDAK dipaksa (bukan
   darurat/keamanan) -- pakai alur normal (popup "Perbarui Sekarang").
   v282 -- info "diperbarui X menit yang lalu" di kartu Follow Up
   dipindah ke sebelah tombol "🔄 Muat ulang" (sebelumnya baris terpisah di
   bawah kotak ringkasan). Warnanya juga diganti dari abu-abu (ambigu,
   tidak jelas lagi memuat/berhasil/gagal) jadi HIJAU = status normal
   (termasuk saat "Memuat data…"), MERAH = update terakhir gagal (kalau
   auto-refresh diam-diam yang gagal, teks lama tetap ditampilkan tapi
   warnanya ikut jadi merah sbg penanda "belum tentu data terbaru").
   SENGAJA TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal
   (popup "Perbarui Sekarang").
   v281 -- teks status kartu Follow Up sekarang tampil "diperbarui X menit
   yang lalu" (ikut jalan sendiri tiap 15 detik walau tidak ada
   auto-refresh baru) menggantikan jam digital "diperbarui 14.32" --
   lebih gampang dibaca sekilas begitu HP dibiarkan lama. Auto-refresh
   sendiri masih 30 detik seperti v280, tidak berubah. SENGAJA TIDAK
   dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang").
   v280 -- tambah auto-refresh diam-diam di kartu Follow Up (tiap 30
   detik selama kartu itu terbuka & tab aktif). Anti-kedip: data baru dari
   server dibandingkan dgn yang sudah tampil -- kalau PERSIS SAMA, tabel
   sama sekali tidak disentuh (0 elemen DOM diubah), cuma jam "diperbarui
   pukul .." di teks status yg jalan. Kalau memang ada perubahan data,
   baru tabel di-render ulang, dan posisi scroll (geser tabel ke
   kanan/kiri + scroll halaman) disimpan lalu dikembalikan supaya
   layar tidak "loncat". Auto-refresh otomatis berhenti begitu keluar dari
   kartu Follow Up (tombol Kembali) atau saat tab disembunyikan, dan
   langsung cek sekali lagi begitu tab dibuka lagi. SENGAJA TIDAK dipaksa
   (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang").
   v287 -- kartu "Peringatan Bukti Transfer Belum Ada" (Master Data ->
   Tampilan) sekarang punya pengaturan "Hari Aktif" -- 7 checkbox
   Senin..Minggu yang bisa diisi manual, menentukan hari apa saja
   peringatan ini boleh terkirim (default semua hari kalau belum pernah
   diatur, migrasi mundur aman). Hari yang tidak dicentang bukan berarti
   pesanan yang lewat 7 hari di hari itu hilang -- pesannya cuma menunggu
   sampai hari aktif berikutnya baru terkirim (worker sudah disesuaikan).
   SENGAJA TIDAK dipaksa (bukan darurat/keamanan) -- pakai alur normal
   (popup "Perbarui Sekarang").
   v288 -- kartu ringkasan di menu Follow Up (Total Customer/Jatuh Tempo/
   Follow Up Minggu Ini/Belum Cukup Data/Est. Qty Stok Bulan Ini) sekarang
   BISA DIKLIK untuk filter cepat tabel di bawahnya, kartu yang aktif
   ditandai (border+latar hijau) plus chip "Filter aktif: … / ✕ Hapus
   filter". Tambah juga kartu baru "🟠 Follow Up Hari Ini" (sisa 0 hari) di
   sebelah kiri kartu "🟡 Follow Up Minggu Ini". SENGAJA TIDAK dipaksa
   (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang").
   v289 -- kartu "Peringatan Bukti Transfer Belum Ada" (Master Data ->
   Tampilan) sekarang punya input angka "Kirim setelah pesanan lewat .. hari"
   -- sebelumnya ambang batasnya selalu tetap 7 hari (hardcode), sekarang
   bisa diganti manual (mis. 3 hari, 2 hari) lewat Master Data, dibaca
   Worker_Rincian_Pemesanan.js (checkAllOrderReminders). Default tetap 7
   hari kalau belum pernah diatur -- migrasi mundur aman. SENGAJA TIDAK
   dipaksa (bukan darurat/keamanan) -- pakai alur normal (popup "Perbarui
   Sekarang").
   v290 -- bot Telegram sekarang paham balasan "sudah" di DM Petugas
   Logistik utk konfirmasi manual resi sudah dikirim (menjawab peringatan
   "pesanan sudah LUNAS 2+ hari, belum ada resi tercatat") -- lihat
   handleDmLogistikPengingatSudah di Worker_Rincian_Pemesanan.js. Murni
   perubahan sisi Worker + teks changelog, tidak ada perubahan tampilan
   index.html lain. SENGAJA TIDAK dipaksa (bukan darurat/keamanan) --
   pakai alur normal (popup "Perbarui Sekarang").
   v276 lama sudah dikeluarkan dari Set ini (update itu sudah tersebar
   duluan).
   v310 -- DIPAKSA (skipWaiting otomatis, TANPA popup "Perbarui
   Sekarang") -- perbaikan bug popup "Sinkronkan Nama Customer" yang
   nyangkut tampil terus-menerus di Beranda sejak app dibuka (lihat
   catatan lengkap di komentar v310 di atas CACHE_VERSION). Dipaksa krn
   Beranda jadi SAMA SEKALI tidak bisa dipakai selama bug ini aktif,
   termasuk kemungkinan menutupi popup "Perbarui Sekarang" itu sendiri
   -- menunggu user klik update normal tidak bisa diandalkan di sini. ---- */
const FORCE_ACTIVATE_VERSIONS = new Set(["v310", "v445", "v470"]); // v470: Master Data nyangkut menutupi layar di HP (sama seperti kasus v310) // v445: perbaikan siklus dialog update -- lihat catatan v445
// File same-origin yang wajib ada supaya app bisa dibuka offline.
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192x192.png",
  "./icon-512x512.png",
  "./icon-192x192-maskable.png",
  "./icon-512x512-maskable.png",
  "./icon-180x180.png",
  "./icon-32x32.png",
  "./habit-logo.png",
  "./habit-hero.png",
  "./icon-grosir-192.png",
  "./icon-custom-192.png",
  "./icon-telegram-192.png"
];
/* ---------- INSTALL: simpan app-shell ke cache ---------- */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // cache.add(url) biasa TUNDUK ke HTTP cache browser, jadi bisa diam-diam menyimpan versi LAMA ke cache baru walau
      // CACHE_NAME sudah berubah. Pakai Request {cache:"reload"} supaya SELALU ambil langsung dari server.
      // index.html WAJIB berhasil (kalau gagal, install dibatalkan & dicoba lagi di pengecekan berikutnya -- lebih baik
      // tetap di worker lama daripada mengaktifkan worker baru yang cache-nya kosong).
      await cache.add(new Request("./index.html", { cache: "reload" }));
      // sisanya "best effort": 1 file hilang tidak boleh membatalkan instalasi.
      await Promise.all(
        CORE_ASSETS.filter((url) => url !== "./index.html").map((url) =>
          cache.add(new Request(url, { cache: "reload" })).catch((err) => {
            console.log("SW: gagal cache", url, err);
          })
        )
      );
    }).then(() => {
      // Hanya versi yang didaftarkan di FORCE_ACTIVATE_VERSIONS yang langsung skipWaiting sendiri.
      if (FORCE_ACTIVATE_VERSIONS.has(CACHE_VERSION)) self.skipWaiting();
    })
  );
  // Selain itu: worker baru MENUNGGU ("waiting") sampai halaman mengirim SKIP_WAITING (klik "Perbarui Sekarang").
});

/* ---------- MESSAGE ---------- */
self.addEventListener("message", (event) => {
  const d = event.data;
  if (!d) return;
  if (d.type === "SKIP_WAITING") {
    self.skipWaiting();
  } else if (d.type === "SEGARKAN_HALAMAN") {
    // v582 -- dipanggil app sebelum memuat ulang untuk pembaruan: ambil halaman terbaru dari server ke simpanan, lalu balas.
    const port = event.ports && event.ports[0];
    event.waitUntil(
      segarkanDokumen(typeof d.path === "string" ? d.path : null)
        .catch(() => {})
        .then(() => { try { if (port) port.postMessage({ ok: true }); } catch (e) {} })
    );
  } else if (d.type === "GET_VERSION" && event.source && event.source.postMessage) {
    event.source.postMessage({ type: "VERSION", version: CACHE_VERSION });
  }
});

/* ---------- ACTIVATE: bersihkan cache versi lama ---------- */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => (key.startsWith("nota-halawa-") || key.startsWith("habit-")) && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      // clients.claim() digabung ke rantai waitUntil yang sama supaya activate dijamin selesai (termasuk claim-nya).
      .then(() => self.clients.claim())
  );
});

/* ---------- FETCH ----------
   - Halaman (HTML / navigasi): JARINGAN-DULU. Selalu minta ke server (melewati cache HTTP) supaya setelah update yang
     tampil adalah versi terbaru; cache hanya cadangan saat offline / server tak terjangkau.
   - Berkas lain satu domain (ikon, gambar, manifest): cache-dulu + perbarui di belakang layar.
   - Lintas domain (font, cdnjs, Worker API): dibiarkan langsung ke jaringan. */
function adalahDokumen(req, url) {
  return req.mode === "navigate" || req.destination === "document" || url.pathname.endsWith("/") || /\.html?$/i.test(url.pathname);
}

async function dokumenJaringanDulu(event) {
  const req = event.request;
  const cache = await caches.open(CACHE_NAME);
  const cadangan = () =>
    cache.match(req, { ignoreSearch: true })
      .then((r) => r || cache.match("./index.html"))
      .then((r) => r || cache.match("./"));
  try {
    let res;
    try {
      // no-cache = tanya server dulu (If-None-Match), jangan percaya cache HTTP. Request(req, init) mempertahankan redirect "manual"
      // milik navigasi, jadi aman dikembalikan ke browser.
      res = await fetch(new Request(req, { cache: "no-cache" }));
    } catch (e) {
      res = await fetch(req);
    }
    if (res && res.status === 200 && res.type === "basic") {
      const salinan = res.clone();
      event.waitUntil(cache.put(req, salinan).catch(() => {}));
    }
    if (res && (res.ok || res.type === "opaqueredirect")) return res;
    const lama = await cadangan();   // server error (5xx/404) -> lebih baik halaman lama daripada halaman galat
    return lama || res;
  } catch (e) {
    const lama = await cadangan();
    return lama || new Response("Sedang offline dan halaman belum tersimpan. Sambungkan internet lalu muat ulang.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
}

/* v582 -- HALAMAN (HTML): SIMPANAN-DULU + PERBARUI DI BELAKANG LAYAR (stale-while-revalidate).
   Dulu halaman ±1,9 MB selalu diunduh ulang dari server setiap kali app dibuka (jaringan-dulu) -> pembukaan lambat,
   terutama di HP. Sekarang halaman yang tersimpan di perangkat langsung ditampilkan, lalu versi terbaru diambil di
   belakang layar dan disimpan untuk pembukaan berikutnya. Pembaruan besar tetap lewat sw.js baru (CACHE_VERSION naik)
   -> popup "Versi Baru Tersedia" seperti biasa; tombol "Perbarui Sekarang" meminta SEGARKAN_HALAMAN dulu sebelum
   memuat ulang. Belum ada simpanan (kunjungan pertama / cache dibersihkan) -> cara lama (jaringan-dulu). */
function kunciDokumen(path) {
  return new Request(self.location.origin + (path || "/"));
}
async function ambilDokumenSegar(req) {
  let res;
  try {
    res = await fetch(new Request(req, { cache: "no-cache" }));
  } catch (e) {
    res = await fetch(req);
  }
  return res;
}
async function segarkanDokumen(path) {
  const cache = await caches.open(CACHE_NAME);
  const target = path ? kunciDokumen(path) : new Request("./index.html");
  const res = await fetch(new Request(target.url, { cache: "no-cache", credentials: "same-origin" }));
  if (res && res.status === 200 && res.type === "basic" && !res.redirected) await cache.put(target, res.clone());
  return res;
}
async function dokumenSimpananDulu(event) {
  const req = event.request;
  const url = new URL(req.url);
  const cache = await caches.open(CACHE_NAME);
  const kunci = kunciDokumen(url.pathname);   // tanpa ?query supaya tidak menumpuk satu entri per parameter
  const simpanan =
    (await cache.match(kunci)) ||
    (await cache.match(req, { ignoreSearch: true })) ||
    (url.pathname.endsWith("/") || /\/index\.html$/i.test(url.pathname) ? (await cache.match("./index.html")) || (await cache.match("./")) : null);
  // belum ada simpanan, atau simpanan hasil pengalihan (redirect; tidak boleh dipakai untuk navigasi) -> cara lama
  if (!simpanan || simpanan.redirected) return dokumenJaringanDulu(event);
  event.waitUntil(
    ambilDokumenSegar(req)
      .then((res) => (res && res.status === 200 && res.type === "basic" && !res.redirected) ? cache.put(kunci, res) : null)
      .catch(() => {})
  );
  return simpanan;
}

async function berkasCacheDulu(event) {
  const req = event.request;
  const cache = await caches.open(CACHE_NAME);   // HANYA cache versi ini (tidak bercampur dengan versi lain)
  const cached = await cache.match(req);
  const jaringan = fetch(req)
    .then((res) => {
      if (res && res.status === 200 && res.type === "basic") cache.put(req, res.clone());
      return res;
    })
    .catch(() => null);
  if (cached) {
    event.waitUntil(jaringan);   // perbarui di belakang layar, dijaga supaya tidak terpotong
    return cached;
  }
  return (await jaringan) || new Response("", { status: 503, statusText: "Offline" });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;            // lintas domain: biarkan browser
  if (url.searchParams.has("_swbypass")) return;              // pengecekan versi dari index.html: selalu langsung ke jaringan
  if (req.headers.has("range")) return;                       // audio/video berbagian: jangan disentuh
  event.respondWith(adalahDokumen(req, url) ? dokumenSimpananDulu(event) : berkasCacheDulu(event)); // v582 -- halaman: simpanan-dulu
});
