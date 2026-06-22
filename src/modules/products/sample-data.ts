import type { ProductSummary } from "./types";

export const featuredProducts: ProductSummary[] = [
  {
    slug: "audifonos-bluetooth-pro",
    name: "Audífonos Bluetooth Pro",
    description:
      "Producto importado curado para clientes de Zamora, con validación manual del proveedor antes de compra.",
    category: "Electrónica",
    price: 649,
    marginPercent: 32,
    fulfillmentType: "ON_DEMAND",
    stockAvailable: 0,
    supplierName: "Proveedor Asia Verificado",
  },
  {
    slug: "organizador-cocina-premium",
    name: "Organizador de cocina premium",
    description:
      "Artículo práctico con inventario local limitado para entrega más rápida dentro de la región.",
    category: "Hogar",
    price: 389,
    marginPercent: 28,
    fulfillmentType: "LOCAL_STOCK",
    stockAvailable: 6,
    supplierName: "Importaciones Bajío",
  },
  {
    slug: "mochila-antirrobo-usb",
    name: "Mochila antirrobo USB",
    description:
      "Producto bajo pedido con costeo estimado, margen sugerido y seguimiento operativo desde el panel.",
    category: "Accesorios",
    price: 799,
    marginPercent: 35,
    fulfillmentType: "ON_DEMAND",
    stockAvailable: 0,
    supplierName: "Global Supply MX",
  },
];

export function getProductBySlug(slug: string) {
  return featuredProducts.find((product) => product.slug === slug);
}
