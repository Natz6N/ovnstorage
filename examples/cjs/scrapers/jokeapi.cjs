/**
 * Example Scraper: JokeApiScraper (jokeapi)
 * Cara exec:
 *   node examples/cjs/scrapers/jokeapi.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("jokeapi", envConfig("jokeapi"));
  const res = await client.search("Programming");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1980 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "jokeapi",
    "query": "Programming",
    "items": [
      {
        "id": "4",
        "title": "Programming",
        "url": "https://v2.jokeapi.dev/joke/Any?idRange=4&safe-mode",
        "description": "Java and C were telling jokes. It was C's turn, so he writes something on the wall, points to it and says \"Do you get the reference?\" But Java didn't.",
        "fields": {}
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://v2.jokeapi.dev/joke/Programming?safe-mode&type=single",
    "fetchedAt": "2026-12-29T10:06:56.013Z",
    "durationMs": 881
  }
}
*/
