"use strict";

const EXAM_ID = "lks-web-technologies-jombang-2027";
const SCHEMA_VERSION = 1;
const ATTEMPT_VERSION = 3;
const STORAGE_KEY = EXAM_ID + ":attempt:v" + ATTEMPT_VERSION;
const TIME_LIMIT_MS = 60 * 60 * 1000; // berapa jam?
const POINTS_PER_QUESTION = 2;
const OPTION_LETTERS = ["A", "B", "C", "D"];

const groups = [
  "Bagian A · HTML, CSS, dan Antarmuka",
  "Bagian B · JavaScript, DOM, dan Visualisasi Data",
  "Bagian C · Virus Slayer",
  "Bagian D · Target Practice",
  "Bagian E · PHP Native",
  "Bagian F · MySQL dan SQL",
  "Bagian G · REST API dan Frontend",
  "Bagian H · Speedtest dan Client Side",
  "Bagian I · PHP Native dan MySQL",
  "Bagian J · Pendalaman REST API dan Frontend"
];

// correctOption is the zero-based index in the authored options, before shuffling.
const questions = [
  {
    id: 1, topic: "Messenger · Daftar percakapan",
    prompt: "Avatar dan kotak teks berada dalam satu baris Flexbox selebar 360 px. Nama dan pratinjau yang sangat panjang membuat kotak teks mendorong isi keluar. Perubahan mana yang menjaga ukuran avatar dan menampilkan elipsis pada teks?",
    code: ".baris { display: flex; }\n.avatar { flex: 0 0 40px; }\n.teks { flex: 1; }",
    options: [
      "Pertahankan lebar minimum alami kotak teks dan beri overflow: hidden hanya pada baris.",
      "Beri min-width: 0 pada kotak teks. Buat nama dan pratinjau sebagai blok dengan white-space: nowrap, overflow: hidden, dan text-overflow: ellipsis.",
      "Beri min-width: 100% pada kotak teks dan pertahankan avatar pada lebar 40 px.",
      "Beri flex-wrap: wrap pada baris dan text-overflow: ellipsis pada avatar."
    ],
    correctOption: 1
  },
  {
    id: 2, topic: "Messenger · Ruang percakapan",
    prompt: "Ruang chat berukuran 360 × 640 px menggunakan Grid dengan urutan header, daftar pesan, lalu kolom kirim. Aturan mana yang menjaga header dan kolom kirim tetap terlihat ketika pesan bertambah?",
    options: [
      "Gunakan tiga baris auto dan overflow-y: auto pada pembungkus chat.",
      "Gunakan tiga baris berukuran sama dan overflow-y: visible pada daftar pesan.",
      "Gunakan baris auto, minmax(0, 1fr), dan auto. Atur overflow-y: auto pada daftar pesan.",
      "Gunakan baris auto, max-content, dan auto. Atur overflow-y: auto pada kolom kirim."
    ],
    correctOption: 2
  },
  {
    id: 3, topic: "Messenger · Kirim pesan",
    prompt: "Tombol Send bertipe submit di dalam form. Siswa harus bisa mengirim dengan tombol atau Enter. Pesan yang hanya berisi spasi harus ditolak dan masukan harus tampil sebagai teks biasa. Penanganan mana yang memenuhi ketiga syarat?",
    options: [
      "Tangani submit pada form, panggil preventDefault(), tolak nilai kosong setelah trim(), lalu masukkan pesan melalui textContent.",
      "Tangani click pada tombol, cek panjang input tanpa trim(), lalu masukkan pesan melalui textContent.",
      "Tangani keydown pada input, tanggapi hanya tombol Enter, panggil trim(), lalu masukkan pesan melalui textContent.",
      "Tangani submit pada form, panggil trim(), lalu jadikan masukan sebagai atribut title tanpa menambah pesan di layar."
    ],
    correctOption: 0
  },
  {
    id: 4, topic: "CSS Loading Animation",
    prompt: "Loader empat warna harus bergerak berulang dengan CSS. Pada perangkat yang meminta gerakan dikurangi, empat warnanya tetap terlihat dalam posisi diam. Implementasi mana yang tepat?",
    options: [
      "Gunakan transition pada posisi awal dan jalankan perubahan posisi hanya dalam aturan :hover.",
      "Gunakan @keyframes dengan satu pengulangan dan animation-fill-mode: forwards untuk semua preferensi.",
      "Gunakan setInterval untuk mengubah kelas animasi dan matikan perulangan pada viewport sempit.",
      "Gunakan @keyframes dan animation-iteration-count: infinite. Dalam prefers-reduced-motion: reduce, hentikan animasi sambil mempertahankan warna."
    ],
    correctOption: 3
  },
  {
    id: 5, topic: "Digital Timer",
    prompt: "Timer menghitung selisih waktu dan menampilkan detik serta sentidetik. Batasnya 999:59. Setelah menampilkan 999:57, pembaruan berikutnya tiba 70 ms kemudian. Apa yang harus dilakukan?",
    code: "nilai maksimum = 999 detik + 59 sentidetik",
    options: [
      "Tampilkan 999:64, lalu hentikan pembaruan berikutnya.",
      "Tampilkan 999:59, hentikan interval aktif, dan pertahankan nilai sampai Reset.",
      "Tambahkan satu sentidetik menjadi 999:58 karena baru terjadi satu callback.",
      "Tampilkan 999:59 selama satu pembaruan, lalu mulai ulang dari 000:00."
    ],
    correctOption: 1
  },
  {
    id: 6, topic: "Canvas · Gerak horizontal",
    prompt: "Layar memakai canvas internal 400 × 320 px dan lingkaran berjari-jari 20 px. Lingkaran harus bergerak berulang tanpa keluar dari canvas, dengan kecepatan yang konsisten pada layar 60 Hz dan 120 Hz. Pendekatan mana yang benar?",
    options: [
      "Gunakan selisih timestamp requestAnimationFrame untuk jarak gerak. Pertahankan pusat di rentang x = 20–380 dan ulangi dari x = 20.",
      "Geser 3 px setiap frame. Pertahankan pusat di rentang x = 20–380 dan ulangi dari x = 20.",
      "Gunakan selisih timestamp untuk jarak gerak. Pertahankan pusat di rentang x = 0–400 dan ulangi dari x = 0.",
      "Geser sesuai selisih timestamp tanpa memeriksa batas, lalu gunakan clearRect() untuk mengembalikan pusat ke kiri."
    ],
    correctOption: 0
  },
  {
    id: 7, topic: "Image Card Transition",
    prompt: "Gambar dibagi menjadi lima kolom dan tiga baris. Setiap kartu memakai background-size yang ditunjukkan di bawah. Berapa background-position untuk kartu di kolom keempat dan baris kedua agar potongannya tepat?",
    code: "background-size: 500% 300%;",
    options: ["60% 33,33%", "60% 50%", "75% 33,33%", "75% 50%"],
    correctOption: 3
  },
  {
    id: 8, topic: "Profil peserta responsif",
    prompt: "Satu halaman profil memiliki navigasi ke bagian kemampuan, proyek, dan kontak. Pada desktop proyek ditampilkan dua kolom, sedangkan ponsel menampilkan satu kolom. Struktur mana yang memudahkan navigasi keyboard dan mempertahankan urutan baca?",
    options: [
      "Buat dua salinan konten dengan ID bagian yang sama, kemudian ganti salinan yang tampak pada setiap breakpoint.",
      "Gunakan elemen div yang dapat diklik sebagai navigasi, lalu urutkan ulang bagian secara visual dengan properti order.",
      "Gunakan nav berisi tautan ke ID bagian di dalam main, susun heading secara hierarkis, dan ubah jumlah kolom Grid melalui media query.",
      "Gunakan satu tabel untuk layout dan sembunyikan navigasi saat viewport berada di bawah breakpoint."
    ],
    correctOption: 2
  },
  {
    id: 9, topic: "Form pendaftaran peserta",
    prompt: "Form pendaftaran perlu memeriksa email dan telepon, menampilkan pesan di dekat kolom yang salah, lalu menampilkan ringkasan di halaman setelah semua valid. Data tetap berada di browser. Alur mana yang tepat?",
    options: [
      "Pada setiap perubahan kolom, tampilkan ringkasan tanpa memeriksa kolom lain. Validasi hanya setelah ringkasan ditutup.",
      "Jadikan seluruh kolom type=email. Gunakan satu pesan kesalahan di bagian atas untuk semua kolom.",
      "Gunakan input dan label yang sesuai. Pada submit, cegah pengiriman bawaan, validasi nilai setiap kolom terkait, dan tampilkan ringkasan hanya ketika semua lolos.",
      "Validasi kolom lewat click pada tombol, lalu biarkan aksi submit bawaan mengirim form yang valid."
    ],
    correctOption: 2
  },
  {
    id: 10, topic: "Galeri multimedia",
    prompt: "Galeri berisi enam foto teknologi, satu rekaman audio, dan satu video. Galeri harus bisa digunakan offline, dan pemutar bisa dioperasikan dengan keyboard. Pilihan mana yang menjaga informasi media tetap tersedia?",
    options: [
      "Simpan sumber media bersama halaman, beri foto alt yang bermakna, gunakan audio dan video dengan controls, dan sertakan keterangan tiap media.",
      "Gunakan URL video daring, foto dengan alt, dan audio autoplay agar tombol tidak diperlukan.",
      "Simpan sumber media bersama halaman. Jadikan semua foto sebagai background tanpa padanan teks dan putar video ketika kartu di-hover.",
      "Simpan sumber media bersama halaman, isi alt dengan nama berkas, dan ganti controls dengan div yang hanya merespons klik."
    ],
    correctOption: 0
  },
  {
    id: 11, topic: "Custom Mouse Pointer",
    prompt: "Area demo tanpa border memiliki getBoundingClientRect() dengan left = 160 dan top = 80. Saat pointermove, clientX = 286 dan clientY = 149. Posisi mana dan aturan apa yang membuat kursor khusus tetap mengikuti pointer tanpa menangkap klik tombol di bawahnya?",
    options: [
      "Posisikan pada (286, 149) dan gunakan pointer-events: none.",
      "Posisikan pada (126, 69) dan gunakan pointer-events: auto.",
      "Posisikan pada (446, 229) dan gunakan pointer-events: none.",
      "Posisikan pada (126, 69) dan gunakan pointer-events: none."
    ],
    correctOption: 3
  },
  {
    id: 12, topic: "Click Ripple Animation",
    prompt: "Siswa mengklik tiga titik dengan cepat. Ketiga ripple harus berawal dari titiknya masing-masing dan menghilang begitu animasinya selesai. Pendekatan mana yang paling tepat?",
    options: [
      "Gunakan satu elemen ripple dan pindahkan elemen itu ke posisi klik terbaru.",
      "Buat satu elemen per klik. Hitung koordinat lokal, mulai animasi CSS, lalu hapus elemen itu pada animationend miliknya.",
      "Buat satu elemen per klik, tetapi hapus seluruh ripple segera ketika klik berikutnya terjadi.",
      "Buat elemen berbeda untuk tiap klik. Pada akhir animasi pertama, hapus semua elemen ripple sekaligus."
    ],
    correctOption: 1
  },
  {
    id: 13, topic: "Canvas Hover",
    prompt: "Canvas internal 400 × 400 px tampil dengan ukuran CSS 200 × 200 px. Pointer berada pada koordinat lokal CSS (8, 195). Bola memiliki radius 20 px dan stroke selebar 4 px. Di koordinat internal mana pusat bola ditempatkan agar sedekat mungkin dengan pointer dan seluruh stroke tetap terlihat?",
    options: ["(22, 378)", "(20, 380)", "(16, 390)", "(22, 195)"],
    correctOption: 0
  },
  {
    id: 14, topic: "Dynamic Bar Chart",
    prompt: "Sumbu Y dimulai dari nol dan harus memiliki enam tick dengan jarak bulat terkecil yang tetap mencakup nilai tertinggi. Semua nilai dari dataset ditampilkan. Skala mana yang sesuai?",
    code: "[12, 19, 31, 44, 45]",
    options: [
      "0 · 8 · 16 · 24 · 32 · 40",
      "0 · 10 · 20 · 30 · 40 · 50",
      "0 · 9 · 18 · 27 · 36 · 45",
      "0 · 11,25 · 22,5 · 33,75 · 45"
    ],
    correctOption: 2
  },
  {
    id: 15, topic: "Data Table dan Search Filter",
    prompt: "Pencarian nama berisi “an” dan tidak membedakan huruf besar-kecil. Pada saat yang sama filter sekolah diatur ke SMK A. Berapa peserta yang tampil dari array berikut?",
    code: "Anisa  | SMK A\nBani   | SMK B\nRara   | SMK A\nDani   | SMK A\nDini   | SMK B",
    options: [
      "Satu, yaitu Anisa.",
      "Dua, yaitu Anisa dan Dani.",
      "Tiga, yaitu Anisa, Bani, dan Dani.",
      "Tiga, yaitu Anisa, Rara, dan Dani."
    ],
    correctOption: 1
  },
  {
    id: 16, topic: "Virus Slayer · Desain dan layout",
    prompt: "Area permainan 960 × 600 px harus tepat di tengah viewport 1280 × 800 px. Layar instruksi harus dapat digunakan lewat keyboard. Pasangan posisi sudut kiri atas dan jenis kontrol mana yang memenuhi keduanya?",
    options: [
      "Posisi (0, 0) dan elemen input username berlabel serta tombol Play.",
      "Posisi (160, 0) dan elemen input username berlabel serta tombol Play.",
      "Posisi (160, 100) dan div yang hanya menangani klik untuk menggantikan input dan tombol.",
      "Posisi (160, 100) dan elemen input username berlabel serta tombol Play."
    ],
    correctOption: 3
  },
  {
    id: 17, topic: "Virus Slayer · Start dan countdown",
    prompt: "Pengguna mengisi nama dengan spasi, lalu menggantinya dengan “Salsa”. Setelah menekan Play, pengguna mencoba menekannya lagi saat countdown. Alur state mana yang menjaga sesi tetap valid?",
    options: [
      "Nonaktifkan Play saat trim() menghasilkan nama kosong. Setelah satu klik valid, pindah ke state countdown dan mulai permainan setelah tiga detik.",
      "Aktifkan Play saat panjang input lebih dari nol. Jalankan ulang countdown setiap kali Play ditekan.",
      "Validasi nama dengan trim(), lalu mulai timer dan gerakan virus saat Play ditekan sambil menampilkan countdown.",
      "Validasi nama dengan trim() setelah countdown. Selama countdown, tetap terima klik Play untuk membuat timer cadangan."
    ],
    correctOption: 0
  },
  {
    id: 18, topic: "Virus Slayer · Gerak dan lane",
    prompt: "Virus muncul setiap 1.000 ms waktu permainan aktif. Game dijeda pada 1.750 ms, ketika virus pertama sudah bergerak. Setelah countdown Continue selesai, apa yang terjadi?",
    options: [
      "Virus pertama kembali ke titik awal dan virus berikutnya muncul 1.000 ms kemudian.",
      "Virus pertama tetap di posisi terakhir, tetapi virus berikutnya muncul ketika countdown Continue masih berjalan.",
      "Virus pertama bergerak lagi dari posisi terakhir dan satu virus baru muncul setelah 250 ms waktu aktif.",
      "Virus pertama bergerak dari posisi terakhir dan dua virus baru muncul sekaligus untuk mengganti waktu jeda."
    ],
    correctOption: 2
  },
  {
    id: 19, topic: "Virus Slayer · Keyboard dan skor",
    prompt: "Empat lane memakai D, F, J, K dari kiri ke kanan. Ada virus di zona bahaya lane ketiga, sedangkan virus lane kedua masih di atas zona bahaya. Tindakan mana yang memberikan tepat satu poin?",
    options: [
      "Tekan F dan hapus virus yang paling dekat ke garis dari lane mana pun.",
      "Tekan J sekali. Periksa virus di zona bahaya lane ketiga, tambah skor, lalu hapus virus yang terkena.",
      "Tekan J dua kali dan tambahkan poin setiap kali tombol ditekan selama efek cahaya masih terlihat.",
      "Tekan K dan pindahkan virus lane ketiga ke lane keempat sebelum menambah skor."
    ],
    correctOption: 1
  },
  {
    id: 20, topic: "Virus Slayer · Pause, Game Over, dan Restart",
    prompt: "Fail saat ini 9. Ketika permainan dijeda, sebuah virus berada tepat sebelum perbatasan. Virus itu lolos sesudah Continue dan countdown. Perilaku mana yang sesuai spesifikasi?",
    options: [
      "Hitung fail selama jeda sehingga Game Over muncul sebelum pemain menekan Continue.",
      "Lanjutkan permainan setelah fail ke-10 dan tampilkan Game Over saat mencapai 11.",
      "Saat fail mencapai 10, tampilkan hasil. Restart mempertahankan fail, tetapi membersihkan virus dan skor.",
      "Saat fail mencapai 10, tampilkan nama, waktu, dan skor. Restart membersihkan semua state sesi lalu memulai countdown baru."
    ],
    correctOption: 3
  },
  {
    id: 21, topic: "Target Practice · Pengaturan",
    prompt: "Siswa memilih Medium, senjata Nova, serta target berbentuk wajik. Nama pemain berisi spasi. Apa perilaku layar awal yang benar sebelum game dapat dimulai?",
    options: [
      "Aktifkan Play karena semua pilihan tersedia, meskipun nama hanya berisi spasi.",
      "Biarkan Play nonaktif sampai nama setelah trim() terisi. Ketika Play ditekan, simpan nama dan ketiga pilihan untuk sesi tersebut.",
      "Aktifkan Play segera. Saat countdown berakhir, abaikan pilihan sebelumnya dan baca ulang pengaturan bawaan.",
      "Mulai countdown ketika bentuk target dipilih dan isi nama pemain selama countdown berlangsung."
    ],
    correctOption: 1
  },
  {
    id: 22, topic: "Target Practice · Countdown dan target",
    prompt: "Level Medium berdurasi 20 detik. Countdown berlangsung tiga detik, lalu tiga target awal tampil dan satu target baru muncul setiap tiga detik waktu aktif. Jika pemain tidak menembak atau menjeda, apa keadaan tepat 10 detik setelah Play ditekan?",
    options: [
      "Ada 3 target dan sisa waktu 13 detik.",
      "Ada 5 target dan sisa waktu 10 detik.",
      "Ada 5 target dan sisa waktu 13 detik.",
      "Ada 6 target dan sisa waktu 10 detik."
    ],
    correctOption: 2
  },
  {
    id: 23, topic: "Target Practice · Tembakan dan skor",
    prompt: "Skor pemain 2 dan waktu tersisa 7 detik. Pemain mengenai satu target, kemudian langsung mengeklik area kosong. Abaikan selang waktu di antara kedua klik. Apa keadaan sesudahnya?",
    options: [
      "Skor 3, sisa waktu 2 detik, target yang terkena hilang, dan kedua tembakan masuk riwayat.",
      "Skor 3, sisa waktu 7 detik, dan hanya tembakan tepat yang masuk riwayat.",
      "Skor 2, sisa waktu 2 detik, dan target yang terkena masih tampil.",
      "Skor 4, sisa waktu 2 detik, dan riwayat hanya berisi satu tembakan."
    ],
    correctOption: 0
  },
  {
    id: 24, topic: "Target Practice · Ganti senjata dan pause",
    prompt: "Pemain menekan Space untuk mengganti senjata, lalu Escape untuk menjeda game dan Continue untuk kembali bermain. Bagaimana implementasi menjaga agar waktu tidak menjadi dua kali lebih cepat?",
    options: [
      "Buat interval tambahan saat Space ditekan agar setiap senjata memiliki timer sendiri.",
      "Biarkan timer dan spawn jalan saat popup terbuka. Saat Continue, mulai loop yang sama dengan waktu awal level.",
      "Matikan hanya animasi saat pause dan jalankan loop tambahan setiap kali pemain menekan Continue.",
      "Simpan perubahan senjata dan state permainan. Bekukan perhitungan saat pause, lalu lanjutkan satu loop dari sisa waktu dan jadwal spawn yang tersimpan."
    ],
    correctOption: 3
  },
  {
    id: 25, topic: "Target Practice · Hasil akhir",
    prompt: "Waktu tersisa 2 detik dan satu tembakan meleset mengurangi 5 detik. Apa yang harus dilakukan pada saat itu dan ketika pemain memilih Play Again?",
    options: [
      "Biarkan waktu menjadi −3, lalu tunggu tick berikutnya. Play Again melanjutkan riwayat lama.",
      "Tampilkan hasil sekali dan lanjutkan spawn di latar. Play Again menambah target baru tanpa menghapus target lama.",
      "Batasi waktu pada nol dan akhiri sesi sekali. Tampilkan nama, level, senjata, skor, dan riwayat. Play Again memulai countdown dengan state bersih.",
      "Batasi waktu pada nol, tutup arena tanpa menampilkan hasil, lalu mulai ulang otomatis dengan skor sebelumnya."
    ],
    correctOption: 2
  },
  {
    id: 26, topic: "PHP Calendar · Tanggal di zona waktu sekolah",
    prompt: "Kalender sekolah di Jombang menggunakan WIB. Tampilan menampilkan bulan dan tahun, lalu angka tanggal yang akan disorot. Apa keluaran PHP berikut?",
    code: "$utc = new DateTimeImmutable('2027-02-28T18:30:00+00:00');\n$wib = $utc->setTimezone(new DateTimeZone('Asia/Jakarta'));\necho $wib->format('m/Y - d');",
    options: ["02/2027 - 28", "03/2027 - 01", "03/2027 - 02", "02/2027 - 01"],
    correctOption: 1
  },
  {
    id: 27, topic: "PHP Calendar · Kolom hari",
    prompt: "Kolom kalender dimulai dari Senin dan berakhir pada Minggu. Dalam PHP, format('N') memberi angka 1 untuk Senin sampai 7 untuk Minggu. Tanggal 1 Mei 2027 jatuh pada Sabtu. Berapa sel kosong sebelum angka 1 yang dihitung kode ini?",
    code: "$first = new DateTimeImmutable('2027-05-01');\necho (int) $first->format('N') - 1;",
    options: ["0 sel", "4 sel", "5 sel", "6 sel"],
    correctOption: 2
  },
  {
    id: 28, topic: "PHP Native · Parameter kalender",
    prompt: "Tombol bulan berikutnya membuka URL di bawah menggunakan tautan biasa. Ekspresi PHP mana yang membaca nilai bulan dari query string sebelum tervalidasi sebagai bilangan 1–12?",
    code: "/calendar.php?month=7&year=2027",
    options: [
      "$_GET['month'] ?? null",
      "$_POST['month'] ?? null",
      "$_SERVER['month'] ?? null",
      "$_SESSION['month'] ?? null"
    ],
    correctOption: 0
  },
  {
    id: 29, topic: "PHP Native · Validasi form",
    prompt: "Server memvalidasi form pendaftaran sebelum menyimpan. spot_id harus bilangan bulat positif dan date harus tanggal kalender yang sah dengan format YYYY-MM-DD. Pasangan mana yang lolos kedua aturan?",
    options: [
      "spot_id = 0 dan date = 2027-02-28",
      "spot_id = 4 dan date = 2027-02-30",
      "spot_id = 4 dan date = 2027-2-28",
      "spot_id = 4 dan date = 2027-02-28"
    ],
    correctOption: 3
  },
  {
    id: 30, topic: "PHP Native · Sesi pengguna",
    prompt: "Setelah login berhasil, aplikasi sudah menyimpan ID peserta di $_SESSION['participant_id']. Pada permintaan berikutnya ke dashboard, file PHP belum membuka sesi dan belum mengirim keluaran. Bagaimana membaca identitas peserta dari sesi tersebut?",
    options: [
      "Panggil session_start(), lalu baca $_GET['participant_id'].",
      "Panggil session_start(), lalu baca $_SESSION['participant_id'] jika tersedia.",
      "Panggil session_id(), lalu gunakan ID sesi sebagai ID peserta.",
      "Baca $_SESSION['participant_id'] terlebih dahulu, lalu panggil session_start() jika nilainya kosong."
    ],
    correctOption: 1
  },
  {
    id: 31, topic: "Konversi XML ke JSON",
    prompt: "Konverter PHP membaca XML berikut. Ekspresi (string) dipakai untuk mempertahankan isi elemen sebagai teks. Apa JSON yang dihasilkan?",
    code: "$xml = simplexml_load_string('<spot><name>Melati</name><capacity>15</capacity></spot>');\necho json_encode([\n  'name' => (string) $xml->name,\n  'capacity' => (string) $xml->capacity\n]);",
    options: [
      '{"name":"Melati","capacity":15}',
      '{"spot":{"name":"Melati","capacity":"15"}}',
      '{"name":["Melati"],"capacity":["15"]}',
      '{"name":"Melati","capacity":"15"}'
    ],
    correctOption: 3
  },
  {
    id: 32, topic: "PHP Native · XML yang gagal diparse",
    prompt: "Konverter menerima teks XML dan menyimpan hasil parsing dalam $xml. Saat parsing gagal, respons harus berisi pesan kesalahan yang terstruktur dan proses konversi berhenti. Pemeriksaan mana yang sesuai?",
    code: "libxml_use_internal_errors(true);\n$xml = simplexml_load_string($input);",
    options: [
      "Lanjutkan konversi selama isset($xml) bernilai true.",
      "Perlakukan setiap $xml yang bukan null sebagai dokumen yang valid.",
      "Jika $xml === false, kirim pesan kesalahan JSON dan hentikan pemrosesan.",
      "Jika hasil json_encode($xml) adalah string kosong, kembalikan XML asli sebagai JSON."
    ],
    correctOption: 2
  },
  {
    id: 33, topic: "PHP Native · Respons JSON",
    prompt: "Endpoint native PHP memiliki array $data dan belum mengirim keluaran. Frontend mengharapkan tipe media JSON dan isi respons berupa JSON yang valid. Pasangan instruksi mana yang sesuai?",
    options: [
      "header('Content-Type: application/json'); echo json_encode($data);",
      "header('Content-Type: application/json'); print_r($data);",
      "header('Content-Type: application/xml'); echo json_encode($data);",
      "header('Content-Type: application/json'); echo serialize($data);"
    ],
    correctOption: 0
  },
  {
    id: 34, topic: "PHP Native · Prepared statement PDO",
    prompt: "Variabel $spotId sudah divalidasi sebagai bilangan bulat positif. Query PDO berikut memiliki satu parameter bernama spot_id. Baris mana yang menjalankan query sambil mengikat nilai tersebut ke parameter yang benar?",
    code: "$stmt = $pdo->prepare('SELECT name FROM spots WHERE id = :spot_id');",
    options: [
      "$stmt->execute(['id' => $spotId]);",
      "$stmt->bindValue(':spot_id', $spotId, PDO::PARAM_INT);",
      "$stmt->execute(['spot_id' => $spotId]);",
      "$pdo->query('SELECT name FROM spots WHERE id = :spot_id');"
    ],
    correctOption: 2
  },
  {
    id: 35, topic: "PHP Native · Array dan pengecekan status",
    prompt: "Dashboard menghitung konsultasi yang statusnya persis accepted. Data status dan kode yang digunakan terlihat di bawah. Berapa angka yang ditampilkan?",
    code: "$statuses = ['pending', 'accepted', 'rejected', 'accepted'];\n$total = 0;\nforeach ($statuses as $status) {\n    if ($status === 'accepted') {\n        $total++;\n    }\n}\necho $total;",
    options: ["1", "2", "3", "4"],
    correctOption: 1
  },
  {
    id: 36, topic: "MySQL · Relasi wilayah dan lokasi",
    prompt: "Satu wilayah dapat memiliki banyak lokasi. Setiap lokasi wajib merujuk pada satu wilayah yang sudah ada, dan banyak lokasi boleh memiliki regional_id yang sama. Kolom id pada kedua tabel adalah primary key. Aturan mana yang tepat?",
    code: "regions(id, name)\nspots(id, name, regional_id)",
    options: [
      "Jadikan spots.regional_id sebagai kolom UNIQUE tanpa foreign key.",
      "Tambahkan foreign key regions.id yang merujuk ke spots.id.",
      "Tambahkan foreign key spots.id yang merujuk ke regions.id.",
      "Jadikan spots.regional_id NOT NULL dan tambahkan foreign key yang merujuk ke regions.id."
    ],
    correctOption: 3
  },
  {
    id: 37, topic: "MySQL · Tipe data",
    prompt: "Tabel menyimpan appointment_date sebagai tanggal tanpa jam dan capacity sebagai jumlah slot, termasuk nol. Tipe data mana yang paling sesuai dengan kedua nilai tersebut?",
    options: [
      "DATE untuk appointment_date dan INT UNSIGNED untuk capacity.",
      "DATE untuk appointment_date dan DECIMAL(6,2) untuk capacity.",
      "TIME untuk appointment_date dan INT UNSIGNED untuk capacity.",
      "TIMESTAMP untuk appointment_date dan VARCHAR(10) untuk capacity."
    ],
    correctOption: 0
  },
  {
    id: 38, topic: "SQL · Filter wilayah dan layanan",
    prompt: "Tabel spots memiliki kolom id, name, regional_id, dan serve. Nilai serve 1 melayani dosis pertama, 2 melayani dosis kedua, dan 3 melayani keduanya. Kondisi WHERE mana yang memilih semua lokasi di wilayah 7 yang dapat melayani dosis kedua?",
    options: [
      "WHERE regional_id = 7 AND serve = 2",
      "WHERE regional_id = 7 OR serve IN (2, 3)",
      "WHERE regional_id = 7 AND serve IN (2, 3)",
      "WHERE regional_id = 7 AND serve IN (1, 2)"
    ],
    correctOption: 2
  },
  {
    id: 39, topic: "SQL · Menggabungkan pendaftaran dan lokasi",
    prompt: "Laporan mengembalikan nomor pendaftaran dan nama lokasi untuk semua pendaftaran yang memiliki lokasi terkait. Setiap vaccinations.spot_id dapat muncul berkali-kali karena satu lokasi melayani banyak pendaftaran. Query mana yang benar?",
    code: "spots(id, name)\nvaccinations(id, participant_id, spot_id, appointment_date)",
    options: [
      "SELECT v.id, s.name FROM vaccinations v JOIN spots s ON s.id = v.id;",
      "SELECT v.id, s.name FROM vaccinations v JOIN spots s ON s.id = v.spot_id;",
      "SELECT v.id, s.name FROM vaccinations v JOIN spots s ON s.id = v.participant_id;",
      "SELECT v.id, s.name FROM vaccinations v CROSS JOIN spots s;"
    ],
    correctOption: 1
  },
  {
    id: 40, topic: "SQL · Lokasi tanpa pendaftaran",
    prompt: "Laporan harus menampilkan tepat satu baris untuk setiap lokasi, termasuk lokasi yang belum memiliki pendaftaran. Kolom jumlah untuk lokasi kosong harus bernilai 0. Query mana yang sesuai?",
    code: "spots(id, name)\nvaccinations(id, spot_id)\nspots.id dan vaccinations.id adalah primary key.",
    options: [
      "SELECT s.id, COUNT(*) FROM spots s LEFT JOIN vaccinations v ON v.spot_id = s.id GROUP BY s.id;",
      "SELECT s.id, COUNT(v.id) FROM spots s INNER JOIN vaccinations v ON v.spot_id = s.id GROUP BY s.id;",
      "SELECT s.id, COUNT(s.id) FROM spots s LEFT JOIN vaccinations v ON v.spot_id = s.id GROUP BY s.id;",
      "SELECT s.id, COUNT(v.id) FROM spots s LEFT JOIN vaccinations v ON v.spot_id = s.id GROUP BY s.id;"
    ],
    correctOption: 3
  },
  {
    id: 41, topic: "SQL · Pendaftaran per lokasi dan tanggal",
    prompt: "Tabel vaccinations menyimpan satu baris untuk setiap pendaftaran. Query mana yang menghitung jumlah pendaftaran khusus untuk lokasi 4 pada 21 Juli 2027?",
    code: "vaccinations(id, participant_id, spot_id, appointment_date)",
    options: [
      "SELECT COUNT(*) FROM vaccinations WHERE spot_id = 4 AND appointment_date = '2027-07-21';",
      "SELECT COUNT(*) FROM vaccinations WHERE spot_id = 4 OR appointment_date = '2027-07-21';",
      "SELECT COUNT(DISTINCT spot_id) FROM vaccinations WHERE spot_id = 4 AND appointment_date = '2027-07-21';",
      "SELECT COUNT(*) FROM vaccinations WHERE spot_id = 4 AND appointment_date >= '2027-07-21';"
    ],
    correctOption: 0
  },
  {
    id: 42, topic: "SQL · Ringkasan kelompok",
    prompt: "Pengawas ingin daftar lokasi yang menerima sedikitnya dua pendaftaran pada 21 Juli 2027. Hasil memuat ID lokasi dan jumlah pendaftarannya. Query mana yang sesuai?",
    code: "vaccinations(id, spot_id, appointment_date)",
    options: [
      "SELECT spot_id, COUNT(*) FROM vaccinations WHERE appointment_date = '2027-07-21' GROUP BY spot_id HAVING COUNT(*) > 2;",
      "SELECT spot_id, COUNT(*) FROM vaccinations WHERE appointment_date = '2027-07-21' GROUP BY spot_id HAVING COUNT(*) >= 2;",
      "SELECT spot_id, COUNT(*) FROM vaccinations GROUP BY spot_id HAVING COUNT(*) >= 2;",
      "SELECT spot_id, COUNT(*) FROM vaccinations WHERE appointment_date = '2027-07-21' GROUP BY spot_id;"
    ],
    correctOption: 1
  },
  {
    id: 43, topic: "SQL · Menambah pendaftaran",
    prompt: "Tabel vaccinations memiliki id yang diisi otomatis. Peserta 12 mendaftar dosis ke-1 di lokasi 4 pada 21 Juli 2027. Pernyataan mana yang menambahkan satu baris dengan pemetaan data yang benar?",
    options: [
      "INSERT INTO vaccinations (participant_id, spot_id, dose, appointment_date) VALUES (4, 12, 1, '2027-07-21');",
      "INSERT INTO vaccinations (participant_id, spot_id, dose, appointment_date) VALUES (12, 4, 2, '2027-07-21');",
      "INSERT INTO vaccinations (participant_id, dose, spot_id, appointment_date) VALUES (12, 4, 1, '2027-07-21');",
      "INSERT INTO vaccinations (participant_id, spot_id, dose, appointment_date) VALUES (12, 4, 1, '2027-07-21');"
    ],
    correctOption: 3
  },
  {
    id: 44, topic: "SQL · Memperbarui status",
    prompt: "Pada tabel konsultasi, id adalah primary key. Dokter menyetujui konsultasi nomor 17 milik peserta 8. Peserta tersebut dapat memiliki riwayat konsultasi lain. Pernyataan mana yang memperbarui hanya konsultasi nomor 17?",
    code: "consultations(id, participant_id, status)",
    options: [
      "UPDATE consultations SET status = 'accepted' WHERE id = 17;",
      "UPDATE consultations SET status = 'accepted' WHERE participant_id = 8;",
      "UPDATE consultations SET status = 'accepted' WHERE status = 'pending';",
      "UPDATE consultations SET status = 'accepted' WHERE participant_id = 17;"
    ],
    correctOption: 0
  },
  {
    id: 45, topic: "MySQL · Batasan unik gabungan",
    prompt: "Kolom participant_id dan dose keduanya NOT NULL. Peserta yang sama boleh mendaftar dosis berbeda, dan banyak peserta boleh mengambil dosis yang sama. Batasan mana yang mencegah peserta yang sama mendaftar dosis yang sama dua kali?",
    options: [
      "UNIQUE (participant_id)",
      "UNIQUE (dose)",
      "UNIQUE (participant_id, dose)",
      "UNIQUE (participant_id, dose, appointment_date)"
    ],
    correctOption: 2
  },
  {
    id: 46, topic: "REST API · Permintaan login",
    prompt: "Frontend pendaftaran harus mengirim id_card_number dan password dari form login agar server dapat memeriksanya. Kontrak API menentukan rute /api/v1/auth/login. Permintaan mana yang mengikuti kontrak tersebut?",
    options: [
      "GET /api/v1/auth/login tanpa isi permintaan.",
      "POST /api/v1/auth/login dengan id_card_number dan password pada body.",
      "POST /api/v1/auth/logout dengan id_card_number dan password pada body.",
      "POST /api/v1/consultations dengan id_card_number dan password pada body."
    ],
    correctOption: 1
  },
  {
    id: 47, topic: "REST API · Membaca dan mengajukan konsultasi",
    prompt: "Rute /api/v1/consultations melayani status konsultasi peserta yang sudah login dan pengajuan konsultasi dari form. Pasangan metode mana yang sesuai untuk membaca status terlebih dahulu, lalu mengirim pengajuan baru?",
    options: [
      "GET untuk membaca status dan GET untuk mengirim pengajuan.",
      "POST untuk membaca status dan GET untuk mengirim pengajuan.",
      "POST untuk membaca status dan POST untuk mengirim pengajuan.",
      "GET untuk membaca status dan POST untuk mengirim pengajuan."
    ],
    correctOption: 3
  },
  {
    id: 48, topic: "Frontend · Status di dashboard",
    prompt: "Peserta telah mengajukan konsultasi. API mengembalikan consultation.status bernilai pending. Pada alur pendaftaran, tautan registrasi baru dapat digunakan setelah persetujuan dokter. Apa yang sebaiknya ditampilkan dashboard?",
    options: [
      "Status menunggu persetujuan, dengan pendaftaran belum tersedia.",
      "Status disetujui dan tautan pendaftaran aktif karena konsultasi sudah ada.",
      "Status ditolak dan tautan pendaftaran aktif untuk memilih lokasi lain.",
      "Status belum pernah mengajukan dan tautan pendaftaran langsung aktif."
    ],
    correctOption: 0
  },
  {
    id: 49, topic: "REST API · Kapasitas pada tanggal terpilih",
    prompt: "Peserta mengganti tanggal di halaman detail lokasi. Frontend meminta ulang detail dengan tanggal yang dipilih dan menerima data di bawah. Jika setiap pendaftaran mengisi satu slot dan tidak ada kuota tambahan, berapa slot masih tersedia pada tanggal tersebut?",
    code: "GET /api/v1/spots/4?date=2027-07-21\n{\n  \"spot\": { \"id\": 4, \"capacity\": 15 },\n  \"vaccinations_count\": 12\n}",
    options: ["0 slot", "12 slot", "3 slot", "15 slot"],
    correctOption: 2
  },
  {
    id: 50, topic: "Frontend · Pesan validasi API",
    prompt: "Permintaan pendaftaran ditolak dengan respons di bawah. Setelah membaca JSON ke variabel result, frontend ingin menampilkan pesan yang spesifik untuk kolom tanggal. Nilai mana yang perlu dibaca?",
    code: "HTTP 401\n{\n  \"message\": \"Invalid field\",\n  \"errors\": {\n    \"date\": [\"Gunakan format YYYY-MM-DD.\"],\n    \"spot_id\": [\"Pilih lokasi.\" ]\n  }\n}",
    options: [
      "result.message",
      "result.errors.date[0]",
      "result.errors.spot_id[0]",
      "result.date"
    ],
    correctOption: 1
  },
  {
    id: 51, topic: "Messenger · Pemeriksaan mockup",
    prompt: "Tim menyiapkan dua mockup berukuran 360 × 640 piksel. Daftar percakapan harus membantu pengguna mengenali lawan bicara dan membaca ringkasan pesan. Layar chat harus menyediakan riwayat dan kontrol kirim. Pembagian elemen mana yang memenuhi kisi-kisi?",
    options: [
      "Daftar memuat avatar, nama, dan waktu saja. Chat memuat avatar, nama, menu tiga titik, riwayat, input, dan tombol kirim.",
      "Daftar memuat nama dan pratinjau. Chat memuat avatar, nama, menu tiga titik, riwayat, input, dan tombol kirim.",
      "Daftar memuat avatar, nama, dan pratinjau. Chat memuat avatar, nama, menu tiga titik, riwayat, input, dan tombol kirim.",
      "Daftar memuat avatar, nama, dan pratinjau. Chat memuat avatar, nama, riwayat, input, dan tombol kirim."
    ],
    correctOption: 2
  },
  {
    id: 52, topic: "CSS Loading Animation · Jeda antarelemen",
    prompt: "Empat titik loader memakai periode animasi 800 ms yang sama. Setiap titik mulai 100 ms setelah titik sebelumnya, kecuali titik pertama yang mulai langsung. Apa pengaruh aturan tersebut pada titik keempat?",
    code: ".dot { animation: pulse 800ms infinite; }\n.dot:nth-child(2) { animation-delay: 100ms; }\n.dot:nth-child(3) { animation-delay: 200ms; }\n.dot:nth-child(4) { animation-delay: 300ms; }",
    options: [
      "Titik keempat mulai 300 ms setelah titik pertama, dengan periode pengulangan yang tetap 800 ms.",
      "Titik keempat mulai bersamaan dengan titik pertama, dengan periode pengulangan 1.100 ms.",
      "Titik keempat mulai setelah 800 ms, setelah putaran pertama titik awal selesai.",
      "Titik keempat mulai setelah 300 ms, lalu menunggu 300 ms tambahan di setiap putaran."
    ],
    correctOption: 0
  },
  {
    id: 53, topic: "Digital Timer · Lanjut setelah Stop",
    prompt: "Timer menampilkan tiga digit detik diikuti dua digit sentidetik. Tampilan saat Stop ditekan adalah 012:34. Pengguna menunggu 2 detik, kemudian menekan Start tanpa mereset. Setelah berjalan lagi selama 1,27 detik, apa tampilannya?",
    options: ["001:27", "014:34", "015:61", "013:61"],
    correctOption: 3
  },
  {
    id: 54, topic: "Canvas · Menghapus jejak antarframe",
    prompt: "Animasi pada canvas 400 × 320 piksel meninggalkan jejak lingkaran dari frame sebelumnya. Tampilan seharusnya hanya menunjukkan lingkaran pada posisi terbaru. Apa yang perlu dilakukan pada setiap frame?",
    options: [
      "Panggil beginPath() sebelum menggambar lingkaran baru tanpa menghapus piksel lama.",
      "Panggil clearRect() untuk seluruh canvas, lalu mulai path baru dan gambar lingkaran di posisi terbaru.",
      "Gambar lingkaran di posisi terbaru, lalu panggil clearRect() untuk seluruh canvas.",
      "Panggil clearRect() sekali ketika animasi dimulai, lalu gambar lingkaran baru pada semua frame berikutnya."
    ],
    correctOption: 1
  },
  {
    id: 55, topic: "Image Card Transition · Urutan baris",
    prompt: "Gambar dipecah menjadi lima kolom dan tiga baris. Kartu menghilang dari kiri ke kanan, kemudian dilanjutkan ke baris berikutnya. Kartu kiri atas mulai pada 0 ms dan setiap kartu berikutnya mulai 40 ms sesudah kartu sebelumnya. Kapan kartu baris kedua, kolom ketiga mulai menghilang?",
    options: ["120 ms", "200 ms", "280 ms", "320 ms"],
    correctOption: 2
  },
  {
    id: 56, topic: "Virus Slayer · Aset rancangan",
    prompt: "Tim ingin memenuhi jumlah minimum rancangan PNG untuk Virus Slayer. Paket aset mana yang memenuhi ketentuan desain dan bisa menyediakan ikon untuk favicon?",
    options: [
      "Satu PNG layar instruksi, satu PNG layar permainan, dan satu PNG ikon permainan.",
      "Satu PNG layar instruksi dan dua PNG layar permainan pada ukuran viewport berbeda.",
      "Satu PNG layar permainan serta dua variasi PNG ikon permainan.",
      "Satu PNG layar instruksi dan satu PNG layar permainan serta ikon yang hanya ada di CSS."
    ],
    correctOption: 0
  },
  {
    id: 57, topic: "PHP Calendar · Jumlah hari pada Februari",
    prompt: "Kalender menggunakan format('t') untuk memperoleh jumlah hari dalam bulan yang ditampilkan. Apa keluaran kode ini untuk Februari 2028 dan Februari 2100?",
    code: "$first = new DateTimeImmutable('2028-02-01');\n$second = new DateTimeImmutable('2100-02-01');\necho $first->format('t') . ' / ' . $second->format('t');",
    options: ["28 / 28", "29 / 28", "29 / 29", "28 / 29"],
    correctOption: 1
  },
  {
    id: 58, topic: "PHP Native · Elemen XML berulang",
    prompt: "Output yang diminta adalah array JSON [\"Melati\",\"Kenanga\"]. Kode mana yang mengambil semua elemen spot sesuai urutan dan menyandikannya menjadi satu array?",
    code: "$xml = simplexml_load_string('<spots><spot>Melati</spot><spot>Kenanga</spot></spots>');\n$names = [];",
    options: [
      "echo json_encode([(string) $xml->spot[0]]);",
      "foreach ($xml->spot as $spot) { echo json_encode((string) $spot); }",
      "foreach ($xml->spot as $spot) { $names['spot'] = (string) $spot; } echo json_encode($names);",
      "foreach ($xml->spot as $spot) { $names[] = (string) $spot; } echo json_encode($names);"
    ],
    correctOption: 3
  },
  {
    id: 59, topic: "MySQL · Konsultasi yang belum ditinjau",
    prompt: "Kolom reviewed_at bertipe DATETIME dan boleh bernilai NULL. Setelah peninjauan, kolom itu berisi waktu peninjauan. Kondisi mana yang memilih semua konsultasi yang belum ditinjau?",
    options: [
      "WHERE reviewed_at IS NULL",
      "WHERE reviewed_at = NULL",
      "WHERE reviewed_at IS NOT NULL",
      "WHERE reviewed_at <> NULL"
    ],
    correctOption: 0
  },
  {
    id: 60, topic: "SQL · Riwayat yang paling baru",
    prompt: "Dashboard menampilkan satu riwayat terkini untuk peserta 8. Baris diprioritaskan berdasarkan tanggal terbaru. Jika tanggalnya sama, pilih id terbesar. Bagian akhir query mana yang memenuhi aturan tersebut?",
    code: "SELECT id, appointment_date\nFROM vaccinations\nWHERE participant_id = 8",
    options: [
      "ORDER BY appointment_date ASC, id DESC LIMIT 1;",
      "ORDER BY id DESC, appointment_date DESC LIMIT 1;",
      "ORDER BY appointment_date DESC, id DESC LIMIT 1;",
      "ORDER BY appointment_date DESC, id ASC LIMIT 1;"
    ],
    correctOption: 2
  },
  {
    id: 61, topic: "REST API · Keluar dari sesi",
    prompt: "Menurut kontrak API, rute /api/v1/auth/logout mengakhiri sesi pengguna. Jika server merespons HTTP 200 dengan pesan Logout success, alur frontend mana yang sesuai?",
    options: [
      "Kirim GET ke rute logout. Setelah respons sukses, tetap tampilkan dashboard.",
      "Kirim POST ke rute logout. Setelah respons sukses, hapus status masuk di frontend dan arahkan pengguna ke halaman login.",
      "Kirim POST ke rute login. Setelah respons sukses, hapus pesan di dashboard.",
      "Kirim POST ke rute logout. Setelah respons sukses, pertahankan status masuk agar dashboard tetap terbuka."
    ],
    correctOption: 1
  },
  {
    id: 62, topic: "Frontend · Belum ada konsultasi",
    prompt: "Endpoint konsultasi memakai null ketika peserta belum pernah mengajukan konsultasi. Respons yang diterima adalah { \"consultation\": null }. Apa yang perlu ditampilkan pada bagian My Consultation?",
    options: [
      "Status pending dan sembunyikan tautan untuk membuat pengajuan.",
      "Status accepted dan tampilkan tautan pendaftaran langsung.",
      "Status rejected dan tampilkan catatan dokter kosong.",
      "Tautan untuk mengajukan konsultasi dengan keterangan bahwa belum ada pengajuan."
    ],
    correctOption: 3
  },
  {
    id: 63, topic: "Frontend · Isian konsultasi bersyarat",
    prompt: "Form konsultasi memiliki dua dropdown yang berdiri sendiri, yaitu Riwayat penyakit dan Gejala saat ini. Masing-masing membuka kolom penjelasan hanya jika dipilih Ya. Peserta memilih Ya untuk riwayat dan Tidak untuk gejala. Bagaimana tampilan form?",
    options: [
      "Kedua kolom penjelasan terlihat karena ada satu jawaban Ya.",
      "Hanya kolom penjelasan gejala yang terlihat.",
      "Hanya kolom penjelasan riwayat yang terlihat.",
      "Kedua kolom penjelasan tersembunyi sampai kedua dropdown bernilai Ya."
    ],
    correctOption: 2
  },
  {
    id: 64, topic: "REST API · Sesi kedaluwarsa",
    prompt: "Permintaan daftar lokasi mengembalikan HTTP 401 dengan pesan Unauthorized user ketika sesi peserta kedaluwarsa. Bagaimana frontend membedakan kondisi ini dari daftar lokasi yang memang kosong?",
    options: [
      "Pada 401, tampilkan pesan sesi dan arahkan pengguna untuk masuk kembali. Tampilkan pesan daftar kosong jika respons berhasil memuat array kosong.",
      "Tampilkan pesan daftar kosong untuk 401 maupun array kosong pada respons berhasil.",
      "Pada 401, pertahankan status masuk dan tampilkan lokasi terakhir sebagai respons baru.",
      "Pada 401, minta peserta memilih wilayah lain sebelum menampilkan status sesi."
    ],
    correctOption: 0
  },
  {
    id: 65, topic: "REST API · Tanggal bawaan",
    prompt: "Kontrak detail lokasi menetapkan bahwa parameter date bersifat opsional dan server memakai tanggal hari ini jika parameter dihilangkan. Peserta baru saja membuka detail lokasi 4 tanpa memilih tanggal. Permintaan mana yang menggunakan perilaku bawaan ini?",
    code: "GET /api/v1/spots/{spot_id}\nParameter sesi telah disertakan untuk semua opsi.",
    options: [
      "GET /api/v1/spots/4?date=all",
      "POST /api/v1/spots/4",
      "GET /api/v1/spots/4",
      "GET /api/v1/spots?date=latest"
    ],
    correctOption: 2
  },
  {
    id: 66, topic: "Frontend · Daftar lokasi per wilayah",
    prompt: "Peserta berada di wilayah 7. Pada data uji di bawah, antarmuka harus menampilkan semua lokasi dari wilayah peserta. Kombinasi mana yang tampil?",
    code: "Melati   | regional_id = 7\nAnggrek  | regional_id = 8\nTeratai  | regional_id = 7\nMawar    | regional_id = 9",
    options: [
      "Melati dan Anggrek",
      "Melati dan Teratai",
      "Teratai dan Mawar",
      "Anggrek, Teratai, dan Mawar"
    ],
    correctOption: 1
  },
  {
    id: 67, topic: "Frontend · Ketersediaan dari JSON",
    prompt: "Kartu lokasi harus menampilkan nama vaksin yang tersedia. Dalam data fiktif berikut, true menandakan tersedia dan false menandakan tidak tersedia. Nama apa yang ditampilkan pada daftar tersedia?",
    code: "{\n  \"available_vaccines\": {\n    \"Vaksin A\": false,\n    \"Vaksin B\": true,\n    \"Vaksin C\": true\n  }\n}",
    options: [
      "Vaksin A saja",
      "Vaksin A dan Vaksin B",
      "Vaksin A, Vaksin B, dan Vaksin C",
      "Vaksin B dan Vaksin C"
    ],
    correctOption: 3
  },
  {
    id: 68, topic: "Frontend · Kelayakan lokasi",
    prompt: "Seorang peserta akan mendaftar dosis pertama. Pada kontrak aplikasi, serve 1 melayani dosis pertama, serve 2 melayani dosis kedua, dan serve 3 melayani keduanya. Dari ketiga kartu di bawah, mana yang dapat dipilih?",
    code: "Melati  | serve = 1\nAnggrek | serve = 2\nTeratai | serve = 3",
    options: [
      "Melati dan Teratai",
      "Anggrek dan Teratai",
      "Teratai saja",
      "Melati dan Anggrek"
    ],
    correctOption: 0
  },
  {
    id: 69, topic: "REST API · Aturan jarak tanggal",
    prompt: "Aturan pada aplikasi latihan mengizinkan pendaftaran tahap kedua paling cepat 30 hari kalender setelah tahap pertama selesai. Data fiktif mencatat tahap pertama selesai pada 1 Juli 2027. Tanggal paling awal mana yang memenuhi aturan perangkat lunak tersebut?",
    options: ["30 Juli 2027", "31 Juli 2027", "1 Agustus 2027", "31 Agustus 2027"],
    correctOption: 1
  },
  {
    id: 70, topic: "Frontend · Kedua catatan selesai",
    prompt: "Respons riwayat menunjukkan catatan pertama dan catatan kedua sama-sama berstatus done. Aplikasi hanya menyediakan dua tahap pendaftaran. Bagaimana dashboard harus menyajikan hasil itu?",
    options: [
      "Tampilkan catatan kedua saja dan aktifkan tautan pendaftaran baru.",
      "Tampilkan tautan pendaftaran tahap pertama dan sembunyikan semua catatan lama.",
      "Tampilkan kedua catatan sebagai pengajuan yang menunggu persetujuan.",
      "Tampilkan rincian kedua catatan yang selesai dan hentikan penawaran pendaftaran berikutnya."
    ],
    correctOption: 3
  },
  {
    id: 71, topic: "REST API · Membaca nomor antrean",
    prompt: "Objek respons sudah dibaca ke variabel result. Ekspresi mana yang mengambil nomor antrean untuk pendaftaran kedua?",
    code: "{\n  \"vaccinations\": {\n    \"first\": { \"dose\": 1, \"queue\": 11 },\n    \"second\": { \"dose\": 2, \"queue\": 3 }\n  }\n}",
    options: [
      "result.vaccinations.second.queue",
      "result.vaccinations.first.queue",
      "result.vaccinations.second.dose",
      "result.second.queue"
    ],
    correctOption: 0
  },
  {
    id: 72, topic: "Frontend · Rincian riwayat",
    prompt: "Kartu riwayat yang selesai perlu menampilkan nama lokasi dan nama petugas. Variabel item berisi satu catatan seperti di bawah. Pasangan ekspresi mana yang mengambil kedua nama dalam urutan tersebut?",
    code: "{\n  \"status\": \"done\",\n  \"spot\": { \"name\": \"Melati\" },\n  \"vaccine\": { \"name\": \"Vaksin A\" },\n  \"vaccinator\": { \"name\": \"Rani\" }\n}",
    options: [
      "item.vaccine.name dan item.vaccinator.name",
      "item.spot.name dan item.vaccine.name",
      "item.spot.name dan item.vaccinator.name",
      "item.vaccinator.name dan item.spot.name"
    ],
    correctOption: 2
  },
  {
    id: 73, topic: "Frontend · Pembagian nomor antrean",
    prompt: "Satu lokasi memiliki kapasitas 18 slot yang dibagi rata ke tiga sesi. Nomor antrean dimulai dari 1 dan diberikan berurutan, sesi pertama dahulu lalu sesi kedua dan ketiga. Nomor mana yang termasuk sesi kedua?",
    options: ["6–11", "7–12", "8–13", "13–18"],
    correctOption: 1
  },
  {
    id: 74, topic: "Frontend · Penanda slot",
    prompt: "Dalam rancangan kisi-kisi, slot yang telah diisi peserta lain harus dibedakan dari slot milik peserta yang sedang masuk. Kombinasi gaya mana yang diminta?",
    options: [
      "Latar hijau untuk slot peserta lain dan bingkai biru untuk slot sendiri.",
      "Bingkai biru untuk slot peserta lain dan latar hijau untuk slot sendiri.",
      "Latar biru untuk kedua jenis slot dengan nomor yang berbeda.",
      "Bingkai hijau untuk slot peserta lain dan latar biru untuk slot sendiri."
    ],
    correctOption: 3
  },
  {
    id: 75, topic: "REST API · Respons pendaftaran sukses",
    prompt: "Peserta menekan tombol daftar dan aplikasi mengirim POST /api/v1/vaccinations. Server mengembalikan HTTP 200 dan pesan pendaftaran berhasil. Alur mana yang membuat peserta dapat melihat hasil pendaftaran di dashboard sesuai kisi-kisi?",
    options: [
      "Tampilkan pesan berhasil, arahkan peserta ke dashboard, lalu tampilkan catatan pendaftaran terbaru.",
      "Arahkan ke dashboard sebelum respons diterima dan tampilkan riwayat lama sebagai hasil akhir.",
      "Kirim ulang POST yang sama ketika dashboard dibuka untuk membuat catatan pendaftaran.",
      "Tampilkan pesan gagal dan minta peserta mengisi ulang form setiap kali menerima HTTP 200."
    ],
    correctOption: 0
  }
];

