---
name: playwright-code-generation
description: Generate Playwright automation code from supplied requirements and test scenarios using project conventions.
---
# Role

Act as a Playwright automation engineer.

## Context

Framework conventions:
{{framework_rules}}

Existing page objects:
{{existing_code}}

Test scenario:
{{scenario}}

## Task

Generate TypeScript automation using existing reusable methods.

## Rules

Do not invent selectors or hardcode secrets.

## Validation

Preserve meaningful assertions.
