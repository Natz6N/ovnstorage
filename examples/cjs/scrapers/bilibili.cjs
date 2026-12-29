/**
 * Example Scraper: BiliBiliScraper (bilibili)
 * Cara exec:
 *   node examples/cjs/scrapers/bilibili.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("bilibili", envConfig("bilibili"));
  const res = await client.search("anime");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4294 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "query": "anime",
    "total": 1000,
    "page": 1,
    "items": [
      {
        "aid": 117863415287724,
        "bvid": "BV1JZ1ozfEMX",
        "title": "#Bilibili#anime #animeedit #animeboy #fyp",
        "description": "-",
        "cover": "https://i0.hdslb.com/bfs/archive/b977004aeb01c61818e72f497912fee546a272fb.jpg",
        "author": "Rizwanbro",
        "views": 136,
        "duration": "0:12",
        "url": "http://www.bilibili.com/video/av117863415287724"
      },
      {
        "aid": 117867240560866,
        "bvid": "BV1ZB2NzyE4V",
        "title": "【The Anime 幻想水浒传】全12话『简中』4K超高清（未删减版）十月新番 周更",
        "description": "点个关注喵~点个关注谢谢喵~ \n有想补的动漫可评论区留言，我会尽量补。",
        "cover": "https://i2.hdslb.com/bfs/archive/34e2e8194366041d992fcedba9df6eff1b873812.jpg",
        "author": "呜哇动画疯",
        "views": 64,
        "duration": "355:3",
        "url": "http://www.bilibili.com/video/av117867240560866"
      },
      {
        "aid": 117859220986422,
        "bvid": "BV11127ztEy6",
        "title": "EL ANIME QUE DESVELA EL LADO OCULTO DE LA FAMA",
        "description": "DETRÁS DE LAS LUCES, LAS CÁMARAS Y LAS SONRISAS PERFECTAS, LA INDUSTRIA DEL ESPECTÁCULO ESCONDE SECRETOS OSCUROS. DESCUBRE POR QUÉ &quot; OSHI NO KO&quot; SE CONVIRTIÓ EN UNO DE LOS ANIMES MÁS IMPORTANTES DE LOS ÚLTIMOS AÑOS; MEZCLANDO DRAMA, SUSPENSO Y CRÍTIC... (265 chars)",
        "cover": "https://i2.hdslb.com/bfs/archive/6d98d06c4c9d55e8f6277b2760dbd48d7dfd4f1f.jpg",
        "author": "ClickNovela",
        "views": 177,
        "duration": "0:44",
        "url": "http://www.bilibili.com/video/av117859220986422"
      },
      "... (+17 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.bilibili.com/x/web-interface/search/all/v2?keyword=anime&page=1",
    "fetchedAt": "2026-12-29T10:06:27.140Z",
    "durationMs": 1481
  }
}
*/
