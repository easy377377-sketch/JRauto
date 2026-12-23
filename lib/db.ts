import "server-only";
import { Pool } from "pg";

const g = globalThis as unknown as { pool?: Pool };

export const hasDb = () => !!process.env.DATABASE_URL;

export function db(): Pool {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL em falta");
  if (!g.pool) {
    const url = process.env.DATABASE_URL;
    const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
    const ca = process.env.DATABASE_CA_CERT?.replace(/\\n/g, "\n");
    g.pool = new Pool({
      connectionString: url,
      max: 3,
      connectionTimeoutMillis: 8000,
      ssl: local ? false : ca ? { ca } : { rejectUnauthorized: false },
    });
  }
  return g.pool;
}
