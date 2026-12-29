/**
 * Example Scraper: PixibbScraper (pixibb)
 * Cara exec:
 *   node examples/cjs/scrapers/pixibb.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("pixibb", envConfig("pixibb"));
  const res = await client.listAlbums(1);
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2961 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "page": 1,
    "albums": [
      {
        "title": "[LE] LERB-115: HaNari (하나리) (51 photos)",
        "url": "https://sexy.pixibb.com/le-lerb-115-hanari-51-photos/"
      },
      {
        "title": "[LE] LERB-145: HaNari (하나리) (79 photos)",
        "url": "https://sexy.pixibb.com/le-lerb-145-hanari-79-photos/"
      },
      {
        "title": "[LE] LERB-152A+B: HaNari (하나리) (132 photos)",
        "url": "https://sexy.pixibb.com/le-lerb-152a-b-hanari-132-photos/"
      },
      "... (+8 item lainnya)"
    ],
    "hasNextPage": true
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://sexy.pixibb.com",
    "fetchedAt": "2026-12-29T09:59:37.575Z",
    "durationMs": 676
  }
}
*/
