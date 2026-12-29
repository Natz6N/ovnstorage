/**
 * Example Modul: ovnGames — 8 Game Papan Deterministik + Render PNG
 * Cara exec:
 *   node examples/cjs/modules/05-ovn-games-boards.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { ovnGames, ovnCards } = await loadWsper();
  try {
    const moves = {
      tictactoe: "1",
      connect4: "4",
      gomoku: "e5",
      nim: "2",
      minesweeper: "e5",
      g2048: "kiri",
      hangman: "a",
      lightsout: "c3",
    };
    const results = {};
    for (const def of ovnGames.boardCatalog) {
      const initial = ovnGames.createBoard(def.key, () => 0.25);
      const moved = ovnGames.playBoardMove(initial, moves[def.key], () => 0.25);
      const png = await ovnGames.renderBoardPng(moved.state);
      results[def.key] = {
        accepted: moved.accepted,
        status: moved.message,
        boardImage: markImageResult(png, def.key),
      };
    }
    console.log(formatOutput(results));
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
Status: OK (4763 ms)
{
  "tictactoe": {
    "accepted": true,
    "status": "Giliranmu — X (Bot pilih 5)",
    "boardImage": "keterangan ini valid coba sendiri jangan manja"
  },
  "connect4": {
    "accepted": true,
    "status": "Giliranmu 🔴 (Bot pilih kolom 4)",
    "boardImage": "keterangan ini valid coba sendiri jangan manja"
  },
  "gomoku": {
    "accepted": true,
    "status": "Giliranmu ⚫ (Bot taruh di E3)",
    "boardImage": "keterangan ini valid coba sendiri jangan manja"
  },
  "nim": {
    "accepted": true,
    "status": "Bot ambil 3. Sisa 16 — ambil 1–3.",
    "boardImage": "keterangan ini valid coba sendiri jangan manja"
  },
  "minesweeper": {
    "accepted": true,
    "status": "Aman! Lanjut buka kotak lain (A1–I9).",
    "boardImage": "keterangan ini valid coba sendiri jangan manja"
  },
  "g2048": {
    "accepted": true,
    "status": "Skor: 0 — pilih atas/bawah/kiri/kanan",
    "boardImage": "keterangan ini valid coba sendiri jangan manja"
  },
  "hangman": {
    "accepted": true,
    "status": "Cocok! Nyawa: 6",
    "boardImage": "keterangan ini valid coba sendiri jangan manja"
  },
  "lightsout": {
    "accepted": true,
    "status": "🎉 Semua lampu mati dalam 1 langkah!",
    "boardImage": "keterangan ini valid coba sendiri jangan manja"
  }
}
*/
