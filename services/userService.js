const userRepository = require('../repositories/userRepository')

class UserService {
    async findAll() {
        const users = await userRepository.findAll()
        return {
            users,
            total: users.length
        }
    }

    async searchById(id) {
        const numericId = parseInt(id)

        if (isNaN(numericId)) {
            throw {
                status: 400,
                message: "ID must be a numeric value"
            }
        }

        const user = await userRepository.findById(numericId)

        if (!user) {
            throw {
                status: 404,
                message: `User with ID ${numericId} not found`
            }
        }

        return user
    }

    async create(newUser) {
        const { name, email, password } = newUser
        
        // Validar campos requeridos
        if (!name || !email || !password) {
            throw {
                status: 400,
                message: 'Fields missing: name, email, and password are required'
            }
        }

        // Validar formato de email básico
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            throw {
                status: 400,
                message: 'Invalid email format'
            }
        }

        // Verificar que el email no exista
        const existingUser = await userRepository.findByEmail(email)
        if (existingUser) {
            throw {
                status: 400,
                message: 'Email already exists'
            }
        }

        // NOTA: En producción, aquí deberías hashear la contraseña con bcrypt
        // Ejemplo: const hashedPassword = await bcrypt.hash(password, 10)
        
        const savedUser = await userRepository.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: password // En producción usar hashedPassword
        })

        // No retornar el password
        delete savedUser.password

        return savedUser
    }

    async update(id, userData) {
        const numericId = parseInt(id)

        if (isNaN(numericId)) {
            throw {
                status: 400,
                message: "ID must be a numeric value"
            }
        }

        // Verificar que el usuario existe
        const existingUser = await userRepository.findById(numericId)
        if (!existingUser) {
            throw {
                status: 404,
                message: `User with ID ${numericId} not found`
            }
        }

        // Si está cambiando el email, verificar que no exista
        if (userData.email && userData.email !== existingUser.email) {
            const emailExists = await userRepository.findByEmail(userData.email)
            if (emailExists) {
                throw {
                    status: 400,
                    message: 'Email already exists'
                }
            }
        }

        const updatedUser = await userRepository.update(numericId, {
            name: userData.name || existingUser.name,
            email: userData.email || existingUser.email,
            password: userData.password || existingUser.password
        })

        // No retornar el password
        delete updatedUser.password

        return updatedUser
    }

    async delete(id) {
        const numericId = parseInt(id)

        if (isNaN(numericId)) {
            throw {
                status: 400,
                message: "ID must be a numeric value"
            }
        }

        const deletedUser = await userRepository.delete(numericId)

        if (!deletedUser) {
            throw {
                status: 404,
                message: `User with ID ${numericId} not found`
            }
        }

        // No retornar el password
        delete deletedUser.password

        return deletedUser
    }
}

module.exports = new UserService()
