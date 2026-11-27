-- Assign product-specific photography where possible, with category images as a clean fallback.
UPDATE products
SET image_url = CASE
  WHEN name = 'Retinol 0.5% Serum' AND brand = 'The Ordinary' THEN 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'Hydrating Cream-to-Foam Cleanser' AND brand = 'CeraVe' THEN 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'CeraVe Moisturizing Cream' AND brand = 'CeraVe' THEN 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'Advanced Night Repair' AND brand = 'Estee Lauder' THEN 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'The Dewy Skin Cream' AND brand = 'Tatcha' THEN 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'Glow Tonic' AND brand = 'Pixi' THEN 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'Relief Sun: Rice + Probiotics' AND brand = 'Beauty of Joseon' THEN 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'UV Aqua Rich Watery Essence SPF 50+' AND brand = 'Biore' THEN 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'C E Ferulic' AND brand = 'SkinCeuticals' THEN 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'Ultra Facial Cream' AND brand = 'Kiehl''s' THEN 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'Good Genes All-In-One Lactic Acid' AND brand = 'Sunday Riley' THEN 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'AHA 30% + BHA 2% Peeling Solution' AND brand = 'The Ordinary' THEN 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'Vitamin C 15% + PHA Serum' AND brand = 'The INKEY List' THEN 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=80'
  WHEN name = 'Daily Facial Cleanser' AND brand = 'Cetaphil' THEN 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=80'
  WHEN category = 'SERUM' THEN 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=80'
  WHEN category = 'CLEANSER' THEN 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=80'
  WHEN category = 'MOISTURIZER' THEN 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80'
  WHEN category = 'EXFOLIANT' THEN 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80'
  WHEN category = 'SUNSCREEN' THEN 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1200&q=80'
  WHEN category = 'TONER' THEN 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80'
  ELSE image_url
END
WHERE image_url IS NULL;
