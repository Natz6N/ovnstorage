/**
 * Example Scraper: DataGovAuScraper (data-gov-au)
 * Cara exec:
 *   node examples/cjs/scrapers/data-gov-au.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("data-gov-au", envConfig("data-gov-au"));
  const res = await client.searchDatasets("transport");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4863 ms)
{
  "ok": false,
  "statusCode": 502,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "CKAN dataset search could not be completed.",
    "details": {
      "statusCode": 503,
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 502,
    "sourceUrl": "https://data.gov.au/[redacted]",
    "fetchedAt": "2026-12-29T09:58:50.632Z",
    "durationMs": 2354
  }
}
*/
