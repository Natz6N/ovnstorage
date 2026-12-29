# Contoh CommonJS (`.cjs`) — `wsper-js`

Koleksi lengkap contoh CommonJS (`.cjs`) yang dapat langsung dijalankan untuk seluruh modul inti dan seluruh adapter scraper pada **`wsper-js` (`0.4.x`)**.
Setiap file `.cjs` sudah memuat:

- **Cara eksekusi (`Cara exec`)** di header file.
- **Loader env runtime (`_shared.cjs`)** tanpa menyimpan secret/token/cookie di dalam kode.
- **Hasil uji nyata (`=== RESPONSE TEST NYATA ===`)** yang tercatat langsung dari eksekusi lokal.
- Untuk seluruh output gambar/media yang lulus validasi magic bytes, payload biner diganti dengan penanda:
  `"keterangan ini valid coba sendiri jangan manja"`.

## Prasyarat & Cara Eksekusi

```bash
# 1. Pasang wsper-js (jika dijalankan dari repo ovnstorage terpisah)
npm install wsper-js

# 2. (Opsional) Siapkan aset cache ovnstorage untuk modul kartu/game/canvas
npx wsper-storage

# 3. Jalankan salah satu example modul inti
node examples/cjs/modules/01-ovn-cards-welcome.cjs
node examples/cjs/modules/05-ovn-games-boards.cjs

# 4. Jalankan salah satu example scraper
node examples/cjs/scrapers/anilist.cjs
node examples/cjs/scrapers/goqr.cjs

# 5. Jalankan ulang seluruh suite & perbarui komentar response nyata
node examples/cjs/run-all.cjs --only=modules
node examples/cjs/run-all.cjs --only=scrapers --concurrency=12 --timeout=20000
node examples/cjs/run-all.cjs --only=scrapers --filter=anilist,goqr
```

### Konfigurasi Environment (`.env`)

Helper [`_shared.cjs`](./_shared.cjs) membaca variabel environment secara otomatis saat runtime (tanpa menimpa `process.env` yang sudah diset) dari:

1. `.env` pada direktori kerja saat ini
2. `scratch/.env.live` & `scratch/three-check/live.env` (jika dijalankan dari repo `wsper-js`)
3. `../Oblivinx-v3/.env` (jika tersedia berdampingan)

Semua adapter publik tetap berjalan tanpa `.env`. Adapter yang memerlukan sesi akun (mis. `WSPER_INSTAGRAM_COOKIE`, `WSPER_SPOTIFY_CLIENT_ID`, `WSPER_GEMINI_COOKIE`, `HIWAIFU_TOKEN`, `REMOVEBG_API_KEY`, dll.) akan otomatis memakai kredensial dari `.env` lokal Anda saat runtime.

## Ringkasan Hasil Uji Nyata

| Kategori | Total | `OK` | `API_ERROR` | `TIMEOUT` | `EMPTY` | `RUNTIME_ERROR` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Modul Inti (`modules/`) | 14 | 14 | 0 | 0 | 0 | 0 |
| Scraper Adapter (`scrapers/`) | 279 | 191 | 82 | 5 | 1 | 0 |
| **Total** | **293** | **205** | **82** | **5** | **1** | **0** |

> Catatan: Status `API_ERROR` / `TIMEOUT` / `EMPTY` pada sebagian scraper mencerminkan kondisi layanan upstream saat pengujian (mis. blokir wilayah/Cloudflare, domain berubah, cookie/API key belum diisi atau kedaluwarsa, atau sampel URL generik) — seluruh response dicatat apa adanya tanpa manipulasi.

## Daftar Modul Inti (`modules/` — 14 File)

| File | Status | Durasi | Cara Exec |
| --- | --- | ---: | --- |
| [01-ovn-cards-welcome.cjs](./modules/01-ovn-cards-welcome.cjs) | `OK` | 3336 ms | `node examples/cjs/modules/01-ovn-cards-welcome.cjs` |
| [02-ovn-cards-ping.cjs](./modules/02-ovn-cards-ping.cjs) | `OK` | 2524 ms | `node examples/cjs/modules/02-ovn-cards-ping.cjs` |
| [03-ovn-cards-member.cjs](./modules/03-ovn-cards-member.cjs) | `OK` | 2457 ms | `node examples/cjs/modules/03-ovn-cards-member.cjs` |
| [04-ovn-games-quizzes.cjs](./modules/04-ovn-games-quizzes.cjs) | `OK` | 3040 ms | `node examples/cjs/modules/04-ovn-games-quizzes.cjs` |
| [05-ovn-games-boards.cjs](./modules/05-ovn-games-boards.cjs) | `OK` | 4763 ms | `node examples/cjs/modules/05-ovn-games-boards.cjs` |
| [06-ovn-games-collections.cjs](./modules/06-ovn-games-collections.cjs) | `OK` | 1411 ms | `node examples/cjs/modules/06-ovn-games-collections.cjs` |
| [07-ovn-storage.cjs](./modules/07-ovn-storage.cjs) | `OK` | 1433 ms | `node examples/cjs/modules/07-ovn-storage.cjs` |
| [08-ovn-canvas.cjs](./modules/08-ovn-canvas.cjs) | `OK` | 10174 ms | `node examples/cjs/modules/08-ovn-canvas.cjs` |
| [09-creation.cjs](./modules/09-creation.cjs) | `OK` | 1543 ms | `node examples/cjs/modules/09-creation.cjs` |
| [10-image-tools.cjs](./modules/10-image-tools.cjs) | `OK` | 1436 ms | `node examples/cjs/modules/10-image-tools.cjs` |
| [11-brat-sticker.cjs](./modules/11-brat-sticker.cjs) | `OK` | 2294 ms | `node examples/cjs/modules/11-brat-sticker.cjs` |
| [12-chart.cjs](./modules/12-chart.cjs) | `OK` | 1444 ms | `node examples/cjs/modules/12-chart.cjs` |
| [13-number-country.cjs](./modules/13-number-country.cjs) | `OK` | 1412 ms | `node examples/cjs/modules/13-number-country.cjs` |
| [14-wsper-facade.cjs](./modules/14-wsper-facade.cjs) | `OK` | 1409 ms | `node examples/cjs/modules/14-wsper-facade.cjs` |

## Daftar Adapter Scraper (`scrapers/` — 279 File)

<details>
<summary>Lihat seluruh 279 example scraper (191 OK, 82 API_ERROR, 5 TIMEOUT, 1 EMPTY)</summary>

