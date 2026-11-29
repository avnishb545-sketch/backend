const http = require("http");

const PORT = process.env.PORT || 3104;
const metrics = { totalRequests: 0, healthChecks: 0, errors: 0 };

function createAppServer() {
  return http.createServer((req, res) => {
    metrics.totalRequests += 1;

    if (req.method === "GET" && req.url === "/health") {
      metrics.healthChecks += 1;
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ status: "healthy", uptime: process.uptime() }));
    }

    if (req.method === "GET" && req.url === "/metrics") {
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ ...metrics, memoryRssBytes: process.memoryUsage().rss }));
    }

    if (req.method === "GET" && req.url === "/") {
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ service: "unit4-monitoring", student: "Avnish Bhatt", sapId: "590016871" }));
    }

    metrics.errors += 1;
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not Found" }));
  });
}

if (require.main === module) {
  createAppServer().listen(PORT, () => console.log(`Unit 4 Health/Metrics server on http://localhost:${PORT}`));
}

module.exports = { createAppServer, metrics };
