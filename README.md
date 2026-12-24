# anak-anak.com

Situs bermain dan belajar untuk anak Indonesia usia 3–8 tahun. Situs statis tanpa proses build, ditayangkan lewat GitHub Pages dari cabang `main`.

- `index.html`: semua halaman, dipilih lewat tanda pagar (`#huruf`, `#angka`, `#warna`, `#cerita`, `#musik`, `#main`, `#orang-tua`)
- `gambar.js`: pustaka gambar SVG
- `data.js`: kata, cerita, gambar mewarnai, dan lagu
- `app.js`, `style.css`: logika dan tampilan
- `font/`: Andika dan Grandstander beserta lisensinya

Setelah mengubah CSS atau JS, naikkan angka `?v=` di `index.html`. Jangan mengubah urutan bagian pada gambar mewarnai di `data.js`, karena warna simpanan anak merujuk pada nomor urutnya.
