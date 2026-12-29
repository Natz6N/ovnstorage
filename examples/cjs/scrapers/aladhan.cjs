/**
 * Example Scraper: AladhanScraper (aladhan)
 * Cara exec:
 *   node examples/cjs/scrapers/aladhan.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("aladhan", envConfig("aladhan"));
  const res = await client.search("Jakarta|Indonesia|14-09-2026");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4032 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "aladhan",
    "query": "Jakarta|Indonesia|14-09-2026",
    "items": [
      {
        "id": "14-09-2026",
        "title": "Jadwal salat Jakarta|Indonesia|14-09-2026",
        "url": "https://aladhan.com/",
        "description": "Tanggal: 14 Sep 2026",
        "fields": {
          "zonaWaktu": "Asia/Jakarta",
          "subuh": "04:29",
          "dzuhur": "11:48",
          "ashar": "15:01",
          "maghrib": "17:50",
          "isya": "18:59"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.aladhan.com/v1/timingsByCity/14-09-2026?city=Jakarta&country=Indonesia&method=20",
    "fetchedAt": "2026-12-29T10:06:26.862Z",
    "durationMs": 1174
  }
}
*/
