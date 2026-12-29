/**
 * Example Scraper: PoetryDbScraper (poetrydb)
 * Cara exec:
 *   node examples/cjs/scrapers/poetrydb.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("poetrydb", envConfig("poetrydb"));
  const res = await client.search("Shakespeare");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3494 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "poetrydb",
    "query": "Shakespeare",
    "items": [
      {
        "id": "To the Memory of My Beloved, the Author, Mr William Shakespeare, and What He Hath Left Us",
        "title": "To the Memory of My Beloved, the Author, Mr William Shakespeare, and What He Hath Left Us",
        "url": "https://poetrydb.org/title/To%20the%20Memory%20of%20My%20Beloved%2C%20the%20Author%2C%20Mr%20William%20Shakespeare%2C%20and%20What%20He%20Hath%20Left%20Us",
        "description": "To draw no envy, Shakespeare, on thy name, Am I thus ample to thy book and fame;, While I confess thy writings to be such, As neither Man nor Muse can praise too much., 'Tis true, and all men's suffrage. But these ways, Were not the paths I meant unto thy prai... (1000 chars)",
        "fields": {
          "penulis": "Ben Jonson",
          "baris": "80"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://poetrydb.org/title/Shakespeare",
    "fetchedAt": "2026-12-29T09:59:40.074Z",
    "durationMs": 1172
  }
}
*/
