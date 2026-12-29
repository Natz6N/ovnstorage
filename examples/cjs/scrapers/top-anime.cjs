/**
 * Example Scraper: TopAnimeScraper (top-anime)
 * Cara exec:
 *   node examples/cjs/scrapers/top-anime.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("top-anime", envConfig("top-anime"));
  const res = await client.getTopAnime(3);
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4898 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "rank": "1",
      "title": "Sousou no Frieren",
      "score": "9.24",
      "url": "https://myanimelist.net/anime/52991/Sousou_no_Frieren",
      "type": "TV (28 eps)",
      "release": "Sep 2023 - Mar 2024",
      "members": "1,563,040 members"
    },
    {
      "rank": "2",
      "title": "Fullmetal Alchemist: Brotherhood",
      "score": "9.11",
      "url": "https://myanimelist.net/anime/5114/Fullmetal_Alchemist__Brotherhood",
      "type": "TV (64 eps)",
      "release": "Apr 2009 - Jul 2010",
      "members": "3,769,238 members"
    },
    {
      "rank": "3",
      "title": "Steins;Gate",
      "score": "9.07",
      "url": "https://myanimelist.net/anime/9253/Steins_Gate",
      "type": "TV (24 eps)",
      "release": "Apr 2011 - Sep 2011",
      "members": "2,877,281 members"
    }
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://myanimelist.net/topanime.php",
    "fetchedAt": "2026-12-29T10:00:04.433Z",
    "durationMs": 2026
  }
}
*/
