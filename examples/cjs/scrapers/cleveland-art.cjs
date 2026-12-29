/**
 * Example Scraper: ClevelandArtScraper (cleveland-art)
 * Cara exec:
 *   node examples/cjs/scrapers/cleveland-art.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("cleveland-art", envConfig("cleveland-art"));
  const res = await client.search("samurai");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4256 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "cleveland-art",
    "query": "samurai",
    "items": [
      {
        "id": "161324",
        "title": "Portrait of Samurai-Official: Hirai Rinsei",
        "url": "https://clevelandart.org/art/1999.89.2",
        "description": "Portrait of Samurai-Official: Hirai Rinsei, 1776. Attributed to Tsukioka Settei (Japanese, 1710–1786), Jogen (Japanese). Hanging scroll; ink and color on silk; overall: 187.9 x 55.9 cm (74 x 22 in.); painting only: 96.5 x 35.5 cm (38 x 14 in.). The Cleveland M... (307 chars)",
        "fields": {
          "tanggalKarya": "1776",
          "teknik": "hanging scroll; ink and color on silk"
        }
      },
      {
        "id": "161323",
        "title": "Portrait of Samurai-Official: Hirai KyoseiHirai Kyosei",
        "url": "https://clevelandart.org/art/1999.89.1",
        "description": "Portrait of Samurai-Official: Hirai KyoseiHirai Kyosei, 1776. Tsukioka Settei (Japanese, 1710–1786), Sando Hyosho (Japanese). Hanging scroll; ink and color on silk; overall: 187.9 x 55.9 cm (74 x 22 in.); painting only: 96.5 x 38.3 cm (38 x 15 1/16 in.). The C... (317 chars)",
        "fields": {
          "tanggalKarya": "1776",
          "teknik": "hanging scroll; ink and color on silk"
        }
      },
      {
        "id": "146380",
        "title": "Preface",
        "url": "https://clevelandart.org/art/1972.117.1.1",
        "description": "Famous Early Modern Calligraphers and Painters (近世名家書画冊): Preface, 1817. Rai Sanyō (Japanese, 1780–1832). Double-leaf from a pair of folding albums; ink on silk; each page: 25.9 x 18 cm (10 3/16 x 7 1/16 in.). The Cleveland Museum of Art, Gift of Mary B. Lee, ... (395 chars)",
        "fields": {
          "tanggalKarya": "1817",
          "teknik": "Double-leaf from a pair of folding albums; ink on silk"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://openaccess-api.clevelandart.org/api/artworks/?q=samurai&limit=5",
    "fetchedAt": "2026-12-29T09:58:45.760Z",
    "durationMs": 1482
  }
}
*/
