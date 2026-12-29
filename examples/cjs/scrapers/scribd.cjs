/**
 * Example Scraper: ScribdScraper (scribd)
 * Cara exec:
 *   node examples/cjs/scrapers/scribd.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("scribd", envConfig("scribd"));
  const res = await client.downloadDocument("123456789");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (2804 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "SCRIBD_ASSET_KEY_MISSING",
    "message": "Failed to download Scribd document.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://www.scribd.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:50.111Z",
    "durationMs": 183
  }
}
*/
