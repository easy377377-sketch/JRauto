"use client";
import { useState } from "react";
import { addPhoto } from "@/app/admin/actions";
import { CATEGORIES } from "@/lib/content";

export default function UploadForm() {
  const [busy, setBusy] = useState(false);
  async function action(data: FormData) {
    setBusy(true);
    const file = data.get("photo") as File;
    try {
      const bmp = await createImageBitmap(file);
      const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      const c = document.createElement("canvas");
      c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
      c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
      const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.82));
      if (blob) data.set("photo", new File([blob], "foto.jpg", { type: "image/jpeg" }));
    } catch {}
    await addPhoto(data);
  }
  return (
    <form action={action} onSubmit={() => setBusy(true)} className="card grid gap-4 sm:grid-cols-2">
      <label><span className="label">Fotografia</span><input type="file" name="photo" accept="image/jpeg,image/png,image/webp" required className="field" /></label>
      <label><span className="label">Categoria</span><select name="category" className="field">{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
      <label className="sm:col-span-2"><span className="label">Legenda</span><input name="caption" required maxLength={140} className="field" /></label>
      <label className="flex gap-3 text-sm sm:col-span-2"><input type="checkbox" required className="size-5 accent-red" />É uma fotografia real de um trabalho ou equipamento da JRauto, sem matrículas, moradas ou pessoas identificáveis sem autorização.</label>
      <button disabled={busy} className="btn btn-red sm:col-span-2">{busy ? "A carregar…" : "Publicar fotografia"}</button>
    </form>
  );
}
