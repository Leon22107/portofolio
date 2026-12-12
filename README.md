# Portofolio Leonard Sutjiadi

Landing page portofolio statis (HTML, CSS, JavaScript tanpa framework) dengan kode berlapis.

## Struktur

```
index.html            markup halaman
css/                  tokens (warna + FONT GROUP), base, header, hero, sections, work, experience, contact, responsive
data/projects.json    daftar proyek untuk "Selected Work"
src/
  main.js             composition root: merakit semua layer
  config.js           email kontak, lokasi data
  models/             Project: bentuk dan pembersihan data
  repositories/       DATA LAYER: JSON, database Claude, fallback
  services/           SERVICE LAYER: aturan bisnis (urutkan, hitung)
  views/              VIEW: menggambar kartu proyek dan statistik
  controllers/        CONTROLLER: proyek, form kontak, tema
build.mjs             gabungkan semuanya jadi dist/index.html (satu file)
```

Alur data: `Repository -> Service -> Controller -> View`. Mengganti sumber data cukup mengubah `src/repositories/index.js`.

## Menjalankan

```bash
npm start            # buka http://localhost:8000
```

Jangan buka `index.html` langsung dengan klik dua kali: browser memblokir ES module dari `file://`.

## Menambah proyek

Edit `data/projects.json` (urutan tampil mengikuti `order`). Hanya link `https://` yang dipakai.

```json
[
  {
    "title": "Nama Proyek",
    "category": "Web App",
    "desc": "Satu atau dua kalimat tentang proyek.",
    "tags": ["Laravel", "MySQL"],
    "demo": "https://contoh.com",
    "github": "https://github.com/username/repo",
    "image": "https://contoh.com/gambar.png",
    "order": 1
  }
]
```

## Mengubah font

Buka `css/tokens.css`, blok `FONT GROUP` (font, ukuran, ketebalan). Jika ganti keluarga font, ubah juga URL Google Fonts di `index.html`.

## Deploy ke GitHub Pages

1. Push ke GitHub (branch `main`).
2. Settings, Pages, Source: *Deploy from a branch*, pilih `main` dan folder `/ (root)`.
3. Situs aktif di `https://<username>.github.io/<nama-repo>/`.

## Build satu file (opsional)

```bash
npm install
npm run build        # hasil: dist/index.html
```