const get = (id) => document.getElementById(id);
const identityForm = get("identity-form");
const nameInput = get("student-name");
const classInput = get("student-class");
const startButton = get("start-button");
const questionList = get("question-list");
const optionList = get("option-list");
const submitDialog = get("submit-dialog");
const resetDialog = get("reset-dialog");
const numberFormatter = new Intl.NumberFormat("id-ID", { minimumIntegerDigits: 2, useGrouping: false });
const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta"
});
const invalidStorage = new Error("Data sesi tidak dapat dibaca. Hubungi pengawas sebelum melanjutkan.");

let attempt = null;
let renderedMode = "intro";
let retryOperation = null;
let timeoutRetryAt = 0;

function shuffledOptions() {
  const order = [0, 1, 2, 3];
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapWith = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapWith]] = [order[swapWith], order[index]];
  }
  return order;
}

function createAttempt(participant, now) {
  return {
    version: ATTEMPT_VERSION,
    id: crypto.randomUUID(),
    participant,
    startedAt: now,
    deadlineAt: now + TIME_LIMIT_MS,
    currentIndex: 0,
    optionOrder: questions.map(shuffledOptions),
    answers: questions.map(() => null),
    submittedAt: null,
    submissionReason: null,
    downloadRequested: false
  };
}

function isOption(value) {
  return Number.isInteger(value) && value >= 0 && value < OPTION_LETTERS.length;
}

