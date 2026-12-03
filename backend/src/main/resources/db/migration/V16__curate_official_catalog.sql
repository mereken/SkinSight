-- Expose only products with a matching official product photo and a full
-- brand-published ingredient list. Existing hidden rows remain in place so
-- favorites and analysis history are preserved.
ALTER TABLE products
    ADD COLUMN catalog_visible BOOLEAN NOT NULL DEFAULT FALSE,
    ADD COLUMN verified_inci BOOLEAN NOT NULL DEFAULT FALSE,
    ADD COLUMN inci_source_url VARCHAR(500);

CREATE TEMPORARY TABLE skinsight_verified_catalog (
    product_name VARCHAR(255) NOT NULL,
    brand VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    inci_source_url VARCHAR(500) NOT NULL,
    inci_names TEXT[] NOT NULL
) ON COMMIT DROP;

INSERT INTO skinsight_verified_catalog VALUES
('Niacinamide 10% + Zinc 1%', 'The Ordinary', 'SERUM', 'Water-based niacinamide serum for the look of blemishes, uneven texture, and visible shine.', 'https://theordinary.com/dw/image/v2/BFKJ_PRD/on/demandware.static/-/Sites-deciem-master/default/dwce8a7cdf/Images/products/The%20Ordinary/rdn-niacinamide-10pct-zinc-1pct-30ml.png?sh=800&sm=fit&sw=800', 'https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html', ARRAY['Aqua (Water)', 'Niacinamide', 'Pentylene Glycol', 'Zinc PCA', 'Dimethyl Isosorbide', 'Tamarindus Indica Seed Gum', 'Xanthan Gum', 'Isoceteth-20', 'Ethoxydiglycol', 'Phenoxyethanol', 'Chlorphenesin']),
('Hyaluronic Acid 2% + B5 (Original Formulation)', 'The Ordinary', 'SERUM', 'Hydrating serum with hyaluronic acid, its crosspolymer, and pro-vitamin B5.', 'https://theordinary.com/dw/image/v2/BFKJ_PRD/on/demandware.static/-/Sites-deciem-master/default/dw56cd0f2e/Images/products/The%20Ordinary/rdn-hyaluronic-acid-2pct-b5-30ml.png?sh=800&sm=fit&sw=800', 'https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-original-formulation-100425.html', ARRAY['Aqua (Water)', 'Sodium Hyaluronate', 'Pentylene Glycol', 'Propanediol', 'Sodium Hyaluronate Crosspolymer', 'Panthenol', 'Ahnfeltia Concinna Extract', 'Glycerin', 'Trisodium Ethylenediamine Disuccinate', 'Citric Acid', 'Isoceteth-20', 'Ethoxydiglycol', 'Ethylhexylglycerin', 'Hexylene Glycol', '1,2-Hexanediol', 'Phenoxyethanol', 'Caprylyl Glycol']),
('Squalane Cleanser', 'The Ordinary', 'CLEANSER', 'Oil-free cleansing balm with squalane and lipophilic esters.', 'https://theordinary.com/dw/image/v2/BFKJ_PRD/on/demandware.static/-/Sites-deciem-master/default/dw46744af7/Images/products/The%20Ordinary/rdn-squalane-cleanser-150ml.png?sh=800&sm=fit&sw=800', 'https://theordinary.com/en-us/squalane-face-cleanser-100722.html', ARRAY['Squalane', 'Aqua (Water)', 'Coco-Caprylate/Caprate', 'Glycerin', 'Sucrose Stearate', 'Ethyl Macadamiate', 'Caprylic/Capric Triglyceride', 'Hydrogenated Starch Hydrolysate', 'Sucrose Laurate', 'Polyacrylate Crosspolymer-6', 'Isoceteth-20', 'Sodium Polyacrylate', 'Tocopherol', 'Hydroxymethoxyphenyl Decanone', 'Trisodium Ethylenediamine Disuccinate', 'Malic Acid', 'Ethylhexylglycerin', 'Chlorphenesin']),
('Retinol 0.5% in Squalane', 'The Ordinary', 'SERUM', 'An anhydrous 0.5% retinol serum in a squalane base.', 'https://theordinary.com/dw/image/v2/BFKJ_PRD/on/demandware.static/-/Sites-deciem-master/default/dwf2a8fcd2/Images/products/The%20Ordinary/rdn-retinol-0-5pct-in-squalane-30ml.png?sh=800&sm=fit&sw=800', 'https://theordinary.com/en-sg/retinol-05-in-squalane-serum-100440.html', ARRAY['Squalane', 'Caprylic/Capric Triglyceride', 'Simmondsia Chinensis (Jojoba) Seed Oil', 'Retinol', 'Solanum Lycopersicum (Tomato) Fruit Extract', 'Rosmarinus Officinalis (Rosemary) Leaf Extract', 'Hydroxymethoxyphenyl Decanone', 'BHT']),
('Multi-Peptide + HA Serum', 'The Ordinary', 'SERUM', 'Water-based peptide serum with amino acids and multiple hyaluronic acid complexes.', 'https://theordinary.com/dw/image/v2/BFKJ_PRD/on/demandware.static/-/Sites-deciem-master/default/dw68423659/Images/products/The%20Ordinary/rdn-multi-peptide-ha-serum-30ml.png?sh=800&sm=fit&sw=800', 'https://theordinary.com/en-us/multi-peptide-ha-serum-100613.html', ARRAY['Aqua (Water)', 'Glycerin', 'Lactococcus Ferment Lysate', 'Acetyl Hexapeptide-8', 'Pentapeptide-18', 'Palmitoyl Tripeptide-1', 'Palmitoyl Tetrapeptide-7', 'Palmitoyl Tripeptide-38', 'Dipeptide Diaminobutyroyl Benzylamide Diacetate', 'Acetylarginyltryptophyl Diphenylglycine', 'Sodium Hyaluronate Crosspolymer', 'Sodium Hyaluronate', 'Allantoin', 'Glycine', 'Alanine', 'Serine', 'Valine', 'Isoleucine', 'Proline', 'Threonine', 'Histidine', 'Phenylalanine', 'Arginine', 'Aspartic Acid', 'Trehalose', 'Fructose', 'Glucose', 'Maltose', 'Urea', 'Sodium PCA', 'PCA', 'Sodium Lactate', 'Citric Acid', 'Hydroxypropyl Cyclodextrin', 'Sodium Chloride', 'Sodium Hydroxide', 'Butylene Glycol', 'Pentylene Glycol', 'Acacia Senegal Gum', 'Xanthan Gum', 'Carbomer', 'Polysorbate 20', 'PPG-26-Buteth-26', 'PEG-40 Hydrogenated Castor Oil', 'Trisodium Ethylenediamine Disuccinate', 'Ethoxydiglycol', 'Sodium Benzoate', 'Caprylyl Glycol', 'Ethylhexylglycerin', 'Phenoxyethanol', 'Chlorphenesin']),
('Natural Moisturizing Factors + HA', 'The Ordinary', 'MOISTURIZER', 'The Ordinary’s original surface moisturizer with natural moisturizing factors and hyaluronic acid.', 'https://theordinary.com/dw/image/v2/BFKJ_PRD/on/demandware.static/-/Sites-deciem-master/default/dw51f90af8/Images/products/The%20Ordinary/rdn-natural-moisturizing-factors-ha-30ml.png?sh=800&sm=fit&sw=800', 'https://theordinary.com/en-us/natural-moisturizing-factors-ha-moisturizer-100435.html', ARRAY['Aqua (Water)', 'Caprylic/Capric Triglyceride', 'Cetyl Alcohol', 'Propanediol', 'Stearyl Alcohol', 'Glycerin', 'Sodium Hyaluronate', 'Arginine', 'Aspartic Acid', 'Glycine', 'Alanine', 'Serine', 'Valine', 'Isoleucine', 'Proline', 'Threonine', 'Histidine', 'Phenylalanine', 'Glucose', 'Maltose', 'Fructose', 'Trehalose', 'Sodium PCA', 'PCA', 'Sodium Lactate', 'Urea', 'Allantoin', 'Linoleic Acid', 'Oleic Acid', 'Phytosteryl Canola Glycerides', 'Palmitic Acid', 'Stearic Acid', 'Lecithin', 'Triolein', 'Tocopherol', 'Carbomer', 'Isoceteth-20', 'Polysorbate 60', 'Sodium Chloride', 'Citric Acid', 'Trisodium Ethylenediamine Disuccinate', 'Pentylene Glycol', 'Triethanolamine', 'Sodium Hydroxide', 'Phenoxyethanol', 'Chlorphenesin']),
('C-Firma Fresh Vitamin-C Day Serum', 'Drunk Elephant', 'SERUM', '15% L-ascorbic acid daytime serum with ferulic acid and vitamin E.', 'https://www.drunkelephant.com/dw/image/v2/BBSK_PRD/on/demandware.static/-/Sites-itemmaster_drunkelephant/default/dwf4173c32/products/images/2026/February/C-Firma_new_images/C-Firma_new_PDP_1.jpg?sh=1408&sm=fit&sw=1408', 'https://www.drunkelephant.com/collections/serums/c-firma-fresh-vitamin-c-day-serum-812343034358.html', ARRAY['Water/Aqua/Eau', 'Dimethyl Isosorbide', 'Ascorbic Acid', 'Laureth-23', 'Glycerin', 'Tocopherol', 'Lactobacillus/Pumpkin Ferment Extract', 'Sclerocarya Birrea Seed Oil', 'Dipotassium Glycyrrhizate', 'Glycyrrhiza Glabra (Licorice) Root Extract', 'Vitis Vinifera (Grape) Juice Extract', 'Ferulic Acid', 'Phyllanthus Emblica Fruit Extract', 'Camellia Sinensis Leaf Extract', 'Lactobacillus/Punica Granatum Fruit Ferment Extract', 'Propanediol', 'Gluconolactone', 'Sodium Hyaluronate Crosspolymer', 'Sodium Hyaluronate', 'Oryza Sativa (Rice) Bran Extract', 'Glutamylamidoethyl Imidazole', 'Tetrahydrobisdemethoxydiferuloylmethane', 'Tetrahydrodemethoxydiferuloylmethane', 'Tetrahydrodiferuloylmethane', 'Pentylene Glycol', 'Caprylhydroxamic Acid', 'Leuconostoc/Radish Root Ferment Filtrate', 'Sorbic Acid', 'Phenoxyethanol', 'Sodium Benzoate', 'Caprylyl Glycol', 'Chondrus Crispus (Carrageenan) Extract', 'Ethylhexylglycerin']),
('Protini Polypeptide Cream', 'Drunk Elephant', 'MOISTURIZER', 'Peptide moisturizer with amino acids and pygmy waterlily extract.', 'https://www.drunkelephant.com/dw/image/v2/BBSK_PRD/on/demandware.static/-/Sites-itemmaster_drunkelephant/default/dw8edb26bf/products/images/2026/August/Protini/Protini-PDP-01_Hero.jpg?sh=1408&sm=fit&sw=1408', 'https://www.drunkelephant.com/protini-polypeptide-firming-refillable-moisturizer-856556004739.html', ARRAY['Water/Aqua/Eau', 'Dicaprylyl Carbonate', 'Glycerin', 'Cetearyl Alcohol', 'Cetearyl Olivate', 'Sorbitan Olivate', 'Sclerocarya Birrea Seed Oil', 'Bacillus/Folic Acid Ferment Extract', 'Nymphaea Alba Root Extract', 'sh-Oligopeptide-1', 'sh-Oligopeptide-2', 'sh-Polypeptide-1', 'sh-Polypeptide-9', 'sh-Polypeptide-11', 'Copper Palmitoyl Heptapeptide-14', 'Heptapeptide-15 Palmitate', 'Palmitoyl Tetrapeptide-7', 'Palmitoyl Tripeptide-1', 'Alanine', 'Arginine', 'Glycine', 'Histidine', 'Isoleucine', 'Phenylalanine', 'Proline', 'Serine', 'Threonine', 'Valine', 'Acetyl Glutamine', 'Coconut Alkanes', 'Coco-Caprylate/Caprate', 'Sodium Hyaluronate', 'Aspartic Acid', 'Linoleic Acid', 'Linolenic Acid', 'Lecithin', 'Butylene Glycol', 'Polyvinyl Alcohol', 'Sodium Lactate', 'Sodium PCA', 'PCA', 'Sorbitan Isostearate', 'Carbomer', 'Polysorbate 20', 'Polysorbate 60', 'Lactic Acid/Glycolic Acid Copolymer', 'Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer', 'Xanthan Gum', 'Isomalt', '1,2-Hexanediol', 'Caprylyl Glycol', 'Chlorphenesin', 'Phenoxyethanol', 'Tocopherol', 'Sodium Benzoate', 'Phenylpropanol', 'Glyceryl Caprylate', 'Symphytum Officinale Callus Culture Extract']),
('Cicaplast Baume B5+', 'La Roche-Posay', 'MOISTURIZER', 'Multi-purpose soothing balm with panthenol and madecassoside.', 'https://www.laroche-posay-me.com/-/media/project/loreal/brand-sites/lrp/apac/mena/products/cicaplast/cicaplast-baume-b5-plus/larocheposayproductcicaplastbaumeb5100ml3337875816847.png', 'https://www.laroche-posay-me.com/en/cicaplast/cicaplast-baume-b5-plus', ARRAY['AQUA', 'HYDROGENATED POLYISOBUTENE', 'DIMETHICONE', 'GLYCERIN', 'BUTYROSPERMUM PARKII BUTTER / HEA BUTTER', 'PANTHENOL', 'PROPANEDIOL', 'BUTYLENE GLYCOL', 'ALUMINUM STARCH OCTENYLSUCCINATE', 'CETYL PEG/PPG-10/1 DIMETHICONE', 'TRIHYDROXYSTEARIN', 'ZINC GLUCONATE', 'MADECASSOSIDE', 'TRIBIOMA', 'MANGANESE GLUCONATE', 'SILICA', 'ALUMINUM HYDROXIDE', 'MAGNESIUM SULFATE', 'DISODIUM EDTA', 'COPPER GLUCONATE', 'CAPRYLOYL GLYCINE', 'CITRIC ACID', 'ACETYLATED GLYCOL STEARATE', 'POLYGLYCERYL-4 ISOSTEARATE', 'TOCOPHEROL', 'PENTAERYTHRITYL TETRA-DI-T-BUTYL HYDROXYHYDROCINNAMATE', 'CI 77891 / TITANIUM DIOXIDE']);

