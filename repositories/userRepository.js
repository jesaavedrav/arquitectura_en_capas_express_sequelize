// Repositorio de Usuarios usando ORM (Sequelize)
const { User } = require('../models/associations')

class UserRepository {
    async findAll() {
        const users = await User.findAll({
            order: [['id', 'ASC']]
        })
        return users.map(u => u.toJSON())
    }

    async findById(id) {
        const user = await User.findByPk(id)
        return user ? user.toJSON() : undefined
    }

    async findByEmail(email) {
        const user = await User.findOne({
            where: { email }
        })
        return user ? user.toJSON() : undefined
    }

    async create(user) {
        const newUser = await User.create({
            name: user.name,
            email: user.email,
            password: user.password
        })
        return newUser.toJSON()
    }

    async update(id, user) {
        const existingUser = await User.findByPk(id)
        
        if (!existingUser) {
            return null
        }
        
        existingUser.name = user.name
        existingUser.email = user.email
        if (user.password) {
            existingUser.password = user.password
        }
        
        await existingUser.save()
        return existingUser.toJSON()
    }

    async delete(id) {
        const user = await User.findByPk(id)
        
        if (!user) {
            return null
        }
        
        const deletedUser = user.toJSON()
        await user.destroy()
        return deletedUser
    }
}

module.exports = new UserRepository()
