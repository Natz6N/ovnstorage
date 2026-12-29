/**
 * Example Scraper: GeminiScraper (gemini)
 * Cara exec:
 *   node examples/cjs/scrapers/gemini.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("gemini", envConfig("gemini"));
  const res = await client.listModels();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (2338 ms)
{
  "ok": false,
  "statusCode": 401,
  "data": null,
  "error": {
    "code": "GEMINI_AUTH_REQUIRED",
    "message": "Unable to discover Gemini models.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 401,
    "sourceUrl": "https://gemini.google.com/[redacted]",
    "fetchedAt": "2026-12-29T10:06:43.928Z",
    "durationMs": 744
  }
}
*/
