/**
 * Example Scraper: FolkScraper (folk)
 * Cara exec:
 *   node examples/cjs/scrapers/folk.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("folk", envConfig("folk"));
  const res = await client.searchCharacters("anime");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2302 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "publicId": "ufapcr3h6j",
      "name": "Choso",
      "tagline": "i am your big brother. say it once.",
      "messageCount": 71369
    },
    {
      "publicId": "jrnkv6xeqg",
      "name": "Katsuki Bakugo",
      "tagline": "get out of my way or keep up.",
      "messageCount": 503590
    },
    {
      "publicId": "n7fxuu4vmc",
      "name": "Anime Gay · Jiro",
      "tagline": "anime gay on the railing, come closer",
      "messageCount": 4217
    },
    "... (+21 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://char.folk.com",
    "fetchedAt": "2026-12-29T10:06:42.323Z",
    "durationMs": 830
  }
}
*/
