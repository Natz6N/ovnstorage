/**
 * Example Scraper: SoundcloudScraper (soundcloud)
 * Cara exec:
 *   node examples/cjs/scrapers/soundcloud.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("soundcloud", envConfig("soundcloud"));
  const res = await client.getTrack("https://soundcloud.com/rick-astley-official/never-gonna-give-you-up-4");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (7583 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "SoundCloud track could not be fetched.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://soundcloud.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:57.702Z",
    "durationMs": 4797
  }
}
*/
