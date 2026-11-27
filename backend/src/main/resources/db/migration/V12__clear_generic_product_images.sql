-- Remove the old category-based stock photos; product-specific photos are looked up by name and brand.
UPDATE products
SET image_url = NULL
WHERE image_url LIKE 'https://images.unsplash.com/%';
