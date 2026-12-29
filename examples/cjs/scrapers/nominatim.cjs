/**
 * Example Scraper: NominatimScraper (nominatim)
 * Cara exec:
 *   node examples/cjs/scrapers/nominatim.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("nominatim", envConfig("nominatim"));
  const res = await client.search("Jakarta, Indonesia", 2);
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4222 ms)
{
  "ok": false,
  "statusCode": 502,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Nominatim search could not be completed.",
    "details": {
      "statusCode": 629,
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 502,
    "sourceUrl": "https://nominatim.openstreetmap.org/[redacted]",
    "fetchedAt": "2026-12-29T09:59:28.624Z",
    "durationMs": 1968
  }
}
*/
