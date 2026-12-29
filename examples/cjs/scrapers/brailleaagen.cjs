/**
 * Example Scraper: BrailleAAGenScraper (brailleaagen)
 * Cara exec:
 *   node examples/cjs/scrapers/brailleaagen.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("brailleaagen", envConfig("brailleaagen"));
  const res = await client.generateFromText("HI");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4107 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Failed to generate Braille ASCII art from text.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://lazesoftware.com/[redacted]",
    "fetchedAt": "2026-12-29T10:06:26.968Z",
    "durationMs": 1285
  }
}
*/
