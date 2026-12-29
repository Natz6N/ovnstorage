/**
 * Example Scraper: McAddonScraper (mcaddon)
 * Cara exec:
 *   node examples/cjs/scrapers/mcaddon.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("mcaddon", envConfig("mcaddon"));
  const res = await client.search("shader");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3945 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://mmcreviews.com/?s=shader&id=1274&post_type=post",
    "fetchedAt": "2026-12-29T09:59:22.800Z",
    "durationMs": 1504
  }
}
*/
