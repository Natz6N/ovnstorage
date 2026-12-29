/**
 * Example Scraper: BankIndonesiaScraper (bank-indonesia)
 * Cara exec:
 *   node examples/cjs/scrapers/bank-indonesia.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("bank-indonesia", envConfig("bank-indonesia"));
  const res = await client.getExchangeRates();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4125 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "BANK_INDONESIA_PARSE_FAILED",
    "message": "Bank Indonesia exchange rates could not be fetched.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://www.bi.go.id/[redacted]",
    "fetchedAt": "2026-12-29T09:58:40.723Z",
    "durationMs": 1268
  }
}
*/
