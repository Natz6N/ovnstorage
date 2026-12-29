/**
 * Example Modul: ovnGames — 29 Kuis Offline & Render Quiz Card PNG
 * Cara exec:
 *   node examples/cjs/modules/04-ovn-games-quizzes.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { ovnGames, ovnCards } = await loadWsper();
  try {
    const list = ovnGames.listQuizzes();
    const flagQ = ovnGames.pickQuizQuestion("tebakbendera", () => 0);
    const flagPng = await ovnGames.renderQuizQuestionPng(flagQ, { subtitle: "Solo · 5 menit", scoreText: "Skor 0" });
    const famQ = ovnGames.pickQuizQuestion("family100", () => 0);
    const famPng = await ovnGames.renderQuizQuestionPng(famQ, {
      subtitle: "Grup · 10 menit",
      scoreText: "Family 100",
      slots: famQ.answers.map((ans, index) => ({ index, text: ans, revealed: index === 0 })),
    });
    console.log(formatOutput({
      totalQuizDatasets: list.length,
      sampleDatasets: list.slice(0, 5),
      tebakBenderaCard: markImageResult(flagPng, "tebakbendera"),
      family100Card: markImageResult(famPng, "family100"),
    }));
  } finally {
    await ovnCards.closeBrowser();
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3040 ms)
{
  "totalQuizDatasets": 29,
  "sampleDatasets": [
    {
      "key": "asahotak",
      "name": "Asah Otak",
      "emoji": "🧠",
      "questionCount": 228
    },
    {
      "key": "asmaulhusna",
      "name": "Asmaul Husna",
      "emoji": "🕌",
      "questionCount": 99
    },
    {
      "key": "caklontong",
      "name": "Cak Lontong",
      "emoji": "😂",
      "questionCount": 414
    },
    "... (+2 item lainnya)"
  ],
  "tebakBenderaCard": "keterangan ini valid coba sendiri jangan manja",
  "family100Card": "keterangan ini valid coba sendiri jangan manja"
}
*/
