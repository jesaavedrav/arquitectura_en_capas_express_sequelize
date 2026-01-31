const invoiceRepository = require('../repositories/invoiceRepository')
const userRepository = require('../repositories/userRepository')

class InvoiceService {
    async findAll() {
        const invoices = await invoiceRepository.findAll()
        return {
            invoices,
            total: invoices.length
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

        const invoice = await invoiceRepository.findById(numericId)

        if (!invoice) {
            throw {
                status: 404,
                message: `Invoice with ID ${numericId} not found`
            }
        }

        return invoice
    }

    async findByUser(userId) {
        const numericUserId = parseInt(userId)

        if (isNaN(numericUserId)) {
            throw {
                status: 400,
                message: "User ID must be a numeric value"
            }
        }

        // Verificar que el usuario existe
        const user = await userRepository.findById(numericUserId)
        if (!user) {
            throw {
                status: 404,
                message: `User with ID ${numericUserId} not found`
            }
        }

        const invoices = await invoiceRepository.findByUser(numericUserId)
        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            },
            invoices,
            total: invoices.length
        }
    }

    async create(newInvoice) {
        const { user_id, invoice_number } = newInvoice
        
        // Validar campos requeridos
        if (!user_id || !invoice_number) {
            throw {
                status: 400,
                message: 'Fields missing: user_id and invoice_number are required'
            }
        }

        // Validar que el usuario existe
        const user = await userRepository.findById(user_id)
        if (!user) {
            throw {
                status: 404,
                message: `User with ID ${user_id} not found`
            }
        }

        const savedInvoice = await invoiceRepository.create({
            user_id,
            invoice_number: invoice_number.trim(),
            invoice_date: newInvoice.invoice_date || new Date(),
            total: newInvoice.total || 0
        })

        return savedInvoice
    }

    async update(id, invoiceData) {
        const numericId = parseInt(id)

        if (isNaN(numericId)) {
            throw {
                status: 400,
                message: "ID must be a numeric value"
            }
        }

        const updatedInvoice = await invoiceRepository.update(numericId, invoiceData)

        if (!updatedInvoice) {
            throw {
                status: 404,
                message: `Invoice with ID ${numericId} not found`
            }
        }

        return updatedInvoice
    }

    async delete(id) {
        const numericId = parseInt(id)

        if (isNaN(numericId)) {
            throw {
                status: 400,
                message: "ID must be a numeric value"
            }
        }

        const deletedInvoice = await invoiceRepository.delete(numericId)

        if (!deletedInvoice) {
            throw {
                status: 404,
                message: `Invoice with ID ${numericId} not found`
            }
        }

        return deletedInvoice
    }
}

module.exports = new InvoiceService()