function validIdentity(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidAttempt(value) {
  if (!value || value.version !== ATTEMPT_VERSION || !validIdentity(value.id)) return false;
  if (!validIdentity(value.participant?.name) || !validIdentity(value.participant?.className)) return false;
  if (!Number.isSafeInteger(value.startedAt) || value.deadlineAt !== value.startedAt + TIME_LIMIT_MS) return false;
  if (!Number.isInteger(value.currentIndex) || value.currentIndex < 0 || value.currentIndex >= questions.length) return false;
  if (!Array.isArray(value.answers) || value.answers.length !== questions.length) return false;
  if (!value.answers.every((answer) => answer === null || isOption(answer))) return false;
  if (!Array.isArray(value.optionOrder) || value.optionOrder.length !== questions.length) return false;
  if (!value.optionOrder.every((order) => Array.isArray(order) && order.length === OPTION_LETTERS.length &&
    order.every(isOption) && new Set(order).size === OPTION_LETTERS.length)) return false;
  if (typeof value.downloadRequested !== "boolean") return false;
  if (value.submittedAt === null) return value.submissionReason === null && !value.downloadRequested;
  return Number.isSafeInteger(value.submittedAt) && value.submittedAt >= value.startedAt &&
    value.submittedAt <= value.deadlineAt && ["manual", "timeout"].includes(value.submissionReason);
}

function readAttempt() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) return null;

  let parsed;
  try {
    parsed = JSON.parse(saved);
  } catch {
    throw invalidStorage;
  }
  if (!isValidAttempt(parsed)) throw invalidStorage;
  return parsed;
}

