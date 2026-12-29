/**
 * Example Scraper: LizlisScraper (lizlis)
 * Cara exec:
 *   node examples/cjs/scrapers/lizlis.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("lizlis", envConfig("lizlis"));
  const res = await client.searchStories("fantasy");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2207 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "items": [
      {
        "id": "cc845d0c-156f-4551-b2bd-36d4f9033ae0",
        "title": "Fantasy RPG (create your character in a fantasy world full of wonder and mystery. And also. You've been reincarnated)",
        "description": "{{user}} finds himself in a new world full of magic after reincarnating from (you can choose where and when). Will you choose to be bad or good? (Also, you can make your own other side kicks and friends just by typing it in okay)",
        "language": "en",
        "mature": false,
        "characters": [
          "Professor Aldric"
        ],
        "initialMessage": null
      },
      {
        "id": "30f9e33b-bdfe-4238-a36e-b8231654034b",
        "title": "Fantasy rp",
        "description": "*a fantasy world where there can be adventures such as dungeons or exploring a magical world of different creatures and species (all optional) kingdoms and villages can be created, even futuristic cities, you can be any species, royal, or a peasant, etc*\n\n**st... (282 chars)",
        "language": "en",
        "mature": false,
        "characters": [
          "Fantasy rp"
        ],
        "initialMessage": null
      },
      {
        "id": "d1b60a17-da63-5b8a-ae8d-999a025f3ccf",
        "title": "Fantasy Travel RPG",
        "description": "Tamirtis It's a variation of different ideas about fantasy worlds. Here, people, folklore monsters, fantasy D&D characters, and any creature you can imagine coexist. Travel. Visit the mountain plains where the dwarves live, venture into the depths of hell and ... (450 chars)",
        "language": "en",
        "mature": false,
        "characters": [
          "Narrator"
        ],
        "initialMessage": null
      },
      "... (+7 item lainnya)"
    ],
    "hasMore": true,
    "nextOffset": 10
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://lizlis.ai",
    "fetchedAt": "2026-12-29T10:06:59.959Z",
    "durationMs": 813
  }
}
*/
