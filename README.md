# SkinCare AI — Asisten Feedback dan Rekomendasi Perawatan Kulit

Aplikasi web berbasis AI untuk membantu pengguna mengevaluasi rutinitas skincare dan memperoleh saran perawatan kulit pagi dan malam. Proyek ini dibuat untuk memenuhi tujuan pembelajaran **Integrate Application with AI**.

## 1. Fitur Aplikasi

- **Konsultasi AI:** pengguna dapat bertanya mengenai perawatan kulit, kandungan skincare, dan urutan pemakaian produk.
- **Profil kulit:** pengguna dapat memasukkan jenis kulit, masalah kulit, sensitivitas, dan kondisi cuaca.
- **Feedback dari AI:** AI mengevaluasi rutinitas yang diceritakan pengguna, menjelaskan hal yang sudah baik, hal yang perlu diperhatikan, dan saran perbaikannya.
- **Rekomendasi pagi dan malam:** AI membantu menyusun rutinitas berdasarkan informasi pengguna.
- **Riwayat percakapan sementara:** percakapan tersedia selama halaman belum dimuat ulang.

## 2. Teknologi yang Digunakan

- HTML dan CSS untuk struktur serta tampilan.
- JavaScript untuk interaksi chat dan pengiriman data.
- PHP sebagai backend/API proxy agar API key tidak ditampilkan di browser.
- OpenRouter API dengan model `openrouter/free`.
- XAMPP (Apache dan PHP) untuk server lokal.

## 3. Manfaat

Aplikasi membantu pengguna memahami urutan penggunaan skincare, mengevaluasi rutinitas yang sedang dijalankan, serta memperoleh saran awal berdasarkan jenis dan kondisi kulit. Aplikasi ini merupakan alat bantu informasi, bukan pengganti diagnosis dokter kulit.

## 4. Workflow / Alur Kerja AI

1. Pengguna mengisi profil kulit dan menulis pertanyaan atau rutinitas skincare.
2. JavaScript mengambil pesan, riwayat percakapan, dan profil kulit.
3. Browser mengirim data ke `api/chat.php` pada server lokal.
4. PHP menyusun system prompt dan mengirim permintaan ke endpoint OpenRouter Chat Completions.
5. OpenRouter meneruskan permintaan ke model gratis yang tersedia.
6. Jawaban AI dikirim kembali oleh PHP dalam format JSON.
7. JavaScript menampilkan evaluasi dan rekomendasi AI pada halaman chat.

```text
Pengguna
   |
   v
Website (HTML/CSS/JavaScript)
   |
   v
PHP Backend (api/chat.php)
   |
   v
OpenRouter API (openrouter/free)
   |
   v
Jawaban AI
   |
   v
Ditampilkan di website
```

## 5. Cara Menjalankan di Server Lokal

### Persiapan

- Install XAMPP.
- Siapkan akun dan API key OpenRouter.
- Pastikan Apache, PHP cURL, dan ekstensi mbstring aktif.

### Langkah

1. Salin folder proyek ke `C:\xampp\htdocs\skincare-ai-openrouter`.
2. Duplikat `config.example.php`, lalu ubah nama duplikat menjadi `config.php`.
3. Buka `config.php` dan masukkan API key OpenRouter:

   ```php
   <?php
   define('OPENROUTER_API_KEY', 'MASUKKAN_API_KEY_MILIK_SENDIRI');
   ```

4. Jalankan Apache melalui XAMPP Control Panel.
5. Buka `http://localhost/skincare-ai-openrouter/`.
6. Isi profil kulit, lalu kirim pertanyaan untuk menguji integrasi AI.

Buat API key melalui: <https://openrouter.ai/keys>

## 6. Konfigurasi Keamanan dan Privasi

- API key disimpan di `config.php` pada sisi server, bukan di JavaScript.
- **Jangan mengunggah `config.php` ke GitHub.** File tersebut sudah dimasukkan ke `.gitignore`.
- Jangan menaruh API key langsung di `app.js`, `index.php`, atau README.
- Proyek ini tidak menggunakan database. Data profil dan percakapan digunakan untuk permintaan saat sesi berjalan dan tidak disimpan ke database.
- Untuk penggunaan publik, tambahkan HTTPS, pembatasan request, validasi input, dan pengelolaan secret yang sesuai.

## 7. Dokumentasi Foto / Video

Tambahkan bukti implementasi sebelum pengumpulan:
- Screenshot halaman utama SkinCare AI.
- Screenshot profil kulit yang sudah diisi.
- Screenshot pertanyaan yang dikirim pengguna.
- Screenshot jawaban feedback/evaluasi dari AI.
- Video singkat yang memperlihatkan proses input sampai jawaban AI muncul.

Simpan bukti pada folder `docs/` dan tampilkan di bagian ini, misalnya:

```markdown
![Halaman utama](docs/halaman-utama.png)
![Hasil feedback AI](docs/hasil-feedback-ai.png)
```

## 8. Batasan

- Model gratis OpenRouter bergantung pada ketersediaan model dan batas penggunaan provider.
- Jawaban AI dapat keliru atau tidak lengkap.
- Rekomendasi tidak menggantikan pemeriksaan tenaga medis.
- Aplikasi dijalankan pada server lokal; bukan layanan hosting publik.

## 9. Pengembang

Nama: [Isi nama]
NIM: [Isi NIM]
Kelas: [Isi kelas]
Mata kuliah: [Isi nama mata kuliah]
