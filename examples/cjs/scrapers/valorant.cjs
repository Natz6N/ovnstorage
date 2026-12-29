/**
 * Example Scraper: ValorantScraper (valorant)
 * Cara exec:
 *   node examples/cjs/scrapers/valorant.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("valorant", envConfig("valorant"));
  const res = await client.search("jett");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3588 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "valorant",
    "query": "jett",
    "items": [
      {
        "id": "add6443a-41bd-e414-f6ad-e58d267f4e95",
        "title": "Jett",
        "url": "https://valorant-api.com/v1/agents/add6443a-41bd-e414-f6ad-e58d267f4e95",
        "description": "Representing her home country of South Korea, Jett's agile and evasive fighting style lets her take risks no one else can. She runs circles around every skirmish, cutting enemies up before they even know what hit them.",
        "fields": {
          "peran": "Duelist"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://valorant-api.com/v1/agents?isPlayableCharacter=true",
    "fetchedAt": "2026-12-29T10:00:08.232Z",
    "durationMs": 462
  }
}
*/
