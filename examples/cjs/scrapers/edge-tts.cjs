/**
 * Example Scraper: EdgeTtsScraper (edge-tts)
 * Cara exec:
 *   node examples/cjs/scrapers/edge-tts.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("edge-tts", envConfig("edge-tts"));
  const res = await client.getVoices();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2159 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "name": "Microsoft Server Speech Text to Speech Voice (af-ZA, AdriNeural)",
      "shortName": "af-ZA-AdriNeural",
      "gender": "Female",
      "locale": "af-ZA",
      "suggestedCodec": "audio-24khz-48kbitrate-mono-mp3",
      "friendlyName": "Microsoft Adri Online (Natural) - Afrikaans (South Africa)",
      "status": "GA"
    },
    {
      "name": "Microsoft Server Speech Text to Speech Voice (af-ZA, WillemNeural)",
      "shortName": "af-ZA-WillemNeural",
      "gender": "Male",
      "locale": "af-ZA",
      "suggestedCodec": "audio-24khz-48kbitrate-mono-mp3",
      "friendlyName": "Microsoft Willem Online (Natural) - Afrikaans (South Africa)",
      "status": "GA"
    },
    {
      "name": "Microsoft Server Speech Text to Speech Voice (sq-AL, AnilaNeural)",
      "shortName": "sq-AL-AnilaNeural",
      "gender": "Female",
      "locale": "sq-AL",
      "suggestedCodec": "audio-24khz-48kbitrate-mono-mp3",
      "friendlyName": "Microsoft Anila Online (Natural) - Albanian (Albania)",
      "status": "GA"
    },
    "... (+306 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://speech.platform.bing.com/consumer/speech/synthesize/readaloud/voices/list?trustedclienttoken=6A5AA1D4EAFF4E9FB37E23D68491D6F4",
    "fetchedAt": "2026-12-29T10:06:37.652Z",
    "durationMs": 405
  }
}
*/
