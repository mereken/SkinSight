-- Brand ingredient declarations for the 45 product listings imported by V18.
-- The Round Lab SPF 50+ list is on the Korean product page's LSC_B_03 label.
CREATE TEMP TABLE catalog_formulas (
    brand text NOT NULL,
    name text NOT NULL,
    source_url text NOT NULL,
    ingredients text[] NOT NULL,
    PRIMARY KEY (brand, name)
) ON COMMIT DROP;

INSERT INTO catalog_formulas VALUES
('Anua', 'Azelaic Acid 10 Hyaluron Redness Soothing Serum',
 'https://anua.com/products/azelaic-acid-10-hyaluron-redness-soothing-serum',
 ARRAY['Water', 'Azelaic Acid', 'Propylene Glycol', 'Sodium Hydroxide', 'Dipropylene Glycol', '1,2-Hexanediol', 'Panthenol', 'Hydroxyethylcellulose', 'Betaine Salicylate', 'Glycerin', 'Biosaccharide Gum-1', 'Ethylhexylglycerin', 'Allantoin', 'Dipotassium Glycyrrhizate', 'Melia Azadirachta Leaf Extract', 'Camellia Sinensis Leaf Water', 'Sodium Hyaluronate', 'Melia Azadirachta Flower Extract', 'Niacinamide', 'Aloe Barbadensis Leaf Juice', 'Beta-Glucan', 'Centella Asiatica Extract', 'Centella Asiatica Leaf Extract', 'Centella Asiatica Root Extract', 'Madecassoside', 'Asiaticoside', 'Asiatic Acid', 'Madecassic Acid', 'Squalane', 'Zinc PCA', 'Butylene Glycol', 'Pentylene Glycol', 'Caprylyl/Capryl Glucoside', 'Hydrogenated Lecithin', 'Ceramide NP']),
('Anua', 'Heartleaf 77 Soothing Toner',
 'https://anua.com/products/heartleaf-77-soothing-toner',
 ARRAY['Houttuynia Cordata Flower/Leaf/Stem Water', 'Water', '1,2-Hexanediol', 'Glycerin', 'Betaine', 'Butylene Glycol', 'Isopentyldiol', 'Panthenol', 'Acrylates/C10-30 Alkyl Acrylate Crosspolymer', 'Disodium EDTA', 'Tromethamine', 'Centella Asiatica Extract', 'Arctium Lappa Root Extract', 'Phellinus Linteus Extract', 'Portulaca Oleracea Extract', 'Chamomilla Recutita (Matricaria) Flower Extract', 'Vitex Agnus-Castus Extract', 'Sodium Hyaluronate', 'Hydroxypropyltrimonium Hyaluronate', 'Hydrolyzed Hyaluronic Acid', 'Sodium Acetylated Hyaluronate', 'Hyaluronic Acid', 'Sodium Hyaluronate Crosspolymer', 'Potassium Hyaluronate']),
('Anua', 'Rice 70 Glow Milky Toner',
 'https://anua.com/products/rice-70-glow-milky-toner',
 ARRAY['Oryza Sativa (Rice) Bran Water', 'Butylene Glycol', 'Glycerin', 'Dipropylene Glycol', 'Niacinamide', 'Propanediol', 'Water', '1,2-Hexanediol', 'Methyl Gluceth-20', 'Panthenol', 'Betaine', 'Oryza Sativa (Rice) Extract', 'Hydroxyacetophenone', 'Diphenyl Dimethicone', 'Triethylhexanoin', 'Hydrogenated Lecithin', 'Adenosine', 'Ethylhexylglycerin', 'Carbomer', 'Tromethamine', 'Xanthan Gum', 'Glyceryl Acrylate/Acrylic Acid Copolymer', 'Theobroma Cacao (Cocoa) Seed Extract', 'Sodium Hyaluronate', 'Hydrolyzed Hyaluronic Acid', 'Hyaluronic Acid', 'Dextrin', 'Hydrolyzed Rice Protein', 'Oryza Sativa (Rice) Seed Protein', 'Ceramide NP', 'Sodium Lauroyl Lactylate', 'Arbutin', 'Ascorbic Acid', 'Allantoin', 'Ceramide AP', 'Phytosphingosine', 'Cholesterol', 'Ceramide EOP']),
('Anua', 'Heartleaf Pore Control Cleansing Oil',
 'https://anua.com/products/heartleaf-pore-control-cleansing-oil-200ml',
 ARRAY['Ethylhexyl Palmitate', 'Sorbeth-30 Tetraoleate', 'Sorbitan Sesquioleate', 'Caprylic/Capric Triglyceride', 'Butyl Avocadate', 'Fragrance', 'Helianthus Annuus (Sunflower) Seed Oil', 'Macadamia Ternifolia Seed Oil', 'Olea Europaea (Olive) Fruit Oil', 'Simmondsia Chinensis (Jojoba) Seed Oil', 'Vitis Vinifera (Grape) Seed Oil', 'Caprylyl Glycol', 'Ethylhexylglycerin', 'Curcuma Longa (Turmeric) Root Extract', 'Melia Azadirachta Flower Extract', 'Tocopherol', 'Melia Azadirachta Leaf Extract', 'Houttuynia Cordata Extract', 'Corallina Officinalis Extract', 'Melia Azadirachta Bark Extract', 'Moringa Oleifera Seed Oil', 'Ocimum Sanctum Leaf Extract']),
('Anua', 'Rice 7 Ceramide Hydrating Barrier Serum',
 'https://anua.com/products/rice-ceramide-7-hydrating-barrier-serum',
 ARRAY['Oryza Sativa (Rice) Bran Water', 'Dipropylene Glycol', 'Glycerin', 'Methylpropanediol', 'Water', 'Butylene Glycol', 'Methyl Gluceth-10', 'Niacinamide', '1,2-Hexanediol', 'Panthenol', 'Hydroxyethyl Urea', 'Pentylene Glycol', 'Sodium Polyacrylate', 'Oryza Sativa (Rice) Extract', 'Caprylic/Capric Triglyceride', 'Carbomer', 'Hydrogenated Lecithin', 'Ethylhexylglycerin', 'Polyquaternium-51', 'Adenosine', 'Allantoin', 'Sodium Phytate', 'Xanthan Gum', 'Ceramide NP', 'Sodium Hyaluronate', 'Alpha-Arbutin', 'Angelica Keiskei Extract', 'Corchorus Olitorius Leaf Extract', 'Dioscorea Japonica Root Extract', 'Hibiscus Esculentus Fruit Extract', 'Nelumbo Nucifera Root Extract', 'Beta-Glucan', 'Tocopherol', 'Defatted Rice Bran Extract', 'Arbutin', 'Zinc Stearate', 'Defatted Rice Bran', 'Oryza Sativa (Rice) Bran', 'Hydrolyzed Rice Protein', 'Oryza Sativa (Rice) Seed Protein', 'Honey Extract', 'Hyaluronic Acid', 'Hydrolyzed Hyaluronic Acid']),
