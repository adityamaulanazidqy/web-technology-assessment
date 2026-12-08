"use strict";

const EXAM_ID = "lks-web-technologies-jombang-2027";
const SCHEMA_VERSION = 1;
const STORAGE_KEY = EXAM_ID + ":attempt:v1";
const TIME_LIMIT_MS = 60 * 60 * 1000;
const POINTS_PER_QUESTION = 4;
const OPTION_LETTERS = ["A", "B", "C", "D"];

const groups = [
  "Bagian A · HTML, CSS, dan Antarmuka",
  "Bagian B · JavaScript, DOM, dan Visualisasi Data",
  "Bagian C · Virus Slayer",
  "Bagian D · Target Practice"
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
    version: SCHEMA_VERSION,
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
  if (!value || value.version !== SCHEMA_VERSION || !validIdentity(value.id)) return false;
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
  return groups[3];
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

function renderClock() {
  const remaining = Math.max(0, Math.min(TIME_LIMIT_MS, attempt.deadlineAt - Date.now()));
  const seconds = Math.ceil(remaining / 1000);
  const minutes = Math.floor(seconds / 60);
  const text = numberFormatter.format(minutes) + ":" + numberFormatter.format(seconds % 60);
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

void changeAttempt(null, { probe: true });
