/**
 * Example Scraper: DbpediaScraper (dbpedia)
 * Cara exec:
 *   node examples/cjs/scrapers/dbpedia.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("dbpedia", envConfig("dbpedia"));
  const res = await client.lookup("Indonesia");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: TIMEOUT (35041 ms)
{
  "ok": false,
  "error": {
    "code": "EXAMPLE_TIMEOUT",
    "message": "Timeout setelah 35000 ms"
  }
}
*/
