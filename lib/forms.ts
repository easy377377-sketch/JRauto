import "server-only";
import { hasDb } from "./db";
import { clientIp, rateLimit } from "./security";

export const fail = (error: string, status = 400) => Response.json({ ok: false, error }, { status });

/** Verificações comuns a todos os formulários públicos. */
export async function guard(req: Request): Promise<{ form: FormData } | { res: Response }> {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (!origin || new URL(origin).host !== host) return { res: fail("Pedido recusado.", 403) };
  if (Number(req.headers.get("content-length") || 0) > 4_400_000) return { res: fail("Fotografias demasiado grandes.", 413) };
  const unavailable = "O envio online está temporariamente indisponível. Contacte-nos por telefone ou WhatsApp.";
  if (!hasDb()) return { res: fail(unavailable, 503) };
  let form: FormData;
  try { form = await req.formData(); } catch { return { res: fail("Pedido inválido.") }; }
  // armadilha para robôs: campo invisível que uma pessoa nunca preenche
  if (form.get("website")) return { res: fail("Pedido recusado.") };
  try {
    const ok = (await rateLimit("form", clientIp(req.headers), 6, 60)) && (await rateLimit("global", "all", 80, 60));
    if (!ok) return { res: fail("Recebemos vários pedidos seguidos. Tente mais tarde ou contacte-nos por telefone.", 429) };
  } catch (e) {
    console.error(e);
    return { res: fail(unavailable, 503) };
  }
  return { form };
}