('Anua', 'Niacinamide 10% + TXA 4% Serum',
 'https://anua.com/products/niacinamide-10-txa-4-serum-2',
 ARRAY['Water', 'Glycerin', 'Niacinamide', 'Tranexamic Acid', 'Butylene Glycol', 'Diethoxyethyl Succinate', '1,2-Hexanediol', 'Arbutin', 'Sodium Hyaluronate', 'Alpha-Arbutin', 'Coccinia Indica Fruit Extract', 'Eclipta Prostrata Extract', 'Macadamia Integrifolia Seed Oil', 'Olea Europaea (Olive) Fruit Oil', 'Simmondsia Chinensis (Jojoba) Seed Oil', 'Vitis Vinifera (Grape) Seed Oil', 'Theobroma Cacao (Cocoa) Extract', 'Hydrolyzed Hyaluronic Acid', 'Chamaecyparis Obtusa Leaf Extract', 'Prunus Persica (Peach) Flower Extract', 'Camellia Sinensis Seed Oil', 'Yeast Ferment Extract', 'Centella Asiatica Extract', 'Artemisia Princeps Leaf Extract', 'Candida Bombicola/Glucose/Methyl Rapeseedate Ferment', 'Hyaluronic Acid', 'Pentylene Glycol', 'Betaine Salicylate', 'Sucrose Palmitate', 'Hydrogenated Lecithin', 'Gellan Gum', 'Sodium Phytate', 'Cellulose', 'Caprylic/Capric Triglyceride', 'Panthenol', 'Cyanocobalamin', 'Polyglutamic Acid', '3-O-Ethyl Ascorbic Acid', 'Ceramide NP', 'Dextrin', 'Asiaticoside', 'Madecassic Acid', 'Asiatic Acid', 'Dimethylsilanol Hyaluronate', 'Hydrolyzed Sodium Hyaluronate', 'Potassium Hyaluronate', 'Hydroxypropyltrimonium Hyaluronate', 'Sodium Hyaluronate Crosspolymer', 'Sodium Hyaluronate Dimethylsilanol', 'Sodium Acetylated Hyaluronate', 'Xanthan Gum']),
('Anua', 'PDRN Hyaluronic Acid 100 Moisturizing Cream',
 'https://anua.com/products/pdrn-hyaluronic-acid-100-moisturizing-cream',
 ARRAY['Water', 'Squalane', 'Glycerin', 'Hydrolyzed Collagen', '1,2-Hexanediol', 'Methylpropanediol', 'Ethylhexylglycerin', 'Niacinamide', 'Butylene Glycol', 'Sodium DNA', 'Pentylene Glycol', 'PVM/MA Copolymer', 'Carbomer', 'Diphenylsiloxy Phenyl Trimethicone', 'PCA Dimethicone', 'Behenyl Alcohol', 'Ammonium Acryloyldimethyltaurate/VP Copolymer', 'Propanediol', 'C14-22 Alcohols', 'C12-20 Alkyl Glucoside', 'Diglycerin', 'Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer', 'Acrylates/C10-30 Alkyl Acrylate Crosspolymer', 'C12-13 Alketh-9', 'Melia Azadirachta Leaf Extract', 'Melia Azadirachta Flower Extract', 'Coccinia Indica Fruit Extract', 'Solanum Melongena (Eggplant) Fruit Extract', 'Aloe Barbadensis Flower Extract', 'Ocimum Sanctum Leaf Extract', 'Corallina Officinalis Extract', 'Curcuma Longa (Turmeric) Root Extract', 'Sodium Hyaluronate', 'Dimethylsilanol Hyaluronate', 'Hydrolyzed Hyaluronic Acid', 'Hydrolyzed Sodium Hyaluronate', 'Potassium Hyaluronate', 'Hyaluronic Acid', 'Hydroxypropyltrimonium Hyaluronate', 'Sodium Hyaluronate Crosspolymer', 'Sodium Hyaluronate Dimethylsilanol', 'Sodium Acetylated Hyaluronate', 'Adenosine', 'Sodium Phytate', 'Aminomethyl Propanediol', 'Madecassoside', 'Asiaticoside', 'Centella Asiatica Leaf Extract']),
('Anua', '8 Hyaluronic Acid Moisturizing Gentle Gel Cleanser',
 'https://anua.com/products/8-hyaluronic-acid-moisturizing-gentle-gel-cleanser',
 ARRAY['Water', 'Coco-Betaine', 'Sodium Cocoyl Alaninate', 'Potassium Cocoyl Glycinate', 'Acrylates Copolymer', 'Glycerin', '1,2-Hexanediol', 'Propanediol', 'Polyglyceryl-4 Caprate', 'Caprylyl Glycol', 'Hydroxyacetophenone', 'Tromethamine', 'Glyceryl Glucoside', 'Disodium EDTA', 'Hydrolyzed Hyaluronic Acid', 'Squalane', 'Ectoin', 'Citric Acid', 'Hydrolyzed Vegetable Protein', 'Maltodextrin', 'Hydrogenated Lecithin', 'Ceramide NP', 'Butylene Glycol', 'Hyaluronic Acid', 'Hydrolyzed Sodium Hyaluronate', 'Sodium Hyaluronate', 'Potassium Hyaluronate', 'Hydroxypropyltrimonium Hyaluronate', 'Sodium Hyaluronate Crosspolymer', 'Sodium Acetylated Hyaluronate']),
('Anua', 'Heartleaf Quercetinol Pore Deep Cleansing Foam International',
 'https://anua.com/products/heartleaf-quercetinol-pore-deep-cleansing-foam',
 ARRAY['Houttuynia Cordata Flower/Leaf/Stem Water', 'Glycerin', 'Sodium Cocoyl Glycinate', 'Water', 'Sodium Lauroyl Glutamate', 'Disodium Cocoamphodiacetate', 'Coco-Glucoside', 'Decyl Glucoside', 'Hectorite', 'Sodium Chloride', '1,2-Hexanediol', 'Betaine Salicylate', 'Potassium Benzoate', 'Houttuynia Cordata Powder', 'Polyquaternium-67', 'Acrylates/C10-30 Alkyl Acrylate Crosspolymer', 'Butylene Glycol', 'Gardenia Florida Fruit Extract', 'Dextrin', 'Disodium EDTA', 'Eucalyptus Globulus Leaf Oil', 'Ethylhexylglycerin', 'Sodium Acetate', 'Isopropyl Alcohol', 'Pinus Palustris Leaf Extract', 'Ulmus Davidiana Root Extract', 'Oenothera Biennis (Evening Primrose) Flower Extract', 'Pueraria Lobata Root Extract', 'Pentylene Glycol', 'Capryloyl Salicylic Acid', 'Tocopherol', 'Hydrolyzed Hyaluronic Acid', 'Hyaluronic Acid', 'Hydrolyzed Sodium Hyaluronate', 'Sodium Hyaluronate', 'Potassium Hyaluronate', 'Hydroxypropyltrimonium Hyaluronate', 'Sodium Hyaluronate Crosspolymer', 'Sodium Acetylated Hyaluronate', 'Quercetin']),
