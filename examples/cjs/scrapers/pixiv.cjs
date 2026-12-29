/**
 * Example Scraper: PixivScraper (pixiv)
 * Cara exec:
 *   node examples/cjs/scrapers/pixiv.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("pixiv", envConfig("pixiv"));
  const res = await client.getIllust("100000000");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2080 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "illustId": "100000000",
    "title": "菜花黄名子ちゃん",
    "description": "作品ID100000000<br />これまでにすごい数投稿されていることに驚き∑( 口 ||<br />これからもpixivを応援していきます！",
    "illustType": 0,
    "createDate": "2022-07-25T17:35:00+00:00",
    "urls": {
      "mini": "https://i.pximg.net/c/48x48/custom-thumb/img/2022/07/26/02/35/50/100000000_p0_custom1200.jpg",
      "thumb": "https://i.pximg.net/c/250x250_80_a2/custom-thumb/img/2022/07/26/02/35/50/100000000_p0_custom1200.jpg",
      "small": "https://i.pximg.net/c/540x540_70/img-master/img/2022/07/26/02/35/50/100000000_p0_master1200.jpg",
      "regular": "https://i.pximg.net/img-master/img/2022/07/26/02/35/50/100000000_p0_master1200.jpg",
      "original": "https://i.pximg.net/img-original/img/2022/07/26/02/35/50/100000000_p0.jpg"
    },
    "tags": [
      {
        "tag": "菜花黄名子",
        "locked": true
      },
      {
        "tag": "イナズマイレブンGO",
        "locked": true
      },
      {
        "tag": "おめでとう!",
        "locked": false
      },
      "... (+7 item lainnya)"
    ],
    "userId": "57190277",
    "userName": "ちのすけ"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.pixiv.net/artworks/100000000",
    "fetchedAt": "2026-12-29T10:07:18.614Z",
    "durationMs": 975
  }
}
*/
