// Encrypts the private case studies so they can live in the public repo.
// Reads  private/cases.json + every /cases/... image it references (from public/cases).
// Writes sealed/data.bin and sealed/m/<hashed-name>.bin (AES-256-GCM).
// Needs CASES_KEY (in .env.local or the environment). Run: npm run seal
import { createCipheriv, createHash, createHmac, randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function readEnvLocal() {
  const f = path.join(root, ".env.local");
  if (!fs.existsSync(f)) return {};
  const out = {};
  for (const line of fs.readFileSync(f, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

const secret = process.env.CASES_KEY || readEnvLocal().CASES_KEY;
if (!secret) {
  console.error("CASES_KEY is missing. Add it to .env.local first.");
  process.exit(1);
}
const key = createHash("sha256").update(secret).digest();

function seal(buf) {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key, iv);
  const body = Buffer.concat([c.update(buf), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]);
}
const nameFor = (p) => createHmac("sha256", secret).update("media:" + p).digest("hex").slice(0, 32) + ".bin";

const data = JSON.parse(fs.readFileSync(path.join(root, "private", "cases.json"), "utf8"));
const media = new Set();
(function walk(x) {
  if (typeof x === "string" && x.startsWith("/cases/")) media.add(x);
  else if (Array.isArray(x)) x.forEach(walk);
  else if (x && typeof x === "object") Object.values(x).forEach(walk);
})(data);

const outDir = path.join(root, "sealed");
const mDir = path.join(outDir, "m");
fs.mkdirSync(mDir, { recursive: true });

const keep = new Set();
let bytes = 0;
for (const p of media) {
  const src = path.join(root, "public", p);
  if (!fs.existsSync(src)) {
    console.warn("missing image, skipped:", p);
    continue;
  }
  const name = nameFor(p);
  const sealed = seal(fs.readFileSync(src));
  fs.writeFileSync(path.join(mDir, name), sealed);
  keep.add(name);
  bytes += sealed.length;
}
for (const f of fs.readdirSync(mDir)) if (!keep.has(f)) fs.unlinkSync(path.join(mDir, f));

fs.writeFileSync(path.join(outDir, "data.bin"), seal(Buffer.from(JSON.stringify(data))));
console.log(`Sealed ${data.cases?.length ?? 0} case studies and ${keep.size} images (${(bytes / 1e6).toFixed(1)} MB) into sealed/.`);
