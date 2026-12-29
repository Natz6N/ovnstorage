/**
 * Example Scraper: CoinGeckoScraper (coingecko)
 * Cara exec:
 *   node examples/cjs/scrapers/coingecko.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("coingecko", envConfig("coingecko"));
  const res = await client.getPrice(["bitcoin"], ["usd", "idr"]);
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4090 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "bitcoin": {
      "usd": 48650,
      "usd_24h_change": 0.7178450912046402,
      "idr": 899169258,
      "idr_24h_change": 0.9415665263546379
    }
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd%2Cidr&include_24hr_change=true",
    "fetchedAt": "2026-12-29T09:58:47.407Z",
    "durationMs": 1291
  }
}
*/
