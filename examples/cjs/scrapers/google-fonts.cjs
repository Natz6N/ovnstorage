/**
 * Example Scraper: GoogleFontsScraper (google-fonts)
 * Cara exec:
 *   node examples/cjs/scrapers/google-fonts.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("google-fonts", envConfig("google-fonts"));
  const res = await client.search("Outfit");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3200 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "google-fonts",
    "query": "Outfit",
    "items": [
      {
        "id": "Outfit",
        "title": "Outfit",
        "url": "https://fonts.google.com/specimen/Outfit",
        "description": "Sans Serif",
        "fields": {
          "category": "Sans Serif",
          "subsets": "menu, latin, latin-ext",
          "css": "https://fonts.googleapis.com/css2?family=Outfit&display=swap"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://fonts.google.com/metadata/fonts",
    "fetchedAt": "2026-12-29T09:59:06.255Z",
    "durationMs": 557
  }
}
*/
