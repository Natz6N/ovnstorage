/**
 * Example Scraper: KemendagScraper (kemendag)
 * Cara exec:
 *   node examples/cjs/scrapers/kemendag.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("kemendag", envConfig("kemendag"));
  const res = await client.getBapokDatasets();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3158 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Kemendag Bapok datasets could not be fetched.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://data.go.id/[redacted]",
    "fetchedAt": "2026-12-29T10:06:57.447Z",
    "durationMs": 2035
  }
}
*/
