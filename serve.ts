// RumahAnggaran local server (development only): serves app/ on
// http://localhost:8080 so the site can be opened in a browser without a
// build step. Not part of the entry itself — the site is static files.
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("./app", import.meta.url)));
const portArg = process.argv.indexOf("--port");
const port = portArg === -1 ? 8080 : Number(process.argv[portArg + 1]) || 8080;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
};

createServer((req, res) => {
  const path = decodeURIComponent((req.url || "/").split("?")[0].split("#")[0]);
  const rel = path === "/" ? "index.html" : path.replace(/^\/+/, "");
  const file = resolve(join(root, normalize(rel)));
  if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403); res.end("forbidden"); return; }
  let stat;
  try { stat = statSync(file); } catch { res.writeHead(404); res.end("not found"); return; }
  if (!stat.isFile()) { res.writeHead(404); res.end("not found"); return; }
  res.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream" });
  createReadStream(file).pipe(res);
}).listen(port, () => console.log("RumahAnggaran di http://localhost:" + port));
