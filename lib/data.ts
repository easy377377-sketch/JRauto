import "server-only";
import { cache } from "react";
import { db, hasDb } from "./db";
import { DEFAULT_SERVICES, DEFAULT_SETTINGS, type Service, type Settings } from "./content";

export const getSettings = cache(async (): Promise<Settings> => {
  if (!hasDb()) return DEFAULT_SETTINGS;
  try {
    const r = await db().query("select value from settings where key='site'");
    return { ...DEFAULT_SETTINGS, ...(r.rows[0]?.value ?? {}) };
  } catch (e) {
    console.error("getSettings", e);
    return DEFAULT_SETTINGS;
  }
});

export const getServices = cache(async (all = false): Promise<Service[]> => {
  if (!hasDb()) return DEFAULT_SERVICES;
  try {
    const r = await db().query(`select * from services ${all ? "" : "where active"} order by sort, id`);
    return r.rows;
  } catch (e) {
    console.error("getServices", e);
    return DEFAULT_SERVICES;
  }
});

export type Photo = { id: number; category: string; caption: string };
export async function getGallery(): Promise<Photo[]> {
  if (!hasDb()) return [];
  try {
    return (await db().query("select id, category, caption from gallery order by created_at desc")).rows;
  } catch (e) {
    console.error("getGallery", e);
    return [];
  }
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || process.env.RENDER_EXTERNAL_URL || "http://localhost:3000").replace(/\/$/, "");
}
