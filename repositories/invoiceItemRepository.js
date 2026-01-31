// Repositorio de Items de Factura usando ORM (Sequelize)
const { InvoiceItem, Product } = require('../models/associations')

class InvoiceItemRepository {
    async findAll() {
        const items = await InvoiceItem.findAll({
            order: [['id', 'ASC']],
            include: [
                {
                    model: Product,
                    as: 'product'
                }
            ]
        })
        return items.map(i => i.toJSON())
    }

    async findById(id) {
        const item = await InvoiceItem.findByPk(id, {
            include: [
                {
                    model: Product,
                    as: 'product'
                }
            ]
        })
        return item ? item.toJSON() : undefined
    }

    async findByInvoice(invoiceId) {
        const items = await InvoiceItem.findAll({
            where: { invoice_id: invoiceId },
            include: [
                {
                    model: Product,
                    as: 'product'
                }
            ]
        })
        return items.map(i => i.toJSON())
    }

    async create(itemData) {
        // itemData debe tener: invoice_id, product_id, quantity, unit_price, subtotal
        const newItem = await InvoiceItem.create({
            invoice_id: itemData.invoice_id,
            product_id: itemData.product_id,
            quantity: itemData.quantity,
            unit_price: itemData.unit_price,
            subtotal: itemData.subtotal
        })
        return newItem.toJSON()
    }

    async update(id, itemData) {
        const existingItem = await InvoiceItem.findByPk(id)
        
        if (!existingItem) {
            return null
        }
        
        existingItem.quantity = itemData.quantity
        existingItem.unit_price = itemData.unit_price
        existingItem.subtotal = itemData.subtotal
        
        await existingItem.save()
        return existingItem.toJSON()
    }

    async delete(id) {
        const item = await InvoiceItem.findByPk(id)
        
        if (!item) {
            return null
        }
        
        const deletedItem = item.toJSON()
        await item.destroy()
        return deletedItem
    }
}

module.exports = new InvoiceItemRepository()
