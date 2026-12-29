/**
 * Example Scraper: NhentaiScraper (nhentai)
 * Cara exec:
 *   node examples/cjs/scrapers/nhentai.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("nhentai", envConfig("nhentai"));
  const res = await client.search("touhou");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3610 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "items": [
      {
        "id": 415553,
        "mediaId": "2301223",
        "englishTitle": "(C99) [Circle Eden (Diisuke)] Oku-san no Oppai ga Dekasugiru noga Warui! 5 | It's Your Fault for Having Such Big Boobs, Ma'am! 5 (Touhou Project) [English] {RedLantern}",
        "japaneseTitle": "(C99) [Circle Eden (ヂイスケ)] 奥さんのおっぱいがデカすぎるのが悪い!5 (東方Project) [英訳]",
        "thumbnailUrl": "https://t1.nhentai.net/galleries/2301223/thumb.jpg",
        "numPages": 39,
        "numFavorites": 57540,
        "tagIds": [
          1207,
          2633,
          2937,
          "... (+30 item lainnya)"
        ]
      },
      {
        "id": 309872,
        "mediaId": "1619038",
        "englishTitle": "[Jikahatsudensho (flanvia)] Ana to Muttsuri Dosukebe Daitoshokan | The Hole and the Closet Perverted Unmoving Great Library (Touhou Project) [English] [Nisor] [Digital]",
        "japaneseTitle": "[自家発電処 (flanvia)] 穴とむっつりどすけべだいとしょかん (東方Project) [英訳] [DL版]",
        "thumbnailUrl": "https://t1.nhentai.net/galleries/1619038/thumb.jpg",
        "numPages": 29,
        "numFavorites": 42458,
        "tagIds": [
          1590,
          2937,
          4068,
          "... (+9 item lainnya)"
        ]
      },
      {
        "id": 347294,
        "mediaId": "1844813",
        "englishTitle": "(C97) [Haitokukan (Haitokukan)] Touhou Saimin 4 Nandemo Sakuya-san | Whatever You Want With Sakuya (Touhou Project) [English]",
        "japaneseTitle": "(C97) [背徳漢 (背徳漢)] 東方催眠4 何でも咲夜さん (東方Project) [英訳]",
        "thumbnailUrl": "https://t1.nhentai.net/galleries/1844813/thumb.jpg",
        "numPages": 30,
        "numFavorites": 39612,
        "tagIds": [
          190,
          2937,
          5879,
          "... (+15 item lainnya)"
        ]
      },
      "... (+17 item lainnya)"
    ],
    "numPages": 950,
    "perPage": 25,
    "total": 23728
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://nhentai.net",
    "fetchedAt": "2026-12-29T09:59:27.849Z",
    "durationMs": 1427
  }
}
*/
