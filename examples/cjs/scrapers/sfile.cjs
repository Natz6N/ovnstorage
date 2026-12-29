/**
 * Example Scraper: SfileScraper (sfile)
 * Cara exec:
 *   node examples/cjs/scrapers/sfile.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("sfile", envConfig("sfile"));
  const res = await client.getMetadata("https://sfile.mobi/123456");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3442 ms)
{
  "ok": false,
  "statusCode": 503,
  "data": null,
  "error": {
    "code": "HTTP_REQUEST_FAILED",
    "message": "Sfile metadata could not be fetched.",
    "details": {
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 503,
    "sourceUrl": "https://sfile.mobi/[redacted]",
    "fetchedAt": "2026-12-29T09:59:52.142Z",
    "durationMs": 684
  }
}
*/
