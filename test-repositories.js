// Script de prueba para comparar ambos repositorios
// Ejecuta: node test-repositories.js

console.log('='.repeat(60))
console.log('PRUEBA DE REPOSITORIOS - SQL DIRECTO vs ORM')
console.log('='.repeat(60))

async function testRepository(repo, name) {
    console.log(`\n📦 Probando: ${name}`)
    console.log('-'.repeat(60))
    
    try {
        // 1. Obtener todos los productos
        console.log('\n1️⃣  findAll():')
        const allProducts = await repo.findAll()
        console.log(`   ✅ ${allProducts.length} productos encontrados`)
        
        // 2. Buscar por ID
        console.log('\n2️⃣  findById(1):')
        const product = await repo.findById(1)
        console.log(`   ✅ ${product ? product.description : 'No encontrado'}`)
        
        // 3. Buscar por SKU
        console.log('\n3️⃣  findBySku("LAP-DELL-001"):')
        const productBySku = await repo.findBySku('LAP-DELL-001')
        console.log(`   ✅ ${productBySku ? productBySku.description : 'No encontrado'}`)
        
        // 4. Crear un producto de prueba
        console.log('\n4️⃣  create():')
        const newProduct = await repo.create({
            description: 'Producto de Prueba ' + name,
            price: 99.99,
            stock: 5,
            sku: 'TEST-' + Date.now()
        })
        console.log(`   ✅ Creado con ID: ${newProduct.id}`)
        
        // 5. Actualizar el producto
        console.log('\n5️⃣  update():')
        const updated = await repo.update(newProduct.id, {
            description: 'Producto Actualizado',
            price: 149.99,
            stock: 10,
            sku: newProduct.sku
        })
        console.log(`   ✅ Actualizado: ${updated.description} - $${updated.price}`)
        
        // 6. Eliminar el producto de prueba
        console.log('\n6️⃣  delete():')
        const deleted = await repo.delete(newProduct.id)
        console.log(`   ✅ Eliminado: ${deleted.description}`)
        
        console.log(`\n✅ Todas las pruebas de ${name} pasaron correctamente\n`)
        
    } catch (error) {
        console.error(`\n❌ Error en ${name}:`, error.message)
    }
}

async function main() {
    // Probar SQL Directo
    const repoSQL = require('./repositories/productRepository')
    await testRepository(repoSQL, 'SQL DIRECTO')
    
    // Probar ORM
    const repoORM = require('./repositories/productRepositoryORM')
    await testRepository(repoORM, 'ORM (Sequelize)')
    
    console.log('='.repeat(60))
    console.log('PRUEBAS COMPLETADAS')
    console.log('='.repeat(60))
    
    process.exit(0)
}

main()
