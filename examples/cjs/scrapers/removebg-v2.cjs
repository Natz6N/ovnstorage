/**
 * Example Scraper: RemovebgV2Scraper (removebg-v2)
 * Cara exec:
 *   node examples/cjs/scrapers/removebg-v2.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("removebg-v2", envConfig("removebg-v2"));
  const res = await client.remove(readOvnAsset("ovnstorage:assets/background.jpg"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: TIMEOUT (35033 ms)
{
  "ok": false,
  "error": {
    "code": "EXAMPLE_TIMEOUT",
    "message": "Timeout setelah 35000 ms"
  }
}
*/
