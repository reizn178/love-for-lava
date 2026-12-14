# Love for Lava — Thank You, 2026 ♡

Website ucapan personal untuk Lava. Dibuat dengan HTML, CSS, JavaScript, Python, dan Flask. Musik lofi berupa melodi sintetis original melalui Web Audio API; musik dimulai setelah pengunjung menekan tombol Play lofi.

## Isi proyek

- `app.py` — server Flask
- `templates/index.html` — halaman website
- `static/style.css` — tampilan dan animasi
- `static/script.js` — interaksi dan musik lofi
- `requirements.txt` — paket Python
- `Procfile` dan `render.yaml` — konfigurasi deploy

## Menjalankan di HP Android

Cara yang relatif mudah adalah memakai aplikasi Python yang mendukung Flask (misalnya Pydroid 3).

1. Unduh dan buka Pydroid 3 dari sumber aplikasi tepercaya.
2. Ekstrak ZIP proyek ini di HP.
3. Di terminal Pydroid, jalankan: `pip install flask`
4. Buka file `app.py` dari folder proyek di editor Pydroid.
5. Jalankan `app.py`.
6. Buka browser HP dan kunjungi `http://127.0.0.1:5000`.

Catatan: alamat `127.0.0.1` hanya bisa dibuka di HP yang sedang menjalankan server tersebut. Preview HTML biasa di Acode tidak menjalankan Python/Flask.

## Hosting online gratis dengan GitHub + Render

1. Buat akun di https://github.com/ lalu login.
2. Buat repository baru, misalnya `love-for-lava`. Untuk kemudahan, pilih Public.
3. Upload semua isi folder proyek (bukan folder ZIP-nya) dengan susunan folder yang sama.
4. Buat akun atau login di https://render.com/ menggunakan GitHub.
5. Pilih **New** → **Web Service**, lalu hubungkan repository `love-for-lava`.
6. Isi pengaturan:
   - Runtime: Python
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn app:app`
7. Pilih paket yang tersedia, lalu tekan **Deploy Web Service**.
8. Setelah proses selesai, Render akan memberikan alamat seperti `https://nama-layanan.onrender.com`. Gunakan alamat yang benar-benar ditampilkan oleh Render.

Jika memakai file `render.yaml`, Render dapat membaca pengaturan layanan dari file tersebut saat membuat layanan baru.

## Membuat QR code

Setelah URL website online:
1. Salin URL HTTPS dari Render.
2. Buka situs pembuat QR tepercaya, misalnya https://www.qrcode-monkey.com/.
3. Tempel URL website, buat QR, lalu unduh hasilnya.
4. Uji scan QR dengan HP lain sebelum dicetak atau diberikan ke Lava.

## Catatan penting

- Musik harus dimulai lewat tombol karena browser HP umumnya memblokir autoplay.
- Musik lofi ini dibuat oleh kode, bukan lagu komersial/MP3.
- Render paket gratis dapat membuat layanan tidak aktif sementara setelah tidak digunakan; kunjungan pertama berikutnya mungkin perlu menunggu server aktif kembali. Ketentuan paket dapat berubah, jadi cek halaman harga Render.
- Jangan masukkan password, token, atau data pribadi ke repository.
