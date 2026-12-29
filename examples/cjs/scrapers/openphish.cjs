/**
 * Example Scraper: OpenPhishScraper (openphish)
 * Cara exec:
 *   node examples/cjs/scrapers/openphish.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("openphish", envConfig("openphish"));
  const res = await client.search("login");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2039 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "openphish",
    "query": "login",
    "items": [
      {
        "id": "https://login-sh1pm0ney.com/",
        "title": "login-sh1pm0ney.com",
        "url": "https://login-sh1pm0ney.com/",
        "description": "Listed in the OpenPhish community feed",
        "fields": {}
      },
      {
        "id": "https://www.instagramlogin-k.blogspot.com/",
        "title": "www.instagramlogin-k.blogspot.com",
        "url": "https://www.instagramlogin-k.blogspot.com/",
        "description": "Listed in the OpenPhish community feed",
        "fields": {}
      },
      {
        "id": "https://support-wallet-ledger-live-login-cd-lyart.vercel.app/ledger%20form/index.html",
        "title": "support-wallet-ledger-live-login-cd-lyart.vercel.app",
        "url": "https://support-wallet-ledger-live-login-cd-lyart.vercel.app/ledger%20form/index.html",
        "description": "Listed in the OpenPhish community feed",
        "fields": {}
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://raw.githubusercontent.com/openphish/public_feed/refs/heads/main/feed.txt",
    "fetchedAt": "2026-12-29T09:59:33.407Z",
    "durationMs": 250
  }
}
*/
