/**
 * Example Scraper: Igdl2Scraper (igdl2)
 * Cara exec:
 *   node examples/cjs/scrapers/igdl2.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("igdl2", envConfig("igdl2"));
  const res = await client.getInstagramMedia("https://www.instagram.com/p/C8_12345678/");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (7216 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Failed to retrieve Instagram media info.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://api.downloadgram.app/[redacted]",
    "fetchedAt": "2026-12-29T09:59:15.707Z",
    "durationMs": 4593
  }
}
*/
