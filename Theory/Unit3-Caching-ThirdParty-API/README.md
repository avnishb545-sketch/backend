# Unit 3 – Third-Party API Integration and TTL Caching

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871  
**Institution:** UPES, Dehradun

## Overview
Implements the Cache-Aside pattern with a 10-second Time-To-Live (TTL) expiration store, returning `X-Cache: HIT` or `X-Cache: MISS` headers and supporting cache invalidation (`DELETE /api/cache`).

## Files
- [`server.js`](server.js)
- [`demo.html`](demo.html) — Interactive Cache-Aside & TTL Simulator
- [`package.json`](package.json)

## How to Run
```bash
cd Theory/Unit3-Caching-ThirdParty-API
node server.js
```
