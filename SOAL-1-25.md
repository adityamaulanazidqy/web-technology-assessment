# Soal 1–25 — Web Technologies
## Paket Seleksi dan Latihan Siswa SMK TI

Seluruh soal dikerjakan sebagai aplikasi frontend menggunakan **HTML5, CSS3, dan JavaScript**. Entry point aplikasi adalah `index.html`; CSS dan JavaScript boleh dipisahkan ke file pendukung.

## Aturan Umum
1. Tidak menggunakan PHP, Laravel, Node.js, Express.js, backend, database, maupun REST API.
2. Data latihan dibuat di browser menggunakan HTML dan JavaScript; tidak perlu API eksternal.
3. Gunakan HTML semantik, CSS responsif, penamaan variabel yang jelas, indentasi rapi, dan komentar seperlunya.
4. Uji aplikasi pada Google Chrome dan Mozilla Firefox.
5. Ikuti ukuran, warna, jumlah elemen, dan perilaku yang diminta pada setiap soal.

## Dasar Penyusunan
Materi acuan Web Technologies Jawa Timur 2025: Mouse Style, Canvas Hover, Bar Chart, dan Client Side Shooter Game. Materi pendukung kisi-kisi Jawa Timur 2023: Messenger mockup, Loading Animation, Digital Timer, Canvas Animation, Transition, dan Virus Slayer. Materi PHP, Laravel, REST API, dan backend dikeluarkan sesuai arahan pembina. Dokumen ini adalah paket latihan, bukan soal resmi panitia.

---

# Bagian A — HTML, CSS, dan Antarmuka Pengguna

## Soal 1 — Messenger: Daftar Percakapan
**Tujuan:** Melatih layout HTML dan CSS.

Buat halaman daftar percakapan messenger dengan ukuran 360 × 640 piksel.

**Ketentuan:**
1. Buat header aplikasi.
2. Tampilkan minimal lima item percakapan.
3. Setiap item memuat avatar, nama lengkap, dan preview pesan terakhir.
4. Bedakan pesan belum dibaca dan sudah dibaca.
5. Gunakan Flexbox atau CSS Grid.
6. Pastikan teks panjang tidak merusak layout.

**Kriteria hasil:** Ukuran sesuai; avatar, nama, dan preview tersedia; susunan rapi; teks panjang tetap tertata.

## Soal 2 — Messenger: Ruang Percakapan
**Tujuan:** Melatih penyusunan komponen chat.

Buat tampilan chat antara pengguna dan satu kontak.

**Ketentuan:**
1. Header memuat avatar, nama lengkap, dan menu tiga titik.
2. Tampilkan minimal delapan pesan.
3. Bedakan pesan masuk dan keluar melalui posisi dan gaya visual.
4. Sediakan input teks dan tombol Send di bagian bawah.
5. Area pesan dapat di-scroll.
6. Pertahankan ukuran 360 × 640 piksel.

**Kriteria hasil:** Header, pesan, input, dan tombol tersedia; pesan masuk/keluar mudah dibedakan; input tetap di bawah; area pesan dapat digulir.

## Soal 3 — Messenger: Interaksi Kirim Pesan
**Tujuan:** Melatih DOM dan event handling.

Tambahkan fungsi pengiriman pesan pada halaman chat.

**Ketentuan:**
1. Pesan dikirim melalui tombol Send atau tombol Enter.
2. Pesan kosong atau hanya spasi ditolak.
3. Setelah dikirim, input dikosongkan.
4. Pesan terbaru terlihat otomatis.
5. Tampilkan input sebagai teks, bukan mengeksekusinya sebagai HTML.

**Kriteria hasil:** Tombol dan Enter berfungsi; pesan kosong ditolak; pesan baru muncul; input dibersihkan.

## Soal 4 — CSS Loading Animation
**Tujuan:** Melatih CSS animation dan keyframes.

Buat animasi loading berulang tanpa JavaScript.

