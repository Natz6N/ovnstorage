/**
 * Example Scraper: TvMazeScraper (tvmaze)
 * Cara exec:
 *   node examples/cjs/scrapers/tvmaze.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("tvmaze", envConfig("tvmaze"));
  const res = await client.search("breaking bad");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3676 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "tvmaze",
    "query": "breaking bad",
    "items": [
      {
        "id": "169",
        "title": "Breaking Bad",
        "url": "https://www.tvmaze.com/shows/169/breaking-bad",
        "description": "Breaking Bad follows protagonist Walter White, a chemistry teacher who lives in New Mexico with his wife and teenage son who has cerebral palsy. White is diagnosed with Stage III cancer and given a prognosis of two years left to live. With a new sense of fearl... (674 chars)",
        "fields": {
          "bahasa": "English",
          "status": "Ended"
        }
      },
      {
        "id": "27845",
        "title": "Breaking Bad: Original Minisodes",
        "url": "https://www.tvmaze.com/shows/27845/breaking-bad-original-minisodes",
        "description": "Watch Hank and Marie as they celebrate Valentine's Day in the bedroom in \"Good Cop, Bad Cop\". View a flashback to Hank and Marie's wedding as the groom discusses with Walt his last wild night as a bachelor in \"Wedding Day\". Go inside Jesse's band TwaughtHammer... (485 chars)",
        "fields": {
          "bahasa": "English",
          "status": "Ended"
        }
      },
      {
        "id": "1003",
        "title": "Talking Bad",
        "url": "https://www.tvmaze.com/shows/1003/talking-bad",
        "description": "Talking Bad features Hardwick spending time with fans, actors, producers and tv enthusiasts, recapping the most recent Breaking Bad episode, and taking questions and comments from viewers. Fans may continue to engage with the after-show following the on-air co... (376 chars)",
        "fields": {
          "bahasa": "English",
          "status": "Ended"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.tvmaze.com/search/shows?q=breaking%20bad",
    "fetchedAt": "2026-12-29T10:00:04.118Z",
    "durationMs": 1030
  }
}
*/
