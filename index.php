<?php
?><!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SkinCare AI — Asisten Perawatan Kulit</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
<header class="topbar">
  <div class="brand"><span class="brand-mark">✿</span><div><b>SkinCare AI</b><small>Asisten perawatan kulit harian</small></div></div>
  <span class="connection"><i></i> AI Assistant</span>
</header>

<main class="layout">
  <aside class="sidebar">
    <h2>Profil kulit</h2>
    <p class="muted">Isi data singkat agar rekomendasi lebih sesuai.</p>
    <label>Jenis kulit</label>
    <select id="skinType">
      <option value="">Pilih jenis kulit</option>
      <option>Normal</option><option>Kering</option><option>Berminyak</option>
      <option>Kombinasi</option><option>Sensitif</option>
    </select>
    <label>Masalah kulit</label>
    <select id="skinConcern">
      <option value="">Pilih masalah kulit</option>
      <option>Jerawat</option><option>Komedo</option><option>Kusam</option>
      <option>Flek hitam</option><option>Kulit kering/dehidrasi</option>
      <option>Kemerahan/iritasi</option><option>Tidak ada masalah khusus</option>
    </select>
    <label>Tingkat sensitivitas</label>
    <select id="sensitivity">
      <option value="">Pilih tingkat sensitivitas</option>
      <option>Tidak sensitif</option><option>Cukup sensitif</option><option>Sangat sensitif</option>
    </select>
    <label>Kondisi cuaca</label>
    <select id="weather">
      <option value="">Pilih kondisi cuaca</option>
      <option>Panas/terik</option><option>Berawan</option><option>Hujan/lembap</option>
      <option>Dingin/kering</option>
    </select>
    <button class="secondary full" id="saveProfile">Gunakan profil ini</button>
    <div class="notice"><b>Catatan keamanan</b><p>Rekomendasi AI bersifat informasi umum, bukan diagnosis medis. Hentikan pemakaian jika muncul iritasi.</p></div>
    <button class="text-button" id="clearChat">＋ Percakapan baru</button>
  </aside>

  <section class="chat-panel">
    <div class="chat-heading">
      <div><h1>Konsultasi skincare</h1><p class="muted">Tanyakan rutinitas, kandungan, atau urutan pemakaian produk.</p></div>
      <span class="model-tag">OpenRouter · Free</span>
    </div>
    <div id="messages" class="messages">
      <div class="message ai"><div class="avatar">✿</div><div class="bubble"><b>Halo, Kak! 👋</b><p>Selamat datang di SkinCare AI. Ceritakan kondisi kulit atau produk yang sedang Kakak gunakan. Aku bisa membantu menyusun rutinitas pagi dan malam.</p></div></div>
    </div>
    <div class="suggestions">
      <button class="suggestion" data-prompt="Buatkan urutan skincare pagi dan malam untukku.">Urutan skincare pagi & malam</button>
      <button class="suggestion" data-prompt="Apa fungsi niacinamide dan bagaimana cara menggunakannya?">Tanya kandungan skincare</button>
      <button class="suggestion" data-prompt="Bagaimana cara merawat kulit saat cuaca panas?">Skincare saat cuaca panas</button>
    </div>
    <form id="chatForm" class="composer">
      <textarea id="userInput" rows="2" placeholder="Tulis pertanyaan skincare di sini..." required></textarea>
      <button id="sendButton" type="submit">Kirim <span>➤</span></button>
    </form>
    <div class="footnote">Jawaban dibuat oleh AI dan dapat keliru. Selalu periksa kecocokan produk pada kulit.</div>
  </section>
</main>

<div class="toast" id="toast"></div>
<script src="app.js"></script>
</body>
</html>