**Ketentuan:**
1. Loader berada di tengah halaman.
2. Animasi berjalan terus-menerus menggunakan `@keyframes`.
3. Gunakan warna `#19A68C`, `#F63D3A`, `#FDA543`, dan `#193B48`.
4. Animasi berjalan otomatis saat halaman dibuka.
5. Perhatikan `prefers-reduced-motion`.

**Kriteria hasil:** Empat warna digunakan; animasi loop; tidak memerlukan JavaScript; tampilan tetap baik pada layar kecil.

## Soal 5 — Digital Timer
**Tujuan:** Melatih interval dan pengelolaan waktu dengan JavaScript.

Buat timer berformat tiga digit detik dan centiseconds, misalnya `003:25`. Nilai maksimum `999:59`.

**Ketentuan:**
1. Sediakan tombol Start Timer, Stop Timer, dan Reset Timer.
2. Start menjalankan timer.
3. Stop menghentikan timer dan mempertahankan nilai.
4. Reset menghentikan timer dan mengembalikan nilai ke nol.
5. Cegah interval ganda.
6. Timer tidak boleh melewati `999:59`.

**Kriteria hasil:** Format benar; semua tombol berfungsi; tidak ada interval ganda; timer berhenti pada nilai maksimum.

## Soal 6 — Canvas Animation: Gerak Horizontal
**Tujuan:** Melatih Canvas API dan `requestAnimationFrame()`.

Buat lingkaran pada canvas berukuran 400 × 320 piksel. Lingkaran bergerak dari kiri ke kanan secara berulang.

**Ketentuan:**
1. Buat canvas internal 400 × 320 piksel.
2. Gambar lingkaran menggunakan Canvas 2D API.
3. Gerakkan dari kiri ke kanan; setelah mencapai sisi kanan, kembalikan ke kiri.
4. Gunakan `requestAnimationFrame()`.
5. Pastikan lingkaran tidak keluar dari canvas.
6. Pisahkan fungsi update posisi dan fungsi gambar.

**Kriteria hasil:** Gerak kontinu dan berulang; objek tidak terpotong; tidak ada loop animasi ganda.

## Soal 7 — Image Card Transition
**Tujuan:** Melatih CSS background positioning, grid, dan transition.

Bagi satu gambar menjadi 15 kartu. Saat tombol ditekan, kartu menghilang dengan animasi.

**Ketentuan:**
1. Gunakan satu gambar sumber.
2. Bagi menjadi lima kolom dan tiga baris (X = 5, Y = 3).
3. Setiap kartu menampilkan potongan gambar sesuai posisi aslinya.
4. Susun potongan agar tampak sebagai satu gambar utuh.
5. Buat tombol untuk menjalankan animasi menghilang.
6. Sediakan tombol untuk menampilkan kembali kartu.

**Kriteria hasil:** Terdapat 15 potongan; gambar tersusun benar; animasi berjalan; tombol reset berfungsi.

## Soal 8 — Responsive Layout dan Semantic HTML
**Tujuan:** Melatih HTML5 semantik dan responsive CSS.

Buat halaman profil peserta berisi identitas, kemampuan, proyek, dan kontak.

**Ketentuan:**
1. Gunakan elemen seperti `header`, `nav`, `main`, `section`, `article`, dan `footer` sesuai kebutuhan.
2. Buat navigasi ke setiap bagian.
3. Gunakan Flexbox atau CSS Grid.
4. Buat tampilan desktop dan mobile dengan media query.
5. Susun heading secara hierarkis.
6. Tambahkan teks alternatif pada gambar dan pastikan kontras mudah dibaca.

**Kriteria hasil:** HTML semantik; navigasi berfungsi; layout responsif; gambar memiliki alt.

## Soal 9 — Form Pendaftaran Peserta
**Tujuan:** Melatih form HTML dan validasi JavaScript.

Buat form berisi nama lengkap, email, nomor telepon, asal sekolah, tanggal lahir, dan bidang minat.