('Bioderma', 'Sensibio H2O Micellar Water',
 'https://www.bioderma.us/en/p/sensibio-h2o-micellar-water.html',
 ARRAY['AQUA/WATER/EAU', 'PEG-6 CAPRYLIC/CAPRIC GLYCERIDES', 'FRUCTOOLIGOSACCHARIDES', 'MANNITOL', 'XYLITOL', 'RHAMNOSE', 'CUCUMIS SATIVUS (CUCUMBER) FRUIT EXTRACT', 'PROPYLENE GLYCOL', 'CETRIMONIUM BROMIDE', 'DISODIUM EDTA']),
('Bioderma', 'Sensibio Gel Moussant',
 'https://www.bioderma.us/en/p/all-products/face-care/face-cleanser/sensibio-foaming-gel.html',
 ARRAY['AQUA/WATER/EAU', 'SODIUM COCOAMPHOACETATE', 'PROPANEDIOL', 'SODIUM LAUROYL SARCOSINATE', 'CITRIC ACID', 'COCO-GLUCOSIDE', 'GLYCERYL OLEATE', 'SODIUM CITRATE', 'PEG-90 GLYCERYL ISOSTEARATE', 'MANNITOL', 'XYLITOL', 'LAURETH-2', 'RHAMNOSE', 'FRUCTOOLIGOSACCHARIDES', 'TOCOPHEROL', 'HYDROGENATED PALMGLYCERIDES CITRATE', 'LECITHIN', 'ASCORBYL PALMITATE']),
('Bioderma', 'Sébium Gel Moussant France',
 'https://www.bioderma.fr/content/bioderma/fr/fr/products/product-page.html/sebium-gel-moussant.html',
 ARRAY['AQUA/WATER/EAU', 'SODIUM COCOAMPHOACETATE', 'SODIUM LAURETH SULFATE', 'METHYLPROPANEDIOL', 'DISODIUM EDTA', 'LACTIC ACID', 'ZINC SULFATE', 'SODIUM CHLORIDE', 'COPPER SULFATE', 'FRAGRANCE (PARFUM)', 'POTASSIUM SORBATE', 'XYLITOL', 'FRUCTOOLIGOSACCHARIDES', 'MANNITOL', 'RHAMNOSE', 'PROPYLENE GLYCOL', 'SODIUM HYDROXIDE', 'GINKGO BILOBA LEAF EXTRACT']),
('Bioderma', 'Sensibio H2O AR Micellar Water',
 'https://www.bioderma.com.ph/our-products/sensibio/h2o-ar',
 ARRAY['AQUA/WATER/EAU', 'PEG-6 CAPRYLIC/CAPRIC GLYCERIDES', 'ALOE BARBADENSIS LEAF EXTRACT', 'CUCUMIS SATIVUS (CUCUMBER) FRUIT EXTRACT', 'MANNITOL', 'XYLITOL', 'RHAMNOSE', 'FRUCTOOLIGOSACCHARIDES', 'LECITHIN', 'GINKGO BILOBA LEAF EXTRACT', 'CAMELLIA SINENSIS LEAF EXTRACT', 'PROPYLENE GLYCOL', 'DISODIUM EDTA', 'CETRIMONIUM BROMIDE', 'SODIUM HYDROXIDE', 'CITRIC ACID']),
('Bioderma', 'Créaline H2O',
 'https://www.bioderma.fr/content/bioderma/fr/fr/products/product-page.html/crealine-h2o.html',
 ARRAY['AQUA/WATER/EAU', 'PEG-6 CAPRYLIC/CAPRIC GLYCERIDES', 'DISODIUM EDTA', 'CETRIMONIUM BROMIDE', 'PROPYLENE GLYCOL', 'CUCUMIS SATIVUS (CUCUMBER) FRUIT EXTRACT', 'FRUCTOOLIGOSACCHARIDES', 'MANNITOL', 'XYLITOL', 'RHAMNOSE']),
('Bioderma', 'Atoderm Ultra Cream',
 'https://www.bioderma.us/en/p/all-products/body-care/body-cream-and-care/atoderm-ultra-cream.html',
 ARRAY['AQUA/WATER/EAU', 'PARAFFINUM LIQUIDUM/MINERAL OIL/HUILE MINERALE', 'GLYCERIN', 'BRASSICA CAMPESTRIS (RAPESEED) SEED OIL', 'SODIUM POLYACRYLATE', 'PENTYLENE GLYCOL', 'CETEARYL ALCOHOL', '1,2-HEXANEDIOL', 'CAPRYLYL GLYCOL', 'ACRYLATES/C10-30 ALKYL ACRYLATE CROSSPOLYMER', 'SODIUM CITRATE', 'XYLITOL', 'CETEARYL GLUCOSIDE', 'MANNITOL', 'TOCOPHEROL', 'RHAMNOSE', 'XYLITYLGLUCOSIDE', 'HELIANTHUS ANNUUS (SUNFLOWER) SEED OIL', 'ANHYDROXYLITOL', 'NIACINAMIDE', 'GLUCOSE', 'FRUCTOOLIGOSACCHARIDES', 'CAPRYLIC/CAPRIC TRIGLYCERIDE', 'LAMINARIA OCHROLEUCA EXTRACT']),
('Bioderma', 'Sébium Hydra',
 'https://www.bioderma.us/content/bioderma/us/en/products/product-page.html/sebium-hydra.html',
 ARRAY['AQUA/WATER/EAU', 'CAPRYLYL/CAPRYL GLUCOSIDE', 'BUTYROSPERMUM PARKII (SHEA) OIL', 'GLYCERIN', 'METHYLPROPANEDIOL', 'DISODIUM COCOYL GLUTAMATE', 'CITRIC ACID', 'PENTYLENE GLYCOL', 'SCLEROTIUM GUM', 'XANTHAN GUM', 'CAPRYLYL GLYCOL', 'PROPANEDIOL', 'SODIUM CITRATE', 'FRAGRANCE (PARFUM)']),
