/**
 * Example Scraper: DataGovScraper (data-gov)
 * Cara exec:
 *   node examples/cjs/scrapers/data-gov.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("data-gov", envConfig("data-gov"));
  const res = await client.searchDatasets("climate");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4640 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "CKAN dataset search could not be completed.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://catalog.data.gov/[redacted]",
    "fetchedAt": "2026-12-29T09:58:50.671Z",
    "durationMs": 1895
  }
}
*/
