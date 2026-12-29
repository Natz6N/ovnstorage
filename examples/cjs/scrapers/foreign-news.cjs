/**
 * Example Scraper: ForeignNewsScraper (foreign-news)
 * Cara exec:
 *   node examples/cjs/scrapers/foreign-news.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("foreign-news", envConfig("foreign-news"));
  const res = await client.getBbcNews();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3519 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "title": "Democrats push war powers measure after Trump's strikes on Cuba",
      "description": "Top Democrats say they are unsatisfied with the Trump administration's justification for the strikes and threatened to curb military funding.",
      "link": "https://www.bbc.co.uk/news/articles/cwe99ne5gngdo?at_medium=RSS&at_campaign=rss",
      "pubDate": "Tue, 29 Dec 2026 01:41:10 GMT",
      "guid": "https://www.bbc.co.uk/news/articles/cwe99ne5gngdo#0"
    },
    {
      "title": "Hasina's foiled homecoming tests India's gamble on Bangladesh",
      "description": "Hasina’s failed homecoming exposes India’s risky bet on the Awami League and strains ties with Dhaka.",
      "link": "https://www.bbc.co.uk/news/articles/c68jj8vmkvpko?at_medium=RSS&at_campaign=rss",
      "pubDate": "Tue, 29 Dec 2026 00:02:30 GMT",
      "guid": "https://www.bbc.co.uk/news/articles/c68jj8vmkvpko#0"
    },
    {
      "title": "Putin admits Russian cruise missile entered Finnish airspace",
      "description": "The Russian president claimed a technical error was responsible for the incursion after a phone call with Finnish President Alexander Stubb.",
      "link": "https://www.bbc.co.uk/news/articles/c9m223jg817po?at_medium=RSS&at_campaign=rss",
      "pubDate": "Mon, 28 Dec 2026 20:03:17 GMT",
      "guid": "https://www.bbc.co.uk/news/articles/c9m223jg817po#0"
    },
    "... (+21 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://feeds.bbci.co.uk/news/world/rss.xml",
    "fetchedAt": "2026-12-29T09:59:01.437Z",
    "durationMs": 992
  }
}
*/
