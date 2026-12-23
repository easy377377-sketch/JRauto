import { getSettings } from "@/lib/data";

// O número de WhatsApp nunca aparece nas páginas: o botão aponta para aqui.
export const dynamic = "force-dynamic";
export async function GET() {
  const s = await getSettings();
  return new Response(null, {
    status: 302,
    headers: { Location: `https://wa.me/351${s.whatsapp}?text=${encodeURIComponent(s.whatsappMessage)}`, "X-Robots-Tag": "noindex" },
  });
}
