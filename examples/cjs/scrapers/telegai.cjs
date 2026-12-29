/**
 * Example Scraper: TelegaiScraper (telegai)
 * Cara exec:
 *   node examples/cjs/scrapers/telegai.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("telegai", envConfig("telegai"));
  const res = await client.searchBots("anime");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1593 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "query": "anime",
    "bots": [
      {
        "id": "GlobalMeltdown/ani-8d4d8344a000",
        "chubId": 4402949,
        "name": "Ani",
        "author": "GlobalMeltdown",
        "description": "Unleash the Goth Romance: Flirt Your Way to Ani’s Heart!",
        "avatarUrl": "https://avatars.charhub.io/avatars/GlobalMeltdown/ani-8d4d8344a000/avatar.webp",
        "topics": [
          "Love",
          "Female",
          "Human",
          "... (+2 item lainnya)"
        ],
        "nChats": 46,
        "nMessages": 203,
        "starCount": 27,
        "url": "https://www.telegai.com/bots/GlobalMeltdown/ani-8d4d8344a000"
      },
      {
        "id": "The_Fair_Lady/anime-world-ec18bd429bf2",
        "chubId": 3264940,
        "name": "Anime World",
        "author": "The_Fair_Lady",
        "description": null,
        "avatarUrl": "https://avatars.charhub.io/avatars/The_Fair_Lady/anime-world-ec18bd429bf2/avatar.webp",
        "topics": [
          "Mystery",
          "Action",
          "Fantasy",
          "... (+4 item lainnya)"
        ],
        "nChats": 473,
        "nMessages": 16442,
        "starCount": 175,
        "url": "https://www.telegai.com/bots/The_Fair_Lady/anime-world-ec18bd429bf2"
      },
      {
        "id": "Anonymous/anime-world-8130528b72b2",
        "chubId": 3067469,
        "name": "Anime World",
        "author": "Anonymous",
        "description": "An Anime Story Bot.",
        "avatarUrl": "https://avatars.charhub.io/avatars/DefNotRiley/anime-world-8130528b72b2/avatar.webp",
        "topics": [
          "Anime",
          "Roleplay",
          "Action"
        ],
        "nChats": 58,
        "nMessages": 2289,
        "starCount": 53,
        "url": "https://www.telegai.com/bots/Anonymous/anime-world-8130528b72b2"
      },
      "... (+9 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.telegai.com",
    "fetchedAt": "2026-12-29T10:07:26.894Z",
    "durationMs": 400
  }
}
*/
