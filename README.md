# Entrega Final - Ecommerce Backend

Proyecto orientado a cumplir la consigna: Repository pattern, DAO, DTO, middleware de autorización, recuperación de contraseña con mail y expiración, modelo Ticket y lógica de compra.

## Instalación

1. Copiar los archivos en la estructura indicada.
2. Ejecutar `npm install`.
3. Crear un archivo `.env` basado en `.env.example`.
4. Ejecutar `npm run dev`.

## Rutas importantes

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/current
- POST /api/auth/forgot
- POST /api/auth/reset
- GET /api/products
- POST /api/products (admin)
- POST /api/carts/:cartId/products (user)
- POST /api/carts/:cartId/checkout (user)

## Notas

- Usar Ethereal para pruebas de email o configurar SMTP real.
- No subir `node_modules` ni `.env` reales a GitHub. Subir `.env.example`.
