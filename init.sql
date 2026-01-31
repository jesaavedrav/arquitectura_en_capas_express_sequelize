-- Crear tabla de productos
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    description VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INTEGER NOT NULL,
    sku VARCHAR(50) UNIQUE NOT NULL
);

-- Crear tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Crear tabla de facturas (invoices)
CREATE TABLE IF NOT EXISTS invoices (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    invoice_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    total DECIMAL(10, 2) NOT NULL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Crear tabla débil entre invoices y products (invoice_items)
CREATE TABLE IF NOT EXISTS invoice_items (
    id SERIAL PRIMARY KEY,
    invoice_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT
);

-- Insertar datos iniciales de productos
INSERT INTO products (description, price, stock, sku) VALUES
    ('Laptop Dell', 899.99, 10, 'LAP-DELL-001'),
    ('Mouse Logitech', 25.99, 50, 'MOU-LOGI-002'),
    ('Teclado Keychron', 75.99, 20, 'TEC-KEYC-003'),
    ('iPad Pro M3', 1175.99, 3, 'IPA-APPL-004');

-- Insertar datos iniciales de usuarios
INSERT INTO users (name, email, password) VALUES
    ('Juan Pérez', 'juan.perez@email.com', 'password123'),
    ('María García', 'maria.garcia@email.com', 'password456'),
    ('Carlos López', 'carlos.lopez@email.com', 'password789');

-- Insertar datos iniciales de facturas
INSERT INTO invoices (user_id, invoice_number, invoice_date, total) VALUES
    (1, 'INV-2024-001', '2024-01-15 10:30:00', 925.98),
    (2, 'INV-2024-002', '2024-01-16 14:20:00', 75.99),
    (1, 'INV-2024-003', '2024-01-17 09:15:00', 1175.99);

-- Insertar items de las facturas (detalles)
-- Factura 1: Laptop Dell + Mouse Logitech
INSERT INTO invoice_items (invoice_id, product_id, quantity, unit_price, subtotal) VALUES
    (1, 1, 1, 899.99, 899.99),  -- 1 Laptop
    (1, 2, 1, 25.99, 25.99);    -- 1 Mouse

-- Factura 2: Teclado Keychron
INSERT INTO invoice_items (invoice_id, product_id, quantity, unit_price, subtotal) VALUES
    (2, 3, 1, 75.99, 75.99);    -- 1 Teclado

-- Factura 3: iPad Pro M3
INSERT INTO invoice_items (invoice_id, product_id, quantity, unit_price, subtotal) VALUES
    (3, 4, 1, 1175.99, 1175.99); -- 1 iPad
