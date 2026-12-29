/**
 * Example Scraper: MediafireScraper (mediafire)
 * Cara exec:
 *   node examples/cjs/scrapers/mediafire.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("mediafire", envConfig("mediafire"));
  const res = await client.getLink("https://www.mediafire.com/file/sample/test.zip/file");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4931 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Mediafire download link could not be fetched.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://www.mediafire.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:24.227Z",
    "durationMs": 2484
  }
}
*/
