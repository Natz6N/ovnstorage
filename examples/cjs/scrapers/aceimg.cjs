/**
 * Example Scraper: AceImgScraper (aceimg)
 * Cara exec:
 *   node examples/cjs/scrapers/aceimg.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("aceimg", envConfig("aceimg"));
  const res = await client.upload(readOvnAsset("ovnstorage:assets/background.jpg"), "sample.jpg");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (5575 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "author": "natzsixn",
    "fileId": "nvogIVXyi.jpg",
    "directUrl": "https://cdn.aceimg.com/nvogIVXyi.jpg",
    "pageUrl": "https://aceimg.com/f?f=nvogIVXyi.jpg",
    "ext": "jpg",
    "size": 58852
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.aceimg.com/api/upload?visitorId=518b24d1-ad4b-4d36-a9d8-f4e90eb86ff0",
    "fetchedAt": "2026-12-29T09:58:37.990Z",
    "durationMs": 2181
  }
}
*/
