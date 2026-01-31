// Archivo de asociaciones de Sequelize
// Aquí definimos todas las relaciones entre modelos

const User = require('./User')
const Invoice = require('./Invoice')
const Product = require('./Product')
const InvoiceItem = require('./InvoiceItem')

// Relación: User tiene muchas Invoices (1:N)
User.hasMany(Invoice, {
    foreignKey: 'user_id',
    as: 'invoices'
})

Invoice.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'user'
})

// Relación: Invoice tiene muchos InvoiceItems (1:N)
Invoice.hasMany(InvoiceItem, {
    foreignKey: 'invoice_id',
    as: 'items'
})

InvoiceItem.belongsTo(Invoice, {
    foreignKey: 'invoice_id',
    as: 'invoice'
})

// Relación: Product tiene muchos InvoiceItems (1:N)
Product.hasMany(InvoiceItem, {
    foreignKey: 'product_id',
    as: 'invoiceItems'
})

InvoiceItem.belongsTo(Product, {
    foreignKey: 'product_id',
    as: 'product'
})

// Relación Many-to-Many: Invoice y Product a través de InvoiceItem
Invoice.belongsToMany(Product, {
    through: InvoiceItem,
    foreignKey: 'invoice_id',
    otherKey: 'product_id',
    as: 'products'
})

Product.belongsToMany(Invoice, {
    through: InvoiceItem,
    foreignKey: 'product_id',
    otherKey: 'invoice_id',
    as: 'invoices'
})

module.exports = {
    User,
    Invoice,
    Product,
    InvoiceItem
}
