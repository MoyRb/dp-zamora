# AGENTS.md

## Contexto del proyecto

Este proyecto es una plataforma de comercio inteligente para vender productos importados bajo demanda en la región de Zamora, Michoacán, México.

No debe tratarse como una tienda genérica de dropshipping. El enfoque correcto es una plataforma regional con curaduría de productos, control de pedidos, cálculo de márgenes, proveedores, inventario local y seguimiento al cliente.

## Objetivo técnico

Construir un MVP ordenado, mantenible y escalable usando una arquitectura de monolito modular.

La prioridad es tener una base funcional antes de agregar automatizaciones complejas.

## Stack preferido

- Next.js con TypeScript
- PostgreSQL
- Prisma ORM
- Tailwind CSS
- API modular
- Panel administrativo
- Catálogo público

## Módulos esperados

- Productos
- Categorías
- Proveedores
- Clientes
- Pedidos
- Pagos
- Inventario
- Costeo
- Tracking
- Notificaciones
- Analítica básica

## Reglas de desarrollo

- Mantener el código simple y legible.
- No crear microservicios en esta etapa.
- Separar lógica de negocio, UI y acceso a datos.
- Usar TypeScript.
- No agregar dependencias innecesarias.
- No implementar pagos reales todavía.
- No automatizar compras con proveedores sin aprobación humana.
- No guardar datos sensibles de tarjetas.
- Todo cambio debe compilar antes de considerarse terminado.

## MVP esperado

El MVP debe permitir:

1. Crear productos desde un panel.
2. Mostrar productos en una tienda pública.
3. Registrar pedidos.
4. Registrar clientes.
5. Calcular precio sugerido y margen.
6. Cambiar estados del pedido.
7. Diferenciar productos bajo pedido e inventario local.
8. Consultar pedidos desde el panel administrativo.
