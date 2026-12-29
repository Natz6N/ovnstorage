/**
 * Example Scraper: HalodocScraper (halodoc)
 * Cara exec:
 *   node examples/cjs/scrapers/halodoc.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("halodoc", envConfig("halodoc"));
  const res = await client.search("demam");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3008 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.halodoc.com/obat-dan-vitamin/search/demam",
    "fetchedAt": "2026-12-29T09:59:07.931Z",
    "durationMs": 467
  }
}
*/
