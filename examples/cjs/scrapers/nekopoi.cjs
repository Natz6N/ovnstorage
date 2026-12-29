/**
 * Example Scraper: NekopoiScraper (nekopoi)
 * Cara exec:
 *   node examples/cjs/scrapers/nekopoi.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("nekopoi", envConfig("nekopoi"));
  const res = await client.search("anime");
  console.log(formatOutput(res));
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4656 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "author": "natzsixn",
    "query": "anime",
    "total": 10,
    "results": [
      {
        "title": "[L2D SUB INDO] Adegan Rudeus dan Lonte-chan Yang Tidak Ditampilkan Di Anime",
        "url": "https://nekopoi.care/l2d-sub-indo-adegan-rudeus-dan-lonte-chan-yang-tidak-ditampilkan-di-anime/",
        "thumbnail": "https://nekopoi.care/wp-content/uploads/2026/10/vlcsnap-2026-10-21-00h12m30s573-300x169.jpg"
      },
      {
        "title": "[3D] Episode Yang Hilang Anime Marriagetoxin Kinosaki Mei Fun Service",
        "url": "https://nekopoi.care/3d-episode-yang-hilang-anime-marriagetoxin-kinosaki-mei-sex-fun-service/",
        "thumbnail": "https://nekopoi.care/wp-content/uploads/2026/06/3D-Hentai-Episode-Yang-Hilang-Anime-Marriagetoxin-Kinosaki-Mei-Fun-Service-NekoPoi-300x166.jpg"
      },
      {
        "title": "[L2D] Aku Ingin Menghamili Ibu Temanku – Motion Anime",
        "url": "https://nekopoi.care/motion-anime-i-want-to-impregnate-my-friends-mother/",
        "thumbnail": "https://nekopoi.care/wp-content/uploads/2022/12/vlcsnap-2022-12-22-16h05m08s223-300x169.png"
      },
      "... (+7 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://nekopoi.care/search/anime",
    "fetchedAt": "2026-12-29T10:07:10.521Z",
    "durationMs": 3375
  }
}
*/
