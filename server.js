const express = require('express');
const app = express();
const PORT = 4000;

// Importar rutas
const productRoutes = require('./routes/productRoutes')
const userRoutes = require('./routes/userRoutes')
const invoiceRoutes = require('./routes/invoiceRoutes')
const invoiceItemRoutes = require('./routes/invoiceItemRoutes')

app.use(express.json());

app.get('/', (req, res)=>{
    res.send("test")
})

// Registrar rutas
app.use("/api/products", productRoutes)
app.use("/api/users", userRoutes)
app.use("/api/invoices", invoiceRoutes)
app.use("/api/invoice-items", invoiceItemRoutes)

// Middleware para manejar errores
app.use((err, req, res, next) => {
    console.error(err)
    const status = err.status || 500
    const message = err.message || 'Internal Server Error'
    res.status(status).json({ error: message })
})

app.listen(PORT, () => {
    console.log(`Started server in port ${PORT}`)
})