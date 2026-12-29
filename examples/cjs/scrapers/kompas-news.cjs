/**
 * Example Scraper: KompasNewsScraper (kompas-news)
 * Cara exec:
 *   node examples/cjs/scrapers/kompas-news.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("kompas-news", envConfig("kompas-news"));
  const res = await client.search("teknologi");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2743 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "title": "Volkswagen Bawa Teknologi Mobil China ke Eropa",
      "url": "https://otomotif.kompas.com/read/2026/12/17/144100815/volkswagen-bawa-teknologi-mobil-china-ke-eropa",
      "imageUrl": "https://asset.kompas.com/crops/rr117NL6O-W7AuuvMRNxroIhF7s=/0x0:2400x1600/750x500/data/photo/2024/01/10/659dedfd64fd1.jpg",
      "category": "Otomotif",
      "date": "17 Desember 2026",
      "description": "VW berencana bawa teknologi China Electronic Architecture (CEA) yang dikembangkan di China ke Eropa."
    },
    {
      "title": "Wall Street Melonjak ditopang oleh Sektor Teknologi",
      "url": "https://money.kompas.com/read/2026/12/18/082841226/wall-street-melonjak-ditopang-oleh-sektor-teknologi",
      "imageUrl": "https://asset.kompas.com/crops/mryagJ-EQpilcbzyeYF_M24AU38=/0x0:1200x800/750x500/data/photo/2026/09/03/6a9996310cb6f.jpg",
      "category": "Money",
      "date": "18 Desember 2026",
      "description": "Seluruh sektor utama dalam indeks S&P 500 ditutup menguat pada sesi ini. Saham Nvidia melonjak 11,9 persen"
    },
    {
      "title": "Menkes Ingin Kembangkan Produksi Antivenom dengan Teknologi Bioteknologi",
      "url": "https://nasional.kompas.com/read/2026/12/29/13020471/menkes-ingin-kembangkan-produksi-antivenom-dengan-teknologi-bioteknologi",
      "imageUrl": "https://asset.kompas.com/crops/P9wLGjEorbgWh3EK-a0XB7mIZqU=/0x0:0x0/750x500/data/photo/2026/12/29/6b332be9a6a41.jpg",
      "category": "News",
      "date": "29 Desember 2026",
      "description": "Kemenkes akan mengembangkan teknologi produksi antivenom berbasis bioteknologi, bekerja sama dengan perguruan tinggi. Ini upaya atasi 100.000 kasus gigitan ular di Indonesia."
    },
    "... (+17 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://search.kompas.com/search/?q=teknologi",
    "fetchedAt": "2026-12-29T10:06:58.278Z",
    "durationMs": 1627
  }
}
*/
