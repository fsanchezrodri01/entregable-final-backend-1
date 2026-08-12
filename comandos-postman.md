# Comandos y JSON para Postman

## 1) Crear un producto

### Método: POST

URL:

```http
http://localhost:8080/api/products
```

Body JSON:

```json
{
  "title": "Vaso de vidrio",
  "description": "Lorem Ipsum...",
  "category": "hogar",
  "price": 5000,
  "code": "hJ2983h92",
  "stock": 15,
  "status": true,
  "thumbnails": ["https://example.com/vaso.jpg"]
}
```

## 2) Listar productos con paginación, filtro y orden

### Método: GET

URL:

```http
http://localhost:8080/api/products?limit=10&page=1&query=hogar&sort=asc
```

## 3) Obtener un producto por ID

### Método: GET

URL:

```http
http://localhost:8080/api/products/:pid
```

Ejemplo:

```http
http://localhost:8080/api/products/64e2f0d0f8d18a3d5f78dd2e
```

## 4) Actualizar un producto

### Método: PUT

URL:

```http
http://localhost:8080/api/products/:pid
```

Body JSON:

```json
{
  "title": "Vaso de vidrio premium",
  "price": 5600,
  "stock": 12
}
```

## 5) Eliminar un producto

### Método: DELETE

URL:

```http
http://localhost:8080/api/products/:pid
```

## 6) Crear carrito

### Método: POST

URL:

```http
http://localhost:8080/api/carts
```

Body JSON:

```json
{}
```

## 7) Traer carrito con productos populate

### Método: GET

URL:

```http
http://localhost:8080/api/carts/:cid
```

## 8) Agregar producto al carrito

### Método: POST

URL:

```http
http://localhost:8080/api/carts/:cid/products/:pid
```

Si el producto ya existe, se incrementa la cantidad.

## 9) Actualizar todos los productos del carrito

### Método: PUT

URL:

```http
http://localhost:8080/api/carts/:cid
```

Body JSON:

```json
{
  "products": [
    { "product": "64e2f0d0f8d18a3d5f78dd2e", "quantity": 2 },
    { "product": "64e2f0d0f8d18a3d5f78dd2f", "quantity": 1 }
  ]
}
```

## 10) Actualizar solo cantidad de un producto en el carrito

### Método: PUT

URL:

```http
http://localhost:8080/api/carts/:cid/products/:pid
```

Body JSON:

```json
{
  "quantity": 5
}
```

## 11) Eliminar producto específico del carrito

### Método: DELETE

URL:

```http
http://localhost:8080/api/carts/:cid/products/:pid
```

## 12) Vaciar carrito completo

### Método: DELETE

URL:

```http
http://localhost:8080/api/carts/:cid
```

## 13) Ver listado de productos en la vista web

```http
http://localhost:8080/products
```

## 14) Ver detalle de producto

```http
http://localhost:8080/products/:pid
```

## 15) Ver carrito por ID

```http
http://localhost:8080/carts/:cid
```

## 16) Confirmación de funcionamiento

Ejemplo de respuesta esperada de GET /api/products:

```json
{
  "status": "success",
  "payload": [],
  "totalPages": 0,
  "prevPage": null,
  "nextPage": null,
  "page": 1,
  "hasPrevPage": false,
  "hasNextPage": false,
  "prevLink": null,
  "nextLink": null
}
```
