/**
 * Example Scraper: CrossrefScraper (crossref)
 * Cara exec:
 *   node examples/cjs/scrapers/crossref.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("crossref", envConfig("crossref"));
  const res = await client.searchWorks("machine learning");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (8040 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "totalResults": 3163434,
    "itemsPerPage": 10,
    "queryStartIndex": 0,
    "items": [
      {
        "doi": "10.1093/oso/9780198828044.003.0003",
        "title": [
          "Machine learning with sklearn"
        ],
        "subtitle": [],
        "publisher": "Oxford University Press",
        "type": "book-chapter",
        "url": "https://doi.org/10.1093/oso/9780198828044.003.0003",
        "issuedDate": "2019-11-28",
        "subjects": [],
        "authors": [
          "[MaxDepth]"
        ],
        "isReferencedByCount": 19,
        "score": 16.651375
      },
      {
        "doi": "10.1002/9781119902881",
        "title": [
          "Optimization and Machine Learning"
        ],
        "subtitle": [
          "Optimization for Machine Learning and Machine Learning for Optimization"
        ],
        "publisher": "Wiley",
        "type": "monograph",
        "url": "https://doi.org/10.1002/9781119902881",
        "issuedDate": "2022-02-25",
        "subjects": [],
        "authors": [],
        "isReferencedByCount": 1,
        "score": 16.216623
      },
      {
        "doi": "10.1093/oso/9780190941659.003.0001",
        "title": [
          "Why Use Automated Machine Learning?"
        ],
        "subtitle": [],
        "publisher": "Oxford University Press",
        "type": "book-chapter",
        "url": "https://doi.org/10.1093/oso/9780190941659.003.0001",
        "issuedDate": "2021-07-22",
        "subjects": [],
        "authors": [
          "[MaxDepth]",
          "[MaxDepth]"
        ],
        "isReferencedByCount": 10,
        "score": 16.027004
      },
      "... (+7 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.crossref.org/works?query=machine+learning&rows=10&offset=0",
    "fetchedAt": "2026-12-29T10:06:35.206Z",
    "durationMs": 6125
  }
}
*/