**Ketentuan:**
1. Gunakan jenis input HTML yang sesuai.
2. Setiap input memiliki label.
3. Tandai kolom wajib.
4. Validasi email dan nomor telepon menggunakan JavaScript.
5. Tampilkan pesan kesalahan di dekat kolom.
6. Jika valid, tampilkan ringkasan data di halaman.
7. Jangan mengirim data ke server.

**Kriteria hasil:** Label tersedia; validasi berjalan; pesan jelas; ringkasan muncul setelah valid.

## Soal 10 — HTML Multimedia Gallery
**Tujuan:** Melatih elemen multimedia HTML.

Buat galeri bertema teknologi.

**Ketentuan:**
1. Tampilkan minimal enam gambar dalam grid.
2. Setiap gambar memiliki alt.
3. Sediakan satu audio dan satu video dengan kontrol pemutar.
4. Buat layout responsif.
5. Gunakan media lokal atau aset bebas pakai.
6. Tampilkan keterangan media.

**Kriteria hasil:** Enam gambar tampil; audio/video dapat diputar; layout responsif; media memiliki keterangan.

---

# Bagian B — JavaScript, DOM, dan Visualisasi Data

## Soal 11 — Custom Mouse Pointer
**Tujuan:** Melatih event pointer dan manipulasi DOM.

Buat area demo dengan kursor khusus yang mengikuti mouse.

**Ketentuan:**
1. Sembunyikan cursor bawaan hanya di area demo.
2. Buat elemen kursor khusus menggunakan HTML dan CSS.
3. Perbarui posisinya dengan event `pointermove`.
4. Hitung posisi relatif terhadap area demo.
5. Kursor khusus tidak boleh menghalangi klik.
6. Sembunyikan kursor khusus saat pointer keluar.

**Kriteria hasil:** Kursor mengikuti pointer; cursor bawaan kembali di luar area; elemen tetap dapat diklik; koordinat akurat.

## Soal 12 — Click Ripple Animation
**Tujuan:** Melatih event click dan pembuatan elemen DOM.

Tambahkan efek ripple pada area demo.

**Ketentuan:**
1. Tangkap event klik.
2. Buat elemen ripple pada koordinat klik.
3. Gunakan CSS animation untuk membesar dan memudar.
4. Hapus elemen setelah animasi selesai.
5. Pastikan beberapa klik berurutan tidak saling mengganggu.

**Kriteria hasil:** Ripple muncul tepat di titik klik; animasi berjalan; elemen dihapus; klik berulang berfungsi.

## Soal 13 — Canvas Hover: Bola Mengikuti Mouse
**Tujuan:** Melatih koordinat pointer dan Canvas.

Buat canvas internal 400 × 400 piksel. Bola berwarna dan ber-border harus mengikuti mouse di dalam canvas.

**Ketentuan:**
1. Gambar bola menggunakan `ctx.arc()`, `fill()`, dan `stroke()`.
2. Gunakan event `pointermove`.
3. Hitung posisi relatif dengan `getBoundingClientRect()`.
4. Sesuaikan skala koordinat jika ukuran CSS berubah.
5. Jaga bola agar tidak keluar dari canvas.
6. Bersihkan dan gambar ulang setiap posisi berubah.

**Kriteria hasil:** Bola memiliki fill dan border; mengikuti pointer; tidak keluar batas; koordinat tetap benar ketika ukuran tampilan berubah.

## Soal 14 — Dynamic Bar Chart
**Tujuan:** Melatih array, angka acak, dan visualisasi data.

Buat grafik batang dari dataset acak berisi 5–15 item. Setiap item memiliki properti `name` dan `value`.

**Ketentuan:**
1. Hasilkan 5–15 item secara acak.
2. Gunakan seluruh data.
3. Berikan warna acak pada setiap batang.
4. Label sumbu X memakai properti `name`.
5. Sumbu Y memiliki minimal lima tick.
6. Semua tick Y harus integer tanpa desimal.
7. Hitung skala Y berdasarkan dataset.
8. Sediakan tombol Generate Data dan Reset.

