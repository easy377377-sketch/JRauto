import { login } from "../actions";

const ERR: Record<string, string> = {
  dados: "Email ou palavra-passe incorretos.",
  limite: "Demasiadas tentativas. Aguarde 15 minutos.",
  config: "A base de dados não está configurada ou está inacessível.",
};

export default async function Page({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;
  return (
    <main className="wrap flex min-h-screen max-w-sm flex-col justify-center">
      <img src="/img/logo.webp" alt="JRauto" className="mx-auto mb-6 w-52" />
      <h1 className="display mb-6 text-center text-3xl">Área privada</h1>
      <form action={login} className="space-y-4">
        <label className="block"><span className="label">Email</span><input className="field" type="email" name="email" required autoComplete="username" /></label>
        <label className="block"><span className="label">Palavra-passe</span><input className="field" type="password" name="password" required autoComplete="current-password" /></label>
        {erro && <p role="alert" className="border-l-4 border-red bg-red/10 p-3">{ERR[erro] ?? "Erro."}</p>}
        <button className="btn btn-red w-full">Entrar</button>
      </form>
    </main>
  );
}
