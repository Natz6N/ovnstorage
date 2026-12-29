/**
 * Example Scraper: PinterestScraper (pinterest)
 * Cara exec:
 *   node examples/cjs/scrapers/pinterest.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("pinterest", envConfig("pinterest"));
  const res = await client.searchPins("anime wallpaper");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3022 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "query": "anime wallpaper",
    "count": 37,
    "pins": [
      {
        "id": "687784174377194741",
        "nodeId": "UGluOjY4Nzc4NDE3NDM3NzE5NDc0MQ==",
        "title": "Black and White PC Wallpaper 4K",
        "description": " ",
        "domain": "Uploaded by user",
        "link": null,
        "url": "https://id.pinterest.com/search/pins/?q=anime+wallpaper&rs=typed",
        "media": {
          "images": "[MaxDepth]",
          "bestImage": "[MaxDepth]",
          "videos": "[MaxDepth]",
          "bestVideo": null,
          "storyPages": "[MaxDepth]"
        },
        "pinner": {
          "id": "687784311751061830",
          "username": "6fxyaeq",
          "fullName": "𝕮𝖗𝖞𝖝𝖓🧟‍♂️",
          "imageMediumUrl": "https://i.pinimg.com/75x75_RS/b5/30/07/b53007335211989f03b5141343f23f20.jpg",
          "imageLargeUrl": "https://i.pinimg.com/140x140_RS/b5/30/07/b53007335211989f03b5141343f23f20.jpg"
        },
        "board": {
          "id": "687784243032832343",
          "nodeId": "Qm9hcmQ6Njg3Nzg0MjQzMDMyODMyMzQz",
          "name": null,
          "url": null
        },
        "stats": {
          "repinCount": null,
          "commentCount": null
        }
      },
      {
        "id": "687784243032832343",
        "nodeId": "Qm9hcmQ6Njg3Nzg0MjQzMDMyODMyMzQz",
        "title": null,
        "description": null,
        "domain": null,
        "link": null,
        "url": "https://id.pinterest.com/search/pins/?q=anime+wallpaper&rs=typed",
        "media": {
          "images": "[MaxDepth]",
          "bestImage": null,
          "videos": "[MaxDepth]",
          "bestVideo": null,
          "storyPages": "[MaxDepth]"
        },
        "pinner": null,
        "board": null,
        "stats": {
          "repinCount": null,
          "commentCount": null
        }
      },
      {
        "id": "198682507906130961",
        "nodeId": "UGluOjE5ODY4MjUwNzkwNjEzMDk2MQ==",
        "title": null,
        "description": " ",
        "domain": "Uploaded by user",
        "link": null,
        "url": "https://id.pinterest.com/search/pins/?q=anime+wallpaper&rs=typed",
        "media": {
          "images": "[MaxDepth]",
          "bestImage": "[MaxDepth]",
          "videos": "[MaxDepth]",
          "bestVideo": null,
          "storyPages": "[MaxDepth]"
        },
        "pinner": {
          "id": "1004654766783243824",
          "username": "shopee_indonesia",
          "fullName": "Shopee Indonesia",
          "imageMediumUrl": "https://i.pinimg.com/75x75_RS/c9/ad/85/c9ad85500336a4c80c
... (dipotong, total 3614 karakter)
*/
