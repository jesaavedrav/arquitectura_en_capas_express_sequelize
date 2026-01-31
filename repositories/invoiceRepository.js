// Repositorio de Facturas usando ORM (Sequelize)
const { Invoice, User, InvoiceItem, Product } = require('../models/associations')

class InvoiceRepository {
    async findAll() {
        const invoices = await Invoice.findAll({
            order: [['id', 'ASC']],
            include: [
                {
                    model: User,
                    as: 'user',
                    attributes: ['id', 'name', 'email']
                },
                {
                    model: InvoiceItem,
                    as: 'items',
                    include: [
                        {
                            model: Product,
                            as: 'product',
                            attributes: ['id', 'description', 'sku']
                        }
                    ]
                }
            ]
        })
        return invoices.map(i => i.toJSON())
    }

    async findById(id) {
        const invoice = await Invoice.findByPk(id, {
            include: [
                {
                    model: User,
                    as: 'user',
                    attributes: ['id', 'name', 'email']
                },
                {
                    model: InvoiceItem,
                    as: 'items',
                    include: [
                        {
                            model: Product,
                            as: 'product'
                        }
                    ]
                }
            ]
        })
        return invoice ? invoice.toJSON() : undefined
    }

    async findByUser(userId) {
        const invoices = await Invoice.findAll({
            where: { user_id: userId },
            order: [['invoice_date', 'DESC']],
            include: [
                {
                    model: InvoiceItem,
                    as: 'items',
                    include: [
                        {
                            model: Product,
                            as: 'product'
                        }
                    ]
                }
            ]
        })
        return invoices.map(i => i.toJSON())
    }

    async create(invoiceData) {
        // invoiceData debe tener: user_id, invoice_number, items[]
        const newInvoice = await Invoice.create({
            user_id: invoiceData.user_id,
            invoice_number: invoiceData.invoice_number,
            invoice_date: invoiceData.invoice_date || new Date(),
            total: invoiceData.total || 0
        })
        
        return newInvoice.toJSON()
    }

    async update(id, invoiceData) {
        const existingInvoice = await Invoice.findByPk(id)
        
        if (!existingInvoice) {
            return null
        }
        
        existingInvoice.invoice_number = invoiceData.invoice_number
        existingInvoice.total = invoiceData.total
        
        await existingInvoice.save()
        return existingInvoice.toJSON()
    }

    async delete(id) {
        const invoice = await Invoice.findByPk(id)
        
        if (!invoice) {
            return null
        }
        
        const deletedInvoice = invoice.toJSON()
        await invoice.destroy()
        return deletedInvoice
    }
}

module.exports = new InvoiceRepository()
