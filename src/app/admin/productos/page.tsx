import { featuredProducts } from "@/modules/products";

export default function AdminProductsPage() {
  return <main className="mx-auto max-w-6xl px-6 py-10"><h1 className="text-4xl font-bold">Administración de productos</h1><p className="mt-3 text-stone-600">TODO: crear CRUD conectado a Prisma, categorías, proveedores, inventario y costeo.</p><div className="mt-8 overflow-hidden rounded-2xl border"><table className="w-full text-left text-sm"><thead className="bg-stone-100"><tr><th className="p-4">Producto</th><th>Tipo</th><th>Proveedor</th><th>Precio</th><th>Margen</th></tr></thead><tbody>{featuredProducts.map((product)=><tr className="border-t" key={product.slug}><td className="p-4 font-medium">{product.name}</td><td>{product.fulfillmentType === "LOCAL_STOCK" ? "Inventario local" : "Bajo pedido"}</td><td>{product.supplierName}</td><td>${product.price.toLocaleString("es-MX")}</td><td>{product.marginPercent}%</td></tr>)}</tbody></table></div></main>;
}
