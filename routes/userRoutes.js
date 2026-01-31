const express = require('express')
const router = express.Router()

const userService = require('../services/userService')

// Obtener todos los usuarios
router.get('/', async (req, res, next) => {
    try {
        const result = await userService.findAll()
        res.json(result)
    } catch (error) {
        next(error)
    }
})

// Obtener un usuario por ID
router.get('/:id', async (req, res, next) => {
    try {
        const result = await userService.searchById(req.params.id)
        res.json(result)
    } catch (error) {
        next(error)
    }
})

// Crear un nuevo usuario
router.post('/', async (req, res, next) => {
    try {
        const newUser = await userService.create(req.body)
        res.status(201).json(newUser)
    } catch (error) {
        next(error)
    }
})

// Actualizar un usuario
router.put('/:id', async (req, res, next) => {
    try {
        const updatedUser = await userService.update(req.params.id, req.body)
        res.json(updatedUser)
    } catch (error) {
        next(error)
    }
})

// Eliminar un usuario
router.delete('/:id', async (req, res, next) => {
    try {
        const deletedUser = await userService.delete(req.params.id)
        res.json(deletedUser)
    } catch (error) {
        next(error)
    }
})

module.exports = router
