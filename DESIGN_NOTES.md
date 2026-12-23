# Design Notes & Trade-offs — Day 18 Task 2

- **30,000-Record Trade-off:** Generates 30,000 orders in memory and renders a 24-card window with CSS shimmer skeletons during refresh.
- **Security:** `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.
