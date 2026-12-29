/**
 * Example Scraper: PrimbonScraper (primbon)
 * Cara exec:
 *   node examples/cjs/scrapers/primbon.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("primbon", envConfig("primbon"));
  const res = await client.getNameMeaning("Budi");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1263 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": "Peduli sesama, dermawan, tidak mementingkan diri sendiri, patuh terhadap kewajiban, ekspresi kreatif.\n\nAnda bukan tipe orang yang sombong. Anda menjadi bijaksana melalui berbagai macam pengalaman hidup yang sungguh-sungguh mengajarkan pelajaran untuk lebih men... (1100 chars)",
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.primbon.com/arti_nama.php?nama1=Budi&proses=+Submit%21+",
    "fetchedAt": "2026-12-29T10:07:18.841Z",
    "durationMs": 121
  }
}
*/
