# Proyecto final Backend - Ecommerce

Este proyecto implementa una API REST para gestionar productos y carritos, con persistencia en MongoDB usando Mongoose, vistas con Express Handlebars y actualización en tiempo real con Socket.IO.

## Requisitos previos

- Node.js 18+
- MongoDB corriendo localmente en `localhost:27017`
- Docker opcional para levantar Mongo con la configuración indicada

## Ejecutar MongoDB con Docker

```bash
docker run -d --name mongodb -p 27017:27017 -v mongo_data:/data/db -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=gi*6TkYF4Mu2Tc mongo
```

## Instalar dependencias

```bash
npm install
```

## Ejecutar la app

Modo normal:

```bash
npm start
```

Modo desarrollo:

```bash
npm run dev
```

## Endpoints principales

### API

- GET /api/products
- GET /api/products/:pid
- POST /api/products
- PUT /api/products/:pid
- DELETE /api/products/:pid

- POST /api/carts
- GET /api/carts/:cid
- POST /api/carts/:cid/products/:pid
- DELETE /api/carts/:cid/products/:pid
- PUT /api/carts/:cid
- PUT /api/carts/:cid/products/:pid
- DELETE /api/carts/:cid

### Vistas

- /products
- /products/:pid
- /carts/:cid

## Datos de ejemplo

Se pueden generar productos iniciales con:

```bash
npm run seed
```

La base utilizada es `ecommerce`.
