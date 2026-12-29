/**
 * Example Scraper: RestCountriesScraper (restcountries)
 * Cara exec:
 *   node examples/cjs/scrapers/restcountries.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("restcountries", envConfig("restcountries"));
  const res = await client.getByName("Indonesia");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5753 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "RESTCOUNTRIES_PARSE_ERROR",
    "message": "REST Countries name lookup could not be completed.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://restcountries.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:48.352Z",
    "durationMs": 1640
  }
}
*/
