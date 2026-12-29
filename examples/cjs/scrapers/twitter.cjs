/**
 * Example Scraper: TwitterScraper (twitter)
 * Cara exec:
 *   node examples/cjs/scrapers/twitter.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("twitter", envConfig("twitter"));
  const res = await client.getProfile("nodejs");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1497 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "id": "91985735",
    "screenName": "nodejs",
    "name": "Node.js",
    "description": "The Node.js JavaScript Runtime. 🐢🚀 Need help with Node.js? We've got a repo for that: https://t.co/BaCSQqhNRO",
    "createdAt": "Mon Nov 23 10:57:50 +0000 2009",
    "location": "✨🌍🌎🌏✨",
    "profilePicUrl": "https://pbs.twimg.com/profile_images/2087612853830258688/JUl27p1E_normal.jpg",
    "profileBannerUrl": "https://pbs.twimg.com/profile_banners/91985735/1673458090",
    "url": "https://t.co/xe4P5DJQlu",
    "followersCount": 924406,
    "followingCount": 598,
    "favouritesCount": 3585,
    "listedCount": 9078,
    "mediaCount": 677,
    "statusesCount": 7353,
    "isBlueVerified": true,
    "isVerified": false
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://x.com/nodejs",
    "fetchedAt": "2026-12-29T10:07:29.688Z",
    "durationMs": 370
  }
}
*/
