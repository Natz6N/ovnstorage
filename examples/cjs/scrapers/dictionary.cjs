/**
 * Example Scraper: DictionaryScraper (dictionary)
 * Cara exec:
 *   node examples/cjs/scrapers/dictionary.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("dictionary", envConfig("dictionary"));
  const res = await client.search("serendipity");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2763 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "dictionary",
    "query": "serendipity",
    "items": [
      {
        "id": "serendipity",
        "title": "serendipity",
        "url": "https://en.wiktionary.org/wiki/serendipity",
        "description": "A combination of events which have come together by chance to make a surprisingly good or wonderful outcome.",
        "fields": {
          "jenisKata": "noun",
          "fonetik": "/ˌsɛ.ɹən.ˈdɪ.pɪ.ti/"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.dictionaryapi.dev/api/v2/entries/en/serendipity",
    "fetchedAt": "2026-12-29T09:58:52.629Z",
    "durationMs": 361
  }
}
*/
