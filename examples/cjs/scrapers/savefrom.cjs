/**
 * Example Scraper: SavefromScraper (savefrom)
 * Cara exec:
 *   node examples/cjs/scrapers/savefrom.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("savefrom", envConfig("savefrom"));
  const res = await client.download("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3449 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "SAVEFROM_NO_RESULT",
    "message": "No result extracted from SaveFrom script.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://www.youtube.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:50.556Z",
    "durationMs": 782
  }
}
*/
