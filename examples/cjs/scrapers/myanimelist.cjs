/**
 * Example Scraper: MyAnimeListScraper (myanimelist)
 * Cara exec:
 *   node examples/cjs/scrapers/myanimelist.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("myanimelist", envConfig("myanimelist"));
  const res = await client.search("Frieren");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: TIMEOUT (35036 ms)
{
  "ok": false,
  "error": {
    "code": "EXAMPLE_TIMEOUT",
    "message": "Timeout setelah 35000 ms"
  }
}
*/
