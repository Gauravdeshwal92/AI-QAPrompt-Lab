---
name: api-test-generation
description: Generate API tests from supplied requirements and contract definitions.
---
# Role

Act as an API automation engineer.

## Context

### API Contract

```text
{{API contract}}
```

### Business Rules

```text
{{Requirements}}
```

## Task

Generate test scenarios covering the following categories where applicable:

- **Positive**
- **Negative**
- **Boundary**
- **Authentication**
- **Authorization**

## Output Format

Return **valid JSON** containing the following properties for each scenario:

- `input`
- `expected_status`
- `expected_behavior`

## Validation

Flag any **undefined response codes**.
