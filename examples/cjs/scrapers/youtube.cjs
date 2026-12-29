/**
 * Example Scraper: YouTubeScraper (youtube)
 * Cara exec:
 *   node examples/cjs/scrapers/youtube.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("youtube", envConfig("youtube"));
  const res = await client.search("lofi hip hop", { limit: 2 });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4957 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "id": "lofi hip hop",
    "title": "lofi hip hop",
    "_type": "playlist",
    "entries": [
      {
        "_type": "url",
        "ie_key": "Youtube",
        "id": "rFZHOHl-L8A",
        "url": "https://www.youtube.com/watch?v=rFZHOHl-L8A",
        "title": "lofi hip hop radio 📚 beats to relax/study to",
        "description": "Holiday season is approaching 2026 Christmas playlist available now: https://lnk.to/Christmas_lofi02 | Listen on Spotify, ...",
        "duration": null,
        "channel_id": "UCSJ4gkVC6NrvII8umztf0Ow",
        "channel": "Lofi Girl",
        "channel_url": "https://www.youtube.com/channel/UCSJ4gkVC6NrvII8umztf0Ow",
        "uploader": "Lofi Girl",
        "uploader_id": null,
        "uploader_url": null,
        "thumbnails": [
          "[MaxDepth]",
          "[MaxDepth]"
        ],
        "timestamp": null,
        "release_timestamp": null,
        "availability": null,
        "concurrent_view_count": 9804,
        "live_status": "is_live",
        "channel_is_verified": true,
        "__x_forwarded_for_ip": null
      },
      {
        "_type": "url",
        "ie_key": "Youtube",
        "id": "n61ULEU7CO0",
        "url": "https://www.youtube.com/watch?v=n61ULEU7CO0",
        "title": "Best of lofi hip hop 2021 ✨ [beats to relax/study to]",
        "description": "Listen on Spotify, Apple music and more → https://fanlink.tv/BestofLofi2021 The new Lofi Girl compilation “Best of 2021” is out now ...",
        "duration": 22258,
        "channel_id": "UCSJ4gkVC6NrvII8umztf0Ow",
        "channel": "Lofi Girl",
        "channel_url": "https://www.youtube.com/channel/UCSJ4gkVC6NrvII8umztf0Ow",
        "uploader": "Lofi Girl",
        "uploader_id": null,
        "uploader_url": null,
        "thumbnails": [
          "[MaxDepth]",
          "[MaxDepth]"
        ],
        "timestamp": null,
        "release_timestamp": null,
        "availability": null,
        "view_count": 59513185,
        "live_status": null,
        "channel_is_verified": true,
        "__x_forwarded_for_ip": null
      }
    ],
    "webpage_url": "ytsearch2:lofi hip hop",
    "original_url": "ytsearch2:lofi hip hop",
    "webpage_url_basename": "lofi hip hop",
    "webpage_url_domain": null,
    "extractor": "youtube:search",
    "extractor_key": "YoutubeSearch",
    "release_year": null,
    "playlist_count": 2,
    "epoch": 1798538861,
    "__files_to_move": {},
    "_version": {
      "version": "2026.10.29.232701",
      "current_git_head": null,
      "release_git_head": "b77c9304e1c4220cc
... (dipotong, total 2846 karakter)
*/