('Bioderma', 'Sébium H2O Micellar Water',
 'https://www.bioderma.us/en/p/sebium-h2o.html',
 ARRAY['AQUA/WATER/EAU', 'PEG-6 CAPRYLIC/CAPRIC GLYCERIDES', 'SODIUM CITRATE', 'ZINC GLUCONATE', 'COPPER SULFATE', 'GINKGO BILOBA LEAF EXTRACT', 'MANNITOL', 'XYLITOL', 'RHAMNOSE', 'FRUCTOOLIGOSACCHARIDES', 'PROPYLENE GLYCOL', 'CITRIC ACID', 'DISODIUM EDTA', 'CETRIMONIUM BROMIDE', 'FRAGRANCE (PARFUM)']),
('Bioderma', 'Sensibio Micellar Face Cleansing Oil',
 'https://www.bioderma.co.uk/our-products/sensibio/micellar-cleansing-oil',
 ARRAY['ETHYLHEXYL PALMITATE', 'BRASSICA CAMPESTRIS (RAPESEED) SEED OIL', 'POLYGLYCERYL-4 OLEATE', 'AQUA/WATER/EAU', 'SODIUM PCA', 'PROPANEDIOL', 'CAPRYLIC/CAPRIC TRIGLYCERIDE', 'BENZOTRIAZOLYL DODECYL P-CRESOL', 'TOCOPHEROL', 'HELIANTHUS ANNUUS (SUNFLOWER) SEED OIL', 'LAMINARIA OCHROLEUCA EXTRACT', 'STEARYL GLYCYRRHETINATE']),
('CeraVe', 'Foaming Facial Cleanser US & Canada',
 'https://www.cerave.com/skincare/cleansers/foaming-facial-cleanser/',
 ARRAY['AQUA / WATER / EAU', 'COCAMIDOPROPYL HYDROXYSULTAINE', 'GLYCERIN', 'SODIUM LAUROYL SARCOSINATE', 'PEG-150 PENTAERYTHRITYL TETRASTEARATE', 'NIACINAMIDE', 'PEG-6 CAPRYLIC/CAPRIC GLYCERIDES', 'SODIUM METHYL COCOYL TAURATE', 'PROPYLENE GLYCOL', 'CERAMIDE NP', 'CERAMIDE AP', 'CERAMIDE EOP', 'CARBOMER', 'METHYLPARABEN', 'SODIUM CHLORIDE', 'SODIUM LAUROYL LACTYLATE', 'CHOLESTEROL', 'DISODIUM EDTA', 'PROPYLPARABEN', 'CITRIC ACID', 'TETRASODIUM EDTA', 'HYDROLYZED HYALURONIC ACID', 'PHYTOSPHINGOSINE', 'XANTHAN GUM']),
('CeraVe', 'Hydrating Facial Cleanser US',
 'https://www.cerave.com/en-us/skincare/cleansers/hydrating-facial-cleanser',
 ARRAY['Aqua / Water / Eau', 'Glycerin', 'Cetearyl Alcohol', 'Peg-40 Stearate', 'Stearyl Alcohol', 'Potassium Phosphate', 'Ceramide NP', 'Ceramide AP', 'Ceramide EOP', 'Carbomer', 'Glyceryl Stearate', 'Behentrimonium Methosulfate', 'Sodium Lauroyl Lactylate', 'Sodium Hyaluronate', 'Cholesterol', 'Phenoxyethanol', 'Disodium EDTA', 'Dipotassium Phosphate', 'Tocopherol', 'Phytosphingosine', 'Xanthan Gum', 'Cetyl Alcohol', 'Polysorbate 20', 'Ethylhexylglycerin']),
('CeraVe', 'Moisturizing Cream',
 'https://www.cerave.com/en-us/skincare/moisturizers/moisturizing-cream',
 ARRAY['AQUA / WATER / EAU', 'GLYCERIN', 'CETEARYL ALCOHOL', 'CAPRYLIC/CAPRIC TRIGLYCERIDE', 'CETYL ALCOHOL', 'CETEARETH-20', 'PETROLATUM', 'POTASSIUM PHOSPHATE', 'CERAMIDE NP', 'CERAMIDE AP', 'CERAMIDE EOP', 'CARBOMER', 'DIMETHICONE', 'BEHENTRIMONIUM METHOSULFATE', 'SODIUM LAUROYL LACTYLATE', 'SODIUM HYALURONATE', 'CHOLESTEROL', 'PHENOXYETHANOL', 'DISODIUM EDTA', 'DIPOTASSIUM PHOSPHATE', 'TOCOPHEROL', 'PHYTOSPHINGOSINE', 'XANTHAN GUM', 'ETHYLHEXYLGLYCERIN']),
('CeraVe', 'Daily Moisturizing Lotion for Normal to Dry Skin USA',
 'https://www.cerave.com/skincare/moisturizers/daily-moisturizing-lotion',
 ARRAY['AQUA / WATER / EAU', 'GLYCERIN', 'CAPRYLIC/CAPRIC TRIGLYCERIDE', 'CETEARYL ALCOHOL', 'CETYL ALCOHOL', 'DIMETHICONE', 'PHENOXYETHANOL', 'POLYSORBATE 20', 'CETEARETH-20', 'BEHENTRIMONIUM METHOSULFATE', 'POLYGLYCERYL-3 DIISOSTEARATE', 'SODIUM LAUROYL LACTYLATE', 'ETHYLHEXYLGLYCERIN', 'POTASSIUM PHOSPHATE', 'DISODIUM EDTA', 'DIPOTASSIUM PHOSPHATE', 'CERAMIDE NP', 'CERAMIDE AP', 'PHYTOSPHINGOSINE', 'CHOLESTEROL', 'XANTHAN GUM', 'CARBOMER', 'SODIUM HYALURONATE', 'TOCOPHEROL', 'CERAMIDE EOP']),
('CeraVe', 'Renewing SA Cleanser',
 'https://www.cerave.com/skincare/cleansers/renewing-sa-cleanser',
 ARRAY['Aqua/Water/Eau', 'Cocamidopropyl Hydroxysultaine', 'Glycerin', 'Sodium Lauroyl Sarcosinate', 'Niacinamide', 'Gluconolactone', 'Peg-150 Pentaerythrityl Tetrastearate', 'Sodium Methyl Cocoyl Taurate', 'Zea Mays Oil/Corn Oil', 'Ceramide NP', 'Ceramide AP', 'Ceramide EOP', 'Carbomer', 'Calcium Gluconate', 'Sodium Chloride', 'Salicylic Acid', 'Sodium Benzoate', 'Sodium Lauroyl Lactylate', 'Cholecalciferol', 'Cholesterol', 'Phenoxyethanol', 'Disodium Edta', 'Tetrasodium Edta', 'Hydrolyzed Hyaluronic Acid', 'Phytosphingosine', 'Xanthan Gum', 'Ethylhexylglycerin']),
