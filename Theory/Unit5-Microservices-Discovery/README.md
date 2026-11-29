# Unit 5 – Microservices Service Discovery and Async Events

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871  
**Institution:** UPES, Dehradun

## Overview
Demonstrates a lightweight service registry (`/registry`, `/discover/:name`), synchronous service lookup (`order-service` -> `user-service`), and asynchronous event-driven messaging via an internal Event Bus (`OrderPlaced` -> `notification-service`).

## Files
- [`server.js`](server.js)
- [`demo.html`](demo.html) — Interactive Microservices & Event Bus Simulator
- [`package.json`](package.json)

## How to Run
```bash
cd Theory/Unit5-Microservices-Discovery
node server.js
```
