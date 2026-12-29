/**
 * Example Scraper: OpenTriviaScraper (opentrivia)
 * Cara exec:
 *   node examples/cjs/scrapers/opentrivia.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("opentrivia", envConfig("opentrivia"));
  const res = await client.search("9");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3286 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "opentrivia",
    "query": "9",
    "items": [
      {
        "id": "The American company \"Campbell's\" is most well known for making what food product?",
        "title": "The American company \"Campbell's\" is most well known for making what food product?",
        "url": "https://opentdb.com/",
        "description": "Jawaban: Canned soups",
        "fields": {
          "kategori": "General Knowledge",
          "kesulitan": "easy"
        }
      },
      {
        "id": "Who is the founder of \"The Lego Group\"?",
        "title": "Who is the founder of \"The Lego Group\"?",
        "url": "https://opentdb.com/",
        "description": "Jawaban: Ole Kirk Christiansen",
        "fields": {
          "kategori": "General Knowledge",
          "kesulitan": "medium"
        }
      },
      {
        "id": "What do sailors call the right side of a boat?",
        "title": "What do sailors call the right side of a boat?",
        "url": "https://opentdb.com/",
        "description": "Jawaban: Starboard",
        "fields": {
          "kategori": "General Knowledge",
          "kesulitan": "easy"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://opentdb.com/api.php?amount=5&type=multiple&encode=url3986&category=9",
    "fetchedAt": "2026-12-29T10:07:16.242Z",
    "durationMs": 2174
  }
}
*/
