/**
 * Example Scraper: RemovebgV3Scraper (removebg-v3)
 * Cara exec:
 *   node examples/cjs/scrapers/removebg-v3.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("removebg-v3", envConfig("removebg-v3"));
  const res = await client.remove(readOvnAsset("ovnstorage:assets/background.jpg"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4497 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "REMOVEBG_V3_FAILED",
    "message": "getaddrinfo ENOTFOUND mosyne.ai",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "https://mosyne.ai/[redacted]",
    "fetchedAt": "2026-12-29T09:59:45.104Z",
    "durationMs": 1524
  }
}
*/
