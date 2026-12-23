"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-black">
      <div className="wrap flex h-20 max-w-7xl items-center justify-between gap-3">
        <Link href="/" className="shrink-0" aria-label="JRauto, página inicial">
          <img src="/img/logo.webp" alt="JRauto, Serviço Automóvel ao Domicílio" width={800} height={543} className="h-[68px] w-auto" />
        </Link>
        <nav aria-label="Principal" className="hidden gap-5 text-[15px] xl:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}
              className="border-b-2 border-transparent py-2 text-neutral-300 hover:text-white aria-[current=page]:border-red aria-[current=page]:text-white">{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/orcamento" className="btn btn-red !min-h-11 !px-4 !text-base">Pedir orçamento</Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? "Fechar menu" : "Abrir menu"} className="grid size-11 cursor-pointer place-items-center xl:hidden">
            <svg viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
              <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 7h18M3 12h18M9 17h12"} />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Menu" className="absolute inset-x-0 top-20 h-[calc(100dvh-5rem)] overflow-y-auto bg-ink xl:hidden">
          <ul className="wrap py-4">
            {[...NAV, { href: "/marcacoes", label: "Marcar serviço" }].map((n) => (
              <li key={n.href} className="border-b border-line">
                <Link href={n.href} onClick={() => setOpen(false)} aria-current={path === n.href ? "page" : undefined} className="display block py-4 text-3xl aria-[current=page]:text-red">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
