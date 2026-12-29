/**
 * Example Scraper: DrowifyScraper (drowify)
 * Cara exec:
 *   node examples/cjs/scrapers/drowify.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("drowify", envConfig("drowify"));
  const res = await client.search("lofi");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4282 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "author": "natzsixn",
    "query": "lofi",
    "totalSongs": 20,
    "songs": [
      {
        "id": "1N8hOpMqvYs",
        "title": "Lofi Rain Chill Beats for Sleep, Study & Relax (1 Hour)",
        "artist": "Zyra Music",
        "duration": "35.00",
        "thumbnail": "https://yt3.googleusercontent.com/vXfnFWskeAHfnuLRZKmWu-KKisRGP0yGWI2CUl2eaR9kZrocb-qeyOW9TFG5Z0lpN_MDQLq8A_dATGqT=w800-h800-l90-rj",
        "url": "https://music.youtube.com/watch?v=1N8hOpMqvYs"
      },
      {
        "id": "kAw9xGI8vgk",
        "title": "3 Hours of Chill Lofi Music for DEEP Sleep or Study Session",
        "artist": "Lumosound",
        "duration": "3.00",
        "thumbnail": "https://yt3.googleusercontent.com/Bx7K_CPa195NNoHTdC18w3oip9PPnt7TMChxTrWk3ZpDEqaQqqUyK-TWM1lmJrIjAL8ILp5-n9FrTc2Y=w800-h800-l90-rj",
        "url": "https://music.youtube.com/watch?v=kAw9xGI8vgk"
      },
      {
        "id": "1fjOsZjqQA0",
        "title": "Morning Coffee Lo-fi (1 Hour Chill Beats for a Calm & Fresh Start)",
        "artist": "Allie Music",
        "duration": "54.00",
        "thumbnail": "https://yt3.googleusercontent.com/qpEMDlwAw1AEHVFq69GQP_XQTvUiI3VOgFG9VTwJyZo1ya1Vyt_IoNZ00WW51neEntah3GbJJ3JPXg9U=w800-h800-l90-rj",
        "url": "https://music.youtube.com/watch?v=1fjOsZjqQA0"
      },
      "... (+17 item lainnya)"
    ],
    "albums": [
      {
        "id": "MPREb_IvArNyHzhqJ",
        "title": "Cafe Music for Work - Stylish LoFi Beats",
        "artist": "Lofi Alliance",
        "albumType": "Album",
        "year": "2026",
        "cover": "https://yt3.googleusercontent.com/UBr0riU631K6KhuNSlcOG_O_nBd6qtpd1FMBUwKySaVhNVogTktoTPGL572mN87kPrNxmcDLtbOuit72=w800-h800-l90-rj"
      },
      {
        "id": "MPREb_dFjdcyrCCoh",
        "title": "Morning Coffee Music - LoFi for a Relaxed Start",
        "artist": "Lofi Alliance",
        "albumType": "Album",
        "year": "2026",
        "cover": "https://yt3.googleusercontent.com/U5qj5yhDQXizHk2qx557YRGZoFSpx1gVp4zCGYxEEF0J5_Re41eTnGH7BMX9-kN434-Z9VseuBIf4dnW=w800-h800-l90-rj"
      },
      {
        "id": "MPREb_MvEJbeE7xrf",
        "title": "After Work Relaxation - Night LoFi Beats",
        "artist": "Lofi Alliance",
        "albumType": "Album",
        "year": "2026",
        "cover": "https://yt3.googleusercontent.com/V0nWHlnm1ViQ4HfxEbese28KnftUd6nkRlTnimJ1QNOmHJTAmINPaf-FLrOuPi66fLKyZU4w3VHpsjU=w800-h800-l90-rj"
      }
    ],
    "playlists": [
      {
        "id": "VLRDCLAK5uy_nnQVx6Ne6hroOiBln6f62WosH6dYTWEs0",
        "title": "Lofi Natal",
 
... (dipotong, total 4551 karakter)
*/
