/**
 * Example Scraper: PolyHavenScraper (polyhaven)
 * Cara exec:
 *   node examples/cjs/scrapers/polyhaven.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("polyhaven", envConfig("polyhaven"));
  const res = await client.search("wood");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2849 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "polyhaven",
    "query": "wood",
    "items": [
      {
        "id": "birchwood",
        "title": "Birchwood",
        "url": "https://polyhaven.com/a/birchwood",
        "description": "",
        "fields": {
          "type": "0",
          "categories": "outdoor, nature, sunrise-sunset, clear, low contrast, natural light",
          "downloads": "57168",
          "license": "CC0"
        }
      },
      {
        "id": "industrial_wooden_attic",
        "title": "Industrial Wooden Attic",
        "url": "https://polyhaven.com/a/industrial_wooden_attic",
        "description": "",
        "fields": {
          "type": "0",
          "categories": "indoor, urban, natural light, midday, high contrast",
          "downloads": "10927",
          "license": "CC0"
        }
      },
      {
        "id": "lythwood_field",
        "title": "Lythwood Field",
        "url": "https://polyhaven.com/a/lythwood_field",
        "description": "",
        "fields": {
          "type": "0",
          "categories": "outdoor, nature, morning-afternoon, overcast, low contrast, natural light",
          "downloads": "104939",
          "license": "CC0"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.polyhaven.com/assets?t=hdris",
    "fetchedAt": "2026-12-29T09:59:39.494Z",
    "durationMs": 500
  }
}
*/
