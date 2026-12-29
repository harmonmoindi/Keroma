-- Add the Health Grab category and its Cloudinary-backed image records.
-- Safe to run repeatedly: existing file_name records are updated in place.
BEGIN;

ALTER TABLE meals DROP CONSTRAINT IF EXISTS meals_category_check;
ALTER TABLE meals ADD CONSTRAINT meals_category_check
  CHECK (category IN ('breakfast', 'lunch_dinner', 'snacks', 'smoothies', 'health_grab', 'pets'));

INSERT INTO meals (name, category, image_url, file_name) VALUES
  ('Vitamin B6', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/Vitamin-b6.jpg', 'Vitamin-b6.jpg'),
  ('Bone Foods', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/bone-foods.jpg', 'bone-foods.jpg'),
  ('Gut Foods', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/gut-foods.jpg', 'gut-foods.jpg'),
  ('Prebiotic', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/prebiotic.jpg', 'prebiotic.jpg'),
  ('Blood Foods', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/blood-foods.jpg', 'blood-foods.jpg'),
  ('Brain Foods', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/brain-foods.jpg', 'brain-foods.jpg'),
  ('Kidney Foods', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/kidney-foods.jpg', 'kidney-foods.jpg'),
  ('Collagen Food', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/collagen-food.jpg', 'collagen-food.jpg'),
  ('Lung Foods', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/lung-foods.jpg', 'lung-foods.jpg'),
  ('Potassium', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/potassium.jpg', 'potassium.jpg'),
  ('Anti Aging', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/anti-aging.jpg', 'anti-aging.jpg'),
  ('Magnesium', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/magnesium.jpg', 'magnesium.jpg'),
  ('Zinc', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/zinc.jpg', 'zinc.jpg'),
  ('Fiber', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/fiber.jpg', 'fiber.jpg'),
  ('Protein', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/protein.jpg', 'protein.jpg'),
  ('Vitamin a', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/vitamin-a.jpg', 'vitamin-a.jpg'),
  ('Vitamin B1', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/vitamin-b1.jpg', 'vitamin-b1.jpg'),
  ('Vitamin B12', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/vitamin-b12.jpg', 'vitamin-b12.jpg'),
  ('Happy Hormones', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/happy-hormones.jpg', 'happy-hormones.jpg'),
  ('Energy', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/energy.jpg', 'energy.jpg'),
  ('Vitamin K', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/vitamin-k.jpg', 'vitamin-k.jpg'),
  ('Energy Boost', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/energy-boost.jpg', 'energy-boost.jpg'),
  ('Heart Foods', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/heart-foods.jpg', 'heart-foods.jpg'),
  ('Iron', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/iron.jpg', 'iron.jpg'),
  ('Natural Glow', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/natural-glow.jpg', 'natural-glow.jpg'),
  ('Hair Foods', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/hair-foods.jpg', 'hair-foods.jpg'),
  ('Sleep Foods', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/sleep-foods.jpg', 'sleep-foods.jpg'),
  ('Iron', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/ironn.jpg', 'ironn.jpg'),
  ('Potassium', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/potassiumm.jpg', 'potassiumm.jpg'),
  ('Vitamin B12', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/vitami-b12.jpg', 'vitami-b12.jpg'),
  ('Vitamin C', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/vitamin-c.jpg', 'vitamin-c.jpg'),
  ('Omega 3', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/omegga-3.jpg', 'omegga-3.jpg'),
  ('Vitamin D', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/vitamin-d.jpg', 'vitamin-d.jpg'),
  ('Omega 3', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/omega-3.jpg', 'omega-3.jpg'),
  ('Hyaluronic Acid', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/hyaluronic-acid.jpg', 'hyaluronic-acid.jpg'),
  ('Magnesium', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/magnesiumm.jpg', 'magnesiumm.jpg'),
  ('Retinol', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/retinol.jpg', 'retinol.jpg'),
  ('Salicylic Acid', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/salicyclic-acid.jpg', 'salicyclic-acid.jpg'),
  ('Menstrual Foods', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/menstrual-foods.jpg', 'menstrual-foods.jpg'),
  ('Ovulation Foods', 'health_grab', 'https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_limit,w_1200/health_grab/ovulation-foods.jpg', 'ovulation-foods.jpg')
ON CONFLICT (file_name) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  image_url = EXCLUDED.image_url;

COMMIT;