UPDATE products SET catalog_visible = FALSE, verified_inci = FALSE;

UPDATE products p
SET name = c.product_name,
    category = c.category,
    description = c.description,
    image_url = c.image_url,
    inci_source_url = c.inci_source_url,
    catalog_visible = TRUE,
    verified_inci = TRUE
FROM skinsight_verified_catalog c
WHERE p.brand = c.brand
  AND (p.name = c.product_name OR
       (c.brand = 'The Ordinary' AND p.name = 'Ordinary Niacinamide 10%') OR
       (c.brand = 'The Ordinary' AND p.name = 'Retinol 0.5% Serum') OR
       (c.brand = 'La Roche-Posay' AND p.name = 'Cicaplast Baume B5') OR
       (c.brand = 'Drunk Elephant' AND p.name = 'C-Firma Fresh Day Serum'));

INSERT INTO products (name, brand, category, description, image_url, catalog_visible, verified_inci, inci_source_url)
SELECT c.product_name, c.brand, c.category, c.description, c.image_url, TRUE, TRUE, c.inci_source_url
FROM skinsight_verified_catalog c
WHERE NOT EXISTS (
    SELECT 1 FROM products p
    WHERE p.brand = c.brand AND p.name = c.product_name
);

INSERT INTO ingredients (inci_name, common_name, functions)
SELECT DISTINCT inci_name, inci_name, ARRAY[]::TEXT[]
FROM skinsight_verified_catalog c
CROSS JOIN LATERAL unnest(c.inci_names) AS inci(inci_name)
ON CONFLICT (inci_name) DO NOTHING;

DELETE FROM product_ingredients pi
USING products p
WHERE pi.product_id = p.id
  AND p.catalog_visible = TRUE;

INSERT INTO product_ingredients (product_id, ingredient_id, position)
SELECT p.id, i.id, inci.position::INTEGER
FROM skinsight_verified_catalog c
JOIN products p ON p.brand = c.brand AND p.name = c.product_name
CROSS JOIN LATERAL unnest(c.inci_names) WITH ORDINALITY AS inci(inci_name, position)
JOIN ingredients i ON i.inci_name = inci.inci_name;
