# Day 18 · Task 2 — Food Delivery Tracker (CSS Micro-Effects, 30,000 Records)

Production-ready **SwiftBite Studio 30K** app handling **30,000 delivery records** with shimmer skeleton loading transitions, custom animated toast panels, and modular CSS micro-interactions.

## Run in One Command
```bash
npm start
```
Then open `http://localhost:3024`.

## Measured 30,000-Record Performance
- **Test Suite (`npm test`, 2 tests):** `2,006.73 ms`
- **30,000-Record Generation:** `21.83 ms`

## Trade-offs & Security
- **Trade-off:** Indexes 30,000 orders in memory while rendering a 24-card window with CSS shimmer skeletons during refresh.
- **Security:** `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.
