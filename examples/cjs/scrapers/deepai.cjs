/**
 * Example Scraper: DeepAiScraper (deepai)
 * Cara exec:
 *   node examples/cjs/scrapers/deepai.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("deepai", envConfig("deepai"));
  const res = await client.chat({ messages: [{ role: "user", content: "Jawab singkat: 2+2 berapa?" }] });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (7220 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "text": "4",
    "sessionUuid": "ab5a49e6-6ba7-476d-af6f-1f3d03cc92f0",
    "messages": [
      {
        "role": "user",
        "content": "Jawab singkat: 2+2 berapa?"
      },
      {
        "role": "assistant",
        "content": "4"
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.deepai.org/hacking_is_a_serious_crime",
    "fetchedAt": "2026-12-29T09:58:54.629Z",
    "durationMs": 4540
  }
}
*/
