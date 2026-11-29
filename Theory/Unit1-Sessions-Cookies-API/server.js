const http = require("http");
const crypto = require("crypto");

const PORT = process.env.PORT || 3101;
const sessions = new Map();
const tasks = [
  { id: 1, title: "Inspect HTTP Request Headers", status: "done" },
  { id: 2, title: "Issue HttpOnly Session Cookie", status: "active" }
];

function parseCookies(cookieHeader = "") {
  return Object.fromEntries(
    cookieHeader
      .split(";")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const idx = part.indexOf("=");
        return idx === -1 ? [part, ""] : [part.slice(0, idx), decodeURIComponent(part.slice(idx + 1))];
      })
  );
}

function sendJson(res, status, data, extraHeaders = {}) {
  res.writeHead(status, { "Content-Type": "application/json", ...extraHeaders });
  res.end(JSON.stringify(data, null, 2));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const cookies = parseCookies(req.headers.cookie);

  if (req.method === "GET" && url.pathname === "/api/inspect") {
    return sendJson(res, 200, {
      method: req.method,
      path: url.pathname,
      query: Object.fromEntries(url.searchParams),
      cookies,
      headers: req.headers
    });
  }

  if (req.method === "POST" && url.pathname === "/api/login") {
    const sid = crypto.randomBytes(16).toString("hex");
    sessions.set(sid, { user: "Avnish Bhatt", sapId: "590016871", createdAt: new Date().toISOString() });
    return sendJson(
      res,
      200,
      { message: "Session created", sid },
      { "Set-Cookie": `sid=${sid}; HttpOnly; SameSite=Lax; Path=/; Max-Age=3600` }
    );
  }

  if (req.method === "GET" && url.pathname === "/api/session") {
    const session = sessions.get(cookies.sid);
    if (!session) return sendJson(res, 401, { error: "No active session" });
    return sendJson(res, 200, { active: true, session });
  }

  if (req.method === "POST" && url.pathname === "/api/logout") {
    sessions.delete(cookies.sid);
    return sendJson(
      res,
      200,
      { message: "Logged out" },
      { "Set-Cookie": "sid=; HttpOnly; Path=/; Max-Age=0" }
    );
  }

  if (req.method === "GET" && url.pathname === "/api/tasks") {
    return sendJson(res, 200, tasks);
  }

  sendJson(res, 404, { error: "Not Found" });
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`Unit 1 server listening on http://localhost:${PORT}`));
}

module.exports = { server, parseCookies };
