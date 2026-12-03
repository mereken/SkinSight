-- Add brand-verified K-beauty products with official pack photography and
-- complete ingredient lists in the order shown by each brand.
CREATE TEMPORARY TABLE skinsight_requested_catalog (
    product_name VARCHAR(255) NOT NULL,
    brand VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    inci_source_url VARCHAR(500) NOT NULL,
    inci_names TEXT[] NOT NULL
) ON COMMIT DROP;

INSERT INTO skinsight_requested_catalog VALUES
('1025 Dokdo Cleanser', 'Round Lab', 'CLEANSER', 'Creamy foaming cleanser with deep sea water and skin-conditioning ingredients.', 'https://roundlab.com/cdn/shop/files/Dokdo_cleanser_renewed.webp?v=1772852868&width=1946', 'https://roundlab.com/products/1025-dokdo-cleanser', ARRAY['Water', 'Sodium Cocoyl Isethionate', 'Glycerin', 'Sodium Methyl Cocoyl Taurate', 'Coco-Betaine', 'Potassium Cocoyl Glycinate', 'Potassium Benzoate', 'Sodium Chloride', 'Polyquaternium-67', 'Potassium Cocoate', 'Citric Acid', 'Fructooligosaccharides', 'Saccharide Hydrolysate', 'Disodium EDTA', 'Pullulan', '1,2-Hexanediol', 'Allantoin', 'Panthenol', 'Sea Water', 'Sodium Acetate', 'Butylene Glycol', 'Chamomilla Recutita (Matricaria) Flower Oil', 'Caprylic/Capric Triglyceride', 'Beta-Glucan', 'Phosphatidylcholine', 'Hyaluronic Acid', 'Ethylhexylglycerin', 'Ceramide NP', 'Glycine', 'Hydrolyzed Hyaluronic Acid', 'Glutamic Acid', 'Serine', 'Sodium Hyaluronate', 'Lysine', 'Alanine', 'Arginine', 'Threonine', 'Proline']),
('Madagascar Centella Ampoule', 'SKIN1004', 'SERUM', 'Lightweight centella ampoule for soothing and hydration.', 'https://www.skin1004.com/cdn/shop/files/skin1004-ampoule-serum-centella-ampoule-1246455500_1440x.png?v=1782787571', 'https://www.skin1004.com/products/skin1004-madagascar-centella-ampoule', ARRAY['Water', 'Glycerin', 'Butylene Glycol', 'Centella Asiatica Extract', '1,2-Hexanediol', 'Cellulose Gum', 'Ethylhexylglycerin']),
('345 Relief Cream', 'Dr.Althea', 'MOISTURIZER', 'Lightweight daily moisturizer with niacinamide, panthenol, centella, and ceramide NP.', 'https://doctoraltheaglobal.com/cdn/shop/files/345_1743b751-f56b-4476-a457-a10f33f0090b.jpg?v=1788504508&width=1200', 'https://doctoraltheaglobal.com/products/345-relief-cream', ARRAY['Aqua (Water)', 'Melaleuca Alternifolia (Tea Tree) Leaf Water', 'Propanediol', 'Glycerin', '1,2-Hexanediol', 'Hydrogenated Polydecene', 'Vinyl Dimethicone', 'C14-22 Alcohols', 'Niacinamide', 'Caprylic/Capric Triglyceride', 'Panthenol', 'Dicaprylyl Carbonate', 'Butylene Glycol', 'Ammonium Acryloyldimethyltaurate/Vp Copolymer', 'Caprylyl Methicone', 'Polymethylsilsesquioxane', 'C12-20 Alkyl Glucoside', 'Hydroxyacetophenone', 'Acrylates/C10-30 Alkyl Acrylate Crosspolymer', 'Polyquaternium-51', 'Ethylhexylglycerin', 'Tromethamine', 'Sodium Hyaluronate', 'Sodium Stearoyl Glutamate', 'Coptis Japonica Root Extract', 'Centella Asiatica Leaf Water', 'Beta-Glucan', 'Resveratrol', 'Hydrolyzed Hyaluronic Acid', 'Camellia Sinensis Leaf Water', 'Tocopherol', 'Madecassoside', 'Sodium DNA', 'Centella Asiatica Extract', 'Ceramide NP', 'Tannic Acid', 'Disodium EDTA', 'Sodium Phytate']),
('Heartleaf 77 Soothing Toner', 'Anua', 'TONER', 'Daily hydrating toner with heartleaf water and multiple forms of hyaluronic acid.', 'https://anua.com/cdn/shop/files/anua-us-toner-heartleaf-77-soothing-toner-1239193744.jpg?v=1779181932&width=2000', 'https://anua.com/products/heartleaf-77-soothing-toner', ARRAY['Houttuynia Cordata Flower/Leaf/Stem Water', 'Water', '1,2-Hexanediol', 'Glycerin', 'Betaine', 'Butylene Glycol', 'Isopentyldiol', 'Panthenol', 'Acrylates/C10-30 Alkyl Acrylate Crosspolymer', 'Disodium EDTA', 'Tromethamine', 'Centella Asiatica Extract', 'Arctium Lappa Root Extract', 'Phellinus Linteus Extract', 'Portulaca Oleracea Extract', 'Chamomilla Recutita (Matricaria) Flower Extract', 'Vitex Agnus-Castus Extract', 'Sodium Hyaluronate', 'Hydroxypropyltrimonium Hyaluronate', 'Hydrolyzed Hyaluronic Acid', 'Sodium Acetylated Hyaluronate', 'Hyaluronic Acid', 'Sodium Hyaluronate Crosspolymer', 'Potassium Hyaluronate']),
('Low pH Good Morning Gel Cleanser', 'COSRX', 'CLEANSER', 'Low-pH gel cleanser with tea tree oil, betaine salicylate, and botanical extracts.', 'https://www.cosrx.co.kr/shopimages/cosrx/019000000591.jpg?1714461419', 'https://www.cosrx.com/products/low-ph-good-morning-gel-cleanser', ARRAY['Water', 'Cocamidopropyl Betaine', 'Sodium Lauroyl Methyl Isethionate', 'Sodium Chloride', 'Polysorbate 20', 'Styrax Japonicus Branch/Fruit/Leaf Extract', 'Butylene Glycol', 'Saccharomyces Ferment', 'Cryptomeria Japonica Leaf Extract', 'Nelumbo Nucifera Leaf Extract', 'Pinus Palustris Leaf Extract', 'Ulmus Davidiana Root Extract', 'Oenothera Biennis (Evening Primrose) Flower Extract', 'Pueraria Lobata Root Extract', 'Melaleuca Alternifolia (Tea Tree) Leaf Oil', 'Allantoin', 'Caprylyl Glycol', 'Ethylhexylglycerin', 'Betaine Salicylate', 'Citric Acid', 'Ethyl Hexanediol', '1,2-Hexanediol', 'Trisodium Ethylenediamine Disuccinate', 'Sodium Benzoate', 'Disodium EDTA']);

