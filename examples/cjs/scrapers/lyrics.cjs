/**
 * Example Scraper: LyricsScraper (lyrics)
 * Cara exec:
 *   node examples/cjs/scrapers/lyrics.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("lyrics", envConfig("lyrics"));
  const res = await client.search("Bohemian Rhapsody");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3717 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "lyrics": "Is this the real life?\nIs this just fantasy?\nCaught in a landside\nNo escape from reality\nOpen your eyes\nLook up to the skies and see\n\nI'm just a poor boy, I need no sympathy\nBecause I'm easy come, easy go\nLittle high, little low\nAny way the wind blows doesn't ... (1898 chars)",
    "title": "Bohemian Rhapsody - Queen",
    "link": "https://lrclib.net/api/get/30585262"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://lrclib.net/api/search?q=Bohemian+Rhapsody",
    "fetchedAt": "2026-12-29T09:59:21.691Z",
    "durationMs": 1186
  }
}
*/
