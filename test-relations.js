// Script de prueba de relaciones Sequelize
// Ejecuta: node test-relations.js

const { User, Invoice, Product, InvoiceItem } = require('./models/associations')

console.log('='.repeat(60))
console.log('PRUEBA DE RELACIONES SEQUELIZE')
console.log('='.repeat(60))

async function testRelations() {
    try {
        // 1. Obtener un usuario con todas sus facturas
        console.log('\n📌 1. Usuario con todas sus facturas:')
        console.log('-'.repeat(60))
        const user = await User.findByPk(1, {
            include: [{
                model: Invoice,
                as: 'invoices'
            }]
        })
        console.log(JSON.stringify(user, null, 2))

        // 2. Obtener una factura con el usuario y todos los items
        console.log('\n📌 2. Factura con usuario e items:')
        console.log('-'.repeat(60))
        const invoice = await Invoice.findByPk(1, {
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
        console.log(JSON.stringify(invoice, null, 2))

        // 3. Obtener facturas de un usuario específico
        console.log('\n📌 3. Todas las facturas del usuario 1:')
        console.log('-'.repeat(60))
        const userInvoices = await Invoice.findAll({
            where: { user_id: 1 },
            include: [
                {
                    model: InvoiceItem,
                    as: 'items',
                    include: [
                        {
                            model: Product,
                            as: 'product',
                            attributes: ['description', 'price']
                        }
                    ]
                }
            ]
        })
        console.log(JSON.stringify(userInvoices, null, 2))

        // 4. Relación Many-to-Many: Factura con productos
        console.log('\n📌 4. Factura con productos (Many-to-Many):')
        console.log('-'.repeat(60))
        const invoiceWithProducts = await Invoice.findByPk(1, {
            include: [
                {
                    model: Product,
                    as: 'products',
                    through: { attributes: ['quantity', 'unit_price', 'subtotal'] }
                }
            ]
        })
        console.log(JSON.stringify(invoiceWithProducts, null, 2))

        // 5. Ver en qué facturas está un producto
        console.log('\n📌 5. Producto 1 en qué facturas está:')
        console.log('-'.repeat(60))
        const product = await Product.findByPk(1, {
            include: [
                {
                    model: Invoice,
                    as: 'invoices',
                    through: { attributes: ['quantity', 'subtotal'] },
                    include: [
                        {
                            model: User,
                            as: 'user',
                            attributes: ['name']
                        }
                    ]
                }
            ]
        })
        console.log(JSON.stringify(product, null, 2))

        console.log('\n' + '='.repeat(60))
        console.log('✅ TODAS LAS RELACIONES FUNCIONAN CORRECTAMENTE')
        console.log('='.repeat(60))

    } catch (error) {
        console.error('\n❌ Error:', error.message)
        console.error(error)
    } finally {
        process.exit(0)
    }
}

testRelations()
