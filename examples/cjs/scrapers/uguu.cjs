/**
 * Example Scraper: UguuScraper (uguu)
 * Cara exec:
 *   node examples/cjs/scrapers/uguu.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("uguu", envConfig("uguu"));
  const res = await client.upload(Buffer.from("hello wsper-js"), "hello.txt");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5672 ms)
{
  "ok": false,
  "statusCode": 503,
  "data": null,
  "error": {
    "code": "HTTP_REQUEST_FAILED",
    "message": "Uguu upload could not be completed.",
    "details": {
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 503,
    "sourceUrl": "https://uguu.se/[redacted]",
    "fetchedAt": "2026-12-29T10:00:06.198Z",
    "durationMs": 2405
  }
}
*/
