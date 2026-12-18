# Voucher Feature - Demo Specification

## Business Requirements

- FR-01: Regional Eligibility — The promotion must apply exclusively to orders placed on the Australian portal (country = "AU", currency = "AUD"). Orders from any non-AU region must not qualify.
- FR-02: Minimum Spend Threshold — A $20.00 AUD Amazon voucher must be triggered only when the final checkout price is strictly greater than $500.00 AUD ($500.01 AUD or higher qualifies; $500.00 AUD or lower does not).
- FR-03: Order Completion Trigger — The $20.00 AUD voucher must be issued only after order payment succeeds and order status reaches CONFIRMED. Failed payments, abandoned checkouts, or cancelled orders must not generate a voucher.
- FR-04: Voucher Allocation Limit — Each qualifying confirmed order must generate exactly one $20.00 AUD voucher associated with the customer's account and order record.
- NFR-01: Idempotency & Integrity — Retrying or replaying an order confirmation event must not issue duplicate vouchers for the same order_id.

## API Contract

- Endpoint: POST /orders/confirm
- Headers: Authorization: Bearer <token>, Idempotency-Key: <uuid-v4>
- Request: order_id, customer_id, country, currency, checkout_total, payment_status
- Qualifying order (AU, AUD, checkout_total > 500.00, payment_status = "SUCCEEDED"): HTTP 200, order_status = "CONFIRMED", voucher_issued = true, voucher (voucher_id, code, amount: 20.00, currency: "AUD")
- Non-qualifying order: HTTP 200, voucher_issued = false, voucher = null, ineligibility_reason ("THRESHOLD_NOT_MET", "REGION_NOT_ELIGIBLE", or "ORDER_NOT_CONFIRMED")
- Missing Idempotency-Key or invalid field value: HTTP 400 (INVALID_REQUEST)
- Missing or expired token: HTTP 401 (UNAUTHORIZED)
- Idempotency-Key reused with mismatched payload: HTTP 409 (IDEMPOTENCY_CONFLICT)

## Test Data

- Qualifying order: order_id = "ord_900101", customer_id = "cust_445566", country = "AU", currency = "AUD", checkout_total = 500.01, payment_status = "SUCCEEDED"
- Boundary non-qualifying order: order_id = "ord_900103", customer_id = "cust_445566", country = "AU", currency = "AUD", checkout_total = 500.00, payment_status = "SUCCEEDED"
- Below threshold order: order_id = "ord_900104", customer_id = "cust_445566", country = "AU", currency = "AUD", checkout_total = 499.99, payment_status = "SUCCEEDED"
- Minimum schema valid amount: order_id = "ord_900105", customer_id = "cust_445566", country = "AU", currency = "AUD", checkout_total = 0.01, payment_status = "SUCCEEDED"
- Invalid schema amount: order_id = "ord_900106", customer_id = "cust_445566", country = "AU", currency = "AUD", checkout_total = 0.00, payment_status = "SUCCEEDED"

## UI Contract

- Page: /checkout
- Country display: order-country
- Currency display: order-currency
- Checkout total: checkout-total
- Order status: order-status
- Place order button: place-order
- Voucher display: voucher-amount
All UI identifiers are data-testid attributes.

## Automation Environment

- API base URL: environment variable API_BASE_URL
- UI base URL: configured Playwright baseURL
- Framework: Playwright with TypeScript

## Simulated Failure Log

Test: Minimum qualifying spend boundary ($500.01 AUD)
Order ID: ord_900102
Country: AU
Currency: AUD
Checkout total: $500.01 AUD
Payment status: SUCCEEDED
Order status: CONFIRMED
Expected voucher: $20.00 AUD
Actual voucher: $0.00 AUD
HTTP response: 200
Result: Assertion failed

## Restrictions

This is a synthetic classroom example.
No actual tests have been executed.