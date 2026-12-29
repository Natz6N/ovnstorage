/**
 * Example Scraper: OpenLibraryScraper (open-library)
 * Cara exec:
 *   node examples/cjs/scrapers/open-library.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("open-library", envConfig("open-library"));
  const res = await client.searchBooks("Clean Code");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4756 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "numFound": 186,
    "start": 0,
    "docs": [
      {
        "key": "/works/OL17618370W",
        "title": "Clean Code",
        "authorNames": [
          "Robert C. Martin"
        ],
        "firstPublishYear": 2008,
        "editionCount": 13,
        "isbn": [],
        "coverId": 8065615,
        "languages": [
          "fre",
          "hun",
          "eng",
          "... (+1 item lainnya)"
        ],
        "subjects": []
      },
      {
        "key": "/works/OL25308313W",
        "title": "Código Limpo. Habilidades Práticas Do Agile Softwar",
        "authorNames": [
          "Robert C. Martin"
        ],
        "firstPublishYear": 2008,
        "editionCount": 1,
        "isbn": [],
        "coverId": 12004890,
        "languages": [
          "por"
        ],
        "subjects": []
      },
      {
        "key": "/works/OL30453215W",
        "title": "Clean Code",
        "authorNames": [
          "Elijah Lewis"
        ],
        "firstPublishYear": 2020,
        "editionCount": 1,
        "isbn": [],
        "coverId": 13170844,
        "languages": [
          "eng"
        ],
        "subjects": []
      },
      "... (+7 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://openlibrary.org/search.json?q=Clean+Code&page=1&limit=10",
    "fetchedAt": "2026-12-29T10:07:10.889Z",
    "durationMs": 3536
  }
}
*/
