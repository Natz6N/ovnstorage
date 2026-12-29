/**
 * Example Scraper: KappaScraper (kappa)
 * Cara exec:
 *   node examples/cjs/scrapers/kappa.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("kappa", envConfig("kappa"));
  const res = await client.upload(Buffer.from("hello wsper-js"), "hello.txt");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3836 ms)
{
  "ok": false,
  "statusCode": 503,
  "data": null,
  "error": {
    "code": "HTTP_REQUEST_FAILED",
    "message": "Kappa upload could not be completed.",
    "details": {
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 503,
    "sourceUrl": "https://kappa.lol/[redacted]",
    "fetchedAt": "2026-12-29T09:59:19.305Z",
    "durationMs": 1610
  }
}
*/
