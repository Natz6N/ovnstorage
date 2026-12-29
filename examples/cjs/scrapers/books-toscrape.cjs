/**
 * Example Scraper: BooksToScrapeScraper (books-toscrape)
 * Cara exec:
 *   node examples/cjs/scrapers/books-toscrape.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("books-toscrape", envConfig("books-toscrape"));
  const res = await client.search("1");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4298 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "books-toscrape",
    "query": "1",
    "items": [
      {
        "id": "a-light-in-the-attic_1000/index.html",
        "title": "A Light in the Attic",
        "url": "https://books.toscrape.com/catalogue/a-light-in-the-attic_1000/index.html",
        "description": "In stock",
        "fields": {
          "priceGbp": "51.77",
          "rating": "Three"
        }
      },
      {
        "id": "tipping-the-velvet_999/index.html",
        "title": "Tipping the Velvet",
        "url": "https://books.toscrape.com/catalogue/tipping-the-velvet_999/index.html",
        "description": "In stock",
        "fields": {
          "priceGbp": "53.74",
          "rating": "One"
        }
      },
      {
        "id": "soumission_998/index.html",
        "title": "Soumission",
        "url": "https://books.toscrape.com/catalogue/soumission_998/index.html",
        "description": "In stock",
        "fields": {
          "priceGbp": "50.10",
          "rating": "One"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://books.toscrape.com/catalogue/page-1.html",
    "fetchedAt": "2026-12-29T10:06:27.158Z",
    "durationMs": 1495
  }
}
*/
