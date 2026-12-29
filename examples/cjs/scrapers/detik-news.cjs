/**
 * Example Scraper: DetikNewsScraper (detik-news)
 * Cara exec:
 *   node examples/cjs/scrapers/detik-news.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("detik-news", envConfig("detik-news"));
  const res = await client.search("teknologi");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4111 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "title": "UMY Gandeng Morowali Utara Atasi Krisis Dokter hingga Promosi Wisata",
      "url": "https://www.detik.com/jogja/jogja-kerta/d-8818743/umy-gandeng-morowali-utara-atasi-krisis-dokter-hingga-promosi-wisata",
      "imageUrl": "https://awsimages.detik.net.id/community/media/visual/2026/12/29/rektor-umy-prof-dr-achmad-nurmandi-1798534416488_43.jpeg?w=300&q=90",
      "category": "detikJogja",
      "description": "UMY menjalin MoU dengan Pemkab Morowali Utara untuk mengatasi masalah kesehatan, pendidikan, dan pariwisata di daerah tersebut.",
      "date": "Selasa, 29 Des 2026 17:04 WIB"
    },
    {
      "title": "Menag: Setinggi Apa Pun Prestasi Madrasah, Moralitas Tak Boleh Ketinggalan",
      "url": "https://www.detik.com/hikmah/khazanah/d-8818666/menag-setinggi-apa-pun-prestasi-madrasah-moralitas-tak-boleh-ketinggalan",
      "imageUrl": "https://awsimages.detik.net.id/community/media/visual/2026/12/29/nasaruddin-umar-1798536311827_43.jpeg?w=300&q=90",
      "category": "detikHikmah",
      "description": "Menag Nasaruddin Umar mengapresiasi prestasi madrasah. Namun, pembentukan moral tak boleh tertinggal.",
      "date": "Selasa, 29 Des 2026 17:00 WIB"
    },
    {
      "title": "Terungkap! 7 Aplikasi yang Dipakai Pekerja IT Korea Utara",
      "url": "https://inet.detik.com/cyberlife/d-8818428/terungkap-7-aplikasi-yang-dipakai-pekerja-it-korea-utara",
      "imageUrl": "https://awsimages.detik.net.id/community/media/visual/2026/12/28/ilustrasi-internet-korea-1798444425646_43.jpeg?w=300&q=90",
      "category": "detikInet",
      "description": "Peneliti ESET mengungkap 7 aplikasi yang dipakai pekerja IT Korea Utara. Fungsinya beragam, mulai dari komunikasi, pemantauan kerja hingga VPN.",
      "date": "Selasa, 29 Des 2026 16:45 WIB"
    },
    "... (+9 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.detik.com/search/searchall?query=teknologi&result_type=latest",
    "fetchedAt": "2026-12-29T10:06:35.492Z",
    "durationMs": 2008
  }
}
*/
