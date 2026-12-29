/**
 * Example Scraper: AioScraper (aio)
 * Cara exec:
 *   node examples/cjs/scrapers/aio.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("aio", envConfig("aio"));
  const res = await client.download("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5076 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "HTTP_JSON_PARSE_ERROR",
    "message": "AIO download could not be processed.",
    "details": {
      "phase": "response-parse",
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://www.youtube.com/[redacted]",
    "fetchedAt": "2026-12-29T09:58:37.502Z",
    "durationMs": 1762
  }
}
*/
