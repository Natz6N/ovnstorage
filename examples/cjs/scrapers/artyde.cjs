/**
 * Example Scraper: ArtydeScraper (artyde)
 * Cara exec:
 *   node examples/cjs/scrapers/artyde.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("artyde", envConfig("artyde"));
  const res = await client.getShowcase("photo-to-sketch");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3823 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "title": "Photo to Sketch AI: Free Online Picture to Pencil Drawing Converter",
    "description": "Photo to Sketch AI tool that turns your photos into realistic pencil drawings. Upload an image and our AI creates line art, charcoal, or graphite styles. Free and fast with no signup.",
    "showcases": [
      {
        "title": "Hero Demo Comparison",
        "originalImageUrl": "https://artyde.com/img/example.webp",
        "sketchImageUrl": "https://artyde.com/img/exampleSketch.webp",
        "style": "pencil"
      }
    ],
    "testimonials": [
      {
        "author": "Mike Adeliyi",
        "role": "Photographer",
        "quote": "I turn client portraits into classy pencil art with Photo to Sketch AI. It saves me hours and looks convincingly hand drawn.",
        "avatarUrl": "https://background-remover.com/img/feedback/feedback_Mike.webp"
      },
      {
        "author": "Eolanda Mishele",
        "role": "Designer",
        "quote": "Great for posters and merch mockups. The charcoal and cross hatch options are my favorites. Lines stay crisp and clean.",
        "avatarUrl": "https://background-remover.com/img/feedback/feedback_Eolanda.webp"
      },
      {
        "author": "Emma McKenna",
        "role": "Model",
        "quote": "I post sketch versions of my shoots for a unique look. The AI makes them stand out and they get strong engagement.",
        "avatarUrl": "https://background-remover.com/img/feedback/feedback_Emma.webp"
      },
      "... (+1 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://artyde.com/photo-to-sketch-ai",
    "fetchedAt": "2026-12-29T09:58:39.647Z",
    "durationMs": 1392
  }
}
*/
