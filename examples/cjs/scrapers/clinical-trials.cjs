/**
 * Example Scraper: ClinicalTrialsScraper (clinical-trials)
 * Cara exec:
 *   node examples/cjs/scrapers/clinical-trials.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("clinical-trials", envConfig("clinical-trials"));
  const res = await client.searchStudies("diabetes");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3942 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "totalCount": null,
    "nextPageToken": "[REDACTED]",
    "studies": [
      {
        "nctId": "NCT04756752",
        "briefTitle": "Effect of Sports-oriented Rehabilitation on Mobility and Daily Activity in People With a Lower-limb Amputation",
        "officialTitle": "Effect of a Strength, Endurance and Sports-oriented Rehabilitation Protocol on Functional Mobility and Daily Activity in People With a Lower-limb Amputation",
        "overallStatus": "COMPLETED",
        "startDate": "2019-08-06",
        "completionDate": "2022-11-01",
        "conditions": [
          "Amputation",
          "Lower Limb Amputation"
        ],
        "interventions": [
          "Fit and Vitaal program"
        ],
        "phases": [],
        "studyType": "OBSERVATIONAL",
        "leadSponsor": {
          "name": "Sint Maartenskliniek",
          "class": "OTHER"
        }
      },
      {
        "nctId": "NCT02394249",
        "briefTitle": "SIT LESS 3: The Effect of Low Intensity Physical Activity on Insulin Sensitivity, Mood and Cognitive Performance",
        "officialTitle": "SIT LESS 3: The Effect of Low Intensity Physical Activity on Insulin Sensitivity, Mood and Cognitive Performance",
        "overallStatus": "COMPLETED",
        "startDate": "2015-02",
        "completionDate": "2015-09",
        "conditions": [
          "Overweight",
          "Obesity"
        ],
        "interventions": [
          "Physical activity regime"
        ],
        "phases": [
          "NA"
        ],
        "studyType": "INTERVENTIONAL",
        "leadSponsor": {
          "name": "Maastricht University Medical Center",
          "class": "OTHER"
        }
      },
      {
        "nctId": "NCT07810647",
        "briefTitle": "Effectiveness of Shared Decision Making（SDM）on Patients With Poor Control Type 2 Diabetes",
        "officialTitle": "Effectiveness of Shared Decision Making（SDM）on Patients With Poor Control Type 2 Diabetes",
        "overallStatus": "COMPLETED",
        "startDate": "2020-05-12",
        "completionDate": "2021-06-30",
        "conditions": [
          "Diabetes Mellitus, Type 2"
        ],
        "interventions": [
          "SDM"
        ],
        "phases": [
          "NA"
        ],
        "studyType": "INTERVENTIONAL",
        "leadSponsor": {
          "name": "Fooyin University",
          "class": "OTHER"
        }
      },
      "... (+7 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://clinicaltrials.gov/api/v2/studies?query.t
... (dipotong, total 2700 karakter)
*/
