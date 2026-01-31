// Archivo central de modelos
// Importa todos los modelos y sus asociaciones

const sequelize = require('../database')
const { User, Invoice, Product, InvoiceItem } = require('./associations')

// Exportar todo junto con la conexión
module.exports = {
    sequelize,
    User,
    Invoice,
    Product,
    InvoiceItem
}
