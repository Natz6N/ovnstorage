/**
 * Example Scraper: TtpScraper (ttp)
 * Cara exec:
 *   node examples/cjs/scrapers/ttp.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("ttp", envConfig("ttp"));
  const res = await client.generateTtp("wsper-js");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4513 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "url": "https://www.picturetopeople.org/out/picturetopeople.org-be8606e68de6f63ce5b324850aedbe90b52c203fbe228da81b.png",
      "title": "2026-12-29T07:00:07:024"
    }
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.picturetopeople.org/p2p/text_effects_generator.p2p/transparent_text_effect",
    "fetchedAt": "2026-12-29T10:00:04.644Z",
    "durationMs": 1782
  }
}
*/
