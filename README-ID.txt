CAMELUNGU100 — TIKFINITY NEON BLUE FOLLOW ALERT

DEPLOY KE VERCEL
1. Import repository ini ke Vercel.
2. Framework Preset: Other.
3. Build Command dan Output Directory dikosongkan.
4. Deploy sebagai static site.

UJI TAMPILAN
- Buka URL Vercel dengan ?demo=1 untuk preview otomatis.
- Tekan tombol T untuk memunculkan contoh alert.
- Tambahkan ?debug=1 untuk melihat status koneksi TikFinity.

INTEGRASI TIKFINITY
Script mencoba WebSocket lokal ws://127.0.0.1:21213/ dari browser yang membuka overlay.
TikFinity Desktop harus aktif pada PC yang sama.
PENTING: halaman Vercel menggunakan HTTPS, sedangkan Event API lokal menggunakan WS.
Browser atau embedded browser TikTok LIVE Studio dapat memblokir koneksi campuran ini.
Jika status debug menunjukkan koneksi gagal, dibutuhkan local bridge/tunnel yang menyediakan endpoint WSS aman; jangan menganggap koneksi sudah berhasil hanya karena halaman Vercel terbuka.

DESAIN
- Kanvas portrait 1080 x 1920 transparan.
- Neon Blue / Electric Cyan.
- Alert tampil sekitar 6 detik dengan animasi masuk/keluar.
- Menampilkan nama, username, dan foto profil jika payload Follow menyediakan field tersebut.
