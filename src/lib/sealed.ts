import { createDecipheriv, createHash, createHmac } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

/** Server secret that encrypts sealed/ (set CASES_KEY in .env.local and on Vercel). */
export const casesKey = () => process.env.CASES_KEY ?? "";

const sealedDir = () => path.join(process.cwd(), "sealed");

export function hasSealed() {
  return Boolean(casesKey()) && fs.existsSync(path.join(sealedDir(), "data.bin"));
}

function open(buf: Buffer): Buffer {
  const key = createHash("sha256").update(casesKey()).digest();
  const d = createDecipheriv("aes-256-gcm", key, buf.subarray(0, 12));
  d.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([d.update(buf.subarray(28)), d.final()]);
}

export function readSealedData(): unknown {
  return JSON.parse(open(fs.readFileSync(path.join(sealedDir(), "data.bin"))).toString("utf8"));
}

/** Decrypts one sealed image by its original /cases/... path, or null if it isn't there. */
export function readSealedMedia(p: string): Buffer | null {
  const name = createHmac("sha256", casesKey()).update("media:" + p).digest("hex").slice(0, 32) + ".bin";
  const f = path.join(sealedDir(), "m", name);
  if (!fs.existsSync(f)) return null;
  try {
    return open(fs.readFileSync(f));
  } catch {
    return null;
  }
}
