/**
 * Example Scraper: HokInfoScraper (hok-info)
 * Cara exec:
 *   node examples/cjs/scrapers/hok-info.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("hok-info", envConfig("hok-info"));
  const res = await client.getCharacter("Angela");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4153 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "title": "Angela",
    "image": "https://static.wikia.nocookie.net/honor-of-kings/images/8/8f/Angela-circle-big.png/revision/latest/scale-to-width-down/268?cb=20240809075311",
    "profile": {
      "Class": "Mage",
      "Focus": "Artillery Mage",
      "Specialty": "Burst/Shield",
      "Lanes": "Mid Lane",
      "Price": "13,888 or 588",
      "Species": "Human",
      "Height": "153 cm",
      "Region": "Sunset",
      "Location": "Eventide Cathedral",
      "Faction": "Knights of the Round Table",
      "Background": "Enigmatic Mage",
      "Skillset": "Sorcery"
    },
    "bio": null,
    "skills": [],
    "lore": "When the mysterious mage Merlyn accidentally trapped herself in a bubble cage, she was forced to occupy the body of Angela, an unsuspecting passerby, in order to escape. Thus, it came to be that this innocent-looking girl is actually an archmage with the abili... (3489 chars)",
    "url": "https://honor-of-kings.fandom.com/wiki/Angela"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://honor-of-kings.fandom.com/api.php?action=parse&page=Angela&format=json&redirects=1",
    "fetchedAt": "2026-12-29T09:59:10.837Z",
    "durationMs": 1487
  }
}
*/
