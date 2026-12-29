/**
 * Example Scraper: HibpScraper (hibp)
 * Cara exec:
 *   node examples/cjs/scrapers/hibp.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("hibp", envConfig("hibp"));
  const res = await client.checkPassword("password123");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3043 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "found": true,
    "count": 2266677
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.pwnedpasswords.com/range/",
    "fetchedAt": "2026-12-29T09:59:09.065Z",
    "durationMs": 368
  }
}
*/
