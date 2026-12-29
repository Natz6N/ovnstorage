/**
 * Example Scraper: NyckelScraper (nyckel)
 * Cara exec:
 *   node examples/cjs/scrapers/nyckel.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("nyckel", envConfig("nyckel"));
  const res = await client.identifyImage(readOvnAsset("ovnstorage:assets/background.jpg"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2871 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "labelName": "Not Porn",
    "labelId": "label_n2ian8w116lhxuyk",
    "confidence": 0.9997511045794766
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.nyckel.com/v1/functions/o2f0jzcdyut2qxhu/invoke",
    "fetchedAt": "2026-12-29T09:59:29.372Z",
    "durationMs": 915
  }
}
*/
