/**
 * Example Scraper: GutendexScraper (gutendex)
 * Cara exec:
 *   node examples/cjs/scrapers/gutendex.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("gutendex", envConfig("gutendex"));
  const res = await client.searchBooks("Sherlock Holmes");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: TIMEOUT (35029 ms)
{
  "ok": false,
  "error": {
    "code": "EXAMPLE_TIMEOUT",
    "message": "Timeout setelah 35000 ms"
  }
}
*/
