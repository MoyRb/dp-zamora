import { notFound } from "next/navigation";
import { getProductBySlug } from "@/modules/products";

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return <main className="mx-auto max-w-4xl px-6 py-12"><p className="text-sm text-emerald-700">{product.category}</p><h1 className="mt-2 text-4xl font-bold">{product.name}</h1><p className="mt-4 text-lg text-stone-700">{product.description}</p><div className="mt-8 grid gap-4 rounded-2xl border p-6 md:grid-cols-2"><p><strong>Precio:</strong> ${product.price.toLocaleString("es-MX")} MXN</p><p><strong>Margen estimado:</strong> {product.marginPercent}%</p><p><strong>Proveedor:</strong> {product.supplierName}</p><p><strong>Disponibilidad:</strong> {product.fulfillmentType === "LOCAL_STOCK" ? `${product.stockAvailable} en inventario local` : "Bajo pedido con aprobación manual"}</p></div><p className="mt-6 text-sm text-stone-500">TODO: registrar solicitud/pedido y enlazar tracking operativo sin pagos reales.</p></main>;
}
