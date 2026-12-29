/**
 * Example Scraper: XiaomiMimoScraper (xiaomi-mimo)
 * Cara exec:
 *   node examples/cjs/scrapers/xiaomi-mimo.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("xiaomi-mimo", envConfig("xiaomi-mimo"));
  const res = await client.getBotConfig();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1385 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "models": [
      {
        "name": "MiMo-V2-Flash",
        "model": "mimo-v2-flash",
        "intro": {}
      },
      {
        "name": "MiMo-V2-Flash",
        "model": "mimo-v2-flash-studio",
        "intro": {}
      },
      {
        "name": "MiMo-V2-Omni",
        "model": "clawm-alpha",
        "intro": {}
      },
      "... (+21 item lainnya)"
    ],
    "voices": [
      {
        "id": "冰糖",
        "name": "冰糖",
        "description": "活泼少女",
        "avatar": "https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/tts/avatar-ng/bingtang.webp",
        "previewAudio": "https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/tts/audio/bingtang.wav"
      },
      {
        "id": "Mia",
        "name": "Mia",
        "description": "Lively girl",
        "avatar": "https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/tts/avatar-ng/mia.webp",
        "previewAudio": "https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/tts/audio/mia.wav"
      },
      {
        "id": "茉莉",
        "name": "茉莉",
        "description": "知性女声",
        "avatar": "https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/tts/avatar-ng/moli.webp",
        "previewAudio": "https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/tts/audio/moli.wav"
      },
      "... (+5 item lainnya)"
    ],
    "recommendQuestions": [
      "用程序员的语气安慰一只失恋的猫",
      "没有观众的艺术还算艺术吗？",
      "“无聊”的价值是什么？",
      "... (+17 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://aistudio.xiaomimimo.com/open-apis/bot/config",
    "fetchedAt": "2026-12-29T10:07:36.756Z",
    "durationMs": 324
  }
}
*/
