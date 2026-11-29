# Unit 4 – Docker, CI/CD Pipeline and Health Monitoring

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871  
**Institution:** UPES, Dehradun

## Overview
Combines `/health` and `/metrics` observability endpoints, native `node:test` integration tests (`server.test.js`), containerization via `Dockerfile` with `HEALTHCHECK`, and a GitHub Actions CI workflow (`ci-workflow.yml`).

## Files
- [`server.js`](server.js)
- [`server.test.js`](server.test.js)
- [`Dockerfile`](Dockerfile)
- [`ci-workflow.yml`](ci-workflow.yml)
- [`demo.html`](demo.html)

## How to Run & Test
```bash
cd Theory/Unit4-Docker-CICD-Monitoring
node --test server.test.js
node server.js
```