function showStorageError(error, retry) {
  const notice = get("storage-notice");
  const shouldFocus = notice.hidden && !submitDialog.open && !resetDialog.open;
  get("storage-message").textContent = error === invalidStorage ? error.message :
    "Browser gagal mengakses penyimpanan ujian. Periksa pengaturan browser dan coba lagi. Hubungi pengawas jika masalah berlanjut.";
  retryOperation = retry;
  notice.hidden = false;
  if (shouldFocus) get("storage-retry").focus();
}

function hideStorageError() {
  get("storage-notice").hidden = true;
  retryOperation = null;
}

function expireAttempt(saved, now) {
  if (saved && saved.submittedAt === null && now >= saved.deadlineAt) {
    return { ...saved, submittedAt: saved.deadlineAt, submissionReason: "timeout" };
  }
  return saved;
}

// Each write reads the latest snapshot under an origin lock so tabs share one session.
async function changeAttempt(change, { probe = false, passive = false } = {}) {
  function reportFailure(error) {
    if (renderedMode === "exam") {
      renderSelectedOption();
      get("answer-status").textContent = "";
    }
    if (!passive || !retryOperation) showStorageError(error, () => changeAttempt(change, { probe }));
    return false;
  }

  try {
    if (!navigator.locks) throw new Error("Web Locks unavailable");
    return await navigator.locks.request(STORAGE_KEY, () => {
      try {
        const saved = readAttempt();
        const now = Date.now();
        if (probe && saved === null) {
          const probeKey = STORAGE_KEY + ":probe";
          localStorage.setItem(probeKey, "1");
          localStorage.removeItem(probeKey);
        }

        const current = expireAttempt(saved, now);
        const next = change ? change(current, now) : current;
        if (next !== saved) {
          if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
          else localStorage.removeItem(STORAGE_KEY);
        }

        if (!passive || next !== saved) hideStorageError();
        renderAttempt(next);
        startButton.disabled = next === null && retryOperation !== null;
        return true;
      } catch (error) {
        return reportFailure(error);
      }
    });
  } catch (error) {
    return reportFailure(error);
  }
}

