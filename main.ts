// One Pan, One Perfect Omelette
// Writes a complete, original omelette recipe to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `GOLDEN ONION, MUSHROOM & GRUYERE OMELETTE

YOU NEED
3 large eggs, 1 tbsp butter, 2 tbsp cream, salt, pepper, 1/2 small onion, 50 g mushrooms, 30 g gruyere, 1 tbsp chives.

COOK
1. Melt half the butter over medium heat. Cook the onion 2 min until golden, add mushrooms, 2 min more. Set aside.
2. Whisk eggs, cream, salt and pepper for 20 seconds.
3. Melt the rest of the butter over medium-low heat.
4. Pour in the eggs, stir gently 20 seconds, then set 30 seconds.
5. Scatter filling and gruyere over one half, fold, plate, rest 30 seconds, top with chives.

VARIATIONS
Smoky: swap in 40 g chorizo and a pinch of smoked paprika, cooked with the onion.
Green herb: swap in a handful of spinach and soft goat cheese, dill instead of chives.

TIPS — FLUFFY, GOLDEN, NEVER RUBBERY
1. Medium-low heat only — high heat browns and toughens the eggs.
2. Take the pan off while the top still looks wet — it finishes on the plate.
3. Whisk just 20 seconds — too much air makes the eggs collapse.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
