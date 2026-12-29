/**
 * Example Scraper: MociScraper (moci)
 * Cara exec:
 *   node examples/cjs/scrapers/moci.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("moci", envConfig("moci"));
  const res = await client.checkImage(readOvnAsset("ovnstorage:assets/background.jpg"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3866 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "scores": {
      "drawings": 0.9876,
      "hentai": 0.0104,
      "neutral": 0.0019,
      "porn": 0,
      "sexy": 0
    },
    "providerIsNsfw": false,
    "nsfwScore": 0.0104,
    "isNsfw": false,
    "framesChecked": 1
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://n.moci.uk/api/v1/detect",
    "fetchedAt": "2026-12-29T09:59:25.153Z",
    "durationMs": 1584
  }
}
*/