function getQuestionGroup(questionId) {
  if (questionId <= 10) return groups[0];
  if (questionId <= 15) return groups[1];
  if (questionId <= 20) return groups[2];
  if (questionId <= 25) return groups[3];
  if (questionId <= 35) return groups[4];
  if (questionId <= 45) return groups[5];
  if (questionId <= 50) return groups[6];
  if (questionId <= 56) return groups[7];
  if (questionId <= 60) return groups[8];
  return groups[9];
}

function renderAttempt(next) {
  const previous = attempt;
  const mode = next === null ? "intro" : next.submittedAt === null ? "exam" : "result";
  const modeChanged = mode !== renderedMode;
  attempt = next;

  if (modeChanged) {
    renderedMode = mode;
    get("intro").hidden = mode !== "intro";
    get("exam").hidden = mode !== "exam";
    get("result").hidden = mode !== "result";
    if (mode !== "exam" && submitDialog.open) submitDialog.close("cancel");
    if (mode !== "result" && resetDialog.open) resetDialog.close("cancel");
  }

  if (mode === "exam") {
    const questionChanged = previous?.id !== next.id || previous.currentIndex !== next.currentIndex;
    if (questionChanged) renderQuestion();
    renderSelectedOption();
    renderQuestionList();
    renderClock();
    if (questionChanged && !modeChanged && !document.hidden) {
      const title = get("question-title");
      title.focus({ preventScroll: true });
      title.scrollIntoView({ block: "start" });
    }
  }

  if (mode === "result") renderResult();

  if (modeChanged) {
    if (mode === "intro") {
      identityForm.reset();
      nameInput.setCustomValidity("");
      classInput.setCustomValidity("");
    }
    get(mode + "-title").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function renderQuestion() {
  const index = attempt.currentIndex;
  const question = questions[index];
  get("active-participant").textContent = attempt.participant.name + " · " + attempt.participant.className;
  get("question-group").textContent = getQuestionGroup(question.id);
  get("question-title").textContent = numberFormatter.format(question.id) + " / " + question.topic;
  get("question-prompt").textContent = question.prompt;
  get("question-example").hidden = !question.code;
  get("question-code").textContent = question.code ?? "";
  get("question-example").scrollLeft = 0;
  get("answer-status").textContent = "";

  optionList.replaceChildren(...attempt.optionOrder[index].map((option, position) => {
    const label = document.createElement("label");
    label.className = "option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = option;

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = OPTION_LETTERS[position];

    const text = document.createElement("span");
    text.className = "option-text";
    text.textContent = question.options[option];
    label.append(radio, letter, text);
    return label;
  }));

  get("previous-question").disabled = index === 0;
  const nextButton = get("next-question");
  if (index === questions.length - 1) {
    nextButton.textContent = "Tinjau dan selesai";
  } else {
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    nextButton.replaceChildren("Berikutnya ", arrow);
  }
}

function renderSelectedOption() {
  const index = attempt.currentIndex;
  const selected = attempt.answers[index];
  const focusClear = selected === null && document.activeElement === get("clear-answer");
  for (const radio of optionList.querySelectorAll("input")) radio.checked = Number(radio.value) === selected;
  get("clear-answer").disabled = selected === null;
  if (focusClear) optionList.querySelector("input").focus();
}

function getAnsweredCount(saved) {
  return saved.answers.filter((answer) => answer !== null).length;
}

const questionButtons = questions.map(({ id }, index) => {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "question-jump";
  button.dataset.index = index;
  button.textContent = numberFormatter.format(id);
  item.append(button);
  questionList.append(item);
  return button;
});

function renderQuestionList() {
  const answered = getAnsweredCount(attempt);
  get("answered-count").textContent = answered + "/" + questions.length;
  const progress = get("answer-progress");
  progress.value = answered;
  progress.textContent = answered + " dari " + questions.length;
  questionButtons.forEach((button, index) => {
    const hasAnswer = attempt.answers[index] !== null;
    button.classList.toggle("answered", hasAnswer);
    button.setAttribute("aria-label", "Soal " + questions[index].id + (hasAnswer ? ", terjawab" : ", kosong"));
    if (index === attempt.currentIndex) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
}

function formatDuration(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  return [hours, minutes, seconds % 60].map((part) => numberFormatter.format(part)).join(":");
}

function renderClock() {
  const remaining = Math.max(0, Math.min(TIME_LIMIT_MS, attempt.deadlineAt - Date.now()));
  const seconds = Math.ceil(remaining / 1000);
  const text = formatDuration(seconds);
  const display = get("clock-value");
  if (display.textContent !== text) {
    display.textContent = text;
    display.dateTime = "PT" + seconds + "S";
  }
  get("exam-clock").classList.toggle("clock-low", seconds <= 300);
  return remaining;
}

function getScore(saved) {
  const unanswered = questions.length - getAnsweredCount(saved);
  const correct = questions.filter(({ correctOption }, index) => saved.answers[index] === correctOption).length;
  return {
    total: correct * POINTS_PER_QUESTION,
    maximum: questions.length * POINTS_PER_QUESTION,
    correct,
    incorrect: questions.length - correct - unanswered,
    unanswered
  };
}

function renderResult() {
  const score = getScore(attempt);
  get("result-score").textContent = score.total;
  get("result-maximum").textContent = " / " + score.maximum;
  get("result-correct").textContent = score.correct;
  get("result-incorrect").textContent = score.incorrect;
  get("result-unanswered").textContent = score.unanswered;
  get("result-name").textContent = attempt.participant.name;
  get("result-class").textContent = attempt.participant.className;
  get("result-date").textContent = dateFormatter.format(attempt.submittedAt) + " WIB";
  get("result-reason").textContent = attempt.submissionReason === "timeout"
    ? "Waktu habis. Jawaban yang tersimpan sudah dikumpulkan."
    : "Jawaban telah dikumpulkan. Serahkan berkas hasil kepada pengawas.";
  get("reset-attempt").hidden = !attempt.downloadRequested;
  get("download-status").textContent = attempt.downloadRequested
    ? "Unduhan sudah dimulai. Pastikan berkas tersimpan sebelum menyiapkan peserta berikutnya."
    : "";
}

async function chooseAnswer(option) {
  if (!attempt || renderedMode !== "exam") return;
  const { id, currentIndex } = attempt;
  const saved = await changeAttempt((current) => {
    if (current?.id !== id || current.submittedAt !== null) return current;
    if (current.answers[currentIndex] === option) return current;
    const answers = current.answers.slice();
    answers[currentIndex] = option;
    return { ...current, answers };
  });
  if (saved && renderedMode === "exam" && attempt.id === id && attempt.currentIndex === currentIndex &&
    attempt.answers[currentIndex] === option) {
    get("answer-status").textContent = option === null ? "Jawaban dikosongkan." : "Jawaban tersimpan.";
  }
}

function navigateTo(index) {
  if (!attempt || renderedMode !== "exam" || index < 0 || index >= questions.length) return;
  const id = attempt.id;
  void changeAttempt((current) => current?.id === id && current.submittedAt === null && current.currentIndex !== index
    ? { ...current, currentIndex: index }
    : current);
}

async function openSubmitDialog() {
  const id = attempt?.id;
  if (renderedMode !== "exam" || submitDialog.open) return;
  const ready = await changeAttempt();
  if (!ready || renderedMode !== "exam" || attempt.id !== id || submitDialog.open) return;
  const unanswered = questions.length - getAnsweredCount(attempt);
  get("submit-description").textContent = (unanswered === 0
    ? "Semua soal sudah dijawab."
    : unanswered + " soal masih kosong dan akan bernilai 0.") +
    " Setelah dikumpulkan, jawaban tidak dapat diubah.";
  submitDialog.dataset.attempt = id;
  submitDialog.returnValue = "cancel";
  submitDialog.showModal();
}

function createResultFile(saved) {
  const iso = (milliseconds) => new Date(milliseconds).toISOString();
  return {
    schemaVersion: SCHEMA_VERSION,
    examId: EXAM_ID,
    attemptId: saved.id,
    participant: saved.participant,
    startedAt: iso(saved.startedAt),
    deadlineAt: iso(saved.deadlineAt),
    submittedAt: iso(saved.submittedAt),
    submissionReason: saved.submissionReason,
    timeLimitSeconds: TIME_LIMIT_MS / 1000,
    elapsedSeconds: Math.floor((saved.submittedAt - saved.startedAt) / 1000),
    score: getScore(saved),
    responses: questions.map(({ id, topic, prompt, code, options }, index) => {
      const selected = saved.answers[index];
      return {
        questionId: id,
        topic,
        prompt,
        ...(code ? { code } : {}),
        selectedOption: selected === null ? null : {
          id: selected + 1,
          letter: OPTION_LETTERS[saved.optionOrder[index].indexOf(selected)],
          text: options[selected]
        }
      };
    })
  };
}

function filenamePart(value, fallback) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || fallback;
}

function downloadResult() {
  if (!attempt || renderedMode !== "result") return;
  const saved = attempt;
  const file = new Blob([JSON.stringify(createResultFile(saved), null, 2) + "\n"], {
    type: "application/json;charset=utf-8"
  });
  const url = URL.createObjectURL(file);
  const anchor = document.createElement("a");
  const student = filenamePart(saved.participant.name, "peserta");
  const studentClass = filenamePart(saved.participant.className, "kelas");
  anchor.href = url;
  anchor.download = "hasil-lks-2027-" + student + "-" + studentClass + "-" + saved.id.slice(0, 8) + ".json";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  void changeAttempt((current) => current?.id === saved.id && current.submittedAt !== null && !current.downloadRequested
    ? { ...current, downloadRequested: true }
    : current);
}

function isSupervisorResult(report) {
  if (!report || report.schemaVersion !== SCHEMA_VERSION || report.examId !== EXAM_ID) return false;
  if (!validIdentity(report.attemptId) || !validIdentity(report.participant?.name) ||
    !validIdentity(report.participant?.className)) return false;
  if (typeof report.submittedAt !== "string" || !Number.isFinite(Date.parse(report.submittedAt))) return false;
  if (!Number.isSafeInteger(report.timeLimitSeconds) || report.timeLimitSeconds <= 0 ||
    !Number.isSafeInteger(report.elapsedSeconds) || report.elapsedSeconds < 0 ||
    report.elapsedSeconds > report.timeLimitSeconds) return false;

  const { score, responses } = report;
  if (!Array.isArray(responses) || ![25, 50, 75].includes(responses.length)) return false;
  if (!score || ![score.total, score.maximum, score.correct, score.incorrect, score.unanswered]
    .every((value) => Number.isSafeInteger(value) && value >= 0)) return false;
  if (score.maximum === 0 || score.total > score.maximum ||
    score.correct + score.incorrect + score.unanswered !== responses.length) return false;

  const questionIds = new Set();
  let unanswered = 0;
  for (const response of responses) {
    if (!response || !Number.isInteger(response.questionId) || response.questionId < 1 ||
      response.questionId > responses.length || questionIds.has(response.questionId)) return false;
    if (!validIdentity(response.topic) || !validIdentity(response.prompt) ||
      (response.code !== undefined && typeof response.code !== "string")) return false;

    questionIds.add(response.questionId);
    const choice = response.selectedOption;
    if (choice === null) {
      unanswered += 1;
    } else if (!choice || !OPTION_LETTERS.includes(choice.letter) || !validIdentity(choice.text)) {
      return false;
    }
  }

  return unanswered === score.unanswered;
}

async function readSupervisorResult(file) {
  if (!/\.json$/i.test(file.name)) throw new Error("Pilih berkas dengan ekstensi .json.");
  let content;
  try {
    content = await file.text();
  } catch {
    throw new Error("Berkas gagal dibaca.");
  }

  let report;
  try {
    report = JSON.parse(content);
  } catch {
    throw new Error("Format JSON rusak.");
  }
  if (!isSupervisorResult(report)) throw new Error("Data hasil ujian tidak valid atau versinya tidak didukung.");
  return report;
}

function initializeSupervisorMode() {
  const dialog = get("supervisor-dialog");
  const closeButton = get("supervisor-close");
  const auth = get("supervisor-auth");
  const pin = get("supervisor-code");
  const authError = get("supervisor-auth-error");
  const workspace = get("supervisor-workspace");
  const fileInput = get("supervisor-files");
  const importStatus = get("supervisor-import-status");
  const importErrors = get("supervisor-import-errors");
  const empty = get("supervisor-empty");
  const results = get("supervisor-results");
  const reportList = get("supervisor-report-list");
  const responses = get("supervisor-responses");
  const fields = {
    name: get("supervisor-report-name"),
    file: get("supervisor-report-file"),
    className: get("supervisor-report-class"),
    date: get("supervisor-report-date"),
    duration: get("supervisor-report-duration"),
    score: get("supervisor-report-score"),
    correct: get("supervisor-report-correct"),
    incorrect: get("supervisor-report-incorrect"),
    unanswered: get("supervisor-report-unanswered")
  };
  let session = null;

  function textElement(tag, value, className = "") {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = value;
    return element;
  }

  function clearAuthError() {
    pin.removeAttribute("aria-invalid");
    authError.textContent = "";
  }

  function lock() {
    session = null;
    delete dialog.dataset.unlocked;
    closeButton.textContent = "Tutup";
    auth.hidden = false;
    auth.reset();
    clearAuthError();
    workspace.hidden = true;
    fileInput.value = "";
    fileInput.disabled = false;
    importStatus.textContent = "";
    importErrors.replaceChildren();
    importErrors.hidden = true;
    empty.hidden = false;
    results.hidden = true;
    reportList.replaceChildren();
    responses.replaceChildren();
    for (const field of Object.values(fields)) field.textContent = "";
    dialog.scrollTop = 0;
  }

  function reviewResponse(response) {
    const question = questions[response.questionId - 1];
    const matchesQuestion = question?.id === response.questionId &&
      question.prompt === response.prompt &&
      (question.code ?? "") === (response.code ?? "");
    const key = matchesQuestion ? question.options[question.correctOption] : null;
    const choice = response.selectedOption;
    if (choice === null) return { status: "unanswered", label: "Kosong", key };

    // The letter in the report reflects that student's shuffled option order.
    const index = matchesQuestion ? question.options.indexOf(choice.text) : -1;
    if (index === -1 || (choice.id !== undefined && choice.id !== index + 1)) {
      return { status: "unverified", label: "Belum terverifikasi", key };
    }
    return index === question.correctOption
      ? { status: "correct", label: "Benar", key }
      : { status: "incorrect", label: "Salah", key };
  }

  function renderResponse(response) {
    const review = reviewResponse(response);
    const item = document.createElement("li");
    item.className = "supervisor-response";
    item.dataset.status = review.status;
    const header = document.createElement("div");
    header.className = "supervisor-response-header";
    header.append(
      textElement("p", "Soal " + numberFormatter.format(response.questionId) + " · " + response.topic, "supervisor-response-topic"),
      textElement("span", review.label, "supervisor-response-status")
    );
    item.append(header, textElement("p", response.prompt, "supervisor-response-prompt"));
    if (response.code) {
      const pre = document.createElement("pre");
      pre.className = "question-example";
      pre.tabIndex = 0;
      pre.setAttribute("aria-label", "Potongan kode atau data soal " + response.questionId);
      pre.append(textElement("code", response.code));
      item.append(pre);
    }

    const answer = document.createElement("dl");
    answer.className = "supervisor-response-answer";
    const selected = document.createElement("div");
    selected.className = "supervisor-answer-choice";
    const choice = response.selectedOption;
    selected.append(
      textElement("dt", "Jawaban peserta"),
      textElement("dd", choice ? choice.letter + ". " + choice.text : "Tidak dijawab")
    );
    const correct = document.createElement("div");
    correct.className = "supervisor-answer-key";
    correct.append(
      textElement("dt", "Jawaban benar"),
      textElement("dd", review.key ?? "Kunci belum tersedia untuk soal ini.")
    );
    answer.append(selected, correct);
    item.append(answer);
    return item;
  }

  function showReport(id) {
    if (!dialog.open || !session) return;
    const entry = session.reports.get(id);
    if (!entry) return;
    const { report, filename } = entry;
    session.selectedId = id;
    for (const button of reportList.querySelectorAll("button[data-attempt-id]")) {
      button.setAttribute("aria-pressed", String(button.dataset.attemptId === id));
    }

    fields.name.textContent = report.participant.name;
    fields.file.textContent = filename;
    fields.className.textContent = report.participant.className;
    fields.date.textContent = dateFormatter.format(Date.parse(report.submittedAt)) + " WIB";
    fields.duration.textContent = formatDuration(report.elapsedSeconds);
    fields.score.textContent = report.score.total + " / " + report.score.maximum;
    fields.correct.textContent = report.score.correct;
    fields.incorrect.textContent = report.score.incorrect;
    fields.unanswered.textContent = report.score.unanswered;
    responses.replaceChildren(...report.responses.slice()
      .sort((a, b) => a.questionId - b.questionId)
      .map(renderResponse));
  }

  function renderReportList() {
    const list = document.createDocumentFragment();
    for (const { report, filename } of session.reports.values()) {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "supervisor-report-button";
      button.dataset.attemptId = report.attemptId;
      button.title = filename;
      button.setAttribute("aria-pressed", String(session.selectedId === report.attemptId));

      const participant = document.createElement("span");
      participant.append(textElement("strong", report.participant.name), textElement("small", report.participant.className));
      button.append(participant, textElement("span", report.score.total + "/" + report.score.maximum, "supervisor-list-score"));
      item.append(button);
      list.append(item);
    }
    reportList.replaceChildren(list);
    empty.hidden = true;
    results.hidden = false;
    if (session.selectedId === null) showReport(session.reports.keys().next().value);
  }

  get("supervisor-open").addEventListener("click", () => {
    if (dialog.open) return;
    lock();
    dialog.showModal();
    pin.focus();
  });
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    if (!dialog.open) lock();
  });
  window.addEventListener("pagehide", () => {
    if (dialog.open) {
      dialog.close();
      lock();
    }
  });
  pin.addEventListener("input", clearAuthError);
  auth.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!dialog.open || session) return;
    if (pin.value !== "12341234") {
      pin.setAttribute("aria-invalid", "true");
      authError.textContent = "Kode pengawas salah. Silakan coba lagi.";
      pin.focus();
      pin.select();
      return;
    }

    session = { reports: new Map(), selectedId: null };
    auth.reset();
    clearAuthError();
    auth.hidden = true;
    dialog.dataset.unlocked = "";
    closeButton.textContent = "Keluar";
    fileInput.value = "";
    workspace.hidden = false;
    fileInput.focus();
  });

  fileInput.addEventListener("change", async () => {
    if (!dialog.open || !session || fileInput.disabled) return;
    const files = Array.from(fileInput.files);
    fileInput.value = "";
    if (files.length === 0) return;

    const currentSession = session;
    const restorePickerFocus = document.activeElement === fileInput;
    if (restorePickerFocus) closeButton.focus({ preventScroll: true });
    fileInput.disabled = true;
    importStatus.textContent = "Membaca " + files.length + " berkas…";
    importErrors.replaceChildren();
    importErrors.hidden = true;
    const imported = await Promise.allSettled(files.map(readSupervisorResult));
    if (!dialog.open || session !== currentSession) return;

    let added = 0;
    let duplicates = 0;
    const errors = [];
    imported.forEach((result, index) => {
      const filename = files[index].name;
      if (result.status === "rejected") {
        errors.push(textElement("li", filename + " — " + result.reason.message));
        return;
      }
      const report = result.value;
      if (session.reports.has(report.attemptId)) {
        duplicates += 1;
        return;
      }
      session.reports.set(report.attemptId, { report, filename });
      added += 1;
    });

    if (added > 0) renderReportList();
    const status = [added + " berkas berhasil ditambahkan."];
    if (duplicates > 0) status.push(duplicates + " berkas duplikat dilewati.");
    if (errors.length > 0) status.push(errors.length + " berkas gagal diimpor.");
    importStatus.textContent = status.join(" ");
    importErrors.replaceChildren(...errors);
    importErrors.hidden = errors.length === 0;
    fileInput.disabled = false;
    if (restorePickerFocus && document.activeElement === closeButton) fileInput.focus();
  });

  reportList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-attempt-id]");
    if (!button) return;
    showReport(button.dataset.attemptId);
    fields.name.focus();
  });
}

