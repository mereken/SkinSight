CREATE TEMP TABLE skinsort_catalog (
    brand text, name text, category text, image_url text, PRIMARY KEY (brand, name)
) ON COMMIT DROP;

INSERT INTO skinsort_catalog VALUES
    ('Anua', 'Azelaic Acid 10 Hyaluron Redness Soothing Serum', 'SERUM', 'https://storage.skinsort.com/70t0azube3xwdette8rafkrzy34i'),
    ('Anua', 'Heartleaf 77 Soothing Toner', 'TONER', 'https://storage.skinsort.com/eyjfe4uvi6e5qsopdo5iyl311h2c'),
    ('Anua', 'Rice 70 Glow Milky Toner', 'TONER', 'https://storage.skinsort.com/f2x1f6dnvu5slrmz54bm79eu84x7'),
    ('Anua', 'Heartleaf Pore Control Cleansing Oil', 'CLEANSER', 'https://storage.skinsort.com/dlier748dly96ajqanydmep8fuo0'),
    ('Anua', 'Rice 7 Ceramide Hydrating Barrier Serum', 'SERUM', 'https://storage.skinsort.com/pjrqyykh09bkyabevqycplyt83iq'),
    ('Anua', 'Niacinamide 10% + TXA 4% Serum', 'SERUM', 'https://storage.skinsort.com/ckdcb3kn0mtgro1jt4rfsjwnz7zo'),
    ('Anua', 'PDRN Hyaluronic Acid 100 Moisturizing Cream', 'MOISTURIZER', 'https://storage.skinsort.com/ouw6w8aafublyngksxbj5x3yvnye'),
    ('Anua', '8 Hyaluronic Acid Moisturizing Gentle Gel Cleanser', 'CLEANSER', 'https://storage.skinsort.com/7mcx9j5rqzt2szqylewx7vhgo0u8'),
    ('Anua', 'Heartleaf Quercetinol Pore Deep Cleansing Foam International', 'CLEANSER', 'https://storage.skinsort.com/37qg5wcfesgvyq4zl0lq08ourq1o'),
    ('Bioderma', 'Sensibio H2O Micellar Water', 'CLEANSER', 'https://storage.skinsort.com/ce5hfykutyy3gnnjubx7kvqgud98'),
    ('Bioderma', 'Sensibio Gel Moussant', 'CLEANSER', 'https://storage.skinsort.com/03wd4xfadustkt5i7zxdufvtwi4c'),
    ('Bioderma', 'Sébium Gel Moussant France', 'CLEANSER', 'https://storage.skinsort.com/ayyxjb6aeq8u3ifekgdsuvux8jc2'),
    ('Bioderma', 'Sensibio H2O AR Micellar Water', 'CLEANSER', 'https://storage.skinsort.com/kwnal4pfqa909td0zqigqeiz5zvh'),
    ('Bioderma', 'Créaline H2O', 'CLEANSER', 'https://storage.skinsort.com/drbfjpb5h4p2gfu9dlzcmwz5zbl5'),
    ('Bioderma', 'Atoderm Ultra Cream', 'MOISTURIZER', 'https://storage.skinsort.com/t4an2u3s5k8y5jcfu89pbt8pijbv'),
    ('Bioderma', 'Sébium Hydra', 'MOISTURIZER', 'https://storage.skinsort.com/ubqy2uakf57r1ef3xxu0rsxie7ck'),
    ('Bioderma', 'Sébium H2O Micellar Water', 'CLEANSER', 'https://storage.skinsort.com/fz18m241e1j6jp3zluobejiiljo7'),
    ('Bioderma', 'Sensibio Micellar Face Cleansing Oil', 'CLEANSER', 'https://storage.skinsort.com/jhpzqbrz8z8ggjxbvc67fzksss8m'),
    ('CeraVe', 'Foaming Facial Cleanser US & Canada', 'CLEANSER', 'https://storage.skinsort.com/lzrvxsux4c020qw7vsk9epf3yiep'),
    ('CeraVe', 'Hydrating Facial Cleanser US', 'CLEANSER', 'https://storage.skinsort.com/fanj2ora1bd1efxc5o6537lb6tke'),
    ('CeraVe', 'Moisturizing Cream', 'MOISTURIZER', 'https://storage.skinsort.com/qon9cy24tb9sfkqtowkk0f3vhqra'),
    ('CeraVe', 'Daily Moisturizing Lotion for Normal to Dry Skin USA', 'MOISTURIZER', 'https://storage.skinsort.com/3o45ho4d6yhyb4kz131cnhj8bdlw'),
    ('CeraVe', 'Renewing SA Cleanser', 'CLEANSER', 'https://storage.skinsort.com/jpnatkq351a3q31u0k4gn1l06xyp'),
    ('CeraVe', 'Acne Control Cleanser US', 'CLEANSER', 'https://storage.skinsort.com/bbfm7jpni0qq2r4cbcz9yn2k28fo'),
    ('CeraVe', 'PM Facial Moisturizing Lotion US', 'MOISTURIZER', 'https://storage.skinsort.com/xurbbxkim7dhz9anezgnhlxigygg'),
    ('CeraVe', 'Hydrating Cream-To-Foam Cleanser USA', 'CLEANSER', 'https://storage.skinsort.com/61adsrt5lxa9i9x1wjpwr3og49dd'),
    ('CeraVe', 'Resurfacing Retinol Serum USA', 'SERUM', 'https://storage.skinsort.com/jcwq0wtgbwe89hkdqm993nnea9nc'),
    ('Round Lab', '1025 Dokdo Cleanser', 'CLEANSER', 'https://storage.skinsort.com/l2aqt741j94cun6on37kxqmo3jgx'),
    ('Round Lab', '1025 Dokdo Toner', 'TONER', 'https://storage.skinsort.com/r9naopjhs4zlrg7gt1gotd5ljgwl'),
    ('Round Lab', 'Birch Moisturizing Sunscreen SPF 50+ PA++++', 'SUNSCREEN', 'https://storage.skinsort.com/jk6bwcazgycxd5fzigd1hnebftvo'),
    ('Round Lab', 'Birch Juice Moisturizing Cream', 'MOISTURIZER', 'https://storage.skinsort.com/7dhgh2srapciwdkyn9lc74zw3tax'),
    ('Round Lab', 'Birch Juice Moisturising Cleanser', 'CLEANSER', 'https://storage.skinsort.com/b4vllvh8gj9eq0s515lgisny9ufn'),
    ('Round Lab', '1025 Dokdo Cleansing Oil', 'CLEANSER', 'https://storage.skinsort.com/4q7ic2hlv7r2vffx6n5cpil3khkg'),
    ('Round Lab', 'Birch Juice Moisturizing Toner', 'TONER', 'https://storage.skinsort.com/xqbrcruwg68opfno7q35cgv2wdve'),
    ('Round Lab', '1025 Dokdo Cream', 'MOISTURIZER', 'https://storage.skinsort.com/vqmgw975p53n8qojqqm20cnhf8gl'),
    ('Round Lab', '1025 Dokdo Lotion', 'MOISTURIZER', 'https://storage.skinsort.com/m21xt87l21oi4uhhx25ui8xrcoo9'),
    ('The Ordinary', 'Niacinamide 10% + Zinc 1%', 'SERUM', 'https://storage.skinsort.com/5gm3hywheth2ingvv76zo67i169t'),
    ('The Ordinary', 'Hyaluronic Acid 2% + B5 Serum', 'SERUM', 'https://storage.skinsort.com/q6ojmx8uy44q562lp0s2b80tqo83'),
    ('The Ordinary', 'Azelaic Acid Suspension 10%', 'TREATMENT', 'https://storage.skinsort.com/75vjnpzp5f12mticsmdujxwcvn42'),
    ('The Ordinary', 'Natural Moisturizing Factors + HA', 'MOISTURIZER', 'https://storage.skinsort.com/pmc46c77hi25r9998urmc0or1uc8'),
    ('The Ordinary', 'Glycolic Acid 7% Exfoliating Toner', 'TONER', 'https://storage.skinsort.com/2dpcizlepo7bur1xa86n4usvdhzs'),
    ('The Ordinary', 'Natural Moisturizing Factors + Beta Glucan', 'MOISTURIZER', 'https://storage.skinsort.com/z6j13r9t42gepvjwwq3rt3zeuqy5'),
    ('The Ordinary', 'Caffeine Solution 5% + EGCG', 'SERUM', 'https://storage.skinsort.com/4hypcwz41ll9hn9x1s03wqzgbbw0'),
    ('The Ordinary', '100% Plant-Derived Squalane', 'OIL', 'https://storage.skinsort.com/zddb79taq4tlc92wnjohsltqup51'),
    ('The Ordinary', 'Glucoside Foaming Cleanser', 'CLEANSER', 'https://storage.skinsort.com/8fzdl4uhm9zbckrbmu2z0wbewvxc');

