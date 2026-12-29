/**
 * Example Scraper: TraceMoeScraper (tracemoe)
 * Cara exec:
 *   node examples/cjs/scrapers/tracemoe.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("tracemoe", envConfig("tracemoe"));
  const res = await client.search("https://images.plurk.com/32B15UXxymfSMwKGTObY5e.jpg");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3882 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "tracemoe",
    "query": "https://images.plurk.com/32B15UXxymfSMwKGTObY5e.jpg",
    "items": [
      {
        "id": "21034:272.1886",
        "title": "Gochuumon wa Usagi desu ka??",
        "url": "https://anilist.co/anime/21034",
        "description": "Gochuumon wa Usagi Desuka 2 - 01 (BD 1280x720 x264 AAC).mp4",
        "fields": {
          "episode": "1",
          "fromSeconds": "272.1886",
          "toSeconds": "282.6574",
          "similarity": "0.9922267343483719"
        }
      },
      {
        "id": "21034:282.282",
        "title": "Gochuumon wa Usagi desu ka??",
        "url": "https://anilist.co/anime/21034",
        "description": "Gochuumon wa Usagi Desuka 2 - 01 (BS11 1280x720 x264 AAC).mp4",
        "fields": {
          "episode": "1",
          "fromSeconds": "282.282",
          "toSeconds": "292.7925",
          "similarity": "0.9922267343483719"
        }
      },
      {
        "id": "21034:282.3237",
        "title": "Gochuumon wa Usagi desu ka??",
        "url": "https://anilist.co/anime/21034",
        "description": "[Ohys-Raws] Gochuumon wa Usagi Desuka 2 - 01 (AT-X 1280x720 x264 AAC).mp4",
        "fields": {
          "episode": "1",
          "fromSeconds": "282.3237",
          "toSeconds": "292.7508",
          "similarity": "0.9922267343483719"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.trace.moe/search?anilistInfo&url=https%3A%2F%2Fimages.plurk.com%2F32B15UXxymfSMwKGTObY5e.jpg",
    "fetchedAt": "2026-12-29T10:00:03.889Z",
    "durationMs": 1175
  }
}
*/
