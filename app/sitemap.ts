import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/data";

export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/servicos", "/sobre", "/galeria", "/perguntas-frequentes", "/contactos", "/orcamento", "/marcacoes", "/privacidade", "/cookies", "/termos"]
    .map((p) => ({ url: siteUrl() + p }));
}
