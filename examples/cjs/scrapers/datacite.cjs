/**
 * Example Scraper: DataCiteScraper (datacite)
 * Cara exec:
 *   node examples/cjs/scrapers/datacite.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("datacite", envConfig("datacite"));
  const res = await client.search("climate");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (24504 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "datacite",
    "query": "climate",
    "items": [
      {
        "id": "10.24412/1728-323x-2026-4-56-58",
        "title": "Экологическая трансформация строительной отрасли: роль низкоэмиссионных материалов и барьеры внедрения в России",
        "url": "https://doi.org/10.24412/1728-323x-2026-4-56-58",
        "description": "В статье рассматривается современное состояние и перспективы развития экологического («зеленого») строительства в Российской Федерации в контексте глобальных климатических изменений, истощения ресурсов и урбанизационных процессов. Особое внимание уделено низко... (1000 chars)",
        "fields": {
          "tahun": "2026",
          "penerbit": "Проблемы региональной экологии"
        }
      },
      {
        "id": "10.5281/zenodo.25749000",
        "title": "Incorporating Sustainability into Culinary Skills, Food Safety, and Food Security: A Review",
        "url": "https://doi.org/10.5281/zenodo.25749000",
        "description": "Abstract Background: Although numerous papers have focused on the sustainability of agriculture, current literature lacks coherence in addressing the crucial nexus between cooking skills, food safety guidelines, and food security at both consumer and commercia... (1000 chars)",
        "fields": {
          "tahun": "2026",
          "penerbit": "Zenodo"
        }
      },
      {
        "id": "10.5281/zenodo.25748999",
        "title": "Incorporating Sustainability into Culinary Skills, Food Safety, and Food Security: A Review",
        "url": "https://doi.org/10.5281/zenodo.25748999",
        "description": "Abstract Background: Although numerous papers have focused on the sustainability of agriculture, current literature lacks coherence in addressing the crucial nexus between cooking skills, food safety guidelines, and food security at both consumer and commercia... (1000 chars)",
        "fields": {
          "tahun": "2026",
          "penerbit": "Zenodo"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.datacite.org/dois?query=climate&page%5Bsize%5D=5",
    "fetchedAt": "2026-12-29T10:06:53.620Z",
    "durationMs": 22227
  }
}
*/
