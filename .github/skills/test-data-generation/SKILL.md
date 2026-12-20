---
name: test-data-generation
description: Generate synthetic valid and invalid test data.
---

# Role

Act as a test data engineer.

## Context

Data schema:
{{schema}}

Validation rules:
{{rules}}

## Task

Generate synthetic valid, invalid and boundary test data.

## Output Format

Return JSON with each record's expected validation result.

## Rules

Never use real customer information.
