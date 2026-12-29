/**
 * Example Scraper: ReplicateCatalogScraper (replicate)
 * Cara exec:
 *   node examples/cjs/scrapers/replicate.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("replicate", envConfig("replicate"));
  const res = await client.search("flux");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (5850 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "replicate",
    "query": "flux",
    "items": [
      {
        "id": "black-forest-labs/flux-3",
        "title": "black-forest-labs/flux-3",
        "url": "https://replicate.com/black-forest-labs/flux-3",
        "description": "FLUX 3 delivers realistic, high-resolution video with synchronized audio for production-level generations.",
        "fields": {}
      },
      {
        "id": "black-forest-labs/flux-3.1-image",
        "title": "black-forest-labs/flux-3.1-image",
        "url": "https://replicate.com/black-forest-labs/flux-3.1-image",
        "description": "Black Forest Labs' fastest frontier image generation and editing model. Generate and edit images up to 4K with quality and fast modes, painted masks, up to 10 reference images, bounding-box layout control, and web grounding.",
        "fields": {}
      },
      {
        "id": "black-forest-labs/flux-video-upscale-v2",
        "title": "black-forest-labs/flux-video-upscale-v2",
        "url": "https://replicate.com/black-forest-labs/flux-video-upscale-v2",
        "description": "black-forest-labs / flux-video-upscale-v2",
        "fields": {}
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://replicate.com/explore",
    "fetchedAt": "2026-12-29T09:59:47.615Z",
    "durationMs": 2274
  }
}
*/
