// Cria as tabelas e os serviços iniciais. Pode ser executado várias vezes sem apagar dados.
import { readFileSync } from "node:fs";
import pg from "pg";

try { process.loadEnvFile(".env.local"); } catch {}
const url = process.env.DATABASE_URL;
if (!url) { console.error("Defina DATABASE_URL em .env.local"); process.exit(1); }
const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
const client = new pg.Client({ connectionString: url, ssl: local ? false : { rejectUnauthorized: false } });
await client.connect();
await client.query(readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8"));
const { rows } = await client.query("select count(*)::int n from services");
if (!rows[0].n) await client.query(readFileSync(new URL("../db/seed.sql", import.meta.url), "utf8"));
console.log("Base de dados pronta.");
await client.end();
