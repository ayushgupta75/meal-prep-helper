# Brief: Interactive Meal Prep Website

The full meal plan, the proposed site structure, and the decisions made before building.

## The person and the goal

- Lean bulk, trains 4–5x/week after work. Goes to the office Mon–Fri (fridge + microwave there).
- Targets per day: **2,500 kcal, 150 g protein (min), ~35–40 g fiber.**
- Meal prep covers **Mon–Fri only**, 3 meals + 2 snacks + an evening whey shake.
- Cooking budget: **one 3-hour Sunday session**, breakfast included.
- Food style: simple, "dialed-down" Indian / Indian-fusion bowls. Meats: chicken and eggs only. Dairy, legumes, whey are fine. Likes spicy.
- Whey: 1 scoop, evening only, never at breakfast.
- Equipment: air fryer, oven, stovetop, Instant Pot, rice cooker.
- Grocery budget: $60–90/week (Chicago).

## Site (phone-first, bottom tab bar)

1. **Today** – the day's 6 meals; tap to mark eaten; live progress bars for kcal / protein / fiber.
2. **Groceries** – checklist grouped by store section, running estimated cost.
3. **Cook mode** – the Sunday plan one step at a time, big text, built-in timers (rice, pressure cook 8 min, oven 25 min).
4. **Recipes** – one card per dish.
5. **Storage** – fridge vs freezer, reheat times, Wednesday-night thaw reminder.

Extras:
- **Targets screen** – change kcal/protein targets and portions + grocery quantities recalculate (use the per-100 g table below).
- **Swap picker** – e.g. tandoori → tikka, rajma → black bean; updates recipes and cart.

### Decisions (answered 2026-12-01)
1. Check-offs sync between phone and laptop.
2. Both extras: targets screen and swap picker.
3. No automatic Monday reset; a manual "Reset week" button.
4. Clean minimal look.
5. No existing plan doc to replace.
6. UI built with React 18 (browser build) + htm, published as a private claude.ai artifact with the `db` capability for sync.

## Daily diet chart (same every weekday)

| Time · Meal | kcal | Protein g | Carbs g | Fat g | Fiber g |
| --- | --- | --- | --- | --- | --- |
| 7:30 am · 2 egg-paneer bhurji wraps | 610 | 33 | 51 | 32 | 8 |
| 10:30 am · Greek yogurt chia jar + banana | 275 | 20 | 43 | 4 | 6 |
| 12:30 pm · Tandoori chicken bowl + mint yogurt | 664 | 47 | 83 | 15 | 8 |
| 4:30 pm · Apple + 25 g roasted chana | 187 | 6 | 40 | 2 | 9 |
| After gym · Whey shake (1 scoop, water) | 120 | 24 | 3 | 2 | 0 |
| 7:30 pm · Rajma chicken keema bowl | 642 | 37 | 93 | 14 | 12 |
| **Total** | **2,498** | **167** | **313** | **69** | **43** |

Protein runs ~17 g over target on purpose (home portions and labels drift 5–10%).

### Per-day portions (grams, raw unless noted)