('CeraVe', 'Acne Control Cleanser US',
 'https://www.cerave.com/skincare/cleansers/acne-salicylic-acid-cleanser',
 ARRAY['Salicylic Acid', 'WATER', 'SODIUM LAUROYL SARCOSINATE', 'COCAMIDOPROPYL HYDROXYSULTAINE', 'GLYCERIN', 'NIACINAMIDE', 'GLUCONOLACTONE', 'SODIUM METHYL COCOYL TAURATE', 'PEG-150 PENTAERYTHRITYL TETRASTEARATE', 'CERAMIDE NP', 'CERAMIDE AP', 'CERAMIDE EOP', 'CARBOMER', 'CALCIUM GLUCONATE', 'TRIETHYL CITRATE', 'SODIUM BENZOATE', 'SODIUM HYDROXIDE', 'SODIUM LAUROYL LACTYLATE', 'CHOLESTEROL', 'TETRASODIUM EDTA', 'CAPRYLYL GLYCOL', 'HYDROLYZED HYALURONIC ACID', 'TRISODIUM ETHYLENEDIAMINE DISUCCINATE', 'XANTHAN GUM', 'HECTORITE', 'PHYTOSPHINGOSINE', 'BENZOIC ACID']),
('CeraVe', 'PM Facial Moisturizing Lotion US',
 'https://www.cerave.com/skincare/moisturizers/pm-facial-moisturizing-lotion',
 ARRAY['AQUA / WATER / EAU', 'GLYCERIN', 'CAPRYLIC/CAPRIC TRIGLYCERIDE', 'NIACINAMIDE', 'CETEARYL ALCOHOL', 'POTASSIUM PHOSPHATE', 'CERAMIDE NP', 'CERAMIDE AP', 'CERAMIDE EOP', 'CARBOMER', 'DIMETHICONE', 'CETEARETH-20', 'BEHENTRIMONIUM METHOSULFATE', 'SODIUM LAUROYL LACTYLATE', 'SODIUM HYALURONATE', 'CHOLESTEROL', 'PHENOXYETHANOL', 'DISODIUM EDTA', 'DIPOTASSIUM PHOSPHATE', 'CAPRYLYL GLYCOL', 'PHYTOSPHINGOSINE', 'XANTHAN GUM', 'POLYGLYCERYL-3 DIISOSTEARATE', 'ETHYLHEXYLGLYCERIN']),
('CeraVe', 'Hydrating Cream-To-Foam Cleanser USA',
 'https://www.cerave.com/skincare/cleansers/hydrating-cream-to-foam-cleanser',
 ARRAY['Aqua / Water / Eau', 'Glycerin', 'Sodium Methyl Cocoyl Taurate', 'Coco-Betaine', 'Sodium Cocoyl Isethionate', 'Sodium Chloride', 'Pca', 'Ppg-5-Ceteth-20', 'Peg-100 Stearate', 'Peg-150 Pentaerythrityl Tetrastearate', 'Peg-6 Caprylic/Capric Glycerides', 'Peg-30 Dipolyhydroxystearate', 'Ci 77891 / Titanium Dioxide', 'Aspartic Acid', 'Ceramide Np', 'Ceramide Ap', 'Ceramide Eop', 'Sorbitan Isostearate', 'Carbomer', 'Glycol Distearate', 'Glyceryl Stearate', 'Glyceryl Oleate', 'Glycine', 'Trideceth-6', 'Cetearyl Alcohol', 'Behentrimonium Methosulfate', 'Threonine', 'Sodium Hydroxide', 'Salicylic Acid', 'Sodium Pca', 'Sodium Lactate', 'Arginine', 'Sodium Lauroyl Lactylate', 'Serine', 'Sodium Benzoate', 'Valine', 'Sodium Hyaluronate', 'Proline', 'Isoleucine', 'Cholesterol', 'Phenoxyethanol', 'Alanine', 'Phenylalanine', 'Coconut Acid', 'Coco-Glucoside', 'Chlorphenesin', 'Disodium Edta', 'Hydroxyethyl Urea', 'Citric Acid', 'Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer', 'Caprylyl Glycol', 'Phytosphingosine', 'Xanthan Gum', 'Histidine', 'Acrylates/C10-30 Alkyl Acrylate Crosspolymer', 'Polyquaternium-53', 'Polyquaternium-39', 'Polysorbate 60', 'Ethylhexylglycerin', 'Benzoic Acid']),
('CeraVe', 'Resurfacing Retinol Serum USA',
 'https://www.cerave.com/skincare/facial-serums/resurfacing-retinol-serum',
 ARRAY['AQUA/WATER/EAU', 'PROPANEDIOL', 'DIMETHICONE', 'CETEARYL ETHYLHEXANOATE', 'NIACINAMIDE', 'AMMONIUM POLYACRYLOYLDIMETHYL TAURATE', 'DIPOTASSIUM GLYCYRRHIZATE', 'HYDROGENATED LECITHIN', 'POTASSIUM PHOSPHATE', 'CERAMIDE NP', 'CERAMIDE AP', 'CERAMIDE EOP', 'CARBOMER', 'CETEARYL ALCOHOL', 'BEHENTRIMONIUM METHOSULFATE', 'DIMETHICONOL', 'LECITHIN', 'SODIUM CITRATE', 'RETINOL', 'SODIUM HYALURONATE', 'SODIUM LAUROYL LACTYLATE', 'CHOLESTEROL', 'PHENOXYETHANOL', 'ALCOHOL', 'ISOPROPYL MYRISTATE', 'CAPRYLYL GLYCOL', 'CITRIC ACID', 'TRISODIUM ETHYLENEDIAMINE DISUCCINATE', 'PENTYLENE GLYCOL', 'PHYTOSPHINGOSINE', 'XANTHAN GUM', 'POLYSORBATE 20', 'ETHYLHEXYLGLYCERIN']),
