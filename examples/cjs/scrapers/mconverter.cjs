/**
 * Example Scraper: MConverterScraper (mconverter)
 * Cara exec:
 *   node examples/cjs/scrapers/mconverter.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("mconverter", envConfig("mconverter"));
  const res = await client.getTargets("photo.png");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4062 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "targets": []
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://mconverter.eu/cf_nocache/ajax/get_targets.php",
    "fetchedAt": "2026-12-29T09:59:23.031Z",
    "durationMs": 1674
  }
}
*/
