const express = require('express')
const router = express.Router()

const invoiceService = require('../services/invoiceService')

// Obtener todas las facturas
router.get('/', async (req, res, next) => {
    try {
        const result = await invoiceService.findAll()
        res.json(result)
    } catch (error) {
        next(error)
    }
})

// Obtener una factura por ID
router.get('/:id', async (req, res, next) => {
    try {
        const result = await invoiceService.searchById(req.params.id)
        res.json(result)
    } catch (error) {
        next(error)
    }
})

// Obtener todas las facturas de un usuario
router.get('/user/:userId', async (req, res, next) => {
    try {
        const result = await invoiceService.findByUser(req.params.userId)
        res.json(result)
    } catch (error) {
        next(error)
    }
})

// Crear una nueva factura
router.post('/', async (req, res, next) => {
    try {
        const newInvoice = await invoiceService.create(req.body)
        res.status(201).json(newInvoice)
    } catch (error) {
        next(error)
    }
})

// Actualizar una factura
router.put('/:id', async (req, res, next) => {
    try {
        const updatedInvoice = await invoiceService.update(req.params.id, req.body)
        res.json(updatedInvoice)
    } catch (error) {
        next(error)
    }
})

// Eliminar una factura
router.delete('/:id', async (req, res, next) => {
    try {
        const deletedInvoice = await invoiceService.delete(req.params.id)
        res.json(deletedInvoice)
    } catch (error) {
        next(error)
    }
})

module.exports = router
