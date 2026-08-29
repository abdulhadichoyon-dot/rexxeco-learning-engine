const http = require("http");
const { learn } = require("../core/learner");
const { retrieve } = require("../core/retriever");
const { listMemories } = require("../core/memory");

const PORT = Number(process.env.PORT || 3000);

function sendJson(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(body, null, 2));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";

    req.on("data", chunk => {
      data += chunk;

      if (data.length > 1_000_000) {
        reject(new Error("Request body too large."));
        req.destroy();
      }
    });

    req.on("end", () => {
      if (!data.trim()) return resolve({});

      try {
        resolve(JSON.parse(data));
      } catch {
        reject(new Error("Invalid JSON."));
      }
    });

    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/") {
      return sendJson(res, 200, {
        name: "Rexxeco Learning Engine",
        version: "0.2.0",
        status: "online",
        architecture: {
          application: "JavaScript",
          aiCore: "Python"
        }
      });
    }

    if (req.method === "GET" && req.url === "/health") {
      return sendJson(res, 200, { status: "ok", version: "0.2.0" });
    }

    if (req.method === "GET" && req.url === "/memory") {
      return sendJson(res, 200, { memories: listMemories() });
    }

    if (req.method === "GET" && req.url.startsWith("/retrieve")) {
      const url = new URL(req.url, `http://localhost:${PORT}`);
      const query = url.searchParams.get("q") || "";
      const limit = url.searchParams.get("limit") || "5";

      return sendJson(res, 200, {
        query,
        results: retrieve(query, Number(limit))
      });
    }

    if (req.method === "POST" && req.url === "/learn") {
      const input = await readJsonBody(req);

      if (typeof input.content !== "string" || !input.content.trim()) {
        return sendJson(res, 400, {
          error: "content must be a non-empty string"
        });
      }

      return sendJson(res, 200, learn(input.content, input));
    }

    return sendJson(res, 404, { error: "Not found" });
  } catch (error) {
    return sendJson(res, 500, { error: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`Rexxeco Learning Engine v0.2.0 listening on port ${PORT}`);
});
