/**
 * Example Scraper: DeepSeekScraper (deepseek)
 * Cara exec:
 *   node examples/cjs/scrapers/deepseek.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("deepseek", envConfig("deepseek"));
  const res = await client.keepAlive();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2476 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "alive": true
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://chat.deepseek.com/api/v0/chat/create_pow_challenge",
    "fetchedAt": "2026-12-29T10:06:33.450Z",
    "durationMs": 215
  }
}
*/
