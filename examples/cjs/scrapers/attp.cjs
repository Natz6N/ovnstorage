/**
 * Example Scraper: AttpScraper (attp)
 * Cara exec:
 *   node examples/cjs/scrapers/attp.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("attp", envConfig("attp"));
  const res = await client.generateAttp("wsper-js");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3541 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "ATTP_FAILED",
    "message": "Failed to generate animated text.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "https://id.bloggif.com/[redacted]",
    "fetchedAt": "2026-12-29T09:58:39.923Z",
    "durationMs": 689
  }
}
*/
