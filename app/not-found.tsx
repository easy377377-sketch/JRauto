import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap flex min-h-screen flex-col items-center justify-center gap-6 text-center">
      <h1 className="h2">Página não encontrada</h1>
      <Link href="/" className="btn btn-red">Voltar ao início</Link>
    </main>
  );
}
