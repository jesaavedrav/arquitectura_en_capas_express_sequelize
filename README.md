# Arquitectura por capas

> 📚 **[Ver ÍNDICE completo de documentación](INDICE.md)** | **[Guía completa del proyecto](RESUMEN.md)**

## controladores
- capa que va directamente contra el cliente (cliente no necesariamente es humano)

## servicios
- la lógica del negocio
- realizar validaciones
- orquestar operaciones
- lanzar excepciones de negocio

## repositories
- acceso a los datos
- operaciones CRUD basicas
- DEBE ser independiente de la lógica del negocio

En esta arquitectura, cada capa tiene una responsabilidad

# trabajando con node:
> controladores -> routes
> services -> services
> repositories -> repositories

# PARA LA SIGUIENTE CLASE (MARTES) ten instalado docker
## Como se si tengo instalado docker
```bash
docker -v
Docker version 28.1.1, build 4eba377
```

## Asegurate tambien de tener docker-compose
```bash
docker-compose -v
Docker Compose version v2.35.1-desktop.1
```

# Base de datos con Docker

## Iniciar PostgreSQL
```bash
docker-compose up -d
```

## Detener PostgreSQL
```bash
docker-compose down
```

## Conexión a la base de datos
- **Host**: localhost
- **Puerto**: 5433 (puerto personalizado para evitar conflictos)
- **Usuario**: postgres
- **Contraseña**: postgres
- **Base de datos**: products_db

**Nota:** Se usa el puerto `5433` en lugar del `5432` por defecto para evitar conflictos con otras instalaciones de PostgreSQL que puedas tener en tu máquina.

## Conectarse a la base de datos desde terminal
```bash
docker exec -it express_002_postgres psql -U postgres -d products_db
```

## Ver los datos iniciales
```sql
SELECT * FROM products;
```

# Ejecutar la aplicación

## 1. Instalar dependencias
```bash
npm install
```

## 2. Iniciar PostgreSQL
```bash
docker-compose up -d
```

## 3. Iniciar el servidor
```bash
npm start
# o también: node server.js
```

## 4. Probar los endpoints

### Obtener todos los productos
```bash
curl http://localhost:4000/api/products
```

### Obtener un producto por ID
```bash
curl http://localhost:4000/api/products/1
```

### Crear un nuevo producto
```bash
curl -X POST http://localhost:4000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Monitor LG",
    "price": 299.99,
    "stock": 15,
    "sku": "MON-LG-005"
  }'
```

### Más Endpoints Disponibles

La API ahora incluye endpoints completos para:
- **Users** (`/api/users`) - CRUD completo
- **Invoices** (`/api/invoices`) - CRUD completo + búsqueda por usuario
- **Invoice Items** (`/api/invoice-items`) - CRUD completo + búsqueda por factura

**Ver documentación completa:** [API.md](API.md)

## Notas importantes
- La aplicación ahora usa PostgreSQL en lugar de un arreglo en memoria
- Todos los métodos del repositorio son ahora `async/await`
- Los datos persisten aunque reinicies el servidor

# Dos formas de acceder a la base de datos

Este proyecto incluye **dos repositorios diferentes** que demuestran dos formas de trabajar con PostgreSQL:

## 1. SQL Directo (`productRepository.js`)
- Usa la librería `pg` directamente
- Escribes queries SQL manualmente
- Mayor control sobre las queries
- Útil para aprender SQL

```javascript
// Ejemplo de query directa
const result = await this.pool.query('SELECT * FROM products WHERE id = $1', [id])
```

## 2. ORM - Sequelize (`productRepositoryORM.js`)
- Usa Sequelize como ORM (Object-Relational Mapping)
- No necesitas escribir SQL
- Trabaja con objetos JavaScript
- Más fácil y rápido para operaciones comunes

```javascript
// Ejemplo con ORM
const product = await Product.findByPk(id)
```

## Cómo cambiar entre SQL directo y ORM

En el archivo `services/productService.js`, cambia la línea de importación:

### Para usar SQL directo:
```javascript
const productRepository = require('../repositories/productRepository')
```

### Para usar ORM (Sequelize):
```javascript
const productRepository = require('../repositories/productRepositoryORM')
```

**Importante:** Ambos repositorios tienen exactamente la misma firma de métodos, por lo que puedes cambiar entre ellos sin modificar nada más en el código.

## ¿Cuál usar?
- **SQL directo**: Mejor para aprender SQL y tener control total
- **ORM**: Mejor para desarrollo rápido y código más limpio

Como estudiantes, es recomendable **empezar con SQL directo** para entender cómo funciona la base de datos, y luego explorar el ORM.

## Probar ambos repositorios

Puedes ejecutar un script de prueba que compara ambos repositorios:

```bash
npm test
# o también: node test-repositories.js
```

Este script probará todas las operaciones (findAll, findById, create, update, delete) en ambos repositorios y mostrará los resultados.

## Más información

Consulta el archivo `COMPARACION.md` para ver ejemplos de código lado a lado y entender mejor las diferencias entre SQL directo y ORM.

# Nuevas Tablas y Relaciones

Este proyecto incluye un sistema completo de facturación con las siguientes tablas:

## Estructura de Tablas

1. **users** - Usuarios del sistema
2. **products** - Productos disponibles
3. **invoices** - Facturas de compra
4. **invoice_items** - Tabla débil entre invoices y products (items de factura)

## Relaciones

```
users (1) ──── (N) invoices (1) ──── (N) invoice_items (N) ──── (1) products
```

- Un **usuario** tiene muchas **facturas** (1:N)
- Una **factura** tiene muchos **items** (1:N)
- Un **producto** puede estar en muchos **items** (1:N)
- **Facturas** y **Productos** tienen relación N:M a través de **invoice_items**

## Documentación de Relaciones

Consulta estos archivos para más información:

- **`RELACIONES.md`** - Explicación detallada de todas las relaciones con ejemplos
- **`test-relations.js`** - Script para probar las relaciones

```bash
# Probar las relaciones
node test-relations.js
```

## Repositorios Disponibles

### Con ORM (Sequelize):
- `repositories/productRepositoryORM.js`
- `repositories/userRepository.js`
- `repositories/invoiceRepository.js`
- `repositories/invoiceItemRepository.js`

### Con SQL Directo:
- `repositories/productRepository.js`

## Modelos de Sequelize

Los modelos están en la carpeta `models/`:
- `User.js`
- `Invoice.js`
- `Product.js`
- `InvoiceItem.js`
- `associations.js` - Define todas las relaciones entre modelos
- `index.js` - Exporta todos los modelos