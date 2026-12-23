import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const password = await rl.question("Nova palavra-passe do administrador (mínimo 12 caracteres): ");
rl.close();
if (password.length < 12) { console.error("Demasiado curta."); process.exit(1); }
console.log("\nADMIN_PASSWORD_HASH_B64=" + Buffer.from(await bcrypt.hash(password, 12)).toString("base64"));
console.log("SESSION_SECRET=" + randomBytes(32).toString("hex"));
