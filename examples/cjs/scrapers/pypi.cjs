/**
 * Example Scraper: PypiScraper (pypi)
 * Cara exec:
 *   node examples/cjs/scrapers/pypi.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("pypi", envConfig("pypi"));
  const res = await client.getPackage("requests");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3179 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "info": {
      "name": "requests",
      "version": "2.34.2",
      "summary": "Python HTTP for Humans.",
      "author": "",
      "authorEmail": "Kenneth Reitz <me@kennethreitz.org>",
      "license": "Apache-2.0",
      "homePage": "",
      "projectUrls": {
        "Documentation": "https://requests.readthedocs.io",
        "Source": "https://github.com/psf/requests"
      },
      "requiresPython": ">=3.10"
    },
    "releases": {
      "0.0.1": [],
      "0.10.0": [
        {
          "filename": "requests-0.10.0.tar.gz",
          "packagetype": "sdist",
          "pythonVersion": "source",
          "url": "https://files.pythonhosted.org/packages/62/35/0230421b8c4efad6624518028163329ad0c2df9e58e6b3bee013427bf8f6/requests-0.10.0.tar.gz",
          "size": 62046,
          "uploadTime": "2012-01-22T05:08:17.091441Z",
          "digests": "[MaxDepth]"
        }
      ],
      "0.10.1": [
        {
          "filename": "requests-0.10.1.tar.gz",
          "packagetype": "sdist",
          "pythonVersion": "source",
          "url": "https://files.pythonhosted.org/packages/b4/56/ba2d803383ec32d70f8faa7df5eb37ee9b3fc662ff68b7ab01ad9740b83a/requests-0.10.1.tar.gz",
          "size": 63234,
          "uploadTime": "2012-01-23T08:22:52.352375Z",
          "digests": "[MaxDepth]"
        }
      ],
      "0.10.2": [
        {
          "filename": "requests-0.10.2.tar.gz",
          "packagetype": "sdist",
          "pythonVersion": "source",
          "url": "https://files.pythonhosted.org/packages/58/1e/6b84552b6553f5beaf7cb0fe15115e7e4673326ed9188ad5338559ee8285/requests-0.10.2.tar.gz",
          "size": 60158,
          "uploadTime": "2012-02-15T09:48:52.830436Z",
          "digests": "[MaxDepth]"
        }
      ],
      "0.10.3": [
        {
          "filename": "requests-0.10.3.tar.gz",
          "packagetype": "sdist",
          "pythonVersion": "source",
          "url": "https://files.pythonhosted.org/packages/01/44/39988315e036b79fe70428273053617266bf20d1363e91082346fae8450d/requests-0.10.3.tar.gz",
          "size": 60493,
          "uploadTime": "2012-02-20T20:10:57.584946Z",
          "digests": "[MaxDepth]"
        }
      ],
      "0.10.4": [
        {
          "filename": "requests-0.10.4.tar.gz",
          "packagetype": "sdist",
          "pythonVersion": "source",
          "url": "https://files.pythonhosted.org/packages/94/ac/5fa21e435ba8050d14db92ce29763c28196b727d4079dc608d39177fbf9b/requests-0.10.4.tar.gz",
          "size": 60889,
          "uploadTime": "2012-02-20T22:21:31
... (dipotong, total 11519 karakter)
*/
