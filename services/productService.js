// Puedes cambiar entre dos repositorios:
// 1. SQL Directo: require('../repositories/productRepository')
// 2. ORM Sequelize: require('../repositories/productRepositoryORM')
// Ambos tienen la misma firma de métodos

const productRepository = require('../repositories/productRepository') // <- Cambia aquí

class ProductService {
    async findAll() {
        const products = await productRepository.findAll()
        return {
            products,
            total: products.length
        }
    }

    async searchById(id) {
        const numericId = parseInt(id)

        // http status:
        // 200 -> ok
        // 400 -> algo esta mal del lado del request
        // 400 -> bad request
        // 404 -> not found
        // 401 -> unauthorized
        // 403 -> forbidden
        // 500 -> algo esta mal del lado del server

        if (isNaN(numericId)) {
            throw {
                status: 400,
                message: "ID must be a numeric value"
            }
        }

        const product = await productRepository.findById(numericId)

        if (!product) {
            throw {
                status: 404,
                message: `Product with ID ${numericId} not found`
            }
        }

        return product
    }

    async create(newProduct){
        // 1ra manera de hacerlo
        const oldWayDescription = newProduct.description

        if(!oldWayDescription){
            throw {
                status: 400,
                message: `Description not provided`
            }
        }

        const {description, price, stock, sku} = newProduct
        
        if(!description || !price || !stock || !sku){
            throw {
                status: 400,
                message: `Fields missing`
            }
        }

        if (typeof stock !== 'number' || stock < 0){
            throw {
                status: 400,
                message: `Stock must be a number greater than zero`
            }
        }
        // asi para cada uno de los campos

        const existingSku = await productRepository.findBySku(sku)
        if(existingSku){
            throw {
                status: 400,
                message: `SKU provided already exist`
            }
        }

        const savedProduct = await productRepository.create({
            description: description.trim(),
            price,
            stock,
            sku: sku.trim()
        })

        return savedProduct

    }
}

module.exports = new ProductService()