- **Breakfast wraps (2):** egg 120, paneer 40, whole-wheat tortilla 90 (2 × 45 g, 8"), onion 25, tomato 40, spinach 28, oil 3
- **Yogurt jar:** nonfat Greek yogurt 170, chia 10, honey 7; banana 118
- **Tandoori bowl:** chicken thigh 136, Greek yogurt 80 (30 marinade + 50 mint yogurt), ginger-garlic paste 8, oil 7, cauliflower 120, bell pepper 60, onion 30, canned chickpeas 50, white basmati 70 (dry)
- **Pre-gym:** apple 182, roasted chana 25
- **Keema bowl:** ground chicken 113, canned kidney beans 96, frozen peas 50, onion 40, crushed tomatoes 82, ginger-garlic paste 6, oil 3, white basmati 70 (dry)
- **Shake:** whey 31 (1 scoop), water. Option: + 244 g 2% milk (+120 kcal, +8 g protein)

### Nutrition reference (per 100 g: kcal, protein, carbs, fat, fiber; USDA-style approximations)

| Food | kcal | P | C | F | Fiber |
| --- | --- | --- | --- | --- | --- |
| Egg, whole | 143 | 12.6 | 0.7 | 9.5 | 0 |
| Paneer | 321 | 21.4 | 3.6 | 25.0 | 0 |
| Whole-wheat tortilla | 289 | 8.9 | 48.9 | 7.8 | 6.7 |
| Onion | 40 | 1.1 | 9.3 | 0.1 | 1.7 |
| Tomato | 18 | 0.9 | 3.9 | 0.2 | 1.2 |
| Spinach | 23 | 2.9 | 3.6 | 0.4 | 2.2 |
| Oil | 884 | 0 | 0 | 100 | 0 |
| Greek yogurt, nonfat plain | 59 | 10.2 | 3.6 | 0.4 | 0 |
| Chia seeds | 486 | 16.5 | 42.1 | 30.7 | 34.4 |
| Honey | 304 | 0.3 | 82.4 | 0 | 0.2 |
| Banana | 89 | 1.1 | 22.8 | 0.3 | 2.6 |
| Chicken thigh, boneless skinless | 121 | 19.7 | 0 | 4.1 | 0 |
| Ground chicken | 143 | 17.4 | 0 | 8.1 | 0 |
| Cauliflower | 25 | 1.9 | 5.0 | 0.3 | 2.0 |
| Bell pepper | 31 | 1.0 | 6.0 | 0.3 | 2.1 |
| Chickpeas, canned drained | 139 | 7.0 | 22.5 | 2.5 | 6.4 |
| Kidney beans, canned drained | 120 | 8.0 | 21.0 | 0.5 | 6.5 |
| Green peas, frozen | 77 | 5.2 | 13.6 | 0.4 | 4.5 |
| Crushed tomatoes, canned | 32 | 1.6 | 7.3 | 0.3 | 1.9 |
| Ginger-garlic paste | 100 | 3.0 | 18.0 | 1.0 | 2.0 |
| White basmati, dry | 360 | 7.1 | 79.0 | 0.7 | 1.3 |
| Apple | 52 | 0.3 | 13.8 | 0.2 | 2.4 |
| Roasted chana (bhuna chana) | 369 | 22.5 | 58.0 | 5.2 | 16.8 |
| Whey protein | 387 | 77.4 | 9.7 | 4.8 | 0 |
| Milk, 2% | 50 | 3.3 | 4.8 | 2.0 | 0 |

## Grocery cart (5 days, est. ~$75 first week, ~$60–65 after)

**Meat and eggs**
- Chicken thighs, boneless skinless – 1.5 lb (~$5)
- Ground chicken – 1.25 lb (~$5); a 1 lb pack is fine (−4 g protein/day)
- Large eggs – 1 dozen (~$3)

**Dairy**
- Nonfat plain Greek yogurt – 2 × 32 oz tubs (~$10)
- Paneer – 1 block, 12–14 oz; use 200 g, freeze the rest (~$7)

**Pantry**
- White basmati rice – 700 g dry, ~3½ cups (~$4)
- Whole-wheat tortillas, 8" – 10 (~$3)
- Chickpeas – 1 can, 15 oz (~$1)
- Red kidney beans – 2 cans, 15 oz (~$2)
- Crushed tomatoes – 1 can, 14.5 oz (~$2)
- Chia seeds – 1 small bag; 50 g/week (~$5)
- Roasted chana – 125 g (~$3)
- Ginger-garlic paste – 1 jar (~$3)

**Produce**
- Bananas – 5 (~$1.50)
- Apples – 5 (~$3)
- Cauliflower – 1 large head (~$3)
- Bell peppers – 2 (~$2.50)
- Onions – 3 medium, 1 red (~$2)
- Tomatoes – 2 (~$1.50)
- Baby spinach – 1 bag, 5 oz (~$3)
- Lemons – 2 (~$1)
- Cilantro and mint – 1 bunch each (~$2)

**Frozen**
- Green peas – 1 bag; use 250 g (~$2)

**Already at home**
- Whey, honey, oil, salt
- Spices: tandoori masala, garam masala, cumin seeds + powder, coriander powder, turmeric, Kashmiri chili powder, chaat masala
- Hot sauce or green chutney

**Containers**
- 10 × 32 oz (~1 L) two-compartment, freezer + microwave safe (glass preferred; turmeric stains plastic)
- 5 × 2–4 oz sauce cups (mint yogurt)
- 5 × 8 oz jars (yogurt chia)
- Parchment, foil, 2 gallon freezer bags (wraps)

## Sunday 3-hour cook plan (minutes from start)

| Task | Equipment | Start–End |
| --- | --- | --- |
| Prep: rice on, marinate, chop | Counter | 0–20 |
| Basmati rice | Rice cooker | 5–50 |
| Rajma keema (sauté, 8 min pressure, peas) | Instant Pot | 20–65 |
| Veg tray with chickpeas | Counter | 40–50 |
| Chicken + veg, 425°F, 25 min | Oven | 50–75 |
| Egg-paneer bhurji | Stove | 65–85 |
| Slice chicken, mint yogurt, yogurt jars | Counter | 85–100 |
| Roll and freeze 10 wraps | Counter | 100–125 |
| Portion and label 10 bowls | Counter | 125–150 |
| Clean up / buffer | — | 150–180 |

Step by step:
1. **0:00–0:20 Prep.** Rinse rice, start rice cooker. Oven to 425°F. Mix tandoori marinade, coat chicken. Chop onions and tomatoes.
2. **0:20–0:40 Instant Pot.** Sauté keema base, add tomatoes, beans, water; 8 min high pressure.
3. **0:40–0:50 Veg tray.** Cut cauliflower, peppers, red onion; toss with chickpeas, oil, tandoori masala.
4. **0:50 Oven.** Both pans in for 25 min. Fluff rice, spread on a tray to cool.
5. **1:00–1:05 Finish keema.** Quick release, stir in peas on Sauté, add lemon + cilantro.
6. **1:05–1:25 Stove.** Cook bhurji. Pull oven pans at 1:15, rest chicken. Spread bhurji to cool.
7. **1:25–1:40 Cold stuff.** Slice chicken. Make mint yogurt and 5 yogurt chia jars.
8. **1:40–2:05 Wraps.** Roll, wrap, freeze all 10.
9. **2:05–2:30 Bowls.** Split rice into 10 piles; portion 5 lunch + 5 dinner bowls. Mon–Wed fridge, Thu–Fri freezer.
10. **2:30–3:00 Clean up.** Doubles as buffer.

## Recipes (full 5-day batch)

### Egg-paneer bhurji wraps (10)
12 eggs, 200 g paneer (crumbled), 1 onion, 2 tomatoes, 1 bag baby spinach, 1 tbsp oil, 1 tsp cumin seeds, ½ tsp turmeric, 1 tsp chili powder, ½ tsp garam masala, salt, 10 whole-wheat tortillas, hot sauce or green chutney.
1. Heat oil, crackle cumin. Onion 3 min, then tomatoes + spices 3 min.
2. Wilt spinach, add paneer, pour in beaten eggs; stir on medium-low until just set.
3. Spread on a tray, cool 15 min.
4. Warm tortillas 15 s, fill each with ~⅓ cup, add chutney, roll burrito-style.
5. Wrap in parchment then foil; bag and freeze.

### Tandoori chicken bowls (5)
Chicken: 1.5 lb boneless thighs (halved), 150 g Greek yogurt, 2 tbsp ginger-garlic paste, 2 tbsp tandoori masala, 1 tsp Kashmiri chili, juice of 1 lemon, 1 tsp salt, 1 tbsp oil.
Veg tray: 1 head cauliflower (florets), 2 bell peppers + 1 red onion (chunks), 1 can chickpeas (drained, patted dry), 1½ tbsp oil, 1 tbsp tandoori masala, salt.
1. Marinate chicken.
2. Oven 425°F; chicken on one foil-lined pan, veg + chickpeas on another.
3. Roast 25 min, flip veg halfway. Thighs done at 175°F inside.
4. Rest 5 min, slice.

### Rajma chicken keema (5, Instant Pot)
1.25 lb ground chicken, 2 cans kidney beans (drained, rinsed), 1 can crushed tomatoes, 250 g frozen peas, 1 large onion, 1 tbsp ginger-garlic paste, 1 tbsp oil, 1 tsp cumin seeds, 1 tbsp coriander powder, 1 tsp each cumin powder / turmeric / garam masala, 1–2 tsp chili powder, salt, ½ cup water, lemon, cilantro.
1. Sauté: oil + cumin seeds, onion 4 min, paste 1 min, chicken 5 min (break up).
2. Spices 30 s, then tomatoes, beans, water; scrape the bottom clean (avoids burn warning).
3. High pressure 8 min, quick release.
4. Sauté: peas 2 min. Finish with lemon + cilantro.

### Basmati rice (10 portions)
Rinse 700 g white basmati 3×, cook to rice cooker's water line (~1 : 1½ by volume). Fluff, spread on a tray to cool. Needs a 5½-cup+ cooker; otherwise two rounds.

### Mint yogurt (5 cups)
250 g Greek yogurt, chopped mint + cilantro, ½ tsp roasted cumin, ½ tsp chaat masala, pinch salt, squeeze of lemon. Split into 5 cups.

### Yogurt chia jars (5)
Per jar: 170 g Greek yogurt, 1 tbsp (10 g) chia, 1 tsp honey. Stir, lid, refrigerate.

## Storage and reheating

| Item | Where | Reheat |
| --- | --- | --- |
| Mon–Wed bowls (3 lunch, 3 dinner) | Fridge | Microwave 2–2½ min, stir halfway; 1 tbsp water on rice |
| Thu–Fri bowls (2 lunch, 2 dinner) | Freezer → fridge Wed night | Same; +1 min if still icy |
| Breakfast wraps (10) | Freezer | Remove foil, damp paper towel, 1½–2 min, flip halfway |
| Yogurt jars, mint yogurt (5 each) | Fridge, good through Fri | Cold; add mint yogurt after heating the bowl |
| Apples, bananas, roasted chana | Counter | — |

- Cool food on trays; fridge/freezer within ~1 hour (rice especially).
- Reheat bowls until steaming throughout.
- Glass going into the freezer: leave ~½ inch headspace; thaw in fridge before microwaving.
- Pack next day's lunch, snacks and whey scoop the night before.

## Swaps (same macros, same 3 hours)

- Tandoori chicken → tikka or achari chicken (same yogurt marinade, different masala); chicken breast if cheaper.
- Rajma keema → black bean chicken keema + 1 tsp chipotle powder (Indo-Mex).
- Plain rice → jeera rice (stir in 1 tsp toasted cumin seeds), or half quinoa.
- Wraps → masala egg muffins (same mix, muffin tin, 20–25 min at 350°F, makes ~15; eat 3/day + 2 slices whole-wheat toast).
- Weight not moving after 2 weeks → shake with 1 cup 2% milk (+120 kcal) or 1 tbsp peanut butter with pre-gym snack (+95 kcal).
