# AI QA Prompt Lab

AI QA Prompt Lab provides reusable QA workflows for requirement analysis,
test design, API and UI automation, code review, failure investigation,
and defect reporting.

## QA Agent

The custom QA agent is defined in
[`.github/agents/qa-agent.agent.md`](.github/agents/qa-agent.agent.md).

The agent acts as a Senior SDET: it identifies the appropriate QA workflow,
reads relevant workspace context, generates testing artifacts, and maintains
requirement traceability. It does not modify application code, execute
commands or tests, or claim that generated tests have been executed.

## Available Workflows

| Workflow | Location |
|---|---|
| Requirement analysis | [`.github/skills/requirement-analysis/SKILL.md`](.github/skills/requirement-analysis/SKILL.md) |
| Test case generation | [`.github/skills/test-case-generation/SKILL.md`](.github/skills/test-case-generation/SKILL.md) |
| Test data generation | [`.github/skills/test-data-generation/SKILL.md`](.github/skills/test-data-generation/SKILL.md) |
| API test generation | [`.github/skills/api-test-generation/SKILL.md`](.github/skills/api-test-generation/SKILL.md) |
| Playwright automation | [`.github/skills/playwright-code-generation/SKILL.md`](.github/skills/playwright-code-generation/SKILL.md) |
| Automation code review | [`.github/skills/automation-code-review/SKILL.md`](.github/skills/automation-code-review/SKILL.md) |
| Failure analysis | [`.github/skills/failure-analysis/SKILL.md`](.github/skills/failure-analysis/SKILL.md) |
| Defect reporting | [`.github/skills/defect-reporting/SKILL.md`](.github/skills/defect-reporting/SKILL.md) |

## How to Use

1. Ask the QA agent for a specific task, such as requirement analysis,
   functional test cases, API tests, Playwright tests, or defect reporting.
2. Attach or reference the relevant requirements, API contract, logs,
   test scenarios, or application code.
3. The agent selects the appropriate workflow and uses only relevant context.
4. When workflows depend on one another, the agent reuses outputs from
   earlier stages.

Example requests:

- "Analyze the voucher requirements and identify missing acceptance criteria."
- "Generate boundary and negative test cases for coupon validation."
- "Create a Playwright test for checkout with a valid coupon."
- "Analyze the supplied failure log and prepare a defect report."

## Repository Structure

```text
.github/
  agents/                  Custom QA agent definition
  skills/                  Reusable QA workflow instructions
prompt-library/
  context/                 Requirements, contracts, logs, and demo data
  prompts/                 Prompt workflow sources
schema.json                Schema for QA artifacts
testcases.json             Existing generated test cases
validate.cjs               Repository validation script
```

## Quality Principles

- Never invent business requirements or execution results.
- Keep test cases traceable to requirement IDs.
- Distinguish confirmed evidence from assumptions or suspected causes.
- Generate synthetic test data without real credentials or customer data.
- Preserve meaningful assertions in API and UI automation.
- Identify missing information and undefined response codes.

## Output Expectations

Responses from the QA workflows should include:

- The selected workflow or workflows.
- The context files used.
- Generated test cases, data, automation, or analysis.
- Missing information or assumptions.
- A validation summary.

The workflows generate artifacts for review; they do not perform test
execution unless a separate workflow or tool is explicitly invoked.
