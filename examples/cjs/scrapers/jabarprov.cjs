/**
 * Example Scraper: JabarProvScraper (jabarprov)
 * Cara exec:
 *   node examples/cjs/scrapers/jabarprov.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("jabarprov", envConfig("jabarprov"));
  const res = await client.searchDatasets("kesehatan");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (1917 ms)
{
  "ok": false,
  "statusCode": 403,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "JabarProv datasets could not be fetched.",
    "details": {
      "statusCode": 403,
      "signature": "protection-challenge",
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 403,
    "sourceUrl": "https://opendata.jabarprov.go.id/[redacted]",
    "fetchedAt": "2026-12-29T10:06:55.536Z",
    "durationMs": 791
  }
}
*/
