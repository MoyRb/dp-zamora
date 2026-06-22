const orderStatuses = ["Pedido recibido", "Pago pendiente", "Compra pendiente con proveedor", "En tránsito internacional", "Recibido en almacén local", "Entregado"];

export default function AdminOrdersPage() {
  return <main className="mx-auto max-w-6xl px-6 py-10"><h1 className="text-4xl font-bold">Administración de pedidos</h1><p className="mt-3 text-stone-600">TODO: registrar clientes, partidas del pedido, cambios de estado y tracking manual.</p><section className="mt-8 rounded-2xl border p-6"><h2 className="text-xl font-semibold">Flujo operativo inicial</h2><ol className="mt-4 grid gap-3 md:grid-cols-2">{orderStatuses.map((status)=><li className="rounded-xl bg-stone-100 p-4" key={status}>{status}</li>)}</ol></section></main>;
}
