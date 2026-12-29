/**
 * Example Scraper: BinanceScraper (binance)
 * Cara exec:
 *   node examples/cjs/scrapers/binance.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("binance", envConfig("binance"));
  const res = await client.getTicker24hr("BTCUSDT");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4008 ms)
{
  "ok": false,
  "statusCode": 503,
  "data": null,
  "error": {
    "code": "HTTP_REQUEST_FAILED",
    "message": "Binance market data could not be fetched.",
    "details": {
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 503,
    "sourceUrl": "https://api.binance.com/[redacted]",
    "fetchedAt": "2026-12-29T09:58:41.505Z",
    "durationMs": 1212
  }
}
*/