('Round Lab', '1025 Dokdo Cleanser',
 'https://roundlab.com/products/1025-dokdo-cleanser',
 ARRAY['Water', 'Sodium Cocoyl Isethionate', 'Glycerin', 'Sodium Methyl Cocoyl Taurate', 'Coco-Betaine', 'Potassium Cocoyl Glycinate', 'Potassium Benzoate', 'Sodium Chloride', 'Polyquaternium-67', 'Potassium Cocoate', 'Citric Acid', 'Fructooligosaccharides', 'Saccharide Hydrolysate', 'Disodium EDTA', 'Pullulan', '1,2-Hexanediol', 'Allantoin', 'Panthenol', 'Sea Water', 'Sodium Acetate', 'Butylene Glycol', 'Chamomilla Recutita (Matricaria) Flower Oil', 'Caprylic/Capric Triglyceride', 'Beta-Glucan', 'Phosphatidylcholine', 'Hyaluronic Acid', 'Ethylhexylglycerin', 'Ceramide NP', 'Glycine', 'Hydrolyzed Hyaluronic Acid', 'Glutamic Acid', 'Serine', 'Sodium Hyaluronate', 'Lysine', 'Alanine', 'Arginine', 'Threonine', 'Proline']),
('Round Lab', '1025 Dokdo Toner',
 'https://roundlab.com/products/1025-dokdo-toner',
 ARRAY['Water', 'Butylene Glycol', 'Glycerin', 'Pentylene Glycol', 'Propanediol', 'Chondrus Crispus Extract', 'Saccharum Officinarum (Sugarcane) Extract', 'Sea Water', '1,2-Hexanediol', 'Protease', 'Betaine', 'Panthenol', 'Ethylhexylglycerin', 'Allantoin', 'Xanthan Gum', 'Disodium EDTA']),
('Round Lab', 'Birch Moisturizing Sunscreen SPF 50+ PA++++',
 'https://roundlab.co.kr/product/자작나무-수분-선크림-50ml/138',
 ARRAY['Water', 'Dibutyl Adipate', 'Propanediol', 'Diethylamino Hydroxybenzoyl Hexyl Benzoate', 'Polymethylsilsesquioxane', 'Ethylhexyl Triazone', 'Niacinamide', 'Methylene Bis-Benzotriazolyl Tetramethylbutylphenol', 'Coco-Caprylate/Caprate', 'Caprylyl Methicone', 'Diethylhexyl Butamido Triazone', 'Glycerin', '1,2-Hexanediol', 'Butylene Glycol', 'Betula Platyphylla Japonica Juice', 'Sodium Hyaluronate', 'Hyaluronic Acid', 'Glyceryl Glucoside', 'Dipotassium Glycyrrhizate', 'Allantoin', 'Portulaca Oleracea Extract', 'Artemisia Annua Extract', 'Pinus Sylvestris Leaf Oil', 'Anthemis Nobilis Flower Oil', 'Acrylates/C10-30 Alkyl Acrylate Crosspolymer', 'Sodium Stearoyl Glutamate', 'Polyacrylate Crosspolymer-6', 'Ethylhexylglycerin', 'Ascorbic Acid', 'Adenosine', 'Pentylene Glycol', 'Behenyl Alcohol', 'Poly C10-30 Alkyl Acrylate', 'Polyglyceryl-3 Methylglucose Distearate', 'Decyl Glucoside', 'Tromethamine', 'Xanthan Gum', 't-Butyl Alcohol', 'Tocopherol', 'Carbomer']),
('Round Lab', 'Birch Juice Moisturizing Cream',
 'https://roundlab.com/products/birch-moisturizing-cream',
 ARRAY['Water', 'Glycerin', 'Isononyl Isononanoate', 'Isododecane', '1,2-Hexanediol', 'Pentylene Glycol', 'Polydecene', 'Betula Platyphylla Japonica Juice', 'Jojoba Esters', 'Panthenol', 'Glyceryl Glucoside', 'Acacia Senegal Gum', 'Hydrolyzed Hibiscus Esculentus Extract', 'Sodium Hyaluronate', 'Hyaluronic Acid', 'Lupinus Albus Seed Extract', 'Moringa Oleifera Seed Extract', 'Melia Azadirachta Leaf Extract', 'Melia Azadirachta Flower Extract', 'Coccinia Indica Fruit Extract', 'Aloe Barbadensis Flower Extract', 'Solanum Melongena (Eggplant) Fruit Extract', 'Ocimum Sanctum Leaf Extract', 'Corallina Officinalis Extract', 'Curcuma Longa (Turmeric) Root Extract', 'Ascorbic Acid', 'Pentaerythrityl Tetraethylhexanoate', 'Ammonium Acryloyldimethyltaurate/VP Copolymer', 'Polyglyceryl-3 Methylglucose Distearate', 'Acrylates/C10-30 Alkyl Acrylate Crosspolymer', 'Tromethamine', 'Glyceryl Acrylate/Acrylic Acid Copolymer', 'Ethylhexylglycerin', 'Agar', 'Dipotassium Glycyrrhizate', 'Glyceryl Caprylate', 'Butylene Glycol', 'Disodium EDTA']),
('Round Lab', 'Birch Juice Moisturising Cleanser',
 'https://roundlab.com/products/birch-moisturizing-cleanser',
 ARRAY['Water', 'Glycerin', 'Sodium Cocoyl Alaninate', 'Lauryl Hydroxysultaine', 'Disodium Cocoamphodiacetate', 'Sodium Methyl Cocoyl Taurate', 'Acrylates/C10-30 Alkyl Acrylate Crosspolymer', 'Betula Platyphylla Japonica Juice', 'Butylene Glycol', 'Sodium Hyaluronate', 'Hyaluronic Acid', 'Sodium Chloride', 'Glyceryl Glucoside', 'Ascorbic Acid', '1,2-Hexanediol', 'Artemisia Annua Extract', 'Anthemis Nobilis Flower Oil', 'Pinus Sylvestris Leaf Oil', 'Quillaja Saponaria Bark Extract', 'Caprylyl Glycol', 'Coco-Glucoside', 'Glyceryl Caprylate', 'Sodium Cocoyl Isethionate', 'Hexylene Glycol', 'Citric Acid', 'Disodium EDTA']),
('Round Lab', '1025 Dokdo Cleansing Oil',
 'https://roundlab.com/products/1025-dokdo-cleansing-oil',
 ARRAY['Water', 'Oenothera Biennis (Evening Primrose) Oil', 'Limnanthes Alba (Meadowfoam) Seed Oil', 'Persea Gratissima (Avocado) Oil', 'Vitis Vinifera (Grape) Seed Oil', 'Canola Oil', 'Macadamia Integrifolia Seed Oil', 'Sea Water', 'Butylene Glycol', 'Allantoin', 'Panthenol', '1,2-Hexanediol', 'Caprylic/Capric Triglyceride', 'Phosphatidylcholine', 'Hyaluronic Acid', 'Ceramide NP', 'Glycine', 'Hydrolyzed Hyaluronic Acid', 'Glutamic Acid', 'Serine', 'Sodium Hyaluronate', 'Lysine', 'Alanine', 'Arginine', 'Threonine', 'Proline', 'Citrus Aurantium Bergamia (Bergamot) Fruit Oil', 'Salvia Officinalis (Sage) Oil', 'Tocopherol', 'Limonene', 'Linalool']),
