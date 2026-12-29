import { connection } from "next/server";

async function isHealthy(path: string): Promise<boolean> {
  try {
    const response = await fetch(`${process.env.API_URL}${path}`, {
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

// Server Component : ce code s'exécute sur le serveur Next.js, pas dans le navigateur.
export async function ApiStatus() {
  // Attend une vraie visite : l'état ne doit pas être figé au moment du build.
  await connection();

  const [api, database] = await Promise.all([
    isHealthy("/health"),
    isHealthy("/health/db"),
  ]);

  return (
    <ul>
      <li>API Express : {api ? "✅ connectée" : "❌ injoignable"}</li>
      <li>PostgreSQL : {database ? "✅ connectée" : "❌ injoignable"}</li>
    </ul>
  );
}
