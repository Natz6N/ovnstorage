/**
 * Example Scraper: AppleMusicScraper (apple-music)
 * Cara exec:
 *   node examples/cjs/scrapers/apple-music.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("apple-music", envConfig("apple-music"));
  const res = await client.getNewReleases("id");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3927 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "heroItems": [
      {
        "id": "pl.d398088b5b114e038297c05d152ba1e4",
        "title": "Best Songs of 2026",
        "subtitle": "Apple Music",
        "category": "BEST OF 2026",
        "url": "https://music.apple.com/id/playlist/best-songs-of-2026/pl.d398088b5b114e038297c05d152ba1e4",
        "imageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Features/v4/c0/6d/3d/c06d3d36-b49c-9a8f-3070-81b3de86b6ac/3bc9ac5d-ea43-4822-930c-8edb1f9a4e05.png/300x172sr.webp"
      },
      {
        "id": "pl.8c2af26e7503439fa6eb40a442077654",
        "title": "Top Songs of 2026: Indonesia",
        "subtitle": "Apple Music",
        "category": "LISTEN BACK",
        "url": "https://music.apple.com/id/playlist/top-songs-of-2026-indonesia/pl.8c2af26e7503439fa6eb40a442077654",
        "imageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Features/v4/82/67/b7/8267b78e-887a-6517-84b7-03cbf4e2f3b8/b5cecc45-fbc3-4705-97b6-f157f77bb7b7.png/300x172sr.webp"
      },
      {
        "id": "pl.f4d106fed2bd41149aaacabb233eb5eb",
        "title": "Today’s Hits",
        "subtitle": "Apple Music Hits",
        "category": "UPDATED PLAYLIST",
        "url": "https://music.apple.com/id/playlist/todays-hits/pl.f4d106fed2bd41149aaacabb233eb5eb",
        "imageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Features/v4/f0/c9/88/f0c988d5-790b-595d-3021-e80e957401d9/246c00b5-6086-4ef1-b4ac-e44c1852bbac.png/300x172sr.webp"
      },
      "... (+1 item lainnya)"
    ],
    "trackLockups": [
      {
        "title": "All I Want for Christmas Is You",
        "artistName": "Mariah Carey",
        "url": "#",
        "imageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c6/b7/27/c6b727f7-3a32-6b43-cee2-05bb71daf1cf/dj.itfmdeif.jpg/48x48bb.webp"
      },
      {
        "title": "take me home (4 christmas)",
        "artistName": "Olivia Rodrigo",
        "url": "#",
        "imageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4f/a6/39/4fa63976-a53a-0084-ef73-b49bc2d8c29e/26UM1IM40331.rgb.jpg/48x48bb.webp"
      },
      {
        "title": "The End Of The World (From “Avengers: Doomsday”)",
        "artistName": "SIENNA SPIRO",
        "url": "#",
        "imageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/72/03/d1/7203d10d-8688-fa29-2b5b-7eab7b028f47/26UM1IM47481.rgb.jpg/48x48bb.webp"
      },
      "... (+31 item lainnya)"
    ],
    "productLockups": [
      {
        "id": "pl.93a821b81c0d4e1c91afca23a8ee3b08",
        "title": "BTS World Tour ARIRANG Set List",
        "subtitle": "Apple Musi
... (dipotong, total 4119 karakter)
*/
