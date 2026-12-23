"use client";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES } from "@/lib/content";

type Photo = { id: number; category: string; caption: string };

export default function Gallery({ photos }: { photos: Photo[] }) {
  const [cat, setCat] = useState("Todos");
  const [i, setI] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const list = cat === "Todos" ? photos : photos.filter((p) => p.category === cat);
  const move = (d: number) => setI((v) => (v === null ? v : (v + d + list.length) % list.length));

  useEffect(() => {
    const d = dialog.current;
    if (i !== null && !d?.open) d?.showModal();
    if (i === null && d?.open) d.close();
  }, [i]);

  const current = i === null ? null : list[i];
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Categorias">
        {["Todos", ...CATEGORIES].map((c) => (
          <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
            className="min-h-11 cursor-pointer border border-line px-4 text-sm aria-pressed:border-red aria-pressed:bg-red">{c}</button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="card text-metal">Ainda não há fotografias nesta categoria. Vamos publicar aqui imagens reais dos trabalhos da JRauto.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {list.map((p, n) => (
            <li key={p.id}>
              <button type="button" onClick={() => setI(n)} className="group block aspect-square w-full cursor-zoom-in overflow-hidden border border-line" aria-label={`Ampliar: ${p.caption}`}>
                <img src={`/api/fotos/${p.id}`} alt={p.caption} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <dialog ref={dialog} onClose={() => setI(null)} aria-label="Fotografia ampliada"
        onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1); }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-black/95 p-4 text-white backdrop:bg-black">
        {current && (
          <div className="flex h-full flex-col items-center gap-3">
            <button type="button" onClick={() => setI(null)} className="min-h-11 cursor-pointer self-end border border-line px-4">Fechar</button>
            <img src={`/api/fotos/${current.id}`} alt={current.caption} className="min-h-0 w-full flex-1 object-contain" />
            <p className="text-center">{current.caption} <span className="text-metal">· {current.category}</span></p>
            <div className="flex items-center gap-6">
              <button type="button" onClick={() => move(-1)} className="min-h-11 cursor-pointer border border-line px-5">Anterior</button>
              <span className="text-metal">{i! + 1} / {list.length}</span>
              <button type="button" onClick={() => move(1)} className="min-h-11 cursor-pointer border border-line px-5">Seguinte</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
