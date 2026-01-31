const express = require('express')
const router = express.Router()

const invoiceItemService = require('../services/invoiceItemService')

// Obtener todos los items
router.get('/', async (req, res, next) => {
    try {
        const result = await invoiceItemService.findAll()
        res.json(result)
    } catch (error) {
        next(error)
    }
})

// Obtener un item por ID
router.get('/:id', async (req, res, next) => {
    try {
        const result = await invoiceItemService.searchById(req.params.id)
        res.json(result)
    } catch (error) {
        next(error)
    }
})

// Obtener todos los items de una factura
router.get('/invoice/:invoiceId', async (req, res, next) => {
    try {
        const result = await invoiceItemService.findByInvoice(req.params.invoiceId)
        res.json(result)
    } catch (error) {
        next(error)
    }
})

// Crear un nuevo item
router.post('/', async (req, res, next) => {
    try {
        const newItem = await invoiceItemService.create(req.body)
        res.status(201).json(newItem)
    } catch (error) {
        next(error)
    }
})

// Actualizar un item
router.put('/:id', async (req, res, next) => {
    try {
        const updatedItem = await invoiceItemService.update(req.params.id, req.body)
        res.json(updatedItem)
    } catch (error) {
        next(error)
    }
})

// Eliminar un item
router.delete('/:id', async (req, res, next) => {
    try {
        const deletedItem = await invoiceItemService.delete(req.params.id)
        res.json(deletedItem)
    } catch (error) {
        next(error)
    }
})

module.exports = router
