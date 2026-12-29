/**
 * Example Modul: image-tools (Sharp) — Metadata, Resize, Blur, Grayscale, Convert, Thumbnail
 * Cara exec:
 *   node examples/cjs/modules/10-image-tools.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const {
    readOvnAsset, getImageMetadata, resizeImage, blurImage,
    grayscaleImage, convertFormat, createThumbnail,
  } = await loadWsper();
  const img = readOvnAsset("ovnstorage:assets/background.jpg");
  const meta = await getImageMetadata(img);
  const resized = await resizeImage(img, { width: 320, height: 320, fit: "inside" });
  const blurred = await blurImage(resized, 3);
  const gray = await grayscaleImage(resized);
  const webp = await convertFormat(resized, { format: "webp", quality: 80 });
  const thumb = await createThumbnail(img, 160, 160);
  console.log(formatOutput({
    metadata: meta,
    resized: markImageResult(resized, "resized"),
    blurred: markImageResult(blurred, "blurred"),
    grayscale: markImageResult(gray, "grayscale"),
    webp: markImageResult(webp, "webp"),
    thumbnail: markImageResult(thumb, "thumbnail"),
  }));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1436 ms)
{
  "metadata": {
    "format": "jpeg",
    "width": 736,
    "height": 736,
    "channels": 3,
    "space": "srgb",
    "depth": "uchar",
    "density": 72,
    "isProgressive": true,
    "hasAlpha": false,
    "sizeBytes": 58852
  },
  "resized": "keterangan ini valid coba sendiri jangan manja",
  "blurred": "keterangan ini valid coba sendiri jangan manja",
  "grayscale": "keterangan ini valid coba sendiri jangan manja",
  "webp": "keterangan ini valid coba sendiri jangan manja",
  "thumbnail": "keterangan ini valid coba sendiri jangan manja"
}
*/
