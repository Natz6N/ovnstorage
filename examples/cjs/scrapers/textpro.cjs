/**
 * Example Scraper: TextproScraper (textpro)
 * Cara exec:
 *   node examples/cjs/scrapers/textpro.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("textpro", envConfig("textpro"));
  const res = await client.create("https://textpro.me/create-3d-neon-light-text-effect-online-1028.html", "WSPER");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (8563 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "imageUrl": "https://textpro.me/images/user_image/2026/12/6b3384a2b7a8b.jpg",
    "templateUrl": "https://textpro.me/create-3d-neon-light-text-effect-online-1028.html",
    "texts": [
      "WSPER"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://textpro.me/create-3d-neon-light-text-effect-online-1028.html",
    "fetchedAt": "2026-12-29T10:00:05.071Z",
    "durationMs": 6628
  }
}
*/
