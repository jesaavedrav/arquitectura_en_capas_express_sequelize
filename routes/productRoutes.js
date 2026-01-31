const express = require('express')
const router = express.Router()

const productService = require('../services/productService')


router.get('/', async (req, res) => {
    const result = await productService.findAll()

    res.json(result)
})

router.get('/:id', async (req, res) => {
    const result = await productService.searchById(req.params.id)
    res.json(result)
})

// GET -> lectura
// POST -> escritura o una lectura compleja
// PUT -> edición (update)
// DELETE -> eliminación (borrado)

router.post('/', async (req, res) => {
    const newProduct = await productService.create(req.body)
    res.status(201).json(newProduct)
})

module.exports = router