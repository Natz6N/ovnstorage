/**
 * Example Scraper: AlkitabScraper (alkitab)
 * Cara exec:
 *   node examples/cjs/scrapers/alkitab.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("alkitab", envConfig("alkitab"));
  const res = await client.search("Yohanes 3:16");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4355 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "title": "Markus 6:20",
      "text": "sebab Herodes segan akan YOHANES karena ia tahu, bahwa YOHANES adalah orang yang benar dan suci, jadi ia melindunginya. Tetapi apabila ia mendengarkan YOHANES, hatinya selalu terombang-ambing, namun ia merasa senang juga mendengarkan dia.",
      "link": "https://alkitab.me/in-tb/Markus/6#verse-1955677"
    },
    {
      "title": "Matius 11:7",
      "text": "Setelah murid-murid YOHANES pergi, mulailah Yesus berbicara kepada orang banyak itu tentang YOHANES: \"Untuk apakah kamu pergi ke padang gurun? Melihat buluh yang digoyangkan angin kian ke mari?",
      "link": "https://alkitab.me/in-tb/Matius/11#verse-1954716"
    },
    {
      "title": "Markus 2:18",
      "text": "Pada suatu kali ketika murid-murid YOHANES dan orang-orang Farisi sedang berpuasa, datanglah orang-orang dan mengatakan kepada Yesus: \"Mengapa murid-murid YOHANES dan murid-murid orang Farisi berpuasa, tetapi murid-murid-Mu tidak?\"",
      "link": "https://alkitab.me/in-tb/Markus/2#verse-1955528"
    },
    "... (+143 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://alkitab.me/search?q=Yohanes+3%3A16",
    "fetchedAt": "2026-12-29T09:58:36.779Z",
    "durationMs": 993
  }
}
*/
