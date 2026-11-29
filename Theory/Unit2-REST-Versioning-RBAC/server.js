const http = require("http");

const PORT = process.env.PORT || 3102;
const courses = [
  { id: 1, code: "CSFS3008P", title: "Backend Development", credits: 4, department: "SoCS" },
  { id: 2, code: "CSEG2014", title: "DBMS", credits: 4, department: "SoCS" }
];

const rolePermissions = {
  viewer: ["read"],
  editor: ["read", "create"],
  admin: ["read", "create", "delete"]
};

function authorize(req, action) {
  const role = (req.headers["x-role"] || "viewer").toLowerCase();
  const perms = rolePermissions[role] || [];
  return { role, allowed: perms.includes(action) };
}

function sendJson(res, status, data, headers = {}) {
  res.writeHead(status, { "Content-Type": "application/json", ...headers });
  res.end(JSON.stringify(data, null, 2));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === "GET" && url.pathname === "/api/v1/courses") {
    const auth = authorize(req, "read");
    if (!auth.allowed) return sendJson(res, 403, { error: "Forbidden" });
    return sendJson(
      res,
      200,
      courses.map((c) => `${c.code}: ${c.title}`),
      { Deprecation: "true", Sunset: "2027-01-01" }
    );
  }

  if (req.method === "GET" && url.pathname === "/api/v2/courses") {
    const auth = authorize(req, "read");
    if (!auth.allowed) return sendJson(res, 403, { error: "Forbidden" });
    return sendJson(res, 200, { version: "v2", role: auth.role, count: courses.length, data: courses });
  }

  if (req.method === "DELETE" && url.pathname.startsWith("/api/v2/courses/")) {
    const auth = authorize(req, "delete");
    if (!auth.allowed) return sendJson(res, 403, { error: `Role '${auth.role}' lacks 'delete' permission` });
    const id = Number(url.pathname.split("/").pop());
    return sendJson(res, 200, { deletedId: id, byRole: auth.role });
  }

  sendJson(res, 404, { error: "Unknown route" });
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`Unit 2 REST Versioning & RBAC running on http://localhost:${PORT}`));
}

module.exports = { server, authorize };
