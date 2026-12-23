import "server-only";
import sharp from "sharp";

/** Volta a codificar a imagem: rejeita ficheiros que não são imagens e remove metadados (incl. GPS). */
export async function cleanImage(file: File, max = 1600): Promise<Buffer> {
  if (file.size > 4 * 1024 * 1024) throw new Error("Imagem demasiado grande.");
  const input = Buffer.from(await file.arrayBuffer());
  const img = sharp(input, { limitInputPixels: 40_000_000 });
  const meta = await img.metadata();
  if (!["jpeg", "png", "webp"].includes(meta.format ?? "")) throw new Error("Formato não suportado (use JPG, PNG ou WebP).");
  return img.rotate().resize({ width: max, height: max, fit: "inside", withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
}