('Round Lab', 'Birch Juice Moisturizing Toner',
 'https://roundlab.com/products/birch-moisturizing-toner',
 ARRAY['Water', 'Glycine', 'Propanediol', 'Glycereth-26', 'Pentylene Glycol', 'Betula Platyphylla Japonica Juice', '1,2-Hexanediol', 'Chondrus Crispus Extract', 'Saccharum Officinarum (Sugarcane) Extract', 'Sodium Hyaluronate', 'Hyaluronic Acid', 'Panthenol', 'Tromethamine', 'Dipotassium Glycyrrhizate', 'Glyceryl Caprylate', 'Glyceryl Glucoside', 'Butylene Glycol', 'Ascorbic Acid', 'Carbomer', 'Xanthan Gum', 'Disodium EDTA']),
('Round Lab', '1025 Dokdo Cream',
 'https://roundlab.com/products/1025-dokdo-cream',
 ARRAY['Water', 'Glycerin', 'Caprylic/Capric Triglyceride', 'Dipropylene Glycol', 'Hydrogenated Poly(C6-14 Olefin)', 'Cetearyl Alcohol', 'Methyl Trimethicone', '1,2-Hexanediol', 'Caprylyl Methicone', 'Phenyl Trimethicone', 'C12-16 Alcohols', 'Butyrospermum Parkii (Shea) Butter', 'Sea Water', 'Chondrus Crispus Extract', 'Saccharum Officinarum (Sugarcane) Extract', 'Hyaluronic Acid', 'Hydrolyzed Hyaluronic Acid', 'Sodium Hyaluronate', 'Glyceryl Stearate SE', 'Ceramide AP', 'Ceramide AS', 'Ceramide EOP', 'Ceramide NP', 'Ceramide NS', 'Polymethylsilsesquioxane', 'Palmitic Acid', 'Cetearyl Glucoside', 'Cetearyl Olivate', 'Sorbitan Olivate', 'Hydrogenated Lecithin', 'Copernicia Cerifera (Carnauba) Wax', 'Stearic Acid', 'Ammonium Acryloyldimethyltaurate/VP Copolymer', 'Ethylhexylglycerin', 'Glyceryl Caprylate', 'Allantoin', 'Panthenol', 'Butylene Glycol', 'Beta-Glucan', 'Cholesterol', 'Phytosphingosine', 'Disodium EDTA']),
('Round Lab', '1025 Dokdo Lotion',
 'https://roundlab.com/products/1025-dokdo-lotion',
 ARRAY['Water', 'Glycerin', 'Macadamia Integrifolia Seed Oil', '1,2-Hexanediol', 'Pentylene Glycol', 'Chondrus Crispus Extract', 'Saccharum Officinarum (Sugarcane) Extract', 'Sea Water', 'Hyaluronic Acid', 'Hydrolyzed Hyaluronic Acid', 'Sodium Hyaluronate', 'Panthenol', 'Squalane', 'Butylene Glycol', 'Polyglyceryl-3 Methylglucose Distearate', 'Glyceryl Stearate', 'Hydrogenated Polydecene', 'Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer', 'Jojoba Esters', 'Caprylyl Glycol', 'Tromethamine', 'Sodium Phytate', 'Tocopherol', 'Sodium Carboxymethyl Beta-Glucan', 'Ethylhexylglycerin', 'Cetearyl Alcohol', 'Carbomer']),
('The Ordinary', 'Niacinamide 10% + Zinc 1%',
 'https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html',
 ARRAY['Aqua (Water)', 'Niacinamide', 'Pentylene Glycol', 'Zinc PCA', 'Dimethyl Isosorbide', 'Tamarindus Indica Seed Gum', 'Xanthan Gum', 'Isoceteth-20', 'Ethoxydiglycol', 'Phenoxyethanol', 'Chlorphenesin']),
('The Ordinary', 'Hyaluronic Acid 2% + B5 Serum',
 'https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-with-ceramides-100637.html',
 ARRAY['Aqua (Water)', 'Sodium Hyaluronate', 'Propanediol', 'Pentylene Glycol', 'Hydrolyzed Hyaluronic Acid', 'Sodium Hyaluronate Crosspolymer', 'Phospholipids', 'Sphingolipids', 'Panthenol', 'Ahnfeltiopsis Concinna Extract', 'Glycerin', 'Polysorbate 20', 'Citric Acid', 'Sodium Citrate', 'p-Anisic Acid', 'Tocopherol', 'Trisodium Ethylenediamine Disuccinate', 'Caprylyl Glycol', 'Ethoxydiglycol', 'Ethylhexylglycerin', 'Hexylene Glycol', 'Phenoxyethanol', 'Chlorphenesin']),
('The Ordinary', 'Azelaic Acid Suspension 10%',
 'https://theordinary.com/en-us/azelaic-acid-suspension-10-exfoliator-100407.html',
 ARRAY['Aqua (Water)', 'Isodecyl Neopentanoate', 'Dimethicone', 'Azelaic Acid', 'Dimethicone/Bis-Isobutyl Ppg-20 Crosspolymer', 'Dimethyl Isosorbide', 'Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer', 'Polysilicone-11', 'Isohexadecane', 'Tocopherol', 'Trisodium Ethylenediamine Disuccinate', 'Isoceteth-20', 'Polysorbate 60', 'Triethanolamine', 'Ethoxydiglycol', 'Phenoxyethanol', 'Chlorphenesin']),
('The Ordinary', 'Natural Moisturizing Factors + HA',
 'https://theordinary.com/en-us/natural-moisturizing-factors-ha-moisturizer-100435.html',
 ARRAY['Aqua (Water)', 'Caprylic/Capric Triglyceride', 'Cetyl Alcohol', 'Propanediol', 'Stearyl Alcohol', 'Glycerin', 'Sodium Hyaluronate', 'Arginine', 'Aspartic Acid', 'Glycine', 'Alanine', 'Serine', 'Valine', 'Isoleucine', 'Proline', 'Threonine', 'Histidine', 'Phenylalanine', 'Glucose', 'Maltose', 'Fructose', 'Trehalose', 'Sodium PCA', 'PCA', 'Sodium Lactate', 'Urea', 'Allantoin', 'Linoleic Acid', 'Oleic Acid', 'Phytosteryl Canola Glycerides', 'Palmitic Acid', 'Stearic Acid', 'Lecithin', 'Triolein', 'Tocopherol', 'Carbomer', 'Isoceteth-20', 'Polysorbate 60', 'Sodium Chloride', 'Citric Acid', 'Trisodium Ethylenediamine Disuccinate', 'Pentylene Glycol', 'Triethanolamine', 'Sodium Hydroxide', 'Phenoxyethanol', 'Chlorphenesin']),
