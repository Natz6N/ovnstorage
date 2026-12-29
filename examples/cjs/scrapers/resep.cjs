/**
 * Example Scraper: ResepScraper (resep)
 * Cara exec:
 *   node examples/cjs/scrapers/resep.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("resep", envConfig("resep"));
  const res = await client.search("nasi goreng");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (6302 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "name": "Nasi Goreng Jadul",
      "url": "https://cookpad.com/id/resep/27055963",
      "cookingTime": "",
      "author": ""
    },
    {
      "name": "Nasi goreng pucung/kluwek telur bawang",
      "url": "https://cookpad.com/id/resep/26965176",
      "cookingTime": "",
      "author": ""
    },
    {
      "name": "Bumbu Nasi Goreng Ala Abang2",
      "url": "https://cookpad.com/id/resep/26692830",
      "cookingTime": "",
      "author": ""
    },
    "... (+27 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://cookpad.com/id/cari/nasi%20goreng",
    "fetchedAt": "2026-12-29T09:59:48.123Z",
    "durationMs": 2161
  }
}
*/
