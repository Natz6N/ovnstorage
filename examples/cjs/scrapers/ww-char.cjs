/**
 * Example Scraper: WwCharScraper (ww-char)
 * Cara exec:
 *   node examples/cjs/scrapers/ww-char.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("ww-char", envConfig("ww-char"));
  const res = await client.getCharacter("Jinhsi");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4699 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "title": "Jinhsi",
    "slug": "Jinhsi",
    "url": "https://wutheringwaves.fandom.com/wiki/Jinhsi",
    "bio": null,
    "profile": {
      "real_name": "Hsi",
      "class": "Congenital",
      "gender": "Female",
      "birthday": "March 6th",
      "birthplace": "Huanglong",
      "nation": "Huanglong",
      "affiliations": "Jinzhou (on profile)Jinzhou City HallMt. Firmament",
      "how_to_obtain": "Thawborn Renewal",
      "release_date": "June 28, 20242 years, 6 months ago",
      "mother": "Unnamed[1]",
      "relative": "Changli (Teacher, mother figure)",
      "english": "Anna Devlin[2]",
      "chinese": "Jiang Yue (江月)[3]",
      "japanese": "Aoyama Yoshino (青山吉能)[4]",
      "korean": "Park Ha-jin (박하진))[5]"
    },
    "images": [
      "https://static.wikia.nocookie.net/wutheringwaves/images/a/a9/Jinhsi_Card.png/revision/latest",
      "https://static.wikia.nocookie.net/wutheringwaves/images/b/b2/Jinhsi_Full_Sprite.png/revision/latest",
      "https://static.wikia.nocookie.net/wutheringwaves/images/1/17/Jinhsi_Splash_Art.png/revision/latest",
      "... (+1 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://wutheringwaves.fandom.com/api.php?action=parse&page=Jinhsi&format=json&redirects=1",
    "fetchedAt": "2026-12-29T10:00:15.983Z",
    "durationMs": 1534
  }
}
*/