('The Ordinary', 'Glycolic Acid 7% Exfoliating Toner',
 'https://theordinary.com/en-us/glycolic-acid-7-exfoliating-toner-100418.html',
 ARRAY['Aqua (Water)', 'Glycolic Acid', 'Rosa Damascena Flower Water', 'Centaurea Cyanus Flower Water', 'Aloe Barbadensis Leaf Water', 'Propanediol', 'Glycerin', 'Triethanolamine', 'Aminomethyl Propanol', 'Panax Ginseng Root Extract', 'Tasmannia Lanceolata Fruit/Leaf Extract', 'Aspartic Acid', 'Alanine', 'Glycine', 'Serine', 'Valine', 'Isoleucine', 'Proline', 'Threonine', 'Histidine', 'Phenylalanine', 'Glutamic Acid', 'Arginine', 'Pca', 'Sodium Pca', 'Sodium Lactate', 'Fructose', 'Glucose', 'Sucrose', 'Urea', 'Hexyl Nicotinate', 'Dextrin', 'Citric Acid', 'Polysorbate 20', 'Gellan Gum', 'Trisodium Ethylenediamine Disuccinate', 'Sodium Chloride', 'Hexylene Glycol', 'Potassium Sorbate', 'Sodium Benzoate', '1,2-Hexanediol', 'Caprylyl Glycol']),
('The Ordinary', 'Natural Moisturizing Factors + Beta Glucan',
 'https://theordinary.com/en-us/natural-moisturizing-factors-beta-glucan-moisturizer-100612.html',
 ARRAY['Aqua (Water)', 'PPG-24-Glycereth-24', 'Propanediol', 'Betaine', 'Beta-Glucan', 'Arginine', 'Glycine', 'Alanine', 'Serine', 'Proline', 'Threonine', 'Glutamic Acid', 'Lysine HCl', 'Glucose', 'Maltose', 'Fructose', 'Trehalose', 'Xylitol', 'Anhydroxylitol', 'Xylitylglucoside', 'Sodium PCA', 'PCA', 'Sodium Lactate', 'Urea', 'Allantoin', 'Sodium Hyaluronate', 'Phospholipids', 'Sphingolipids', 'Glycerin', 'Pentylene Glycol', 'Acrylates/C10-30 Alkyl Acrylate Crosspolymer', 'Sodium Hydroxide', 'Sodium Chloride', 'Sodium Citrate', 'Citric Acid', 'Tocopherol', 'P-Anisic Acid', 'Aminomethyl Propanol', 'Phenoxyethanol', 'Chlorphenesin']),
('The Ordinary', 'Caffeine Solution 5% + EGCG',
 'https://theordinary.com/en-us/caffeine-solution-5-egcg-eye-serum-100412.html',
 ARRAY['Aqua (Water)', 'Caffeine', 'Maltodextrin', 'Glycerin', 'Propanediol', 'Epigallocatechin Gallatyl Glucoside', 'Gallyl Glucoside', 'Hyaluronic Acid', 'Oxidized Glutathione', 'Melanin', 'Glycine Soja (Soybean) Seed Extract', 'Pentylene Glycol', 'Hydroxyethylcellulose', 'Polyacrylate Crosspolymer-6', 'Xanthan gum', 'Lactic Acid', 'Dehydroacetic Acid', 'Trisodium Ethylenediamine Disuccinate', 'Propyl Gallate', 'Dimethyl Isosorbide', 'Benzyl Alcohol', '1,2-Hexanediol', 'Ethylhexylglycerin', 'Phenoxyethanol', 'Caprylyl Glycol']),
('The Ordinary', '100% Plant-Derived Squalane',
 'https://theordinary.com/en-us/100-plant-derived-squalane-face-oil-100398.html',
 ARRAY['Squalane']),
('The Ordinary', 'Glucoside Foaming Cleanser',
 'https://theordinary.com/en-us/glucoside-foaming-face-cleanser-100616.html',
 ARRAY['Aqua (Water)', 'Decyl Glucoside', 'Coco Glucoside', 'Xanthan Gum', 'Tocopherol', 'Phytic Acid', 'Benzyl Alcohol', 'Ethylhexylglycerin']);

-- Some legacy seeds created multiple IDs for the same product. Keep those
-- IDs and their histories, and publish one already-visible ID when possible.
CREATE TEMP TABLE catalog_targets ON COMMIT DROP AS
SELECT DISTINCT ON (p.brand, p.name) p.brand, p.name, p.id
FROM products p JOIN catalog_formulas f USING (brand, name)
ORDER BY p.brand, p.name, p.catalog_visible DESC, p.verified_inci DESC, p.id;

DO $$
BEGIN
    IF (SELECT count(*) FROM catalog_targets) <> 45 THEN
        RAISE EXCEPTION 'Expected all 45 SkinSort catalog products from V18';
    END IF;
END $$;

CREATE TEMP TABLE formula_entries ON COMMIT DROP AS
SELECT t.id AS product_id, ingredient.name AS inci_name, ingredient.position::int
FROM catalog_targets t JOIN catalog_formulas f USING (brand, name)
CROSS JOIN LATERAL unnest(f.ingredients) WITH ORDINALITY AS ingredient(name, position);

-- Reuse existing ingredient IDs, including case variants with analysis flags.
INSERT INTO ingredients (inci_name, common_name, functions)
SELECT min(e.inci_name), min(e.inci_name), ARRAY[]::text[]
FROM formula_entries e
WHERE NOT EXISTS (SELECT 1 FROM ingredients i WHERE lower(i.inci_name) = lower(e.inci_name))
GROUP BY lower(e.inci_name);

DELETE FROM product_ingredients pi USING catalog_targets t WHERE pi.product_id = t.id;

INSERT INTO product_ingredients (product_id, ingredient_id, position)
SELECT e.product_id, matched.id, e.position
FROM formula_entries e
CROSS JOIN LATERAL (
    SELECT i.id FROM ingredients i WHERE lower(i.inci_name) = lower(e.inci_name)
    ORDER BY EXISTS (SELECT 1 FROM ingredient_flags flag WHERE flag.ingredient_id = i.id) DESC, i.id
    LIMIT 1
) matched;

UPDATE products p SET catalog_visible = false
FROM catalog_targets t WHERE p.brand = t.brand AND p.name = t.name AND p.id <> t.id;

UPDATE products p SET catalog_visible = true, verified_inci = true, inci_source_url = f.source_url
FROM catalog_targets t JOIN catalog_formulas f USING (brand, name)
WHERE p.id = t.id;