**Kriteria hasil:** Jumlah batang sesuai data; semua data digunakan; label X benar; minimal lima tick integer; grafik berubah ketika data baru dibuat.

## Soal 15 — Data Table dan Search Filter
**Tujuan:** Melatih manipulasi array dan DOM.

Buat tabel peserta dengan nama, asal sekolah, dan nilai. Data disimpan dalam array JavaScript.

**Ketentuan:**
1. Buat minimal sepuluh data peserta.
2. Tampilkan data dalam tabel HTML.
3. Sediakan pencarian berdasarkan nama.
4. Pencarian berjalan saat pengguna mengetik.
5. Sediakan filter asal sekolah.
6. Tampilkan jumlah data yang terlihat.
7. Tampilkan pesan jika tidak ada hasil.

**Kriteria hasil:** Data berasal dari array; pencarian dan filter berfungsi; jumlah hasil diperbarui; kondisi kosong ditangani.

---

# Bagian C — Game Development: Virus Slayer

## Soal 16 — Virus Slayer: Desain dan Layout
**Tujuan:** Melatih desain game menggunakan HTML dan CSS.

Buat desain awal game Virus Slayer untuk layar tablet 960 × 600 piksel. Pada layar lebih besar, game harus berada di tengah secara horizontal dan vertikal.

**Ketentuan:**
1. Buat tiga aset PNG: layar instruksi, layar permainan, dan ikon game.
2. Layar instruksi memuat ikon, petunjuk, input username, dan tombol Play.
3. Layar permainan memuat judul, empat lane, tombol vaksin di bawah, danger area, border, total waktu, skor, timer, nama pemain, dan virus bergerak.
4. Buat layout dengan HTML dan CSS.
5. Gunakan HTML5/CSS3 valid dan perhatikan aksesibilitas serta ARIA.
6. Tampilkan ikon sebagai favicon.

**Kriteria hasil:** Tiga aset tersedia; semua elemen utama ada; area game terpusat; layout sesuai resolusi.

## Soal 17 — Virus Slayer: Start Game dan Countdown
**Tujuan:** Melatih validasi input dan state permainan.

Tambahkan fungsi awal permainan.

**Ketentuan:**
1. Tampilkan instruksi di tengah setelah halaman dimuat.
2. Sediakan input username.
3. Tombol Play nonaktif jika username kosong.
4. Setelah Play ditekan, tampilkan countdown tiga detik.
5. Mulai game setelah countdown selesai.
6. Tampilkan nama pemain.
7. Jalankan countdown tiga detik sebelum permainan dilanjutkan atau dimulai ulang.

**Kriteria hasil:** Instruksi tampil; tombol mengikuti validitas username; countdown tiga detik; game baru dimulai setelah countdown.

## Soal 18 — Virus Slayer: Virus Movement dan Lane
**Tujuan:** Melatih randomisasi, timer, dan animasi DOM.

Tambahkan virus yang bergerak pada empat lane.

**Ketentuan:**
1. Tampilkan empat lane.
2. Virus muncul acak pada salah satu lane setiap satu detik.
3. Virus bergerak menuju border/danger area.
4. Atur waktu gerak agar mencapai border sesuai konfigurasi.
5. Virus yang melewati border tanpa dihancurkan dihitung sebagai fail.
6. Virus yang dihancurkan dihapus.
7. Hentikan spawn dan gerak ketika game over atau pause.

**Kriteria hasil:** Virus muncul acak di empat lane; bergerak ke danger area; virus lolos dihitung fail; virus yang dihancurkan dihapus; proses berhenti saat game tidak aktif.

## Soal 19 — Virus Slayer: Keyboard Control dan Score
**Tujuan:** Melatih event keyboard dan perhitungan skor.

Tambahkan kontrol untuk menghancurkan virus.

