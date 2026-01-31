// Repositorio usando SQL directo (con pg)
// Importar el cliente de PostgreSQL
const { Pool } = require('pg')

class ProductRepository {
    constructor() {
        // Configurar la conexión a la base de datos
        this.pool = new Pool({
            user: 'postgres',
            host: 'localhost',
            database: 'products_db',
            password: 'postgres',
            port: 5433 // Puerto personalizado
        })
    }


    // TODO REPOSITORIO DEBE TENER AL MENOS LOS SIGUIENTES METODOS
    async findAll() {
        // Ejecutar query SQL para obtener todos los productos
        const result = await this.pool.query('SELECT * FROM products ORDER BY id')
        return result.rows
    }

    async findById(id) {
        // Buscar un producto por su ID
        const result = await this.pool.query('SELECT * FROM products WHERE id = $1', [id])
        return result.rows[0] // Retorna el primer resultado o undefined
    }

    async findBySku(sku){
        // Buscar un producto por su SKU
        const result = await this.pool.query('SELECT * FROM products WHERE sku = $1', [sku])
        return result.rows[0]
    }

    async create(product) {
        // Insertar un nuevo producto en la base de datos
        // RETURNING * devuelve el producto insertado con su ID generado
        const result = await this.pool.query(
            'INSERT INTO products (description, price, stock, sku) VALUES ($1, $2, $3, $4) RETURNING *',
            [product.description, product.price, product.stock, product.sku]
        )
        return result.rows[0]
    }

    async update(id, product) {
        // Actualizar un producto existente
        // Solo actualiza los campos que vienen en el objeto product
        const result = await this.pool.query(
            'UPDATE products SET description = $1, price = $2, stock = $3, sku = $4 WHERE id = $5 RETURNING *',
            [product.description, product.price, product.stock, product.sku, id]
        )
        
        // Si no se actualizó nada, retorna null (producto no encontrado)
        return result.rows[0] || null
    }

    async delete(id) {
        // Eliminar un producto y retornarlo
        // RETURNING * devuelve el producto eliminado
        const result = await this.pool.query(
            'DELETE FROM products WHERE id = $1 RETURNING *',
            [id]
        )

        // Si no se eliminó nada, retorna null (producto no encontrado)
        return result.rows[0] || null
    }

}

module.exports = new ProductRepository()
