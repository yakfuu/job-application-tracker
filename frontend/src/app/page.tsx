import { Suspense } from "react";
import { ApiStatus } from "@/components/api-status";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold">Job Application Tracker</h1>
      <p>Suivez vos candidatures de stages et d&apos;emplois.</p>
      <section className="rounded-lg border p-4">
        <h2 className="mb-2 font-medium">État de l&apos;environnement</h2>
        {/* La page s'affiche tout de suite ; l'état arrive dès que l'API répond. */}
        <Suspense fallback={<p>Vérification…</p>}>
          <ApiStatus />
        </Suspense>
      </section>
    </main>
  );
}
