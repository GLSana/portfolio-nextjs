import { getCases, publicMedia } from "@/lib/cases";
import { isUnlocked } from "@/lib/access";
import { readSealedMedia } from "@/lib/sealed";

const types: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
};

/** Serves the encrypted case images. Locked visitors only get launched products' cover images. */
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const original = "/cases/" + path.map(decodeURIComponent).join("/");
  getCases(); // make sure the data is loaded
  const open = publicMedia().has(original) || (await isUnlocked());
  if (!open) return new Response("Locked", { status: 401 });
  const body = readSealedMedia(original);
  if (!body) return new Response("Not found", { status: 404 });
  const ext = original.split(".").pop()?.toLowerCase() ?? "";
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": types[ext] ?? "application/octet-stream",
      "Cache-Control": "private, max-age=3600",
      "X-Robots-Tag": "noindex",
    },
  });
}
