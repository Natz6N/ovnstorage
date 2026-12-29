/**
 * Example Scraper: GamerPowerScraper (gamerpower)
 * Cara exec:
 *   node examples/cjs/scrapers/gamerpower.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("gamerpower", envConfig("gamerpower"));
  const res = await client.search("pc");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2804 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "gamerpower",
    "query": "pc",
    "items": [
      {
        "id": "609",
        "title": "Alien: Isolation (Epic Games) Giveaway",
        "url": "https://www.gamerpower.com/free-alien-isolation-epic-store",
        "description": "Epic Games Store is back with another giveaway! Claim Alien: Isolation for free and keep it forever on your Epic Games Store library! Alien: Isolation is a single-player survival horror game developed by Creative Assembly.",
        "fields": {
          "platforms": "PC, Epic Games Store",
          "type": "Game",
          "worth": "$39.99",
          "endDate": "2026-12-29 23:59:00"
        }
      },
      {
        "id": "3919",
        "title": "Two Skateboards Driving Simulator (Epic Games) Giveaway",
        "url": "https://www.gamerpower.com/two-skateboards-driving-simulator-epic-games-giveaway",
        "description": "Two Skateboards Driving Simulator is free on the Epic Games Store right now. Yes, you drive two skateboards at once — a small little driving sim that's exactly as chaotic as it sounds. Claim it before January 10, 2027 and it's yours to keep.",
        "fields": {
          "platforms": "PC, Epic Games Store",
          "type": "Game",
          "worth": "$1.79",
          "endDate": "2027-01-10 23:59:00"
        }
      },
      {
        "id": "3555",
        "title": "Together After Dark (Epic Games) Giveaway",
        "url": "https://www.gamerpower.com/together-after-dark-epic-games-giveaway",
        "description": "Who does not like to dive deep into a dark and dangerous forest? Together After Dark is free on Epic Games Store until January 2! Together After Dark is a co-op survival game for 1-4 players. Try it out!",
        "fields": {
          "platforms": "PC, Epic Games Store",
          "type": "Game",
          "worth": "$2.99",
          "endDate": "2027-01-02 23:59:00"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.gamerpower.com/api/giveaways?platform=pc",
    "fetchedAt": "2026-12-29T09:59:03.322Z",
    "durationMs": 348
  }
}
*/
