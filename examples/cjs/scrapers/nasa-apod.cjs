/**
 * Example Scraper: NasaApodScraper (nasa-apod)
 * Cara exec:
 *   node examples/cjs/scrapers/nasa-apod.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("nasa-apod", envConfig("nasa-apod"));
  const res = await client.getApod();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: TIMEOUT (35043 ms)
{
  "ok": false,
  "error": {
    "code": "EXAMPLE_TIMEOUT",
    "message": "Timeout setelah 35000 ms"
  }
}
*/
