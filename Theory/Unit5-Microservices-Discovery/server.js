const http = require("http");
const { EventEmitter } = require("events");

const PORT = process.env.PORT || 3105;
const registry = new Map([
  ["user-service", { name: "user-service", url: "http://127.0.0.1:4101", status: "UP", heartbeatAt: Date.now() }],
  ["order-service", { name: "order-service", url: "http://127.0.0.1:4102", status: "UP", heartbeatAt: Date.now() }]
]);

const eventBus = new EventEmitter();
const eventLog = [];

eventBus.on("OrderPlaced", (payload) => {
  eventLog.push({ event: "OrderPlaced", consumer: "notification-service", payload, at: new Date().toISOString() });
});

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data, null, 2));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === "GET" && url.pathname === "/registry") {
    return sendJson(res, 200, Array.from(registry.values()));
  }

  if (req.method === "GET" && url.pathname.startsWith("/discover/")) {
    const svc = registry.get(url.pathname.split("/").pop());
    if (!svc) return sendJson(res, 404, { error: "Service not registered" });
    return sendJson(res, 200, svc);
  }

  if (req.method === "POST" && url.pathname === "/orders") {
    const userSvc = registry.get("user-service");
    const order = { orderId: `ORD-${Date.now()}`, student: "Avnish Bhatt", sapId: "590016871", resolvedVia: userSvc.url };
    eventBus.emit("OrderPlaced", order);
    return sendJson(res, 201, { order, asyncEventsDispatched: eventLog.length });
  }

  if (req.method === "GET" && url.pathname === "/events") {
    return sendJson(res, 200, eventLog);
  }

  sendJson(res, 404, { error: "Not Found" });
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`Unit 5 Microservices Discovery on http://localhost:${PORT}`));
}

module.exports = { server, registry, eventBus };
