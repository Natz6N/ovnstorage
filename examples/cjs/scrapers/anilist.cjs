/**
 * Example Scraper: AnilistScraper (anilist)
 * Cara exec:
 *   node examples/cjs/scrapers/anilist.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("anilist", envConfig("anilist"));
  const res = await client.searchAnime("Frieren", { perPage: 2 });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4145 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "pageInfo": {
      "total": 5000,
      "perPage": 2,
      "currentPage": 1,
      "lastPage": 2500,
      "hasNextPage": true
    },
    "media": [
      {
        "id": 154587,
        "idMal": 52991,
        "title": {
          "romaji": "Sousou no Frieren",
          "english": "Frieren: Beyond Journey’s End",
          "native": "葬送のフリーレン",
          "userPreferred": "Sousou no Frieren"
        },
        "type": "ANIME",
        "format": "TV",
        "status": "FINISHED",
        "description": "The adventure is over but life goes on for an elf mage just beginning to learn what living is all about. Elf mage Frieren and her courageous fellow adventurers have defeated the Demon King and brought peace to the land. But Frieren will long outlive the rest o... (590 chars)",
        "season": "FALL",
        "seasonYear": 2023,
        "episodes": 28,
        "duration": 24,
        "genres": [
          "Adventure",
          "Drama",
          "Fantasy"
        ],
        "averageScore": 90,
        "popularity": 512221,
        "favourites": 58171,
        "coverImage": {
          "extraLarge": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx154587-qQTzQnEJJ3oB.jpg",
          "large": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx154587-qQTzQnEJJ3oB.jpg",
          "medium": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/small/bx154587-qQTzQnEJJ3oB.jpg",
          "color": "#bbf1a1"
        },
        "bannerImage": "https://s4.anilist.co/file/anilistcdn/media/anime/banner/154587-ivXNJ23SM1xB.jpg",
        "siteUrl": "https://anilist.co/anime/154587"
      },
      {
        "id": 182255,
        "idMal": 59978,
        "title": {
          "romaji": "Sousou no Frieren 2nd Season",
          "english": "Frieren: Beyond Journey’s End Season 2",
          "native": "葬送のフリーレン 第2期",
          "userPreferred": "Sousou no Frieren 2nd Season"
        },
        "type": "ANIME",
        "format": "TV",
        "status": "FINISHED",
        "description": "Following the First-Class Mage Exam, the trio—elven mage Frieren, warrior Stark, and first-class mage Fern—gains access to the dangerous Northern Plateau. As the party presses onward toward Aureole, formidable adversaries force Stark to confront his insecuriti... (880 chars)",
        "season": "WINTER",
        "seasonYear": 2026,
        "episodes": 10,
        "duration": 24,
        "genres": [
          "Adventure",
          "Drama",
          "Fantasy"
        ],
        "averageScore": 87,
      
... (dipotong, total 3403 karakter)
*/
