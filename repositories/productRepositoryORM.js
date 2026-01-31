// Repositorio usando ORM (Sequelize)
const Product = require('../models/Product')

class ProductRepositoryORM {
    // No necesitamos constructor porque Sequelize maneja la conexión

    // TODO REPOSITORIO DEBE TENER AL MENOS LOS SIGUIENTES METODOS
    async findAll() {
        // Sequelize: buscar todos los productos
        const products = await Product.findAll({
            order: [['id', 'ASC']] // Ordenar por ID ascendente
        })
        
        // Convertir a JSON plano (opcional, pero mantiene consistencia)
        return products.map(p => p.toJSON())
    }

    async findById(id) {
        // Sequelize: buscar por clave primaria
        const product = await Product.findByPk(id)
        
        // Retorna null si no existe
        return product ? product.toJSON() : undefined
    }

    async findBySku(sku) {
        // Sequelize: buscar por un campo específico
        const product = await Product.findOne({
            where: { sku }
        })
        
        return product ? product.toJSON() : undefined
    }

    async create(product) {
        // Sequelize: crear un nuevo registro
        const newProduct = await Product.create({
            description: product.description,
            price: product.price,
            stock: product.stock,
            sku: product.sku
        })
        
        return newProduct.toJSON()
    }

    async update(id, product) {
        // Sequelize: actualizar un registro existente
        const existingProduct = await Product.findByPk(id)
        
        // Si no existe, retorna null
        if (!existingProduct) {
            return null
        }
        
        // Actualizar los campos
        existingProduct.description = product.description
        existingProduct.price = product.price
        existingProduct.stock = product.stock
        existingProduct.sku = product.sku
        
        // Guardar los cambios
        await existingProduct.save()
        
        return existingProduct.toJSON()
    }

    async delete(id) {
        // Sequelize: eliminar un registro
        const product = await Product.findByPk(id)
        
        // Si no existe, retorna null
        if (!product) {
            return null
        }
        
        // Guardar el producto antes de eliminarlo
        const deletedProduct = product.toJSON()
        
        // Eliminar el registro
        await product.destroy()
        
        return deletedProduct
    }
}

module.exports = new ProductRepositoryORM()
