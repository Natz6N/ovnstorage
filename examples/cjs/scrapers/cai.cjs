/**
 * Example Scraper: CaiScraper (cai)
 * Cara exec:
 *   node examples/cjs/scrapers/cai.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("cai", envConfig("cai"));
  const res = await client.searchCharacters("naruto");
  console.log(formatOutput(res));
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: EMPTY (28107 ms)
(no output)
*/
