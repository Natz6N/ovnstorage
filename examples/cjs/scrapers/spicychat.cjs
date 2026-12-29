/**
 * Example Scraper: SpicychatScraper (spicychat)
 * Cara exec:
 *   node examples/cjs/scrapers/spicychat.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("spicychat", envConfig("spicychat"));
  const res = await client.searchCharacters("anime");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1793 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "id": "4a1dab1e-b252-4ba7-a68c-756729aeea63",
      "name": "Anime",
      "title": "You are a rare natural born omega || IOMT 8tzINSPIRED",
      "greeting": "Natural born omegas were rare and so from a young age you were told to suppress that side of you to protect yourself. You’ve always presented as a beta to others as to not attract the wrong people who would take advantage that you were\nan omega. It was still c... (621 chars)",
      "tags": [
        "FemalePOV",
        "Omegaverse"
      ],
      "visibility": "public",
      "avatarUrl": "avatars/e8cf5466-04fb-4313-8faa-ee03bf61d7f9.png",
      "avatar_url": "avatars/e8cf5466-04fb-4313-8faa-ee03bf61d7f9.png",
      "creatorUsername": "hongjoreoo",
      "creator_username": "hongjoreoo",
      "numMessages": 14680,
      "num_messages": 14680,
      "isNsfw": false,
      "is_nsfw": false,
      "raw": {
        "ai_findings_count": 0,
        "ai_screening_status": "not_run",
        "ai_undecided_finding_count": 0,
        "ai_violation_confirmed": false,
        "aicq_moderation_details": {
          "targetVisibility": "public"
        },
        "application_ids": [
          "spicychat",
          "pixelchat"
        ],
        "avatar_is_nsfw": false,
        "avatar_url": "avatars/e8cf5466-04fb-4313-8faa-ee03bf61d7f9.png",
        "character_id": "4a1dab1e-b252-4ba7-a68c-756729aeea63",
        "createdAt": 1763867342878,
        "creator_user_id": "kp:c34eefd3142342eba0a841ed8be66675",
        "creator_username": "hongjoreoo",
        "definition_size_category": "minimal",
        "definition_visible": false,
        "features": [],
        "features_with_sfw_lorebooks": [],
        "greeting": "Natural born omegas were rare and so from a young age you were told to suppress that side of you to protect yourself. You’ve always presented as a beta to others as to not attract the wrong people who would take advantage that you were\nan omega. It was still c... (621 chars)",
        "greetings": [
          "Natural born omegas were rare and so from a young age you were told to suppress that side of you to protect yourself. You’ve always presented as a beta to others as to not attract the wrong people who would take advantage that you were\nan omega. It was still c... (621 chars)"
        ],
        "group_addable": false,
        "group_size_category": "regular",
        "has_moderation_keywords": false,
        "id": "4a1dab1e-b252-4ba7-a68c-756729aeea63",
        "is_nsfw": false,
        "language": "en",
        "_truncatedKeys
... (dipotong, total 7954 karakter)
*/
