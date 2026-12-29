/**
 * Example Scraper: Open5eScraper (open5e)
 * Cara exec:
 *   node examples/cjs/scrapers/open5e.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("open5e", envConfig("open5e"));
  const res = await client.search("fireball");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2997 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "open5e",
    "query": "fireball",
    "items": [
      {
        "id": "antimagic-field",
        "title": "Antimagic Field",
        "url": "https://api.open5e.com/v1/spells/antimagic-field/",
        "description": "A 10-foot-radius invisible sphere of antimagic surrounds you. This area is divorced from the magical energy that suffuses the multiverse. Within the sphere, spells can't be cast, summoned creatures disappear, and even magic items become mundane. Until the spel... (1000 chars)",
        "fields": {
          "level": "8th-level",
          "jangkauan": "Self",
          "durasi": "Up to 1 hour"
        }
      },
      {
        "id": "delayed-blast-fireball",
        "title": "Delayed Blast Fireball",
        "url": "https://api.open5e.com/v1/spells/delayed-blast-fireball/",
        "description": "A beam of yellow light flashes from your pointing finger, then condenses to linger at a chosen point within range as a glowing bead for the duration. When the spell ends, either because your concentration is broken or because you decide to end it, the bead blo... (1000 chars)",
        "fields": {
          "level": "7th-level",
          "jangkauan": "150 feet",
          "durasi": "Up to 1 minute"
        }
      },
      {
        "id": "delayed-blast-fireball-a5e",
        "title": "Delayed Blast Fireball",
        "url": "https://api.open5e.com/v1/spells/delayed-blast-fireball-a5e/",
        "description": "A glowing bead of yellow light flies from your finger and lingers at a point at the center of the area until you end the spell—either because your concentration is broken or because you choose to end it—and the bead detonates. Each creature in the area takes 1... (768 chars)",
        "fields": {
          "level": "7th-level",
          "jangkauan": "120 feet",
          "durasi": "Up to 1 minute"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.open5e.com/v1/spells/?search=fireball&limit=5",
    "fetchedAt": "2026-12-29T09:59:32.369Z",
    "durationMs": 1103
  }
}
*/
