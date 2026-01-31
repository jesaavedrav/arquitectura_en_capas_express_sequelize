const invoiceItemRepository = require('../repositories/invoiceItemRepository')
const invoiceRepository = require('../repositories/invoiceRepository')
const productRepository = require('../repositories/productRepositoryORM')

class InvoiceItemService {
    async findAll() {
        const items = await invoiceItemRepository.findAll()
        return {
            items,
            total: items.length
        }
    }

    async searchById(id) {
        const numericId = parseInt(id)

        if (isNaN(numericId)) {
            throw {
                status: 400,
                message: "ID must be a numeric value"
            }
        }

        const item = await invoiceItemRepository.findById(numericId)

        if (!item) {
            throw {
                status: 404,
                message: `Invoice item with ID ${numericId} not found`
            }
        }

        return item
    }

    async findByInvoice(invoiceId) {
        const numericInvoiceId = parseInt(invoiceId)

        if (isNaN(numericInvoiceId)) {
            throw {
                status: 400,
                message: "Invoice ID must be a numeric value"
            }
        }

        // Verificar que la factura existe
        const invoice = await invoiceRepository.findById(numericInvoiceId)
        if (!invoice) {
            throw {
                status: 404,
                message: `Invoice with ID ${numericInvoiceId} not found`
            }
        }

        const items = await invoiceItemRepository.findByInvoice(numericInvoiceId)
        return {
            invoice: {
                id: invoice.id,
                invoice_number: invoice.invoice_number
            },
            items,
            total: items.length
        }
    }

    async create(newItem) {
        const { invoice_id, product_id, quantity } = newItem
        
        // Validar campos requeridos
        if (!invoice_id || !product_id || !quantity) {
            throw {
                status: 400,
                message: 'Fields missing: invoice_id, product_id, and quantity are required'
            }
        }

        // Validar que quantity sea positivo
        if (quantity <= 0) {
            throw {
                status: 400,
                message: 'Quantity must be greater than zero'
            }
        }

        // Verificar que la factura existe
        const invoice = await invoiceRepository.findById(invoice_id)
        if (!invoice) {
            throw {
                status: 404,
                message: `Invoice with ID ${invoice_id} not found`
            }
        }

        // Verificar que el producto existe
        const product = await productRepository.findById(product_id)
        if (!product) {
            throw {
                status: 404,
                message: `Product with ID ${product_id} not found`
            }
        }

        // Verificar que hay stock suficiente
        if (product.stock < quantity) {
            throw {
                status: 400,
                message: `Insufficient stock. Available: ${product.stock}, Requested: ${quantity}`
            }
        }

        // Calcular el subtotal
        const unit_price = product.price
        const subtotal = unit_price * quantity

        const savedItem = await invoiceItemRepository.create({
            invoice_id,
            product_id,
            quantity,
            unit_price,
            subtotal
        })

        return savedItem
    }

    async update(id, itemData) {
        const numericId = parseInt(id)

        if (isNaN(numericId)) {
            throw {
                status: 400,
                message: "ID must be a numeric value"
            }
        }

        // Recalcular subtotal si se actualiza cantidad o precio
        if (itemData.quantity && itemData.unit_price) {
            itemData.subtotal = itemData.quantity * itemData.unit_price
        }

        const updatedItem = await invoiceItemRepository.update(numericId, itemData)

        if (!updatedItem) {
            throw {
                status: 404,
                message: `Invoice item with ID ${numericId} not found`
            }
        }

        return updatedItem
    }

    async delete(id) {
        const numericId = parseInt(id)

        if (isNaN(numericId)) {
            throw {
                status: 400,
                message: "ID must be a numeric value"
            }
        }

        const deletedItem = await invoiceItemRepository.delete(numericId)

        if (!deletedItem) {
            throw {
                status: 404,
                message: `Invoice item with ID ${numericId} not found`
            }
        }

        return deletedItem
    }
}

module.exports = new InvoiceItemService()
