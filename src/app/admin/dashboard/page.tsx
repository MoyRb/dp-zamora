import Link from "next/link";

const metrics = ["Productos activos", "Pedidos por revisar", "Inventario local", "Margen promedio"];

export default function AdminDashboardPage() {
  return <main className="mx-auto max-w-6xl px-6 py-10"><h1 className="text-4xl font-bold">Dashboard administrativo</h1><p className="mt-3 text-stone-600">Vista inicial para operar pedidos, catálogo, proveedores y costeo.</p><div className="mt-8 grid gap-4 md:grid-cols-4">{metrics.map((metric, index)=><article className="rounded-2xl border p-5" key={metric}><p className="text-sm text-stone-500">{metric}</p><p className="mt-3 text-3xl font-bold">{index === 0 ? "3" : "--"}</p></article>)}</div><div className="mt-8 flex gap-3"><Link className="rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white" href="/admin/productos">Productos</Link><Link className="rounded-xl border px-5 py-3 font-semibold" href="/admin/pedidos">Pedidos</Link></div></main>;
}
