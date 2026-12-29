/**
 * Example Scraper: DockerHubScraper (dockerhub)
 * Cara exec:
 *   node examples/cjs/scrapers/dockerhub.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("dockerhub", envConfig("dockerhub"));
  const res = await client.search("node");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2845 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "dockerhub",
    "query": "node",
    "items": [
      {
        "id": "node",
        "title": "node",
        "url": "https://hub.docker.com/_/node",
        "description": "Node.js is a JavaScript-based platform for server-side and networking applications.",
        "fields": {
          "stars": "14214",
          "pulls": "7851576405",
          "official": "true"
        }
      },
      {
        "id": "cimg/node",
        "title": "cimg/node",
        "url": "https://hub.docker.com/r/cimg/node",
        "description": "The CircleCI Node.js Docker Convenience Image.",
        "fields": {
          "stars": "27",
          "pulls": "984775761",
          "official": "false"
        }
      },
      {
        "id": "circleci/node",
        "title": "circleci/node",
        "url": "https://hub.docker.com/r/circleci/node",
        "description": "Node.js is a JavaScript-based platform for server-side and networking applications.",
        "fields": {
          "stars": "137",
          "pulls": "496550433",
          "official": "false"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://hub.docker.com/v2/search/repositories/?query=node&page_size=5",
    "fetchedAt": "2026-12-29T09:58:53.517Z",
    "durationMs": 640
  }
}
*/
