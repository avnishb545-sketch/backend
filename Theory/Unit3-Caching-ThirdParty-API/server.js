const http = require("http");

const PORT = process.env.PORT || 3103;
const TTL_MS = 10_000;
const cache = new Map();

async function fetchUpstreamWeather(city) {
  await new Promise((r) => setTimeout(r, 120));
  const temps = { dehradun: 22, delhi: 28, mumbai: 31, bengaluru: 24 };
  return {
    city,
    tempC: temps[city.toLowerCase()] || 25,
    source: "simulated-upstream-api",
    fetchedAt: new Date().toISOString()
  };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === "GET" && url.pathname === "/api/weather") {
    const city = (url.searchParams.get("city") || "dehradun").toLowerCase();
    const now = Date.now();
    const cached = cache.get(city);

    if (cached && cached.expiresAt > now) {
      res.writeHead(200, { "Content-Type": "application/json", "X-Cache": "HIT" });
      return res.end(JSON.stringify({ cache: "HIT", ttlRemainingMs: cached.expiresAt - now, data: cached.value }, null, 2));
    }

    const fresh = await fetchUpstreamWeather(city);
    cache.set(city, { value: fresh, expiresAt: now + TTL_MS });
    res.writeHead(200, { "Content-Type": "application/json", "X-Cache": "MISS" });
    return res.end(JSON.stringify({ cache: "MISS", ttlMs: TTL_MS, data: fresh }, null, 2));
  }

  if (req.method === "DELETE" && url.pathname === "/api/cache") {
    cache.clear();
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ cleared: true }));
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not Found" }));
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`Unit 3 TTL Cache server on http://localhost:${PORT}`));
}

module.exports = { server, cache, TTL_MS };
