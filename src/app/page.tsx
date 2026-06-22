import Link from "next/link";
import { featuredProducts } from "@/modules/products";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-950">
      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16">
        <nav className="flex items-center justify-between">
          <span className="text-xl font-bold">DP Zamora</span>
          <div className="flex gap-4 text-sm font-medium">
            <Link href="/catalogo">Catálogo</Link>
            <Link href="/admin/login">Admin</Link>
          </div>
        </nav>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Comercio inteligente regional</p>
            <h1 className="text-5xl font-bold tracking-tight">Productos importados bajo demanda para Zamora, con operación controlada.</h1>
            <p className="text-lg leading-8 text-stone-700">Catálogo curado, proveedores revisados manualmente, inventario local, costeo y tracking para vender sin improvisar.</p>
            <div className="flex flex-wrap gap-3">
              <Link className="rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white" href="/catalogo">Ver catálogo</Link>
              <Link className="rounded-full border border-stone-300 px-6 py-3 font-semibold" href="/admin/dashboard">Ir al panel</Link>
            </div>
          </div>
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">Operación MVP</h2>
            <ul className="space-y-3 text-stone-700">
              <li>• Productos bajo pedido e inventario local.</li>
              <li>• Precio sugerido con margen esperado.</li>
              <li>• Estados de pedido y tracking manual.</li>
              <li>• Sin pagos reales ni compras automatizadas todavía.</li>
            </ul>
          </div>
        </div>
        <section className="grid gap-4 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <Link className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-1" href={`/catalogo/producto/${product.slug}`} key={product.slug}>
              <p className="text-sm text-emerald-700">{product.category}</p>
              <h3 className="mt-2 text-xl font-semibold">{product.name}</h3>
              <p className="mt-3 text-sm text-stone-600">{product.description}</p>
              <p className="mt-4 font-bold">${product.price.toLocaleString("es-MX")} MXN</p>
            </Link>
          ))}
        </section>
      </section>
    </main>
  );
}
