# Menara Mandarin 中文塔

Web app belajar Mandarin HSK 1–4 untuk pekerja dewasa, dengan gamifikasi. Semua materi dalam Bahasa Indonesia, Hanzi, dan pinyin.

- 16 unit bertema kerja, 486 kata inti (HSK 2.0 level 1–4), tata bahasa, dan dialog kantor
- Flashcard dengan pengulangan berjarak (1, 2, 4, 8, 16 hari)
- Kuis arti, nada pinyin, dan dengar; susun kalimat; boss per unit
- XP, level jabatan, streak harian, target harian, 20 cap 印章

## Menjalankan

Satu file statis: buka `index.html` di browser. Progres tersimpan di localStorage browser.

## Mengubah materi

Edit `src/data.js` (kosakata, tata bahasa, dialog) atau `src/app.html` (tampilan dan logika), lalu jalankan:

```
python3 build.py
```

## Deploy ke GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: `main` / `(root)` → Save.