| Adapter | Status | Durasi | Cara Exec |
| --- | --- | ---: | --- |
| [aceimg.cjs](./scrapers/aceimg.cjs) | `OK` | 5575 ms | `node examples/cjs/scrapers/aceimg.cjs` |
| [aio.cjs](./scrapers/aio.cjs) | `API_ERROR` | 5076 ms | `node examples/cjs/scrapers/aio.cjs` |
| [aladhan.cjs](./scrapers/aladhan.cjs) | `OK` | 4032 ms | `node examples/cjs/scrapers/aladhan.cjs` |
| [alkitab.cjs](./scrapers/alkitab.cjs) | `OK` | 4355 ms | `node examples/cjs/scrapers/alkitab.cjs` |
| [allthebabes.cjs](./scrapers/allthebabes.cjs) | `OK` | 5088 ms | `node examples/cjs/scrapers/allthebabes.cjs` |
| [alqanime.cjs](./scrapers/alqanime.cjs) | `API_ERROR` | 5733 ms | `node examples/cjs/scrapers/alqanime.cjs` |
| [anichin.cjs](./scrapers/anichin.cjs) | `API_ERROR` | 6918 ms | `node examples/cjs/scrapers/anichin.cjs` |
| [anilist.cjs](./scrapers/anilist.cjs) | `OK` | 4145 ms | `node examples/cjs/scrapers/anilist.cjs` |
| [anime-quote.cjs](./scrapers/anime-quote.cjs) | `OK` | 10840 ms | `node examples/cjs/scrapers/anime-quote.cjs` |
| [anime-random.cjs](./scrapers/anime-random.cjs) | `OK` | 3316 ms | `node examples/cjs/scrapers/anime-random.cjs` |
| [apple-music.cjs](./scrapers/apple-music.cjs) | `OK` | 3927 ms | `node examples/cjs/scrapers/apple-music.cjs` |
| [arena-ai.cjs](./scrapers/arena-ai.cjs) | `API_ERROR` | 4991 ms | `node examples/cjs/scrapers/arena-ai.cjs` |
| [artic.cjs](./scrapers/artic.cjs) | `API_ERROR` | 3129 ms | `node examples/cjs/scrapers/artic.cjs` |
| [artyde.cjs](./scrapers/artyde.cjs) | `OK` | 3823 ms | `node examples/cjs/scrapers/artyde.cjs` |
| [arxiv.cjs](./scrapers/arxiv.cjs) | `OK` | 4215 ms | `node examples/cjs/scrapers/arxiv.cjs` |
| [attp.cjs](./scrapers/attp.cjs) | `API_ERROR` | 3541 ms | `node examples/cjs/scrapers/attp.cjs` |
| [bank-indonesia.cjs](./scrapers/bank-indonesia.cjs) | `API_ERROR` | 4125 ms | `node examples/cjs/scrapers/bank-indonesia.cjs` |
| [bilibili.cjs](./scrapers/bilibili.cjs) | `OK` | 4294 ms | `node examples/cjs/scrapers/bilibili.cjs` |
| [bimas-islam.cjs](./scrapers/bimas-islam.cjs) | `OK` | 3746 ms | `node examples/cjs/scrapers/bimas-islam.cjs` |
| [binance.cjs](./scrapers/binance.cjs) | `API_ERROR` | 4008 ms | `node examples/cjs/scrapers/binance.cjs` |
| [bluesky.cjs](./scrapers/bluesky.cjs) | `OK` | 3447 ms | `node examples/cjs/scrapers/bluesky.cjs` |
| [bmkg.cjs](./scrapers/bmkg.cjs) | `OK` | 3533 ms | `node examples/cjs/scrapers/bmkg.cjs` |
| [books-toscrape.cjs](./scrapers/books-toscrape.cjs) | `OK` | 4298 ms | `node examples/cjs/scrapers/books-toscrape.cjs` |
| [bps.cjs](./scrapers/bps.cjs) | `OK` | 4480 ms | `node examples/cjs/scrapers/bps.cjs` |
| [brailleaagen.cjs](./scrapers/brailleaagen.cjs) | `API_ERROR` | 4107 ms | `node examples/cjs/scrapers/brailleaagen.cjs` |
| [brat.cjs](./scrapers/brat.cjs) | `OK` | 5900 ms | `node examples/cjs/scrapers/brat.cjs` |
| [bundlephobia.cjs](./scrapers/bundlephobia.cjs) | `OK` | 3356 ms | `node examples/cjs/scrapers/bundlephobia.cjs` |
| [cai.cjs](./scrapers/cai.cjs) | `EMPTY` | 28107 ms | `node examples/cjs/scrapers/cai.cjs` |
| [capcut.cjs](./scrapers/capcut.cjs) | `API_ERROR` | 4814 ms | `node examples/cjs/scrapers/capcut.cjs` |
| [cheapshark.cjs](./scrapers/cheapshark.cjs) | `OK` | 3429 ms | `node examples/cjs/scrapers/cheapshark.cjs` |
| [civitai.cjs](./scrapers/civitai.cjs) | `OK` | 3309 ms | `node examples/cjs/scrapers/civitai.cjs` |
| [cleveland-art.cjs](./scrapers/cleveland-art.cjs) | `OK` | 4256 ms | `node examples/cjs/scrapers/cleveland-art.cjs` |
| [clinical-trials.cjs](./scrapers/clinical-trials.cjs) | `OK` | 3942 ms | `node examples/cjs/scrapers/clinical-trials.cjs` |
| [codashop.cjs](./scrapers/codashop.cjs) | `API_ERROR` | 3995 ms | `node examples/cjs/scrapers/codashop.cjs` |
| [code-to-image.cjs](./scrapers/code-to-image.cjs) | `OK` | 1945 ms | `node examples/cjs/scrapers/code-to-image.cjs` |
| [coingecko.cjs](./scrapers/coingecko.cjs) | `OK` | 4090 ms | `node examples/cjs/scrapers/coingecko.cjs` |
| [crates.cjs](./scrapers/crates.cjs) | `OK` | 3597 ms | `node examples/cjs/scrapers/crates.cjs` |
| [crossref.cjs](./scrapers/crossref.cjs) | `OK` | 8040 ms | `node examples/cjs/scrapers/crossref.cjs` |
| [crtsh.cjs](./scrapers/crtsh.cjs) | `API_ERROR` | 5121 ms | `node examples/cjs/scrapers/crtsh.cjs` |
| [cuaca.cjs](./scrapers/cuaca.cjs) | `API_ERROR` | 8052 ms | `node examples/cjs/scrapers/cuaca.cjs` |
| [cve.cjs](./scrapers/cve.cjs) | `OK` | 3437 ms | `node examples/cjs/scrapers/cve.cjs` |
| [dailymotion.cjs](./scrapers/dailymotion.cjs) | `API_ERROR` | 2915 ms | `node examples/cjs/scrapers/dailymotion.cjs` |
| [data-europa.cjs](./scrapers/data-europa.cjs) | `OK` | 4038 ms | `node examples/cjs/scrapers/data-europa.cjs` |
| [data-gov-au.cjs](./scrapers/data-gov-au.cjs) | `API_ERROR` | 4863 ms | `node examples/cjs/scrapers/data-gov-au.cjs` |
| [data-gov-uk.cjs](./scrapers/data-gov-uk.cjs) | `OK` | 4505 ms | `node examples/cjs/scrapers/data-gov-uk.cjs` |
| [data-gov.cjs](./scrapers/data-gov.cjs) | `API_ERROR` | 4640 ms | `node examples/cjs/scrapers/data-gov.cjs` |
| [datacite.cjs](./scrapers/datacite.cjs) | `OK` | 24504 ms | `node examples/cjs/scrapers/datacite.cjs` |
| [datamuse.cjs](./scrapers/datamuse.cjs) | `OK` | 2857 ms | `node examples/cjs/scrapers/datamuse.cjs` |
| [dbpedia.cjs](./scrapers/dbpedia.cjs) | `TIMEOUT` | 35041 ms | `node examples/cjs/scrapers/dbpedia.cjs` |
| [deepai.cjs](./scrapers/deepai.cjs) | `OK` | 7220 ms | `node examples/cjs/scrapers/deepai.cjs` |
| [deepseek.cjs](./scrapers/deepseek.cjs) | `OK` | 2476 ms | `node examples/cjs/scrapers/deepseek.cjs` |
| [detik-news.cjs](./scrapers/detik-news.cjs) | `OK` | 4111 ms | `node examples/cjs/scrapers/detik-news.cjs` |
| [dev-community.cjs](./scrapers/dev-community.cjs) | `OK` | 3432 ms | `node examples/cjs/scrapers/dev-community.cjs` |
| [dictionary.cjs](./scrapers/dictionary.cjs) | `OK` | 2763 ms | `node examples/cjs/scrapers/dictionary.cjs` |
| [digimon.cjs](./scrapers/digimon.cjs) | `OK` | 3069 ms | `node examples/cjs/scrapers/digimon.cjs` |
| [disney.cjs](./scrapers/disney.cjs) | `OK` | 3642 ms | `node examples/cjs/scrapers/disney.cjs` |
| [dnd5e.cjs](./scrapers/dnd5e.cjs) | `OK` | 3104 ms | `node examples/cjs/scrapers/dnd5e.cjs` |
| [dockerhub.cjs](./scrapers/dockerhub.cjs) | `OK` | 2845 ms | `node examples/cjs/scrapers/dockerhub.cjs` |
| [donghub.cjs](./scrapers/donghub.cjs) | `OK` | 5107 ms | `node examples/cjs/scrapers/donghub.cjs` |
| [downr.cjs](./scrapers/downr.cjs) | `API_ERROR` | 3320 ms | `node examples/cjs/scrapers/downr.cjs` |
| [dragonball.cjs](./scrapers/dragonball.cjs) | `OK` | 3068 ms | `node examples/cjs/scrapers/dragonball.cjs` |
| [drakor.cjs](./scrapers/drakor.cjs) | `API_ERROR` | 3806 ms | `node examples/cjs/scrapers/drakor.cjs` |
| [dramabox.cjs](./scrapers/dramabox.cjs) | `OK` | 3775 ms | `node examples/cjs/scrapers/dramabox.cjs` |
| [dreamina.cjs](./scrapers/dreamina.cjs) | `API_ERROR` | 3095 ms | `node examples/cjs/scrapers/dreamina.cjs` |
| [dreemy.cjs](./scrapers/dreemy.cjs) | `OK` | 2913 ms | `node examples/cjs/scrapers/dreemy.cjs` |
| [drowify.cjs](./scrapers/drowify.cjs) | `OK` | 4282 ms | `node examples/cjs/scrapers/drowify.cjs` |
| [ecb.cjs](./scrapers/ecb.cjs) | `OK` | 4004 ms | `node examples/cjs/scrapers/ecb.cjs` |
| [edge-tts.cjs](./scrapers/edge-tts.cjs) | `OK` | 2159 ms | `node examples/cjs/scrapers/edge-tts.cjs` |
| [emailnator.cjs](./scrapers/emailnator.cjs) | `OK` | 3188 ms | `node examples/cjs/scrapers/emailnator.cjs` |
| [eonet.cjs](./scrapers/eonet.cjs) | `OK` | 3337 ms | `node examples/cjs/scrapers/eonet.cjs` |
| [europe-pmc.cjs](./scrapers/europe-pmc.cjs) | `OK` | 5701 ms | `node examples/cjs/scrapers/europe-pmc.cjs` |
| [exploit-db.cjs](./scrapers/exploit-db.cjs) | `OK` | 2372 ms | `node examples/cjs/scrapers/exploit-db.cjs` |
| [facebook.cjs](./scrapers/facebook.cjs) | `OK` | 3322 ms | `node examples/cjs/scrapers/facebook.cjs` |
| [faceswap-v2.cjs](./scrapers/faceswap-v2.cjs) | `API_ERROR` | 4833 ms | `node examples/cjs/scrapers/faceswap-v2.cjs` |
| [faceswap.cjs](./scrapers/faceswap.cjs) | `API_ERROR` | 4883 ms | `node examples/cjs/scrapers/faceswap.cjs` |
| [federal-register.cjs](./scrapers/federal-register.cjs) | `OK` | 3657 ms | `node examples/cjs/scrapers/federal-register.cjs` |
| [figshare.cjs](./scrapers/figshare.cjs) | `OK` | 2623 ms | `node examples/cjs/scrapers/figshare.cjs` |
| [folk.cjs](./scrapers/folk.cjs) | `OK` | 2302 ms | `node examples/cjs/scrapers/folk.cjs` |
| [foreign-news.cjs](./scrapers/foreign-news.cjs) | `OK` | 3519 ms | `node examples/cjs/scrapers/foreign-news.cjs` |
| [freesound.cjs](./scrapers/freesound.cjs) | `OK` | 3755 ms | `node examples/cjs/scrapers/freesound.cjs` |
| [futuretools.cjs](./scrapers/futuretools.cjs) | `OK` | 4105 ms | `node examples/cjs/scrapers/futuretools.cjs` |
| [galleryepic.cjs](./scrapers/galleryepic.cjs) | `OK` | 3212 ms | `node examples/cjs/scrapers/galleryepic.cjs` |
| [gamebanana.cjs](./scrapers/gamebanana.cjs) | `OK` | 3023 ms | `node examples/cjs/scrapers/gamebanana.cjs` |
| [gamerpower.cjs](./scrapers/gamerpower.cjs) | `OK` | 2804 ms | `node examples/cjs/scrapers/gamerpower.cjs` |
| [gbif.cjs](./scrapers/gbif.cjs) | `OK` | 3684 ms | `node examples/cjs/scrapers/gbif.cjs` |
| [gdrive.cjs](./scrapers/gdrive.cjs) | `API_ERROR` | 4741 ms | `node examples/cjs/scrapers/gdrive.cjs` |
| [gemini.cjs](./scrapers/gemini.cjs) | `API_ERROR` | 2338 ms | `node examples/cjs/scrapers/gemini.cjs` |
| [genius.cjs](./scrapers/genius.cjs) | `API_ERROR` | 2675 ms | `node examples/cjs/scrapers/genius.cjs` |
| [genshinimpact.cjs](./scrapers/genshinimpact.cjs) | `API_ERROR` | 2182 ms | `node examples/cjs/scrapers/genshinimpact.cjs` |
| [getrends.cjs](./scrapers/getrends.cjs) | `API_ERROR` | 3047 ms | `node examples/cjs/scrapers/getrends.cjs` |
| [ghibli.cjs](./scrapers/ghibli.cjs) | `OK` | 3156 ms | `node examples/cjs/scrapers/ghibli.cjs` |
| [github.cjs](./scrapers/github.cjs) | `OK` | 3671 ms | `node examples/cjs/scrapers/github.cjs` |
| [gofile.cjs](./scrapers/gofile.cjs) | `OK` | 6191 ms | `node examples/cjs/scrapers/gofile.cjs` |
| [google-fonts.cjs](./scrapers/google-fonts.cjs) | `OK` | 3200 ms | `node examples/cjs/scrapers/google-fonts.cjs` |
| [google-image.cjs](./scrapers/google-image.cjs) | `OK` | 2698 ms | `node examples/cjs/scrapers/google-image.cjs` |
| [google-trends.cjs](./scrapers/google-trends.cjs) | `OK` | 2962 ms | `node examples/cjs/scrapers/google-trends.cjs` |
| [goqr.cjs](./scrapers/goqr.cjs) | `OK` | 4406 ms | `node examples/cjs/scrapers/goqr.cjs` |
| [gutendex.cjs](./scrapers/gutendex.cjs) | `TIMEOUT` | 35029 ms | `node examples/cjs/scrapers/gutendex.cjs` |
| [hacker-news.cjs](./scrapers/hacker-news.cjs) | `OK` | 6490 ms | `node examples/cjs/scrapers/hacker-news.cjs` |
| [hal.cjs](./scrapers/hal.cjs) | `OK` | 3545 ms | `node examples/cjs/scrapers/hal.cjs` |
| [halodoc.cjs](./scrapers/halodoc.cjs) | `OK` | 3008 ms | `node examples/cjs/scrapers/halodoc.cjs` |
| [hangar.cjs](./scrapers/hangar.cjs) | `OK` | 3762 ms | `node examples/cjs/scrapers/hangar.cjs` |
| [hex.cjs](./scrapers/hex.cjs) | `OK` | 4515 ms | `node examples/cjs/scrapers/hex.cjs` |
| [hibp.cjs](./scrapers/hibp.cjs) | `OK` | 3043 ms | `node examples/cjs/scrapers/hibp.cjs` |
| [hiwaifu.cjs](./scrapers/hiwaifu.cjs) | `API_ERROR` | 1831 ms | `node examples/cjs/scrapers/hiwaifu.cjs` |
| [hok-info.cjs](./scrapers/hok-info.cjs) | `OK` | 4153 ms | `node examples/cjs/scrapers/hok-info.cjs` |
| [howlongtobeat.cjs](./scrapers/howlongtobeat.cjs) | `OK` | 1891 ms | `node examples/cjs/scrapers/howlongtobeat.cjs` |
| [html-to-jpg.cjs](./scrapers/html-to-jpg.cjs) | `API_ERROR` | 8471 ms | `node examples/cjs/scrapers/html-to-jpg.cjs` |
| [httpbin.cjs](./scrapers/httpbin.cjs) | `OK` | 3983 ms | `node examples/cjs/scrapers/httpbin.cjs` |
| [huggingface.cjs](./scrapers/huggingface.cjs) | `OK` | 3530 ms | `node examples/cjs/scrapers/huggingface.cjs` |
| [igdl2.cjs](./scrapers/igdl2.cjs) | `API_ERROR` | 7216 ms | `node examples/cjs/scrapers/igdl2.cjs` |
| [igdl3.cjs](./scrapers/igdl3.cjs) | `API_ERROR` | 9167 ms | `node examples/cjs/scrapers/igdl3.cjs` |
| [ikiru-manga.cjs](./scrapers/ikiru-manga.cjs) | `API_ERROR` | 4117 ms | `node examples/cjs/scrapers/ikiru-manga.cjs` |
| [image.cjs](./scrapers/image.cjs) | `OK` | 2508 ms | `node examples/cjs/scrapers/image.cjs` |
| [img-upscaler.cjs](./scrapers/img-upscaler.cjs) | `OK` | 33624 ms | `node examples/cjs/scrapers/img-upscaler.cjs` |
| [imgdrop.cjs](./scrapers/imgdrop.cjs) | `API_ERROR` | 3058 ms | `node examples/cjs/scrapers/imgdrop.cjs` |
| [imgflip.cjs](./scrapers/imgflip.cjs) | `OK` | 3665 ms | `node examples/cjs/scrapers/imgflip.cjs` |
| [inaturalist.cjs](./scrapers/inaturalist.cjs) | `OK` | 3638 ms | `node examples/cjs/scrapers/inaturalist.cjs` |
| [inspirehep.cjs](./scrapers/inspirehep.cjs) | `OK` | 4297 ms | `node examples/cjs/scrapers/inspirehep.cjs` |
| [instagram.cjs](./scrapers/instagram.cjs) | `API_ERROR` | 1734 ms | `node examples/cjs/scrapers/instagram.cjs` |
| [internet-archive.cjs](./scrapers/internet-archive.cjs) | `OK` | 3534 ms | `node examples/cjs/scrapers/internet-archive.cjs` |
| [isitdownrightnow.cjs](./scrapers/isitdownrightnow.cjs) | `API_ERROR` | 5556 ms | `node examples/cjs/scrapers/isitdownrightnow.cjs` |
| [isthereanydeal.cjs](./scrapers/isthereanydeal.cjs) | `OK` | 1769 ms | `node examples/cjs/scrapers/isthereanydeal.cjs` |
| [itch.cjs](./scrapers/itch.cjs) | `OK` | 1653 ms | `node examples/cjs/scrapers/itch.cjs` |
| [jabarprov.cjs](./scrapers/jabarprov.cjs) | `API_ERROR` | 1917 ms | `node examples/cjs/scrapers/jabarprov.cjs` |
| [jadwal-tv.cjs](./scrapers/jadwal-tv.cjs) | `OK` | 2110 ms | `node examples/cjs/scrapers/jadwal-tv.cjs` |
| [jokeapi.cjs](./scrapers/jokeapi.cjs) | `OK` | 1980 ms | `node examples/cjs/scrapers/jokeapi.cjs` |
| [jsonyaml.cjs](./scrapers/jsonyaml.cjs) | `OK` | 2160 ms | `node examples/cjs/scrapers/jsonyaml.cjs` |
| [kappa.cjs](./scrapers/kappa.cjs) | `API_ERROR` | 3836 ms | `node examples/cjs/scrapers/kappa.cjs` |
| [kbbi.cjs](./scrapers/kbbi.cjs) | `OK` | 2830 ms | `node examples/cjs/scrapers/kbbi.cjs` |
| [kemendag.cjs](./scrapers/kemendag.cjs) | `API_ERROR` | 3158 ms | `node examples/cjs/scrapers/kemendag.cjs` |
| [knowyourmeme.cjs](./scrapers/knowyourmeme.cjs) | `OK` | 3779 ms | `node examples/cjs/scrapers/knowyourmeme.cjs` |
| [komikindo.cjs](./scrapers/komikindo.cjs) | `API_ERROR` | 3140 ms | `node examples/cjs/scrapers/komikindo.cjs` |
| [kompas-news.cjs](./scrapers/kompas-news.cjs) | `OK` | 2743 ms | `node examples/cjs/scrapers/kompas-news.cjs` |
| [launch-library.cjs](./scrapers/launch-library.cjs) | `OK` | 1740 ms | `node examples/cjs/scrapers/launch-library.cjs` |
| [likee.cjs](./scrapers/likee.cjs) | `API_ERROR` | 2671 ms | `node examples/cjs/scrapers/likee.cjs` |
| [liquipedia.cjs](./scrapers/liquipedia.cjs) | `OK` | 5361 ms | `node examples/cjs/scrapers/liquipedia.cjs` |
| [litterbox.cjs](./scrapers/litterbox.cjs) | `API_ERROR` | 4245 ms | `node examples/cjs/scrapers/litterbox.cjs` |
| [lizlis.cjs](./scrapers/lizlis.cjs) | `OK` | 2207 ms | `node examples/cjs/scrapers/lizlis.cjs` |
| [lyrics.cjs](./scrapers/lyrics.cjs) | `OK` | 3717 ms | `node examples/cjs/scrapers/lyrics.cjs` |
| [mangatoon.cjs](./scrapers/mangatoon.cjs) | `OK` | 2965 ms | `node examples/cjs/scrapers/mangatoon.cjs` |
| [mcaddon.cjs](./scrapers/mcaddon.cjs) | `OK` | 3945 ms | `node examples/cjs/scrapers/mcaddon.cjs` |
| [mconverter.cjs](./scrapers/mconverter.cjs) | `OK` | 4062 ms | `node examples/cjs/scrapers/mconverter.cjs` |
| [mcsrvstat.cjs](./scrapers/mcsrvstat.cjs) | `OK` | 2818 ms | `node examples/cjs/scrapers/mcsrvstat.cjs` |
| [mediafire.cjs](./scrapers/mediafire.cjs) | `API_ERROR` | 4931 ms | `node examples/cjs/scrapers/mediafire.cjs` |
| [mediawiki.cjs](./scrapers/mediawiki.cjs) | `API_ERROR` | 13262 ms | `node examples/cjs/scrapers/mediawiki.cjs` |
| [met-museum.cjs](./scrapers/met-museum.cjs) | `OK` | 2051 ms | `node examples/cjs/scrapers/met-museum.cjs` |
| [mobile-location.cjs](./scrapers/mobile-location.cjs) | `API_ERROR` | 3755 ms | `node examples/cjs/scrapers/mobile-location.cjs` |
| [moci.cjs](./scrapers/moci.cjs) | `OK` | 3866 ms | `node examples/cjs/scrapers/moci.cjs` |
| [mod-android.cjs](./scrapers/mod-android.cjs) | `OK` | 4347 ms | `node examples/cjs/scrapers/mod-android.cjs` |
| [myanimelist.cjs](./scrapers/myanimelist.cjs) | `TIMEOUT` | 35036 ms | `node examples/cjs/scrapers/myanimelist.cjs` |
| [nager-date.cjs](./scrapers/nager-date.cjs) | `OK` | 1852 ms | `node examples/cjs/scrapers/nager-date.cjs` |
| [nanobanana-v2.cjs](./scrapers/nanobanana-v2.cjs) | `API_ERROR` | 5408 ms | `node examples/cjs/scrapers/nanobanana-v2.cjs` |
| [nanobanana.cjs](./scrapers/nanobanana.cjs) | `API_ERROR` | 6256 ms | `node examples/cjs/scrapers/nanobanana.cjs` |
| [nariyume.cjs](./scrapers/nariyume.cjs) | `OK` | 1660 ms | `node examples/cjs/scrapers/nariyume.cjs` |
| [nasa-apod.cjs](./scrapers/nasa-apod.cjs) | `TIMEOUT` | 35043 ms | `node examples/cjs/scrapers/nasa-apod.cjs` |
| [nasa-images.cjs](./scrapers/nasa-images.cjs) | `OK` | 2916 ms | `node examples/cjs/scrapers/nasa-images.cjs` |
| [nekopoi.cjs](./scrapers/nekopoi.cjs) | `OK` | 4656 ms | `node examples/cjs/scrapers/nekopoi.cjs` |
| [nhentai.cjs](./scrapers/nhentai.cjs) | `OK` | 3610 ms | `node examples/cjs/scrapers/nhentai.cjs` |
| [nominatim.cjs](./scrapers/nominatim.cjs) | `API_ERROR` | 4222 ms | `node examples/cjs/scrapers/nominatim.cjs` |
| [npm-registry.cjs](./scrapers/npm-registry.cjs) | `OK` | 3148 ms | `node examples/cjs/scrapers/npm-registry.cjs` |
| [nuget.cjs](./scrapers/nuget.cjs) | `OK` | 3172 ms | `node examples/cjs/scrapers/nuget.cjs` |
| [nyckel.cjs](./scrapers/nyckel.cjs) | `OK` | 2871 ms | `node examples/cjs/scrapers/nyckel.cjs` |
| [obis.cjs](./scrapers/obis.cjs) | `OK` | 3838 ms | `node examples/cjs/scrapers/obis.cjs` |
| [ocr.cjs](./scrapers/ocr.cjs) | `OK` | 6481 ms | `node examples/cjs/scrapers/ocr.cjs` |
| [open-canada.cjs](./scrapers/open-canada.cjs) | `OK` | 4731 ms | `node examples/cjs/scrapers/open-canada.cjs` |
| [open-library.cjs](./scrapers/open-library.cjs) | `OK` | 4756 ms | `node examples/cjs/scrapers/open-library.cjs` |
| [open-meteo.cjs](./scrapers/open-meteo.cjs) | `OK` | 3715 ms | `node examples/cjs/scrapers/open-meteo.cjs` |
| [open5e.cjs](./scrapers/open5e.cjs) | `OK` | 2997 ms | `node examples/cjs/scrapers/open5e.cjs` |
| [openalex.cjs](./scrapers/openalex.cjs) | `OK` | 3974 ms | `node examples/cjs/scrapers/openalex.cjs` |
| [openfda.cjs](./scrapers/openfda.cjs) | `OK` | 4241 ms | `node examples/cjs/scrapers/openfda.cjs` |
| [openfoodfacts.cjs](./scrapers/openfoodfacts.cjs) | `OK` | 2063 ms | `node examples/cjs/scrapers/openfoodfacts.cjs` |
| [opengameart.cjs](./scrapers/opengameart.cjs) | `OK` | 5289 ms | `node examples/cjs/scrapers/opengameart.cjs` |
| [openphish.cjs](./scrapers/openphish.cjs) | `OK` | 2039 ms | `node examples/cjs/scrapers/openphish.cjs` |
| [openrouter.cjs](./scrapers/openrouter.cjs) | `OK` | 2375 ms | `node examples/cjs/scrapers/openrouter.cjs` |
| [opentrivia.cjs](./scrapers/opentrivia.cjs) | `OK` | 3286 ms | `node examples/cjs/scrapers/opentrivia.cjs` |
| [osv.cjs](./scrapers/osv.cjs) | `OK` | 3669 ms | `node examples/cjs/scrapers/osv.cjs` |
| [otx.cjs](./scrapers/otx.cjs) | `OK` | 4312 ms | `node examples/cjs/scrapers/otx.cjs` |
| [packagist.cjs](./scrapers/packagist.cjs) | `OK` | 2030 ms | `node examples/cjs/scrapers/packagist.cjs` |
| [pcgamingwiki.cjs](./scrapers/pcgamingwiki.cjs) | `OK` | 3185 ms | `node examples/cjs/scrapers/pcgamingwiki.cjs` |
| [photo-ai.cjs](./scrapers/photo-ai.cjs) | `API_ERROR` | 4494 ms | `node examples/cjs/scrapers/photo-ai.cjs` |
| [photooxy.cjs](./scrapers/photooxy.cjs) | `API_ERROR` | 2866 ms | `node examples/cjs/scrapers/photooxy.cjs` |
| [pinterest.cjs](./scrapers/pinterest.cjs) | `OK` | 3022 ms | `node examples/cjs/scrapers/pinterest.cjs` |
| [pixibb.cjs](./scrapers/pixibb.cjs) | `OK` | 2961 ms | `node examples/cjs/scrapers/pixibb.cjs` |
| [pixiv.cjs](./scrapers/pixiv.cjs) | `OK` | 2080 ms | `node examples/cjs/scrapers/pixiv.cjs` |
| [playstore.cjs](./scrapers/playstore.cjs) | `OK` | 3682 ms | `node examples/cjs/scrapers/playstore.cjs` |
| [poetrydb.cjs](./scrapers/poetrydb.cjs) | `OK` | 3494 ms | `node examples/cjs/scrapers/poetrydb.cjs` |
| [pokeapi.cjs](./scrapers/pokeapi.cjs) | `OK` | 2610 ms | `node examples/cjs/scrapers/pokeapi.cjs` |
| [polyhaven.cjs](./scrapers/polyhaven.cjs) | `OK` | 2849 ms | `node examples/cjs/scrapers/polyhaven.cjs` |
| [primbon.cjs](./scrapers/primbon.cjs) | `OK` | 1263 ms | `node examples/cjs/scrapers/primbon.cjs` |
| [protondb.cjs](./scrapers/protondb.cjs) | `OK` | 1750 ms | `node examples/cjs/scrapers/protondb.cjs` |
| [pubdev.cjs](./scrapers/pubdev.cjs) | `OK` | 3068 ms | `node examples/cjs/scrapers/pubdev.cjs` |
| [pubgmobile.cjs](./scrapers/pubgmobile.cjs) | `OK` | 2893 ms | `node examples/cjs/scrapers/pubgmobile.cjs` |
| [pulsedive.cjs](./scrapers/pulsedive.cjs) | `OK` | 3520 ms | `node examples/cjs/scrapers/pulsedive.cjs` |
| [pypi.cjs](./scrapers/pypi.cjs) | `OK` | 3179 ms | `node examples/cjs/scrapers/pypi.cjs` |
| [quotes-toscrape.cjs](./scrapers/quotes-toscrape.cjs) | `OK` | 2308 ms | `node examples/cjs/scrapers/quotes-toscrape.cjs` |
| [qwen.cjs](./scrapers/qwen.cjs) | `API_ERROR` | 5186 ms | `node examples/cjs/scrapers/qwen.cjs` |
| [reddit.cjs](./scrapers/reddit.cjs) | `API_ERROR` | 3439 ms | `node examples/cjs/scrapers/reddit.cjs` |
| [rednote.cjs](./scrapers/rednote.cjs) | `API_ERROR` | 3495 ms | `node examples/cjs/scrapers/rednote.cjs` |
| [removebg-v2.cjs](./scrapers/removebg-v2.cjs) | `TIMEOUT` | 35033 ms | `node examples/cjs/scrapers/removebg-v2.cjs` |
| [removebg-v3.cjs](./scrapers/removebg-v3.cjs) | `API_ERROR` | 4497 ms | `node examples/cjs/scrapers/removebg-v3.cjs` |
| [removebg.cjs](./scrapers/removebg.cjs) | `API_ERROR` | 1932 ms | `node examples/cjs/scrapers/removebg.cjs` |
| [replicate.cjs](./scrapers/replicate.cjs) | `OK` | 5850 ms | `node examples/cjs/scrapers/replicate.cjs` |
| [resep.cjs](./scrapers/resep.cjs) | `OK` | 6302 ms | `node examples/cjs/scrapers/resep.cjs` |
| [restcountries.cjs](./scrapers/restcountries.cjs) | `API_ERROR` | 5753 ms | `node examples/cjs/scrapers/restcountries.cjs` |
| [retatube.cjs](./scrapers/retatube.cjs) | `API_ERROR` | 4398 ms | `node examples/cjs/scrapers/retatube.cjs` |
| [rfweb2apk.cjs](./scrapers/rfweb2apk.cjs) | `API_ERROR` | 4042 ms | `node examples/cjs/scrapers/rfweb2apk.cjs` |
| [rick-morty.cjs](./scrapers/rick-morty.cjs) | `OK` | 4021 ms | `node examples/cjs/scrapers/rick-morty.cjs` |
| [ror.cjs](./scrapers/ror.cjs) | `OK` | 3547 ms | `node examples/cjs/scrapers/ror.cjs` |
| [rubygems.cjs](./scrapers/rubygems.cjs) | `OK` | 4865 ms | `node examples/cjs/scrapers/rubygems.cjs` |
| [sakana.cjs](./scrapers/sakana.cjs) | `API_ERROR` | 4909 ms | `node examples/cjs/scrapers/sakana.cjs` |
| [sakura-novel.cjs](./scrapers/sakura-novel.cjs) | `API_ERROR` | 4261 ms | `node examples/cjs/scrapers/sakura-novel.cjs` |
| [satu-data.cjs](./scrapers/satu-data.cjs) | `OK` | 3811 ms | `node examples/cjs/scrapers/satu-data.cjs` |
| [savefrom.cjs](./scrapers/savefrom.cjs) | `API_ERROR` | 3449 ms | `node examples/cjs/scrapers/savefrom.cjs` |
| [scrapethissite.cjs](./scrapers/scrapethissite.cjs) | `OK` | 4520 ms | `node examples/cjs/scrapers/scrapethissite.cjs` |
| [scribd.cjs](./scrapers/scribd.cjs) | `API_ERROR` | 2804 ms | `node examples/cjs/scrapers/scribd.cjs` |
| [scryfall.cjs](./scrapers/scryfall.cjs) | `OK` | 3397 ms | `node examples/cjs/scrapers/scryfall.cjs` |
| [searchwebtoon.cjs](./scrapers/searchwebtoon.cjs) | `OK` | 3213 ms | `node examples/cjs/scrapers/searchwebtoon.cjs` |
| [semantic-scholar.cjs](./scrapers/semantic-scholar.cjs) | `OK` | 6099 ms | `node examples/cjs/scrapers/semantic-scholar.cjs` |
| [sfile.cjs](./scrapers/sfile.cjs) | `API_ERROR` | 3442 ms | `node examples/cjs/scrapers/sfile.cjs` |
| [snackvideo.cjs](./scrapers/snackvideo.cjs) | `OK` | 2900 ms | `node examples/cjs/scrapers/snackvideo.cjs` |
| [snapsave.cjs](./scrapers/snapsave.cjs) | `OK` | 4790 ms | `node examples/cjs/scrapers/snapsave.cjs` |
| [soundcloud.cjs](./scrapers/soundcloud.cjs) | `API_ERROR` | 7583 ms | `node examples/cjs/scrapers/soundcloud.cjs` |
| [speedrun.cjs](./scrapers/speedrun.cjs) | `OK` | 3583 ms | `node examples/cjs/scrapers/speedrun.cjs` |
| [spicychat.cjs](./scrapers/spicychat.cjs) | `OK` | 1793 ms | `node examples/cjs/scrapers/spicychat.cjs` |
| [spotify.cjs](./scrapers/spotify.cjs) | `OK` | 8999 ms | `node examples/cjs/scrapers/spotify.cjs` |
| [ssweb.cjs](./scrapers/ssweb.cjs) | `OK` | 7335 ms | `node examples/cjs/scrapers/ssweb.cjs` |
| [stackexchange.cjs](./scrapers/stackexchange.cjs) | `OK` | 4006 ms | `node examples/cjs/scrapers/stackexchange.cjs` |
| [stalk.cjs](./scrapers/stalk.cjs) | `OK` | 3027 ms | `node examples/cjs/scrapers/stalk.cjs` |
| [steam-store.cjs](./scrapers/steam-store.cjs) | `OK` | 3217 ms | `node examples/cjs/scrapers/steam-store.cjs` |
| [sticker-search.cjs](./scrapers/sticker-search.cjs) | `API_ERROR` | 2624 ms | `node examples/cjs/scrapers/sticker-search.cjs` |
| [sub4unlock.cjs](./scrapers/sub4unlock.cjs) | `API_ERROR` | 3819 ms | `node examples/cjs/scrapers/sub4unlock.cjs` |
| [swapi.cjs](./scrapers/swapi.cjs) | `OK` | 1515 ms | `node examples/cjs/scrapers/swapi.cjs` |
| [telegai.cjs](./scrapers/telegai.cjs) | `OK` | 1593 ms | `node examples/cjs/scrapers/telegai.cjs` |
| [tempmail.cjs](./scrapers/tempmail.cjs) | `OK` | 10238 ms | `node examples/cjs/scrapers/tempmail.cjs` |
| [terabox.cjs](./scrapers/terabox.cjs) | `API_ERROR` | 4442 ms | `node examples/cjs/scrapers/terabox.cjs` |
| [text-replace.cjs](./scrapers/text-replace.cjs) | `API_ERROR` | 4830 ms | `node examples/cjs/scrapers/text-replace.cjs` |
| [textpro.cjs](./scrapers/textpro.cjs) | `OK` | 8563 ms | `node examples/cjs/scrapers/textpro.cjs` |
| [threads.cjs](./scrapers/threads.cjs) | `OK` | 2658 ms | `node examples/cjs/scrapers/threads.cjs` |
| [tiktok.cjs](./scrapers/tiktok.cjs) | `API_ERROR` | 1292 ms | `node examples/cjs/scrapers/tiktok.cjs` |
| [tmpfile-link.cjs](./scrapers/tmpfile-link.cjs) | `OK` | 3407 ms | `node examples/cjs/scrapers/tmpfile-link.cjs` |
| [tmpfiles.cjs](./scrapers/tmpfiles.cjs) | `OK` | 4398 ms | `node examples/cjs/scrapers/tmpfiles.cjs` |
| [top-anime.cjs](./scrapers/top-anime.cjs) | `OK` | 4898 ms | `node examples/cjs/scrapers/top-anime.cjs` |
| [tracemoe.cjs](./scrapers/tracemoe.cjs) | `OK` | 3882 ms | `node examples/cjs/scrapers/tracemoe.cjs` |
| [ttp.cjs](./scrapers/ttp.cjs) | `OK` | 4513 ms | `node examples/cjs/scrapers/ttp.cjs` |
| [tvmaze.cjs](./scrapers/tvmaze.cjs) | `OK` | 3676 ms | `node examples/cjs/scrapers/tvmaze.cjs` |
| [twitter.cjs](./scrapers/twitter.cjs) | `OK` | 1497 ms | `node examples/cjs/scrapers/twitter.cjs` |
| [txt2img.cjs](./scrapers/txt2img.cjs) | `API_ERROR` | 2978 ms | `node examples/cjs/scrapers/txt2img.cjs` |
| [uguu.cjs](./scrapers/uguu.cjs) | `API_ERROR` | 5672 ms | `node examples/cjs/scrapers/uguu.cjs` |
| [unblur-video.cjs](./scrapers/unblur-video.cjs) | `API_ERROR` | 1693 ms | `node examples/cjs/scrapers/unblur-video.cjs` |
| [unsplash.cjs](./scrapers/unsplash.cjs) | `API_ERROR` | 2940 ms | `node examples/cjs/scrapers/unsplash.cjs` |
| [unwatermark-v2.cjs](./scrapers/unwatermark-v2.cjs) | `OK` | 14548 ms | `node examples/cjs/scrapers/unwatermark-v2.cjs` |
| [unwatermark.cjs](./scrapers/unwatermark.cjs) | `API_ERROR` | 4649 ms | `node examples/cjs/scrapers/unwatermark.cjs` |
| [upscaler-v3.cjs](./scrapers/upscaler-v3.cjs) | `API_ERROR` | 2910 ms | `node examples/cjs/scrapers/upscaler-v3.cjs` |
| [upscaler.cjs](./scrapers/upscaler.cjs) | `API_ERROR` | 5459 ms | `node examples/cjs/scrapers/upscaler.cjs` |
| [urlscan.cjs](./scrapers/urlscan.cjs) | `OK` | 4329 ms | `node examples/cjs/scrapers/urlscan.cjs` |
| [usgs-earthquake.cjs](./scrapers/usgs-earthquake.cjs) | `OK` | 4525 ms | `node examples/cjs/scrapers/usgs-earthquake.cjs` |
| [valorant.cjs](./scrapers/valorant.cjs) | `OK` | 3588 ms | `node examples/cjs/scrapers/valorant.cjs` |
| [videy.cjs](./scrapers/videy.cjs) | `OK` | 3026 ms | `node examples/cjs/scrapers/videy.cjs` |
| [visual-paradigm.cjs](./scrapers/visual-paradigm.cjs) | `OK` | 6946 ms | `node examples/cjs/scrapers/visual-paradigm.cjs` |
| [vndb.cjs](./scrapers/vndb.cjs) | `OK` | 4287 ms | `node examples/cjs/scrapers/vndb.cjs` |
| [voratoon.cjs](./scrapers/voratoon.cjs) | `API_ERROR` | 5027 ms | `node examples/cjs/scrapers/voratoon.cjs` |
| [wallpaper.cjs](./scrapers/wallpaper.cjs) | `OK` | 5062 ms | `node examples/cjs/scrapers/wallpaper.cjs` |
| [warframe.cjs](./scrapers/warframe.cjs) | `OK` | 4831 ms | `node examples/cjs/scrapers/warframe.cjs` |
| [wattpad.cjs](./scrapers/wattpad.cjs) | `OK` | 5819 ms | `node examples/cjs/scrapers/wattpad.cjs` |
| [webp2mp4.cjs](./scrapers/webp2mp4.cjs) | `OK` | 6430 ms | `node examples/cjs/scrapers/webp2mp4.cjs` |
| [wikidata.cjs](./scrapers/wikidata.cjs) | `API_ERROR` | 11993 ms | `node examples/cjs/scrapers/wikidata.cjs` |
| [wikimedia-commons.cjs](./scrapers/wikimedia-commons.cjs) | `API_ERROR` | 12226 ms | `node examples/cjs/scrapers/wikimedia-commons.cjs` |
| [wikipedia.cjs](./scrapers/wikipedia.cjs) | `API_ERROR` | 14442 ms | `node examples/cjs/scrapers/wikipedia.cjs` |
| [wink.cjs](./scrapers/wink.cjs) | `API_ERROR` | 3717 ms | `node examples/cjs/scrapers/wink.cjs` |
| [world-bank.cjs](./scrapers/world-bank.cjs) | `OK` | 4066 ms | `node examples/cjs/scrapers/world-bank.cjs` |
| [wttr.cjs](./scrapers/wttr.cjs) | `OK` | 4557 ms | `node examples/cjs/scrapers/wttr.cjs` |
| [ww-char.cjs](./scrapers/ww-char.cjs) | `OK` | 4699 ms | `node examples/cjs/scrapers/ww-char.cjs` |
| [xiaohongshu.cjs](./scrapers/xiaohongshu.cjs) | `API_ERROR` | 5660 ms | `node examples/cjs/scrapers/xiaohongshu.cjs` |
| [xiaomi-mimo.cjs](./scrapers/xiaomi-mimo.cjs) | `OK` | 1385 ms | `node examples/cjs/scrapers/xiaomi-mimo.cjs` |
| [youtube.cjs](./scrapers/youtube.cjs) | `OK` | 4957 ms | `node examples/cjs/scrapers/youtube.cjs` |
| [yugioh.cjs](./scrapers/yugioh.cjs) | `OK` | 3751 ms | `node examples/cjs/scrapers/yugioh.cjs` |
| [zaam.cjs](./scrapers/zaam.cjs) | `API_ERROR` | 5562 ms | `node examples/cjs/scrapers/zaam.cjs` |
| [zai.cjs](./scrapers/zai.cjs) | `API_ERROR` | 5748 ms | `node examples/cjs/scrapers/zai.cjs` |

</details>
