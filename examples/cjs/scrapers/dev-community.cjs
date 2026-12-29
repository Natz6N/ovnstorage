/**
 * Example Scraper: DevCommunityScraper (dev-community)
 * Cara exec:
 *   node examples/cjs/scrapers/dev-community.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("dev-community", envConfig("dev-community"));
  const res = await client.getArticles({ perPage: 2 });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3432 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "id": 5386115,
      "title": "Trying to Get Hired While AI Writes the Code?",
      "description": "Hi friends! 👋  If you're trying to land your first developer job right now, or you're wondering if...",
      "readablePublishDate": "Dec 28",
      "slug": "trying-to-get-hired-while-ai-writes-the-code-2ad7",
      "path": "/codenewbie/trying-to-get-hired-while-ai-writes-the-code-2ad7",
      "url": "https://dev.to/codenewbie/trying-to-get-hired-while-ai-writes-the-code-2ad7",
      "commentsCount": 21,
      "publicReactionsCount": 26,
      "positiveReactionsCount": 26,
      "coverImage": "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fdc5wwzjwm0xn3ow7b535.png",
      "socialImage": "https://media2.dev.to/dynamic/image/width=1200,height=627,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fdc5wwzjwm0xn3ow7b535.png",
      "tagList": [
        "codenewbie",
        "career",
        "ai",
        "... (+1 item lainnya)"
      ],
      "tags": "codenewbie, career, ai, beginners",
      "readingTimeMinutes": 4,
      "user": {
        "name": "Lauren Lee👩🏼‍💻",
        "username": "lolocoding",
        "twitterUsername": "LoLoCoding",
        "githubUsername": "laurenelee",
        "userId": 236316,
        "websiteUrl": "https://lolocoding.com/",
        "profileImage": "https://media2.dev.to/dynamic/image/width=640,height=640,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Fuser%2Fprofile_image%2F236316%2Ff37b78ae-1962-4d42-a508-e19f25cf6452.png"
      }
    },
    {
      "id": 5396536,
      "title": "Inside Google Antigravity's Google Cloud Plugin: 17 Official Skills That Turn AI Coding Agents into Safe Cloud Engineers",
      "description": "A deep engineering breakdown of all 17 skills inside Google Antigravity's Google Cloud plugin: Starter Tier onboarding, independent Firestore rules auditing, PostgreSQL, Maps, Workspace, and Cloud Run deployment.",
      "readablePublishDate": "Dec 28",
      "slug": "inside-google-antigravitys-google-cloud-plugin-17-official-skills-that-turn-ai-coding-agents-into-gpm",
      "path": "/gde/inside-google-antigravitys-google-cloud-plugin-17-official-skills-that-turn-ai-coding-agents-into-gpm",
      "url": "https://dev.to/gde/inside-google-antigravitys-google-cloud-plugin-17-official-skills-that-turn-ai-coding-a
... (dipotong, total 4159 karakter)
*/
