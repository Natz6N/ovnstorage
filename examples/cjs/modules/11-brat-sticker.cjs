/**
 * Example Modul: brat & sticker — Brat Image, WebP Sticker & EXIF Metadata
 * Cara exec:
 *   node examples/cjs/modules/11-brat-sticker.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { bratGenerator, addStickerMetadata, readStickerMetadata, verifyStickerMetadata } = await loadWsper();
  const rendered = await bratGenerator.generateImage({
    canvas: { width: 512, height: 512 },
    text: { value: "wsper js" },
    output: { type: "image", format: "png" },
  });
  const stickerOut = await bratGenerator.generateTextSticker("wsper js");
  const rawWebp = stickerOut.assets[0].buffer;
  const withExif = await addStickerMetadata(rawWebp, { packname: "Oblivinx Pack", author: "natzsixn" });
  const meta = readStickerMetadata(withExif);
  const valid = verifyStickerMetadata(withExif);
  console.log(formatOutput({
    bratImage: markImageResult(rendered.buffer, "bratImage"),
    stickerWebp: markImageResult(withExif, "stickerWebp"),
    exif: meta,
    exifValid: valid,
  }));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2294 ms)
{
  "bratImage": "keterangan ini valid coba sendiri jangan manja",
  "stickerWebp": "keterangan ini valid coba sendiri jangan manja",
  "exif": {
    "packId": "com.wsper.sticker.oblivinx-pack",
    "packname": "Oblivinx Pack",
    "author": "natzsixn",
    "emojis": []
  },
  "exifValid": {
    "valid": false,
    "reason": "no_signature",
    "metadata": {
      "packId": "com.wsper.sticker.oblivinx-pack",
      "packname": "Oblivinx Pack",
      "author": "natzsixn",
      "emojis": []
    }
  }
}
*/