UPDATE products p SET image_url = c.image_url
FROM skinsort_catalog c WHERE p.name = c.name AND p.brand = c.brand;

-- The saved listings contain no complete ingredient lists. Keep new rows
-- hidden until the corresponding formulation has been verified.
INSERT INTO products (brand, name, category, image_url)
SELECT c.brand, c.name, c.category, c.image_url FROM skinsort_catalog c
WHERE NOT EXISTS (SELECT 1 FROM products p WHERE p.name = c.name AND p.brand = c.brand);

CREATE TEMP TABLE glucoside_inci ON COMMIT DROP AS
SELECT name, position::integer FROM unnest(ARRAY['Aqua (Water)', 'Decyl Glucoside',
    'Coco Glucoside', 'Xanthan Gum', 'Tocopherol', 'Phytic Acid', 'Benzyl Alcohol',
    'Ethylhexylglycerin']) WITH ORDINALITY AS formula(name, position);

INSERT INTO ingredients (inci_name, common_name, functions)
SELECT name, name, ARRAY[]::text[] FROM glucoside_inci ON CONFLICT (inci_name) DO NOTHING;

DELETE FROM product_ingredients pi USING products p WHERE pi.product_id = p.id
AND p.brand = 'The Ordinary' AND p.name = 'Glucoside Foaming Cleanser';

INSERT INTO product_ingredients (product_id, ingredient_id, position)
SELECT p.id, i.id, f.position FROM products p CROSS JOIN glucoside_inci f
JOIN ingredients i ON i.inci_name = f.name
WHERE p.brand = 'The Ordinary' AND p.name = 'Glucoside Foaming Cleanser';

UPDATE products SET catalog_visible = true, verified_inci = true,
    inci_source_url = 'https://theordinary.com/en-us/glucoside-foaming-face-cleanser-100616.html'
WHERE brand = 'The Ordinary' AND name = 'Glucoside Foaming Cleanser';
