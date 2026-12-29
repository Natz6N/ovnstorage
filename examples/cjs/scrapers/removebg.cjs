/**
 * Example Scraper: RemovebgScraper (removebg)
 * Cara exec:
 *   node examples/cjs/scrapers/removebg.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("removebg", envConfig("removebg"));
  const res = await client.remove(readOvnAsset("ovnstorage:assets/background.jpg"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (1932 ms)
{
  "ok": false,
  "statusCode": 400,
  "data": null,
  "error": {
    "code": "REMOVEBG_MISSING_API_KEY",
    "message": "Missing Remove.bg API key. Configure it via options.credentials.apiKey or env REMOVEBG_API_KEY.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 400,
    "sourceUrl": "[redacted]",
    "fetchedAt": "2026-12-29T10:07:23.483Z",
    "durationMs": 3
  }
}
*/
