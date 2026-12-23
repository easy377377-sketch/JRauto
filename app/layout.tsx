import type { Metadata, Viewport } from "next";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/700.css";
import "@fontsource/barlow-condensed/700-italic.css";
import "@fontsource/barlow-condensed/800-italic.css";
import "./globals.css";
import { siteUrl } from "@/lib/data";

export const dynamic = "force-dynamic";

const description = "Serviço automóvel ao domicílio nos distritos de Lisboa e Setúbal: mudança de óleo, filtros, travões, manutenção e diagnóstico básico. Orçamento antes da intervenção.";

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: "JRauto | Mecânica ao domicílio em Lisboa e Setúbal", template: "%s | JRauto" },
    description,
    keywords: ["mecânica ao domicílio", "serviço automóvel ao domicílio", "manutenção automóvel", "mudança de óleo ao domicílio", "travões automóvel", "Lisboa", "Setúbal", "JRauto"],
    openGraph: { type: "website", locale: "pt_PT", siteName: "JRauto", description, images: [{ url: "/img/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image" },
  };
}
export const viewport: Viewport = { themeColor: "#050505" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-PT"><body>{children}</body></html>;
}
