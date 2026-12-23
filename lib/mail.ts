import "server-only";
import nodemailer from "nodemailer";

export async function notify(subject: string, rows: [string, string][], replyTo?: string, photos: Buffer[] = []) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NOTIFY_EMAIL } = process.env;
  if (!SMTP_HOST || !NOTIFY_EMAIL) {
    console.warn("Email não configurado: notificação não enviada.");
    return false;
  }
  const port = Number(SMTP_PORT || 465);
  try {
    const t = nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      connectionTimeout: 6000, greetingTimeout: 6000, socketTimeout: 10000,
    });
    await t.sendMail({
      from: { name: "Website JRauto", address: SMTP_USER || NOTIFY_EMAIL },
      to: NOTIFY_EMAIL,
      replyTo,
      subject,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      attachments: photos.map((content, i) => ({ filename: `foto-${i + 1}.webp`, content })),
    });
    return true;
  } catch (e) {
    console.error("Falha no envio de email", e);
    return false;
  }
}
