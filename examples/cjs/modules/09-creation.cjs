/**
 * Example Modul: wsper.creation — Meme, Collage, dan Poster Offline
 * Cara exec:
 *   node examples/cjs/modules/09-creation.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { WsperScraper, readOvnAsset } = await loadWsper();
  const wsper = new WsperScraper();
  const img = readOvnAsset("ovnstorage:assets/background.jpg");
  const meme = await wsper.creation.meme({ image: img, topText: "WSPER JS", bottomText: "OVNSTORAGE" });
  const collage = await wsper.creation.collage({ images: [img, img, img, img], columns: 2, width: 600, height: 600 });
  const poster = await wsper.creation.poster({ title: "OBLIVINX v3", subtitle: "Powered by wsper-js@0.4.0", backgroundImage: img });
  console.log(formatOutput({
    meme: markImageResult(meme, "meme"),
    collage: markImageResult(collage, "collage"),
    poster: markImageResult(poster, "poster"),
  }));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1543 ms)
{
  "meme": "keterangan ini valid coba sendiri jangan manja",
  "collage": "keterangan ini valid coba sendiri jangan manja",
  "poster": "keterangan ini valid coba sendiri jangan manja"
}
*/
