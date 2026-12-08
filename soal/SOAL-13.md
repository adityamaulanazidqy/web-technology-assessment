> [Kembali ke daftar soal](../README.md#daftar-soal)
> [← Soal sebelumnya](SOAL-12.md) · [Soal berikutnya →](SOAL-14.md)

# Soal 13 — Canvas Hover: Bola Mengikuti Mouse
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
