/**
 * Example Scraper: VideyScraper (videy)
 * Cara exec:
 *   node examples/cjs/scrapers/videy.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("videy", envConfig("videy"));
  const res = await client.getVideo("sample");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3026 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "author": "natzsixn",
    "id": "sample",
    "directUrl": "https://cdn.videy.co/sample.mp4",
    "playerUrl": "https://videy.co/v?id=sample",
    "ext": "mp4"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://videy.co/v?id=sample",
    "fetchedAt": "2026-12-29T10:00:07.721Z",
    "durationMs": 3
  }
}
*/
