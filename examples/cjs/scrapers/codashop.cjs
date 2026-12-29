/**
 * Example Scraper: CodashopScraper (codashop)
 * Cara exec:
 *   node examples/cjs/scrapers/codashop.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("codashop", envConfig("codashop"));
  const res = await client.checkNickname("Mobile Legends", "12345678", "2001");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3995 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "CODASHOP_VERIFICATION_FAILED",
    "message": "Codashop nickname check could not be completed.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://order-sg.codashop.com/[redacted]",
    "fetchedAt": "2026-12-29T10:06:30.938Z",
    "durationMs": 2053
  }
}
*/
