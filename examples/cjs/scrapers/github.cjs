/**
 * Example Scraper: GithubScraper (github)
 * Cara exec:
 *   node examples/cjs/scrapers/github.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("github", envConfig("github"));
  const res = await client.getRepository("nodejs", "node");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3671 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "id": 27193779,
    "name": "node",
    "fullName": "nodejs/node",
    "description": "Node.js JavaScript runtime ✨🐢🚀✨",
    "owner": {
      "login": "nodejs",
      "id": 9950313,
      "avatarUrl": "https://avatars.githubusercontent.com/u/9950313?v=4",
      "htmlUrl": "https://github.com/nodejs",
      "type": "Organization"
    },
    "stars": 122800,
    "forks": 37586,
    "openIssues": 1364,
    "watchers": 122800,
    "language": "JavaScript",
    "topics": [
      "javascript",
      "js",
      "linux",
      "... (+6 item lainnya)"
    ],
    "license": "NOASSERTION",
    "defaultBranch": "main",
    "htmlUrl": "https://github.com/nodejs/node",
    "createdAt": "2014-11-26T19:57:11Z",
    "updatedAt": "2026-12-29T09:37:55Z",
    "pushedAt": "2026-12-29T09:48:46Z",
    "archived": false,
    "fork": false
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.github.com/repos/nodejs/node",
    "fetchedAt": "2026-12-29T09:59:06.037Z",
    "durationMs": 993
  }
}
*/
