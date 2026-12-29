/**
 * Example Scraper: DreemyScraper (dreemy)
 * Cara exec:
 *   node examples/cjs/scrapers/dreemy.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("dreemy", envConfig("dreemy"));
  const res = await client.getSessions({ limit: 3 });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2913 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "records": [],
    "total": 0
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.dreemy.ai/api/msg/getSessions",
    "fetchedAt": "2026-12-29T10:06:36.358Z",
    "durationMs": 1289
  }
}
*/
