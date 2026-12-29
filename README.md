# ovnstorage

Aset untuk [wsper-js](https://www.npmjs.com/package/wsper-js) dan Oblivinx.

| Direktori | Isi |
| --- | --- |
| `fonts` dan `assets` | Font, lisensi font dan gambar untuk renderer |
| `games` | Dataset kuis dan prompt |
| `islami` dan `primbon` | Koleksi bacaan dan budaya |
| `gallery` | Pratinjau kartu dan papan di halaman npm |
| `examples/cjs` | 293 contoh CommonJS (`.cjs`) teruji untuk seluruh modul & scraper `wsper-js` ([panduan](./examples/cjs/README.md)) |

`manifest.json` mencatat panjang byte dan SHA-256 setiap berkas runtime. Galeri dan `examples/cjs` dipakai untuk dokumentasi & contoh pemakaian. WSPER menggunakan revisi Git tertentu. Mengganti isi branch utama tidak mengubah cache versi yang sudah dipasang.

Gunakan `npx wsper-storage` dari proyek yang sudah memasang wsper-js 0.4.1 untuk mempersiapkan cache. Jalankan dengan akun sistem yang juga menjalankan aplikasi.

## Menjalankan Contoh CJS (`examples/cjs`)

```bash
npm install wsper-js
node examples/cjs/modules/01-ovn-cards-welcome.cjs
node examples/cjs/scrapers/anilist.cjs
```

Lihat daftar lengkap seluruh 14 modul inti + 279 adapter scraper beserta hasil uji nyata di [`examples/cjs/README.md`](./examples/cjs/README.md).
