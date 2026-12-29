/**
 * Example Scraper: QuotesToScrapeScraper (quotes-toscrape)
 * Cara exec:
 *   node examples/cjs/scrapers/quotes-toscrape.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("quotes-toscrape", envConfig("quotes-toscrape"));
  const res = await client.search("1");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2308 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "quotes-toscrape",
    "query": "1",
    "items": [
      {
        "id": "1:1",
        "title": "“The world as we have created it is a process of our thinking. It cannot be changed without changing our thinking.”",
        "url": "https://quotes.toscrape.com/page/1/",
        "description": "“The world as we have created it is a process of our thinking. It cannot be changed without changing our thinking.”",
        "fields": {
          "author": "Albert Einstein",
          "tags": "change, deep-thoughts, thinking, world"
        }
      },
      {
        "id": "1:2",
        "title": "“It is our choices, Harry, that show what we truly are, far more than our abilities.”",
        "url": "https://quotes.toscrape.com/page/1/",
        "description": "“It is our choices, Harry, that show what we truly are, far more than our abilities.”",
        "fields": {
          "author": "J.K. Rowling",
          "tags": "abilities, choices"
        }
      },
      {
        "id": "1:3",
        "title": "“There are only two ways to live your life. One is as though nothing is a miracle. The other is as though everything is a miracle.”",
        "url": "https://quotes.toscrape.com/page/1/",
        "description": "“There are only two ways to live your life. One is as though nothing is a miracle. The other is as though everything is a miracle.”",
        "fields": {
          "author": "Albert Einstein",
          "tags": "inspirational, life, live, miracle, miracles"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://quotes.toscrape.com/page/1/",
    "fetchedAt": "2026-12-29T10:07:21.564Z",
    "durationMs": 947
  }
}
*/
