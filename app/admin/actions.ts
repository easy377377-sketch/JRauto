"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkPassword, endSession, requireAdmin, startSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/security";
import { cleanImage } from "@/lib/images";
import { BOOKING_STATUS, CATEGORIES, DEFAULT_SETTINGS, ICONS, QUOTE_STATUS } from "@/lib/content";

const str = (f: FormData, k: string, max = 2000) => String(f.get(k) ?? "").trim().slice(0, max);
const id = (f: FormData) => {
  const n = Number(f.get("id"));
  if (!Number.isInteger(n) || n < 1) throw new Error("Identificador inválido");
  return n;
};

export async function login(f: FormData) {
  let allowed = false;
  try { allowed = await rateLimit("login", clientIp(await headers()), 5, 15); }
  catch (e) { console.error(e); redirect("/admin/login?erro=config"); }
  if (!allowed) redirect("/admin/login?erro=limite");
  if (!(await checkPassword(str(f, "email", 120), String(f.get("password") ?? "").slice(0, 200)))) redirect("/admin/login?erro=dados");
  await startSession();
  redirect("/admin");
}
export async function logout() { await endSession(); redirect("/admin/login"); }

export async function setQuoteStatus(f: FormData) {
  await requireAdmin();
  const status = str(f, "status");
  if (!(status in QUOTE_STATUS)) return;
  await db().query("update quotes set status=$1 where id=$2", [status, id(f)]);
  revalidatePath("/admin", "layout");
}
export async function setBookingStatus(f: FormData) {
  await requireAdmin();
  const status = str(f, "status");
  if (!(status in BOOKING_STATUS)) return;
  await db().query("update bookings set status=$1 where id=$2", [status, id(f)]);
  revalidatePath("/admin", "layout");
}

export async function remove(f: FormData) {
  await requireAdmin();
  const tables: Record<string, string> = { quotes: "quotes", bookings: "bookings", messages: "messages", gallery: "gallery" };
  const table = tables[str(f, "table")];
  if (!table || f.get("confirm") !== "on") return;
  await db().query(`delete from ${table} where id=$1`, [id(f)]);
  revalidatePath("/", "layout");
  if (table === "quotes") redirect("/admin");
}

export async function addPhoto(f: FormData) {
  await requireAdmin();
  const file = f.get("photo");
  const category = str(f, "category");
  const caption = str(f, "caption", 140);
  if (!(file instanceof File) || !file.size || !caption || !(CATEGORIES as readonly string[]).includes(category)) redirect("/admin/galeria?erro=dados");
  let data: Buffer;
  try { data = await cleanImage(file); } catch { redirect("/admin/galeria?erro=imagem"); }
  await db().query("insert into gallery (category, caption, data) values ($1,$2,$3)", [category, caption, data]);
  revalidatePath("/galeria");
  redirect("/admin/galeria?ok=1");
}

export async function saveService(f: FormData) {
  await requireAdmin();
  const name = str(f, "name", 100), description = str(f, "description", 300), icon = str(f, "icon");
  if (!name || !description || !ICONS.includes(icon)) return;
  const values = [name, description, icon, Math.trunc(Number(f.get("sort"))) || 100, f.get("active") === "on"];
  if (f.get("id")) await db().query("update services set name=$1, description=$2, icon=$3, sort=$4, active=$5 where id=$6", [...values, id(f)]);
  else await db().query("insert into services (name, description, icon, sort, active) values ($1,$2,$3,$4,$5)", values);
  revalidatePath("/", "layout");
}

export async function saveSettings(f: FormData) {
  await requireAdmin();
  const value: Record<string, string | boolean> = {};
  for (const [k, def] of Object.entries(DEFAULT_SETTINGS)) value[k] = typeof def === "boolean" ? f.get(k) === "on" : str(f, k);
  value.phone = String(value.phone).replace(/\s/g, "");
  value.whatsapp = String(value.whatsapp).replace(/\s/g, "");
  if (!/^[29]\d{8}$/.test(String(value.phone)) || !/^9\d{8}$/.test(String(value.whatsapp))) redirect("/admin/definicoes?erro=numero");
  if (value.phone === value.whatsapp) redirect("/admin/definicoes?erro=iguais");
  if (!/^\S+@\S+\.\S+$/.test(String(value.email))) redirect("/admin/definicoes?erro=email");
  await db().query("insert into settings (key, value) values ('site', $1) on conflict (key) do update set value = excluded.value", [value]);
  revalidatePath("/", "layout");
  redirect("/admin/definicoes?ok=1");
}
