/**
 * Example Scraper: HackerNewsScraper (hacker-news)
 * Cara exec:
 *   node examples/cjs/scrapers/hacker-news.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("hacker-news", envConfig("hacker-news"));
  const res = await client.getTopStories(3);
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (6490 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "id": 51097445,
      "deleted": false,
      "time": "2026-12-29T01:18:53.000Z",
      "dead": false,
      "kids": [
        51101178,
        51098049,
        51100732,
        "... (+140 item lainnya)"
      ],
      "parts": [],
      "type": "story",
      "by": "matthieu_bl",
      "url": "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude",
      "title": "Removing a fraud prevention test from Claude",
      "score": 626,
      "descendants": 428
    },
    {
      "id": 51097527,
      "deleted": false,
      "time": "2026-12-29T01:30:04.000Z",
      "dead": false,
      "kids": [
        51100789,
        51100124,
        51098994,
        "... (+24 item lainnya)"
      ],
      "parts": [],
      "type": "story",
      "by": "mmh0000",
      "url": "https://openuncensored.com",
      "title": "OpenRouter for Uncensored Models",
      "score": 301,
      "descendants": 116
    },
    {
      "id": 51093131,
      "deleted": false,
      "time": "2026-12-28T19:51:59.000Z",
      "dead": false,
      "kids": [
        51094456,
        51099393,
        51094810,
        "... (+35 item lainnya)"
      ],
      "parts": [],
      "type": "story",
      "by": "airhangerf15",
      "url": "https://www.fredgao.com/p/inside-the-mind-of-a-deepseek-engineer",
      "title": "The Mind of a DeepSeek Engineer",
      "score": 607,
      "descendants": 294
    }
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://hacker-news.firebaseio.com/v0/topstories.json",
    "fetchedAt": "2026-12-29T09:59:11.099Z",
    "durationMs": 3898
  }
}
*/
