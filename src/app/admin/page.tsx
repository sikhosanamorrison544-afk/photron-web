import { AdminCatalogPanel } from "@/components/AdminCatalogPanel";
import { readCatalog } from "@/lib/catalog/store";

export default async function AdminPage() {
  const initialCatalog = await readCatalog();

  return (
    <div className="min-h-[70vh] bg-slate-100 py-10 px-4">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-[#0c2744]">
          Product catalogue admin
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Edit prices, notes, and categories. Saving writes{" "}
          <code className="rounded bg-slate-200 px-1">data/catalog.json</code> on
          the server. Set{" "}
          <code className="rounded bg-slate-200 px-1">ADMIN_PASSWORD</code> on
          Render (or locally in{" "}
          <code className="rounded bg-slate-200 px-1">.env.local</code>) before
          using Save.
        </p>
        <div className="mt-8">
          <AdminCatalogPanel initialCatalog={initialCatalog} />
        </div>
      </div>
    </div>
  );
}
