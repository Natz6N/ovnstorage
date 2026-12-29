/**
 * Example Scraper: CuacaScraper (cuaca)
 * Cara exec:
 *   node examples/cjs/scrapers/cuaca.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("cuaca", envConfig("cuaca"));
  const res = await client.getWeather("Jakarta");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (8052 ms)
{
  "ok": false,
  "statusCode": 403,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "BMKG weather could not be fetched.",
    "details": {
      "statusCode": 403,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 403,
    "sourceUrl": "https://weather.bmkg.go.id/[redacted]",
    "fetchedAt": "2026-12-29T09:58:52.714Z",
    "durationMs": 5322
  }
}
*/
