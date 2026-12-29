/**
 * Example Scraper: CivitaiScraper (civitai)
 * Cara exec:
 *   node examples/cjs/scrapers/civitai.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("civitai", envConfig("civitai"));
  const res = await client.search("anime");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3309 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "civitai",
    "query": "anime",
    "items": [
      {
        "id": "16014",
        "title": "Anime Lineart / Manga-like (线稿/線画/マンガ風/漫画风) Style",
        "url": "https://civitai.com/models/16014",
        "description": "Update informationV3.0 updated. Fine-tuned LoRA to improve the effects of generating characters with complex body limbs and backgrounds. The overall styling is more toward manga style rather than simple lineart. A lower CFG scale can make lines thinner.V3.0更新。... (1000 chars)",
        "fields": {
          "type": "LORA",
          "downloads": "210605"
        }
      },
      {
        "id": "11177",
        "title": "Anime Tarot Card Art Style LoRA (塔罗牌/タロットカード)",
        "url": "https://civitai.com/models/11177",
        "description": "Trained on Phantom Star illustrations.V3.1 updated. Improve consistency. Support for more varied backgrounds (use {} background to set). V3.1 更新，提高稳定性。支持更多元的背景（使用{} background来设置）。All examples are generated with Anything V4.5 & orange-mix VAE. Recommend streng... (416 chars)",
        "fields": {
          "type": "LORA",
          "downloads": "90488"
        }
      },
      {
        "id": "144249",
        "title": "AniMerge",
        "url": "https://civitai.com/models/144249",
        "description": "!!! UPLOADING/SHARING MY MODELS OUTSIDE CIVITAI IS STRICLY PROHIBITED* !!!Check my EXCLUSIVE models on Mage.Space: AniMage PXL • AniReal PXL • Lucid Dream • AniMage SD1.5 • Realistic PortraitSDXL - Pony: AniVerse PXL • AniMerge PXL • AniToon PXL • AniMics PXL ... (1000 chars)",
        "fields": {
          "type": "Checkpoint",
          "downloads": "86944"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://civitai.com/api/v1/models?query=anime&limit=5&nsfw=false",
    "fetchedAt": "2026-12-29T09:58:44.751Z",
    "durationMs": 556
  }
}
*/
