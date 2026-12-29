/**
 * Example Scraper: GalleryEpicScraper (galleryepic)
 * Cara exec:
 *   node examples/cjs/scrapers/galleryepic.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("galleryepic", envConfig("galleryepic"));
  const res = await client.listGalleries(1);
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3212 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "page": 1,
    "items": [
      {
        "id": 11227,
        "title": "Komachi Nene cosplay Mai Shiranui (The King of Fighters)",
        "url": "https://galleryepic.com/en/cosplay/11227",
        "cover": "https://static.galleryepic.xyz/image/972ee2da-4d2c-461c-882d-d22ac4a4b187",
        "badge": "46P"
      },
      {
        "id": 11226,
        "title": "Komachi Nene cosplay YoRHa No.2 Type-B (Nier)",
        "url": "https://galleryepic.com/en/cosplay/11226",
        "cover": "https://static.galleryepic.xyz/image/65f30f6a-465b-4608-b70c-f7c1bafdb18a",
        "badge": "121P"
      },
      {
        "id": 11225,
        "title": "PoppaChan cosplay Marciana (Goddess of Victory: Nikke)",
        "url": "https://galleryepic.com/en/cosplay/11225",
        "cover": "https://static.galleryepic.xyz/image/4f51950a-ab8a-4395-81c8-9faab2b0faf0",
        "badge": "37P / 35S"
      },
      "... (+22 item lainnya)"
    ],
    "hasNextPage": true
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://galleryepic.com",
    "fetchedAt": "2026-12-29T09:59:02.506Z",
    "durationMs": 751
  }
}
*/
