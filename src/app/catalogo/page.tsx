import Link from "next/link";
import { featuredProducts } from "@/modules/products";

export default function CatalogPage() {
  return <main className="mx-auto max-w-6xl px-6 py-12"><h1 className="text-4xl font-bold">Catálogo curado</h1><p className="mt-3 text-stone-600">Productos seleccionados para venta regional. TODO: conectar filtros y datos reales desde Prisma.</p><div className="mt-8 grid gap-5 md:grid-cols-3">{featuredProducts.map((product)=><Link className="rounded-2xl border p-5" href={`/catalogo/producto/${product.slug}`} key={product.slug}><span className="text-sm text-emerald-700">{product.fulfillmentType === "LOCAL_STOCK" ? "Inventario local" : "Bajo pedido"}</span><h2 className="mt-2 text-xl font-semibold">{product.name}</h2><p className="mt-2 text-sm text-stone-600">{product.description}</p><p className="mt-4 font-bold">${product.price.toLocaleString("es-MX")} MXN</p></Link>)}</div></main>;
}
