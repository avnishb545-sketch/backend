const test = require("node:test");
const assert = require("node:assert/strict");
const { createAppServer } = require("./server");

test("GET /health returns healthy status and /metrics tracks counts", async () => {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const healthRes = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(healthRes.status, 200);
    const healthBody = await healthRes.json();
    assert.equal(healthBody.status, "healthy");

    const metricsRes = await fetch(`http://127.0.0.1:${port}/metrics`);
    assert.equal(metricsRes.status, 200);
    const metricsBody = await metricsRes.json();
    assert.ok(metricsBody.totalRequests >= 2);
    assert.ok(metricsBody.healthChecks >= 1);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
