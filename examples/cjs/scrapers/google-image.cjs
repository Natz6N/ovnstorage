/**
 * Example Scraper: GoogleImageScraper (google-image)
 * Cara exec:
 *   node examples/cjs/scrapers/google-image.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("google-image", envConfig("google-image"));
  const res = await client.searchGoogleImages("cute deer anime");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2698 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "[REDACTED]search?q=cute%20deer%20anime&tbm=isch",
    "fetchedAt": "2026-12-29T09:59:06.016Z",
    "durationMs": 244
  }
}
*/
