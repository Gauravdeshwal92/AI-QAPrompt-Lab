const Ajv = require("ajv");
const fs = require("fs");
const path = require("path");

function getArg(flag, fallback) {
  const index = process.argv.indexOf(flag);
  if (index !== -1 && process.argv[index + 1]) {
    return path.resolve(process.cwd(), process.argv[index + 1]);
  }
  return path.join(__dirname, fallback);
}

const dataPath = getArg("--data", "testcases.json");
const schemaPath = getArg("--schema", "schema.json");

try {
  if (!fs.existsSync(dataPath)) {
    throw new Error(`Test cases file not found: ${dataPath}`);
  }
  if (!fs.existsSync(schemaPath)) {
    throw new Error(`Schema file not found: ${schemaPath}`);
  }

  const testSuite = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
  console.log("PASS: Level 1 - JSON syntax validation");

  const ajv = new Ajv({ allErrors: true, strict: true });
  const validate = ajv.compile(schema);
  if (!validate(testSuite)) {
    console.error("FAIL: Level 2 - Schema validation");
    console.error(JSON.stringify(validate.errors, null, 2));
    process.exit(1);
  }
  console.log("PASS: Level 2 - Schema validation");

  const scenarios = testSuite.test_scenarios;
  const requiredCoverage = [
    {
      name: "Qualifying Australian order issues a voucher",
      met: scenarios.some((test) =>
        test.expected_status === 200 &&
        test.input.body?.country === "AU" &&
        test.input.body?.currency === "AUD" &&
        test.input.body?.checkout_total > 500 &&
        test.input.body?.payment_status === "SUCCEEDED" &&
        test.expected_behavior.response_assertions?.voucher_issued === true
      ),
    },
    {
      name: "Exact 500.00 AUD threshold does not qualify",
      met: scenarios.some((test) =>
        test.input.body?.checkout_total === 500 &&
        test.expected_behavior.response_assertions?.ineligibility_reason === "THRESHOLD_NOT_MET"
      ),
    },
    {
      name: "Minimum qualifying boundary (500.01 AUD) issues a voucher",
      met: scenarios.some((test) =>
        test.input.body?.checkout_total === 500.01 &&
        test.expected_behavior.response_assertions?.voucher_issued === true
      ),
    },
    {
      name: "Non-AU region is ineligible",
      met: scenarios.some((test) =>
        test.input.body?.country !== "AU" &&
        test.input.body?.country !== undefined &&
        test.expected_behavior.response_assertions?.ineligibility_reason === "REGION_NOT_ELIGIBLE"
      ),
    },
    {
      name: "Non-AUD currency is ineligible",
      met: scenarios.some((test) =>
        test.input.body?.country === "AU" &&
        test.input.body?.currency !== "AUD" &&
        test.expected_behavior.response_assertions?.ineligibility_reason === "REGION_NOT_ELIGIBLE"
      ),
    },
    {
      name: "Failed payment does not issue a voucher",
      met: scenarios.some((test) =>
        test.input.body?.payment_status === "FAILED" &&
        test.expected_behavior.response_assertions?.voucher_issued === false
      ),
    },
    {
      name: "Cancelled payment does not issue a voucher",
      met: scenarios.some((test) =>
        test.input.body?.payment_status === "CANCELLED" &&
        test.expected_behavior.response_assertions?.voucher_issued === false
      ),
    },
    {
      name: "Idempotency replay and mismatched-payload conflict are covered",
      met: scenarios.some((test) =>
        test.test_id === "TC-IDEM-001" && test.expected_status === 200
      ) && scenarios.some((test) =>
        test.test_id === "TC-IDEM-002" && test.expected_status === 409
      ),
    },
    {
      name: "Authentication failure is covered",
      met: scenarios.some((test) =>
        test.category === "Authentication" && test.expected_status === 401
      ),
    },
    {
      name: "Undefined response codes are explicitly flagged",
      met: testSuite.suite_metadata.undefined_response_codes_and_contract_gaps.length > 0 &&
        scenarios.some((test) => test.status_definition === "UNDEFINED"),
    },
  ];

  const missingCoverage = requiredCoverage
    .filter((rule) => !rule.met)
    .map((rule) => rule.name);
  if (missingCoverage.length > 0) {
    console.error("FAIL: Level 3 - Coverage validation");
    console.error("Missing required coverage:", missingCoverage);
    process.exit(1);
  }

  console.log("PASS: Level 3 - Requirement coverage validation");
  console.log("API test suite accepted");
} catch (error) {
  console.error("FAIL:", error.message);
  process.exit(1);
}