**Ketentuan:**
1. Gunakan D, F, J, K untuk lane dari kiri ke kanan.
2. D untuk lane pertama, F kedua, J ketiga, K keempat.
3. Skor bertambah jika tombol lane yang benar ditekan ketika virus berada di danger area.
4. Tambahkan fail jika virus melewati border tanpa dihancurkan.
5. Virus menghilang setelah dihancurkan atau melewati border.
6. Tampilkan efek cahaya di atas border pada lane yang ditekan.
7. Efek cahaya berupa gradasi vertikal transparan menuju warna solid.

**Kriteria hasil:** Pemetaan tombol benar; skor/fail akurat; efek cahaya muncul; virus tidak dihitung dua kali.

## Soal 20 — Virus Slayer: Pause, Game Over, dan Restart
**Tujuan:** Melatih state dan siklus hidup game.

Lengkapi Virus Slayer dengan pause, game over, dan restart.

**Ketentuan:**
1. Escape membuka popup pause.
2. Saat pause, timer, gerak virus, dan spawn berhenti.
3. Escape kembali atau tombol Continue melanjutkan permainan.
4. Setelah Continue, tampilkan countdown tiga detik.
5. Sediakan tombol Restart.
6. Game over terjadi ketika fail mencapai sepuluh.
7. Tampilkan username, waktu, skor, dan tombol restart.
8. Restart mengatur ulang skor, fail, timer, virus, dan state.

**Kriteria hasil:** Pause menghentikan game; resume memakai countdown; game over pada fail sepuluh; hasil akhir lengkap; restart memulai sesi baru.

---

# Bagian D — Game Development: Shooter Game

## Soal 21 — Shooter Game: Welcome Screen dan Pengaturan
**Tujuan:** Melatih UI game dan state awal.

Buat welcome screen untuk game Target Practice. Area permainan 1000 × 600 piksel dan berada di tengah layar pada viewport lebih besar.

**Ketentuan:**
1. Tampilkan welcome screen saat halaman dimuat.
2. Sediakan input nama pemain.
3. Play Game nonaktif jika username kosong.
4. Sediakan tiga level: Easy, Medium, Hard.
5. Sediakan dua tipe senjata dan tiga tipe target.
6. Panel instruksi dapat dibuka dan ditutup melalui tombol X.
7. Simpan pilihan sebelum permainan dimulai.

**Kriteria hasil:** Welcome screen tampil; validasi nama berfungsi; pilihan level/senjata/target tersedia; instruksi dapat dibuka dan ditutup.

## Soal 22 — Shooter Game: Countdown dan Target Spawn
**Tujuan:** Melatih timer, randomisasi, dan animasi target.

Tambahkan countdown, timer, dan sistem kemunculan target.

**Ketentuan:**
1. Tampilkan countdown tiga detik setelah Play.
2. Easy berdurasi 30 detik, Medium 20 detik, Hard 15 detik.
3. Tampilkan tiga target awal secara acak.
4. Tampilkan target baru setiap tiga detik.
5. Berikan animasi saat target muncul.
6. Hentikan timer dan spawn ketika game selesai atau pause.
7. Pastikan hanya ada satu timer aktif.

**Kriteria hasil:** Countdown benar; durasi sesuai level; tiga target awal muncul; target baru muncul setiap tiga detik; timer/spawn berhenti saat pause atau game over.

## Soal 23 — Shooter Game: Pointer, Shooting, dan Score
**Tujuan:** Melatih event mouse, hit detection, dan skor.

Tambahkan mekanisme menembak.

**Ketentuan:**
1. Tampilkan pointer khusus di area permainan.
2. Senjata mengikuti posisi pointer.
3. Ketika diklik, periksa apakah target terkena.
4. Target yang terkena dihilangkan.
5. Skor bertambah ketika tembakan berhasil.
6. Tembakan meleset mengurangi waktu lima detik.
7. Catat setiap tembakan pada shoot history.
8. Target yang sudah terkena tidak boleh dihitung kembali.

**Kriteria hasil:** Pointer/senjata mengikuti mouse; target hilang saat terkena; skor dan pengurangan waktu benar; riwayat tembakan tampil.

