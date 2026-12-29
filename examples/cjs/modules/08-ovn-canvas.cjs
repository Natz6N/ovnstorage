/**
 * Example Modul: ovnCanvas (elainaCanvas) — 11 Generator Grafis Non-Card Offline
 * Cara exec:
 *   node examples/cjs/modules/08-ovn-canvas.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { ovnCanvas, readOvnAsset } = await loadWsper();
  const photo = readOvnAsset("ovnstorage:assets/background.jpg");
  const out = {
    brat: markImageResult(await ovnCanvas.generateBrat("Halo dunia\nCanvas ovnstorage siap!"), "brat"),
    codeSnap: markImageResult(await ovnCanvas.generateCodeSnap('const message = "Halo dunia";\nconsole.log(message);', { title: "hello.js", lang: "javascript", lineNumbers: true }), "codeSnap"),
    fakeDana: markImageResult(await ovnCanvas.generateFakeDana("125.000"), "fakeDana"),
    iqc: markImageResult(await ovnCanvas.generateIQC({ message: "Canvas berhasil dibuat", timestamp: "09.41", reactions: ["❤️", "👍", "😂"] }), "iqc"),
    newspaper: markImageResult(await ovnCanvas.createFakeNewspaper({ username: "Natz", headline: "CANVAS OVNSTORAGE SIAP", subheadline: "Semua aset tersedia lokal.", photo, city: "Jakarta" }), "newspaper"),
    ngl: markImageResult(await ovnCanvas.generateFakeNgl({ message: "Apa kabar hari ini?" }), "ngl"),
    story: markImageResult(await ovnCanvas.createFakeStory({ username: "Natz", avatarSrc: photo, imgTop: photo, imgBot: photo, text1: "Hari yang cerah", text2: "Sampai jumpa", mode: 3 }), "story"),
    tweet: markImageResult(await ovnCanvas.createFakeTweet({ username: "Natz", avatar: photo, displayName: "Natz", content: "Canvas lokal berhasil dirender!", images: [photo], dateText: "29 Des 2026", stats: { replies: 12, likes: 250, views: 1234 } }), "tweet"),
    moviePoster: markImageResult(await ovnCanvas.createMoviePoster({ name: "Natz", title: "THE NEXT CHAPTER", tagline: "Setiap langkah membawa cerita.", photo, genre: "action", year: 2026 }), "moviePoster"),
    wantedPoster: markImageResult(await ovnCanvas.createWantedPoster({ name: "Natz", alias: "The Creator", bounty: 125000000, photo }), "wantedPoster"),
    ytmp3Thumb: markImageResult(await ovnCanvas.createYtmp3Thumb({ title: "A New Beginning", channel: "Oblivinx", durasiStr: "4:00", fileSize: 3840000, thumbnail: photo, botName: "Oblivinx" }), "ytmp3Thumb"),
  };
  console.log(formatOutput(out));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (10174 ms)
{
  "brat": "keterangan ini valid coba sendiri jangan manja",
  "codeSnap": "keterangan ini valid coba sendiri jangan manja",
  "fakeDana": "keterangan ini valid coba sendiri jangan manja",
  "iqc": "keterangan ini valid coba sendiri jangan manja",
  "newspaper": "keterangan ini valid coba sendiri jangan manja",
  "ngl": "keterangan ini valid coba sendiri jangan manja",
  "story": "keterangan ini valid coba sendiri jangan manja",
  "tweet": "keterangan ini valid coba sendiri jangan manja",
  "moviePoster": "keterangan ini valid coba sendiri jangan manja",
  "wantedPoster": "keterangan ini valid coba sendiri jangan manja",
  "ytmp3Thumb": "keterangan ini valid coba sendiri jangan manja"
}
*/
