# Case Study Mapping — SOLEFORM Men's Shoes Store

| Case-study area | Implementation |
|---|---|
| Problem | A focused online storefront for men's shoes with reliable variant inventory and online payment. |
| Customer experience | Browse/search/filter, product detail, size/color selection, persistent cart, address checkout, PayPal, invoices and order history. |
| Admin experience | Dashboard summary, payment/order/refund views, fulfillment updates, refunds, inventory endpoints and CSV reports. |
| Data layer | MongoDB collections: User, Shoe, Cart, Order and WebhookEvent. |
| Security | Server-owned product prices, JWT, role checks, bcrypt password hashes, Helmet, strict CORS, rate limits, PayPal OAuth on backend. |
| Payment integrity | Server-created PayPal Orders v2, server capture, amount/currency verification, request idempotency and webhook event de-duplication. |
| Demonstration | Seed customer/admin accounts and 12 sample shoes; PayPal sandbox business + personal accounts. |

## Screenshots to add for submission
Save screenshots in `docs/screenshots/` using these filenames:

- `01-product-listing.png`
- `02-product-detail.png`
- `03-cart.png`
- `04-checkout-paypal.png`
- `05-payment-success.png`
- `06-payment-failure.png`
- `07-payment-cancelled.png`
- `08-order-confirmation.png`
- `09-order-history-refund.png`
- `10-admin-dashboard.png`
- `11-login.png`
