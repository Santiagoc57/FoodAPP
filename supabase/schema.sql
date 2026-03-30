-- ============================================
-- Nevera Fácil — Schema SQL para Supabase
-- ============================================

-- Activar extensión UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ====================
-- INGREDIENTES
-- ====================
CREATE TABLE ingredients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL CHECK (category IN ('proteína', 'grano', 'fruta', 'lácteo', 'vegetal', 'condimento', 'bebida', 'otro')),
  is_pantry_base BOOLEAN NOT NULL DEFAULT FALSE,
  default_unit TEXT NOT NULL CHECK (default_unit IN ('unidad', 'g', 'ml', 'tajada', 'cucharada', 'taza')),
  kcal_per_100g NUMERIC NOT NULL DEFAULT 0,
  protein_per_100g NUMERIC NOT NULL DEFAULT 0,
  carbs_per_100g NUMERIC NOT NULL DEFAULT 0,
  fat_per_100g NUMERIC NOT NULL DEFAULT 0,
  avg_unit_weight_g NUMERIC NOT NULL DEFAULT 0,
  price_per_unit NUMERIC NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_ingredients_slug ON ingredients(slug);
CREATE INDEX idx_ingredients_category ON ingredients(category);
CREATE INDEX idx_ingredients_pantry ON ingredients(is_pantry_base);

-- ====================
-- PRECIOS DE INGREDIENTES (para tracking de múltiples fuentes)
-- ====================
CREATE TABLE ingredient_prices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ingredient_id UUID NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  source_name TEXT NOT NULL DEFAULT 'manual',
  product_name TEXT,
  package_size NUMERIC,
  package_unit TEXT,
  package_price_cop NUMERIC NOT NULL,
  price_per_base_unit NUMERIC NOT NULL,
  observed_at DATE NOT NULL DEFAULT CURRENT_DATE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_prices_ingredient ON ingredient_prices(ingredient_id);
CREATE INDEX idx_prices_active ON ingredient_prices(is_active);

-- ====================
-- RECETAS
-- ====================
CREATE TABLE recipes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  meal_type TEXT NOT NULL CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
  priority_tags TEXT[] NOT NULL DEFAULT '{}',
  image_url TEXT,
  prep_time_minutes INTEGER NOT NULL DEFAULT 0,
  servings INTEGER NOT NULL DEFAULT 1,
  difficulty TEXT NOT NULL DEFAULT 'fácil' CHECK (difficulty IN ('fácil', 'medio', 'difícil')),
  instructions_md TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_recipes_slug ON recipes(slug);
CREATE INDEX idx_recipes_meal_type ON recipes(meal_type);
CREATE INDEX idx_recipes_published ON recipes(is_published);

-- ====================
-- INGREDIENTES POR RECETA
-- ====================
CREATE TABLE recipe_ingredients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  ingredient_id UUID NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  quantity NUMERIC NOT NULL DEFAULT 0,
  unit TEXT NOT NULL,
  is_optional BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX idx_recipe_ingredients_recipe ON recipe_ingredients(recipe_id);
CREATE INDEX idx_recipe_ingredients_ingredient ON recipe_ingredients(ingredient_id);

-- ====================
-- PREFERENCIAS DE USUARIO (futuro)
-- ====================
CREATE TABLE user_preferences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID,
  prefers_quick BOOLEAN DEFAULT FALSE,
  prefers_cheap BOOLEAN DEFAULT FALSE,
  prefers_healthy BOOLEAN DEFAULT FALSE,
  prefers_filling BOOLEAN DEFAULT FALSE,
  disliked_ingredients JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ====================
-- RECETAS GUARDADAS (futuro)
-- ====================
CREATE TABLE saved_recipes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID,
  recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ====================
-- ROW LEVEL SECURITY (habilitar para producción)
-- ====================
-- ALTER TABLE ingredients ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE recipe_ingredients ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Ingredients readable by all" ON ingredients FOR SELECT USING (TRUE);
-- CREATE POLICY "Recipes readable by all" ON recipes FOR SELECT USING (is_published = TRUE);
