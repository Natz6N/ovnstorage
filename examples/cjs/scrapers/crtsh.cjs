/**
 * Example Scraper: CrtShScraper (crtsh)
 * Cara exec:
 *   node examples/cjs/scrapers/crtsh.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("crtsh", envConfig("crtsh"));
  const res = await client.search("example.com");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5121 ms)
{
  "ok": false,
  "statusCode": 502,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Public lookup failed.",
    "details": {
      "statusCode": 502,
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 502,
    "sourceUrl": "https://crt.sh/[redacted]",
    "fetchedAt": "2026-12-29T09:58:49.454Z",
    "durationMs": 2425
  }
}
*/
