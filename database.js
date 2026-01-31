// Configuración de Sequelize (ORM)
const { Sequelize } = require('sequelize')

// Crear instancia de Sequelize con los datos de conexión
const sequelize = new Sequelize('products_db', 'postgres', 'postgres', {
    host: 'localhost',
    dialect: 'postgres',
    port: 5433, // Puerto personalizado
    logging: false // Desactivar logs SQL en consola (puedes activarlo con true para ver las queries)
})

// Probar la conexión
sequelize.authenticate()
    .then(() => console.log('Conexión a PostgreSQL exitosa con Sequelize'))
    .catch(err => console.error('Error conectando a PostgreSQL:', err))

module.exports = sequelize
