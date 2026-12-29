/**
 * Example Modul: WsperScraper Facade — Discovery Adapter & Manifest
 * Cara exec:
 *   node examples/cjs/modules/14-wsper-facade.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { WsperScraper } = await loadWsper();
  const wsper = new WsperScraper();
  const adapters = wsper.listAdapters();
  console.log(formatOutput({
    totalAdapters: adapters.length,
    hasYoutube: wsper.hasAdapter("youtube"),
    hasAnilist: wsper.hasAdapter("anilist"),
    sampleAdapters: adapters.slice(0, 5),
    youtubeManifest: wsper.getAdapterManifest("youtube"),
  }));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1409 ms)
{
  "totalAdapters": 279,
  "hasYoutube": true,
  "hasAnilist": true,
  "sampleAdapters": [
    {
      "adapter": "moci",
      "className": "MociScraper",
      "actionsCount": 2
    },
    {
      "adapter": "folk",
      "className": "FolkScraper",
      "actionsCount": 5
    },
    {
      "adapter": "lizlis",
      "className": "LizlisScraper",
      "actionsCount": 4
    },
    "... (+2 item lainnya)"
  ],
  "youtubeManifest": {
    "adapter": "youtube",
    "className": "YouTubeScraper",
    "actions": [
      {
        "method": "getVideo",
        "input": "URL",
        "output": "INFO",
        "mediaRole": "NONE",
        "sessionSafety": "SHARED_SAFE",
        "supportsCancellation": true,
        "executionMode": "INLINE"
      },
      {
        "method": "searchVideos",
        "input": "TEXT",
        "output": "INFO",
        "mediaRole": "NONE",
        "sessionSafety": "SHARED_SAFE",
        "supportsCancellation": true,
        "executionMode": "INLINE"
      },
      {
        "method": "search",
        "input": "TEXT",
        "output": "INFO",
        "mediaRole": "NONE",
        "sessionSafety": "SHARED_SAFE",
        "supportsCancellation": true,
        "executionMode": "INLINE"
      },
      "... (+5 item lainnya)"
    ]
  }
}
*/