UPDATE products p
SET category = c.category,
    description = c.description,
    image_url = c.image_url,
    inci_source_url = c.inci_source_url,
    catalog_visible = TRUE,
    verified_inci = TRUE
FROM skinsight_requested_catalog c
WHERE p.brand = c.brand AND p.name = c.product_name;

INSERT INTO products (name, brand, category, description, image_url, catalog_visible, verified_inci, inci_source_url)
SELECT c.product_name, c.brand, c.category, c.description, c.image_url, TRUE, TRUE, c.inci_source_url
FROM skinsight_requested_catalog c
WHERE NOT EXISTS (
    SELECT 1 FROM products p
    WHERE p.brand = c.brand AND p.name = c.product_name
);

INSERT INTO ingredients (inci_name, common_name, functions)
SELECT DISTINCT inci_name, inci_name, ARRAY[]::TEXT[]
FROM skinsight_requested_catalog c
CROSS JOIN LATERAL unnest(c.inci_names) AS inci(inci_name)
ON CONFLICT (inci_name) DO NOTHING;

DELETE FROM product_ingredients pi
USING products p
JOIN skinsight_requested_catalog c ON p.brand = c.brand AND p.name = c.product_name
WHERE pi.product_id = p.id;

INSERT INTO product_ingredients (product_id, ingredient_id, position)
SELECT p.id, i.id, inci.position::INTEGER
FROM skinsight_requested_catalog c
JOIN products p ON p.brand = c.brand AND p.name = c.product_name
CROSS JOIN LATERAL unnest(c.inci_names) WITH ORDINALITY AS inci(inci_name, position)
JOIN ingredients i ON i.inci_name = inci.inci_name;
