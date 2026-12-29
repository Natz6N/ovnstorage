/**
 * Example Scraper: ImgUpscalerScraper (img-upscaler)
 * Cara exec:
 *   node examples/cjs/scrapers/img-upscaler.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("img-upscaler", envConfig("img-upscaler"));
  const res = await client.upscaleBuffer(readOvnAsset("ovnstorage:assets/background.jpg"), "sample.jpg", 2);
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (33624 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "originalPath": null,
    "outputPath": null,
    "resultUrl": "https://get1.imglarger.com/upscaler/results/QFuyjCGF_2x.jpg",
    "scale": 2,
    "assets": [
      {
        "role": "PRIMARY_IMAGE",
        "type": "image",
        "directUrl": "https://get1.imglarger.com/upscaler/results/QFuyjCGF_2x.jpg",
        "filename": "sample.jpg"
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://get1.imglarger.com/api/UpscalerNew/UploadNew",
    "fetchedAt": "2026-12-29T10:07:20.184Z",
    "durationMs": 32505
  }
}
*/
