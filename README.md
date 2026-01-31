# Sistema de Facturación con Express y PostgreSQL

> 🎓 **Proyecto educativo para estudiantes de PUCETEC**  
> Este es un proyecto práctico donde los estudiantes aprenderán a desarrollar aplicaciones backend utilizando Node.js, Express y arquitectura en capas, implementando mejores prácticas de desarrollo de software, separación de responsabilidades, y gestión de bases de datos con Docker y Sequelize.

## 📋 Tabla de Contenidos
- [Requisitos Previos](#requisitos-previos)
- [Instalación y Configuración](#instalación-y-configuración)
- [Arquitectura por Capas](#arquitectura-por-capas)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Uso de la Aplicación](#uso-de-la-aplicación)
- [Base de Datos](#base-de-datos)

---

## 🔧 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

### 1. Node.js (versión 18 o superior)
```bash
node -v  # Debe mostrar v18.x.x o superior
```

**¿No tienes Node.js?** Descárgalo desde [nodejs.org](https://nodejs.org/)

### 2. Docker y Docker Compose
```bash
# Verificar Docker
docker -v
# Resultado esperado: Docker version 24.x.x o superior

# Verificar Docker Compose
docker-compose -v
# Resultado esperado: Docker Compose version v2.x.x o superior
```

**¿No tienes Docker?** Descárgalo desde [docker.com](https://www.docker.com/get-started)

### 3. Git (opcional, para clonar el repositorio)
```bash
git --version
```

---

## 🚀 Instalación y Configuración

### Paso 1: Clonar o descargar el proyecto
```bash
# Si usas Git
git clone <url-del-repositorio>
cd arquitectura_en_capas_express_sequelize

# O simplemente descarga el ZIP y descomprímelo
```

### Paso 2: Instalar dependencias de Node.js
```bash
npm install
```

Este comando instalará:
- **Express**: Framework web para Node.js
- **pg**: Cliente de PostgreSQL para Node.js
- **Sequelize**: ORM (Object-Relational Mapping) para trabajar con bases de datos

### Paso 3: Iniciar la base de datos PostgreSQL
```bash
docker-compose up -d
```

**¿Qué hace este comando?**
- Descarga la imagen de PostgreSQL 15 (si no la tienes)
- Crea un contenedor con PostgreSQL
- Ejecuta el script [init.sql](init.sql) que crea las tablas y datos iniciales
- Levanta el servicio en segundo plano (`-d` = detached mode)

**Verificar que el contenedor está corriendo:**
```bash
docker ps
# Deberías ver el contenedor 'express_002_postgres' en la lista
```

### Paso 4: Iniciar el servidor Express
```bash
npm start
```

Deberías ver en la consola:
```
Servidor corriendo en http://localhost:4000
Conectado a PostgreSQL correctamente
```

### Paso 5: Verificar que todo funciona
Abre tu navegador o usa curl:
```bash
curl http://localhost:4000/api/products
```

Si ves un JSON con productos, ¡todo está funcionando! 🎉

---

## 🏗️ Arquitectura por Capas

Este proyecto implementa una **arquitectura en capas** (Layered Architecture), un patrón de diseño que separa las responsabilidades en diferentes capas, facilitando el mantenimiento y la escalabilidad del código.

### ¿Qué es la Arquitectura por Capas?

Es un patrón que organiza el código en capas horizontales, donde cada capa tiene una responsabilidad específica y solo se comunica con las capas adyacentes.

### Las 3 Capas de Este Proyecto

```
┌─────────────────────────────────────────┐
│         CAPA DE PRESENTACIÓN            │
│         (Routes/Controllers)            │
│  • Recibe peticiones HTTP               │
│  • Valida datos de entrada              │
│  • Envía respuestas al cliente          │
└─────────────────┬───────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────┐
│         CAPA DE NEGOCIO                 │
│         (Services)                      │
│  • Lógica de negocio                    │
│  • Validaciones complejas               │
│  • Orquestación de operaciones          │
│  • Manejo de excepciones                │
└─────────────────┬───────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────┐
│         CAPA DE DATOS                   │
│         (Repositories)                  │
│  • Acceso a la base de datos            │
│  • Operaciones CRUD básicas             │
│  • Independiente de la lógica           │
└─────────────────────────────────────────┘
```

### 1️⃣ Capa de Presentación (Routes/Controllers)

**Ubicación:** Carpeta `routes/`

**Responsabilidades:**
- Recibir peticiones HTTP del cliente
- Validar parámetros de la URL y el body
- Llamar a los servicios correspondientes
- Formatear y enviar respuestas HTTP

**Ejemplo:** [routes/productRoutes.js](routes/productRoutes.js)
```javascript
router.get('/', async (req, res) => {
  try {
    const products = await productService.getAllProducts()
    res.json(products)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})
```

**Reglas:**
- ❌ NO debe contener lógica de negocio
- ❌ NO debe acceder directamente a la base de datos
- ✅ SÍ puede validar datos de entrada básicos
- ✅ SÍ debe manejar códigos de estado HTTP

### 2️⃣ Capa de Negocio (Services)

**Ubicación:** Carpeta `services/`

**Responsabilidades:**
- Implementar la lógica de negocio
- Realizar validaciones complejas
- Orquestar operaciones entre múltiples repositorios
- Lanzar excepciones cuando algo falla

**Ejemplo:** [services/productService.js](services/productService.js)
```javascript
async createProduct(productData) {
  // Validación de negocio
  if (productData.price <= 0) {
    throw new Error('El precio debe ser mayor a 0')
  }
  
  // Llamada al repositorio
  return await productRepository.create(productData)
}
```

**Reglas:**
- ✅ SÍ debe contener toda la lógica de negocio
- ✅ SÍ puede usar múltiples repositorios
- ❌ NO debe saber sobre HTTP (no usar req, res)
- ❌ NO debe conocer detalles de la base de datos (SQL, queries)

### 3️⃣ Capa de Datos (Repositories)

**Ubicación:** Carpeta `repositories/`

**Responsabilidades:**
- Acceso directo a la base de datos
- Operaciones CRUD básicas (Create, Read, Update, Delete)
- Abstracción de la persistencia de datos

**Ejemplo:** [repositories/productRepository.js](repositories/productRepository.js)
```javascript
async findAll() {
  const result = await this.pool.query('SELECT * FROM products')
  return result.rows
}
```

**Reglas:**
- ✅ SÍ debe manejar todas las queries SQL o llamadas al ORM
- ✅ SÍ debe retornar datos en formato simple (objetos, arrays)
- ❌ NO debe contener lógica de negocio
- ❌ NO debe validar reglas de negocio

### Flujo de una Petición

```
1. Cliente → GET /api/products
2. Route (productRoutes.js) recibe la petición
3. Route llama a → productService.getAllProducts()
4. Service llama a → productRepository.findAll()
5. Repository ejecuta → SELECT * FROM products
6. Base de Datos retorna los datos
7. Repository → retorna array de productos
8. Service → retorna array (puede agregar lógica)
9. Route → envía JSON al cliente con res.json()
```

### Beneficios de Esta Arquitectura

✅ **Separación de Responsabilidades**: Cada capa tiene un propósito claro  
✅ **Mantenibilidad**: Es fácil encontrar y modificar código  
✅ **Testabilidad**: Cada capa puede testearse independientemente  
✅ **Reutilización**: Los servicios pueden ser usados por diferentes routes  
✅ **Escalabilidad**: Puedes cambiar una capa sin afectar las demás  

### Ejemplo Práctico: ¿Dónde va cada código?

**❓ Validar que un email tiene formato correcto**
→ Service (lógica de negocio)

**❓ Obtener todos los usuarios de la base de datos**
→ Repository (acceso a datos)

**❓ Manejar un error 404 cuando no se encuentra un producto**
→ Route (manejo de respuestas HTTP)

**❓ Calcular el total de una factura sumando sus items**
→ Service (lógica de negocio)

**❓ Ejecutar un JOIN entre tablas**
→ Repository (acceso a datos)

---

## 📁 Estructura del Proyecto

```
arquitectura_en_capas_express_sequelize/
├── models/                    # Modelos de Sequelize (ORM)
│   ├── User.js               # Modelo de usuarios
│   ├── Product.js            # Modelo de productos
│   ├── Invoice.js            # Modelo de facturas
│   ├── InvoiceItem.js        # Modelo de items de factura
│   ├── associations.js       # Relaciones entre modelos
│   └── index.js              # Exporta todos los modelos
├── repositories/              # Capa de acceso a datos
│   ├── productRepository.js        # SQL directo con pg
│   ├── productRepositoryORM.js     # Con Sequelize
│   ├── userRepository.js
│   ├── invoiceRepository.js
│   └── invoiceItemRepository.js
├── services/                  # Capa de lógica de negocio
│   ├── productService.js
│   ├── userService.js
│   ├── invoiceService.js
│   └── invoiceItemService.js
├── routes/                    # Capa de presentación (controladores)
│   ├── productRoutes.js
│   ├── userRoutes.js
│   ├── invoiceRoutes.js
│   └── invoiceItemRoutes.js
├── database.js                # Configuración de conexión a PostgreSQL
├── server.js                  # Punto de entrada de la aplicación
├── docker-compose.yml         # Configuración de Docker
├── init.sql                   # Script de inicialización de BD
├── test-repositories.js       # Script para probar repositorios
├── test-relations.js          # Script para probar relaciones
├── package.json               # Dependencias del proyecto
└── README.md                  # Este archivo
```

---

## 🗃️ Base de Datos

### Información de Conexión

- **Host**: localhost
- **Puerto**: 5433 (puerto personalizado para evitar conflictos)
- **Usuario**: postgres
- **Contraseña**: postgres
- **Base de datos**: products_db

> **Nota:** Se usa el puerto `5433` en lugar del `5432` por defecto para evitar conflictos con otras instalaciones de PostgreSQL que puedas tener en tu máquina.

### Comandos Útiles de Docker

**Iniciar la base de datos:**
```bash
docker-compose up -d
```

**Detener la base de datos:**
```bash
docker-compose down
```

**Ver logs del contenedor:**
```bash
docker logs express_002_postgres
```

**Reiniciar el contenedor:**
```bash
docker-compose restart
```

**Eliminar el contenedor y los datos (¡cuidado!):**
```bash
docker-compose down -v
```

### Conectarse a la Base de Datos

**Desde la terminal (usando docker exec):**
```bash
docker exec -it express_002_postgres psql -U postgres -d products_db
```

**Comandos útiles de PostgreSQL:**
```sql
-- Ver todas las tablas
\dt

-- Ver estructura de una tabla
\d products

-- Ver todos los productos
SELECT * FROM products;

-- Ver todas las facturas con sus usuarios
SELECT i.*, u.name as user_name 
FROM invoices i 
JOIN users u ON i.user_id = u.id;

-- Salir de psql
\q
```

### Estructura de Tablas

El proyecto incluye un sistema completo de facturación:

1. **users** - Usuarios del sistema
2. **products** - Productos disponibles
3. **invoices** - Facturas de compra
4. **invoice_items** - Items de factura (relación entre invoices y products)

### Relaciones entre Tablas

```
users (1) ──── (N) invoices (1) ──── (N) invoice_items (N) ──── (1) products
```

- Un **usuario** puede tener muchas **facturas** (1:N)
- Una **factura** tiene muchos **items** (1:N)
- Un **producto** puede estar en muchos **items** (1:N)
- **Facturas** y **Productos** tienen relación N:M a través de **invoice_items**

**Probar las relaciones:**
```bash
npm run test:relations
```

---

## 🧪 Uso de la Aplicación

### Iniciar el Servidor

```bash
npm start
```

El servidor se ejecutará en: `http://localhost:4000`

### Endpoints Disponibles

#### 📦 Productos (`/api/products`)

**Obtener todos los productos:**
```bash
curl http://localhost:4000/api/products
```

**Obtener un producto por ID:**
```bash
curl http://localhost:4000/api/products/1
```

**Crear un nuevo producto:**
```bash
curl -X POST http://localhost:4000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Monitor LG 27 pulgadas",
    "price": 299.99,
    "stock": 15,
    "sku": "MON-LG-005"
  }'
```

**Actualizar un producto:**
```bash
curl -X PUT http://localhost:4000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Laptop Dell actualizada",
    "price": 1299.99,
    "stock": 8
  }'
```

**Eliminar un producto:**
```bash
curl -X DELETE http://localhost:4000/api/products/1
```

#### 👤 Usuarios (`/api/users`)

**Obtener todos los usuarios:**
```bash
curl http://localhost:4000/api/users
```

**Crear un nuevo usuario:**
```bash
curl -X POST http://localhost:4000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "María García",
    "email": "maria@example.com"
  }'
```

#### 🧾 Facturas (`/api/invoices`)

**Obtener todas las facturas:**
```bash
curl http://localhost:4000/api/invoices
```

**Obtener facturas de un usuario específico:**
```bash
curl http://localhost:4000/api/invoices/user/1
```

**Crear una nueva factura:**
```bash
curl -X POST http://localhost:4000/api/invoices \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 1,
    "invoice_date": "2026-01-31",
    "total_amount": 1500.00
  }'
```

#### 📋 Items de Factura (`/api/invoice-items`)

**Obtener items de una factura:**
```bash
curl http://localhost:4000/api/invoice-items/invoice/1
```

---

## 🔄 Dos Formas de Acceder a la Base de Datos

Este proyecto demuestra **dos enfoques** para trabajar con PostgreSQL:

### 1️⃣ SQL Directo con `pg` ([productRepository.js](repositories/productRepository.js))

**Características:**
- Usa la librería `pg` directamente
- Escribes queries SQL manualmente
- Mayor control sobre las queries
- **Ideal para aprender SQL**

**Ejemplo:**
```javascript
async findAll() {
  const result = await this.pool.query('SELECT * FROM products')
  return result.rows
}

async findById(id) {
  const result = await this.pool.query(
    'SELECT * FROM products WHERE id = $1',
    [id]
  )
  return result.rows[0]
}
```

**Ventajas:**
- ✅ Control total sobre las queries
- ✅ Perfecto para aprender SQL
- ✅ Optimización manual de queries
- ✅ Flexibilidad completa

**Desventajas:**
- ❌ Más código para operaciones simples
- ❌ Propenso a errores de sintaxis SQL
- ❌ Sin validación de tipos automática

### 2️⃣ ORM con Sequelize ([productRepositoryORM.js](repositories/productRepositoryORM.js))

**Características:**
- Usa Sequelize como ORM (Object-Relational Mapping)
- No necesitas escribir SQL
- Trabaja con objetos JavaScript
- **Ideal para desarrollo rápido**

**Ejemplo:**
```javascript
async findAll() {
  return await Product.findAll()
}

async findById(id) {
  return await Product.findByPk(id)
}
```

**Ventajas:**
- ✅ Código más limpio y conciso
- ✅ Menos propenso a errores
- ✅ Migraciones y validaciones incluidas
- ✅ Relaciones más fáciles de manejar

**Desventajas:**
- ❌ Curva de aprendizaje del ORM
- ❌ Menos control sobre queries complejas
- ❌ Puede generar queries no optimizadas

### Cómo Cambiar entre SQL Directo y ORM

En el archivo [services/productService.js](services/productService.js), cambia la línea de importación:

**Para usar SQL directo:**
```javascript
const productRepository = require('../repositories/productRepository')
```

**Para usar ORM (Sequelize):**
```javascript
const productRepository = require('../repositories/productRepositoryORM')
```

> **Importante:** Ambos repositorios tienen exactamente la misma firma de métodos (mismos nombres de funciones y parámetros), por lo que puedes cambiar entre ellos sin modificar nada más en el código. Esto demuestra el principio de **abstracción** en arquitectura de software.

### Comparación Lado a Lado

| Operación | SQL Directo | Sequelize ORM |
|-----------|-------------|---------------|
| Obtener todos | `pool.query('SELECT * FROM products')` | `Product.findAll()` |
| Por ID | `pool.query('SELECT * FROM products WHERE id = $1', [id])` | `Product.findByPk(id)` |
| Crear | `pool.query('INSERT INTO products...')` | `Product.create(data)` |
| Actualizar | `pool.query('UPDATE products SET...')` | `product.update(data)` |
| Eliminar | `pool.query('DELETE FROM products...')` | `product.destroy()` |

### Probar Ambos Repositorios

Ejecuta el script de prueba que compara ambos enfoques:

```bash
npm test
# o también: node test-repositories.js
```

Este script:
- Prueba todas las operaciones CRUD en ambos repositorios
- Compara los resultados
- Muestra diferencias de implementación

### ¿Cuál Usar?

**Para estudiantes:**
1. **Empezar con SQL directo** para:
   - Aprender SQL correctamente
   - Entender cómo funcionan las bases de datos
   - Tener control total sobre las queries

2. **Luego explorar el ORM** para:
   - Desarrollo más rápido
   - Proyectos más grandes
   - Trabajar en equipo

**Para proyectos reales:**
- Proyectos pequeños/simples → SQL directo puede ser suficiente
- Proyectos grandes/complejos → ORM facilita el mantenimiento

---

## 🧪 Scripts de Prueba

### Probar Repositorios
```bash
npm test
```
Compara las dos implementaciones de repositorios (SQL vs ORM)

### Probar Relaciones
```bash
npm run test:relations
```
Prueba las relaciones entre usuarios, facturas y productos

---

## 🐛 Solución de Problemas

### El contenedor de Docker no inicia

**Verificar si el puerto está en uso:**
```bash
lsof -i :5433
```

**Solución:** Cambiar el puerto en [docker-compose.yml](docker-compose.yml)

### Error: "Cannot connect to database"

**Verificar que el contenedor está corriendo:**
```bash
docker ps
```

**Verificar logs:**
```bash
docker logs express_002_postgres
```

**Solución:** Asegúrate de que el contenedor está iniciado con `docker-compose up -d`

### Error: "EADDRINUSE" al iniciar el servidor

**Causa:** El puerto 4000 ya está en uso

**Solución:** Cambiar el puerto en [server.js](server.js) o detener el proceso que lo está usando:
```bash
lsof -i :4000
kill -9 <PID>
```

### Los cambios en [init.sql](init.sql) no se aplican

**Causa:** El volumen de Docker mantiene los datos anteriores

**Solución:** Eliminar el volumen y recrear el contenedor:
```bash
docker-compose down -v
docker-compose up -d
```

---

## 📚 Recursos para Aprender Más

- **Express.js**: https://expressjs.com/
- **PostgreSQL**: https://www.postgresql.org/docs/
- **Sequelize**: https://sequelize.org/docs/v6/
- **Docker**: https://docs.docker.com/

---

## 👨‍💻 Para los Estudiantes

### Ejercicios Recomendados

1. **Implementa validaciones adicionales en los servicios**
   - Email único para usuarios
   - Stock mínimo para productos
   - Total de factura calculado automáticamente

2. **Agrega nuevos endpoints**
   - Buscar productos por nombre
   - Obtener facturas por rango de fechas
   - Calcular el total vendido por producto

3. **Mejora el manejo de errores**
   - Crea clases de error personalizadas
   - Implementa un middleware de manejo de errores global
   - Agrega logging de errores

4. **Implementa autenticación**
   - Agrega JWT para autenticar usuarios
   - Protege los endpoints sensibles
   - Crea roles (admin, usuario)

### Objetivos de Aprendizaje

Al completar este proyecto, deberías ser capaz de:
- ✅ Entender y aplicar arquitectura en capas
- ✅ Crear APIs RESTful con Express
- ✅ Trabajar con PostgreSQL usando SQL y ORM
- ✅ Gestionar contenedores con Docker
- ✅ Implementar relaciones entre tablas
- ✅ Aplicar principios SOLID y separación de responsabilidades

---

## 📝 Notas Importantes