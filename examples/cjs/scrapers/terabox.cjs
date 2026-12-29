/**
 * Example Scraper: TeraboxScraper (terabox)
 * Cara exec:
 *   node examples/cjs/scrapers/terabox.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("terabox", envConfig("terabox"));
  const res = await client.getShareList("https://teraboxapp.com/s/1sample");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4442 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "TERABOX_API_ERROR",
    "message": "Terabox share list could not be fetched.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "https://teraboxapp.com/[redacted]",
    "fetchedAt": "2026-12-29T10:07:29.824Z",
    "durationMs": 3233
  }
}
*/