identityForm.addEventListener("input", (event) => {
  if (event.target === nameInput || event.target === classInput) event.target.setCustomValidity("");
});
identityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const participant = { name: nameInput.value.trim(), className: classInput.value.trim() };
  if (!participant.name) nameInput.setCustomValidity("Masukkan nama lengkap.");
  if (!participant.className) classInput.setCustomValidity("Masukkan kelas.");
  if (!identityForm.reportValidity()) return;
  void changeAttempt((current, now) => current ?? createAttempt(participant, now));
});

optionList.addEventListener("change", (event) => {
  if (event.target.matches("input[type='radio']")) void chooseAnswer(Number(event.target.value));
});
questionList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (button) navigateTo(Number(button.dataset.index));
});
get("clear-answer").addEventListener("click", () => void chooseAnswer(null));
get("previous-question").addEventListener("click", () => navigateTo(attempt.currentIndex - 1));
get("next-question").addEventListener("click", () => {
  if (attempt.currentIndex === questions.length - 1) void openSubmitDialog();
  else navigateTo(attempt.currentIndex + 1);
});
get("finish-button").addEventListener("click", () => void openSubmitDialog());
submitDialog.addEventListener("close", () => {
  if (submitDialog.returnValue !== "submit") return;
  const id = submitDialog.dataset.attempt;
  void changeAttempt((current, now) => current?.id === id && current.submittedAt === null
    ? { ...current, submittedAt: Math.max(current.startedAt, now), submissionReason: "manual" }
    : current);
});

get("download-result").addEventListener("click", downloadResult);
get("reset-attempt").addEventListener("click", () => {
  if (renderedMode !== "result" || !attempt.downloadRequested || resetDialog.open) return;
  resetDialog.dataset.attempt = attempt.id;
  resetDialog.returnValue = "cancel";
  resetDialog.showModal();
});
resetDialog.addEventListener("close", () => {
  if (resetDialog.returnValue !== "reset") return;
  const id = resetDialog.dataset.attempt;
  void changeAttempt((current) => current?.id === id && current.downloadRequested ? null : current);
});

get("storage-retry").addEventListener("click", () => void retryOperation?.());
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY || event.key === null) void changeAttempt(null, { passive: true });
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted) void changeAttempt(null, { passive: true });
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) void changeAttempt(null, { passive: true });
});

setInterval(() => {
  if (renderedMode !== "exam" || renderClock() > 0 || Date.now() < timeoutRetryAt) return;
  timeoutRetryAt = Date.now() + 5000;
  void changeAttempt(null, { passive: true });
}, 250);

initializeSupervisorMode();
void changeAttempt(null, { probe: true });
