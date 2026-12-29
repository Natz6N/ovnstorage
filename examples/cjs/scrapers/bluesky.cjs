/**
 * Example Scraper: BlueskyScraper (bluesky)
 * Cara exec:
 *   node examples/cjs/scrapers/bluesky.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("bluesky", envConfig("bluesky"));
  const res = await client.getProfile("bsky.app");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3447 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "did": "did:plc:z72i7hdynmk6r22z27h6tvur",
    "handle": "bsky.app",
    "displayName": "Bluesky",
    "description": "official Bluesky account (check username👆)\n\nBugs, feature requests, feedback: support@bsky.app",
    "avatarUrl": "https://cdn.bsky.app/img/avatar/plain/did:plc:z72i7hdynmk6r22z27h6tvur/bafkreihwihm6kpd6zuwhhlro75p5qks5qtrcu55jp3gddbfjsieiv7wuka",
    "bannerUrl": "https://cdn.bsky.app/img/banner/plain/did:plc:z72i7hdynmk6r22z27h6tvur/bafkreichzyovokfzmymz36p5jibbjrhsur6n7hjnzxrpbt5jaydp2szvna",
    "followersCount": 36629377,
    "followsCount": 73,
    "postsCount": 980,
    "indexedAt": "2026-12-10T19:41:59.347Z",
    "createdAt": "2023-04-12T04:53:57.057Z"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=bsky.app",
    "fetchedAt": "2026-12-29T09:58:41.445Z",
    "durationMs": 883
  }
}
*/
