/**
 * Example Scraper: EcbScraper (ecb)
 * Cara exec:
 *   node examples/cjs/scrapers/ecb.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("ecb", envConfig("ecb"));
  const res = await client.getDailyReferenceRates();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4004 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "date": "2026-12-28",
    "base": "EUR",
    "rates": [
      {
        "currency": "USD",
        "rate": 1.0677
      },
      {
        "currency": "JPY",
        "rate": 173.58
      },
      {
        "currency": "CZK",
        "rate": 24.518
      },
      "... (+26 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml",
    "fetchedAt": "2026-12-29T10:06:39.219Z",
    "durationMs": 2274
  }
}
*/
