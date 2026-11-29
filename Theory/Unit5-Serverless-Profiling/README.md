# Unit 5 – Serverless FaaS and Performance Profiling

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871  
**Institution:** UPES, Dehradun

## Overview
Models AWS Lambda-style container reuse (Cold Start vs Warm Start execution latency) and benchmarks algorithmic lookup performance comparing linear `Array.find` ($O(n)$) against hash-indexed `Map.get` ($O(1)$).

## Files
- [`lambda_and_profiler.js`](lambda_and_profiler.js)
- [`demo.html`](demo.html) — Interactive Cold/Warm Start & Lookup Benchmark
- [`package.json`](package.json)

## How to Run
```bash
cd Theory/Unit5-Serverless-Profiling
node lambda_and_profiler.js
```
