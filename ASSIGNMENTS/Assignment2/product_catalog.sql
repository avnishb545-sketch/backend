-- Assignment 2 Part B: PostgreSQL Product Catalog with JSONB (Tasks 1-6)

-- Task 1: Schema
DROP TABLE IF EXISTS products;

CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    attributes JSONB
);

-- Task 2: Insert 5 products across 3 categories
INSERT INTO products (name, category, price, attributes) VALUES
('Clean Code', 'book', 499.00, '{"author": "Robert C. Martin", "pages": 464}'),
('Designing Data-Intensive Applications', 'book', 899.00, '{"author": "Martin Kleppmann", "pages": 616}'),
('ThinkPad X1 Carbon', 'laptop', 124999.00, '{"ram_gb": 16, "cpu": "Intel Core i7", "storage_gb": 512}'),
('MacBook Air M3', 'laptop', 114900.00, '{"ram_gb": 8, "cpu": "Apple M3", "storage_gb": 256}'),
('Wireless Mouse', 'accessory', 1299.00, '{"color": "Matte Black", "wireless": true, "dpi": 1600}');

-- Task 3: Query by category-specific JSONB attribute
SELECT name, attributes ->> 'author' AS author, (attributes ->> 'pages')::int AS pages
FROM products
WHERE attributes ? 'pages'
  AND (attributes ->> 'pages')::int > 500;

SELECT name, attributes ->> 'cpu' AS cpu, (attributes ->> 'ram_gb')::int AS ram_gb
FROM products
WHERE attributes ? 'ram_gb'
  AND (attributes ->> 'ram_gb')::int >= 16;

SELECT name, attributes ->> 'color' AS color, (attributes ->> 'dpi')::int AS dpi
FROM products
WHERE attributes @> '{"wireless": true}';

-- Task 4: Containment query
SELECT name, category, attributes
FROM products
WHERE attributes @> '{"wireless": true}';

-- Task 5: Update JSONB without ALTER TABLE
UPDATE products
SET attributes = attributes || '{"discount_pct": 10}'
WHERE name = 'Wireless Mouse';

SELECT name, attributes
FROM products
WHERE name = 'Wireless Mouse';

-- Task 6: EXPLAIN ANALYZE before & after GIN index
EXPLAIN ANALYZE
SELECT name FROM products WHERE attributes @> '{"wireless": true}';

CREATE INDEX idx_products_attributes ON products USING GIN (attributes);

EXPLAIN ANALYZE
SELECT name FROM products WHERE attributes @> '{"wireless": true}';
