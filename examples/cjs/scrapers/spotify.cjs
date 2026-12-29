/**
 * Example Scraper: SpotifyScraper (spotify)
 * Cara exec:
 *   node examples/cjs/scrapers/spotify.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("spotify", envConfig("spotify"));
  const res = await client.search("lofi", { limit: 2 });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (8999 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "query": "lofi",
    "market": "ID",
    "pagination": {
      "limit": 2,
      "offset": 0,
      "total": 2,
      "returned": 2,
      "has_more": false
    },
    "results": [
      {
        "id": "23NgAzXBCwZdtwBn5hQzD5",
        "title": "Mood - Lofi",
        "artists": [
          "[MaxDepth]"
        ],
        "duration_ms": 162664,
        "duration": "2:42",
        "explicit": false,
        "playable": true,
        "disc_number": 1,
        "track_number": 1,
        "isrc": "USJ3V2127638",
        "url": "https://open.spotify.com/track/23NgAzXBCwZdtwBn5hQzD5",
        "album": {
          "id": "2Vkl8nTkcDIwCw8FgY1NeE",
          "title": "Mood (Lofi)",
          "album_type": "single",
          "release_date": "2021-11-10",
          "total_tracks": 1,
          "cover_url": "https://i.scdn.co/image/ab67616d0000b27318e78cc2e718aafd64086cc6",
          "url": "https://open.spotify.com/album/2Vkl8nTkcDIwCw8FgY1NeE"
        }
      },
      {
        "id": "2gytICPfPJXfKLMLEPQ1ba",
        "title": "Lofi Rain Chill Beats for Sleep, Study & Relax (1 Hour)",
        "artists": [
          "[MaxDepth]"
        ],
        "duration_ms": 5737418,
        "duration": "95:37",
        "explicit": false,
        "playable": true,
        "disc_number": 1,
        "track_number": 1,
        "isrc": "QZTAW2646240",
        "url": "https://open.spotify.com/track/2gytICPfPJXfKLMLEPQ1ba",
        "album": {
          "id": "67JVCR9XDJ2zWUXNOx7YLa",
          "title": "Lofi Rain Chill Beats for Sleep, Study & Relax (1 Hour)",
          "album_type": "single",
          "release_date": "2026-03-19",
          "total_tracks": 1,
          "cover_url": "https://i.scdn.co/image/ab67616d0000b2731bc64276b221738ae2d67752",
          "url": "https://open.spotify.com/album/67JVCR9XDJ2zWUXNOx7YLa"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.spotify.com/v1/search",
    "fetchedAt": "2026-12-29T10:00:00.020Z",
    "durationMs": 6340
  }
}
*/
