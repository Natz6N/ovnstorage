/**
 * Example Scraper: ZaamScraper (zaam)
 * Cara exec:
 *   node examples/cjs/scrapers/zaam.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("zaam", envConfig("zaam"));
  const res = await client.latest();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5562 ms)
{
  "ok": false,
  "statusCode": 403,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Zaam latest could not be fetched.",
    "details": {
      "statusCode": 403,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 403,
    "sourceUrl": "https://zaammoviesnr.netlify.app/[redacted]",
    "fetchedAt": "2026-12-29T10:00:18.672Z",
    "durationMs": 3228
  }
}
*/
