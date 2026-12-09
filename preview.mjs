import http from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("./public/", import.meta.url)).replace(/\/$/, "");
const types = { ".html": "text/html; charset=utf-8", ".mjs": "text/javascript", ".js": "text/javascript", ".json": "application/json", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".mp4": "video/mp4" };
const port = Number(process.env.PORT || 4173);
const server = http.createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname).replace(/\/$/, "");
    const base = resolve(root, "." + (path || "/index"));
    if (!base.startsWith(root + sep)) { res.writeHead(400).end(); return; }
    let file, size, status = 200;
    for (const candidate of [base, base + ".html"]) {
      const info = await stat(candidate).catch(() => null);
      if (info?.isFile()) { file = candidate; size = info.size; break; }
    }
    if (!file) { status = 404; file = resolve(root,"404.html"); size = (await stat(file)).size; }
    res.writeHead(status, {"Content-Type": types[extname(file)] || "application/octet-stream", "Content-Length": size});
    if (req.method === "HEAD") res.end(); else createReadStream(file).pipe(res);
  } catch { res.writeHead(400).end(); }
});
server.listen(port, "127.0.0.1", () => console.log("http://127.0.0.1:" + port));