## Soal 24 — Shooter Game: Ganti Senjata dan Pause
**Tujuan:** Melatih event keyboard dan state permainan.

Lengkapi kontrol pergantian senjata dan pause.

**Ketentuan:**
1. Space mengganti senjata.
2. Perubahan senjata ditampilkan dengan animasi.
3. Escape membuka popup pause.
4. Saat pause, timer, spawn, dan gerak objek berhenti.
5. Sediakan tombol Continue dan Restart.
6. Pastikan Continue tidak membuat timer atau game loop baru.

**Kriteria hasil:** Space mengganti senjata; animasi terlihat; Escape membuka pause; aktivitas game berhenti; Continue dan Restart berfungsi.

## Soal 25 — Shooter Game: Hasil Akhir dan Penyempurnaan
**Tujuan:** Menguji penyelesaian aplikasi game frontend secara utuh.

Selesaikan Shooter Game dengan halaman hasil akhir.

**Ketentuan:**
1. Akhiri permainan ketika timer mencapai nol.
2. Tampilkan nama pemain, level, senjata, total skor, dan shoot history.
3. Sediakan tombol Play Again.
4. Play Again memulai sesi baru sesuai rancangan.
5. Bersihkan state lama sebelum sesi baru.
6. Pastikan layout tetap terpusat.
7. Uji pada Google Chrome dan Mozilla Firefox.
8. Rapikan struktur HTML, CSS, dan JavaScript.

**Kriteria hasil:** Game berakhir tepat waktu; hasil akhir lengkap; sesi baru tidak membawa state lama; tidak ada timer/target/event listener tertinggal; game berjalan di dua browser.

---

# Checklist Penilaian Umum

## HTML
- [ ] Struktur dokumen HTML5 benar.
- [ ] Elemen semantik digunakan sesuai kebutuhan.
- [ ] Setiap input memiliki label.
- [ ] Gambar memiliki atribut alt.
- [ ] Heading tersusun logis.

## CSS
- [ ] Layout menggunakan Flexbox atau CSS Grid.
- [ ] Tampilan responsif.
- [ ] Ukuran elemen sesuai instruksi.
- [ ] Animasi dan transisi berjalan.
- [ ] Kontras teks dapat dibaca.
- [ ] Tidak ada elemen penting saling menutupi.

## JavaScript
- [ ] Event listener digunakan dengan tepat.
- [ ] Manipulasi DOM berjalan.
- [ ] Validasi input berfungsi.
- [ ] Timer tidak berjalan ganda.
- [ ] Canvas menggunakan requestAnimationFrame.
- [ ] Game memiliki state yang jelas.
- [ ] Pause menghentikan aktivitas game.
- [ ] Restart membersihkan state dan timer.
- [ ] Tidak ada error yang menghalangi fitur utama.

## Kualitas Pengerjaan
- [ ] Nama file dan folder konsisten.
- [ ] Penamaan variabel dan fungsi jelas.
- [ ] Indentasi rapi dan komentar seperlunya.
- [ ] Aplikasi berjalan melalui `index.html`.
- [ ] Aplikasi diuji di Chrome dan Firefox.
- [ ] Peserta dapat menjelaskan alur program.

## Saran Urutan Pengerjaan

| Tahap | Soal | Fokus |
|---|---:|---|
| 1 | 1–3 | HTML, CSS layout, DOM, event |
| 2 | 4–7 | CSS animation, timer, Canvas, transition |
| 3 | 8–10 | Semantic HTML, responsive, form, multimedia |
| 4 | 11–15 | JavaScript, Canvas, data, visualisasi |
| 5 | 16–20 | Proyek Virus Slayer |
| 6 | 21–25 | Proyek Shooter Game |

**Target akhir:** peserta mampu membuat aplikasi frontend menggunakan satu entry point `index.html`, dengan CSS dan JavaScript sebagai file pendukung. Tidak ada kebutuhan PHP, backend, database, atau REST API pada paket soal ini.
