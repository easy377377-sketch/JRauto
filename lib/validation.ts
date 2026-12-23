import { z } from "zod";
import { DISTRICTS, TIME_SLOTS } from "./content";

const text = (label: string, min: number, max: number) =>
  z.string({ error: `${label}: obrigatório` }).trim().min(min, `${label}: preencha este campo`).max(max, `${label}: texto demasiado longo`);
const phone = z.string().trim().transform((v) => v.replace(/[\s().-]/g, ""))
  .pipe(z.string().regex(/^(\+\d{9,15}|[29]\d{8})$/, "Telemóvel: introduza um número válido"));
const email = z.string().trim().max(120).pipe(z.email("Email: introduza um endereço válido"));
const district = z.enum(DISTRICTS, { error: "Distrito: escolha Lisboa ou Setúbal" });
const consent = z.literal("on", { error: "É necessário aceitar a Política de Privacidade" });

export const todayLisbon = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Lisbon" }).format(new Date());

export const quoteSchema = z.object({
  name: text("Nome", 3, 100), phone, email, district, locality: text("Localidade", 2, 80),
  brand: text("Marca", 1, 40), model: text("Modelo", 1, 60),
  year: z.coerce.number({ error: "Ano: inválido" }).int("Ano: inválido").min(1950, "Ano: inválido").max(new Date().getFullYear() + 1, "Ano: inválido"),
  engine: text("Motorização", 1, 60),
  plate: z.string().trim().max(12, "Matrícula: inválida").default(""),
  services: z.array(z.string().max(100)).min(1, "Escolha pelo menos um serviço").max(20),
  description: text("Descrição", 10, 2000),
  consent,
});

export const bookingSchema = z.object({
  name: text("Nome", 3, 100), phone,
  email: z.union([z.literal(""), email]).default(""),
  district, locality: text("Localidade", 2, 80),
  vehicle: text("Veículo", 3, 120), service: text("Serviço", 2, 100),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data: escolha uma data")
    .refine((d) => !Number.isNaN(Date.parse(d)) && d >= todayLisbon(), "Data: não pode ser no passado")
    .refine((d) => Date.parse(d) < Date.now() + 366 * 864e5, "Data: demasiado distante"),
  time: z.enum(TIME_SLOTS, { error: "Horário: escolha uma opção" }),
  notes: z.string().trim().max(1000).default(""),
  consent,
});

export const contactSchema = z.object({
  name: text("Nome", 2, 100), email,
  phone: z.union([z.literal(""), phone]).default(""),
  message: text("Mensagem", 10, 2000),
  consent,
});
