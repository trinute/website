// Trinute menu data. Macros are grams per standard (1800 kcal plan) portion.
// Calories are derived from macros (4/4/9) so the numbers always agree.
window.TRINUTE_MEALS = [
  // ---- breakfast ----
  { id: "b1", type: "breakfast", name: "Paneer Bhurji Wrap", desc: "Scrambled malai paneer, peppers and mint chutney in a multigrain roti.", c: 38, p: 26, f: 16, tags: ["High protein"], ing: ["Paneer", "Multigrain roti", "Bell pepper", "Onion", "Mint chutney"], bg: "#f3e3c3" },
  { id: "b2", type: "breakfast", name: "Moong Dal Chilla Stack", desc: "Three savoury lentil crêpes with hung-curd dip and tomato thokku.", c: 34, p: 22, f: 9, tags: ["Gluten free"], ing: ["Moong dal", "Hung curd", "Tomato", "Coriander", "Green chilli"], bg: "#e3ecd8" },
  { id: "b3", type: "breakfast", name: "Overnight Ragi Oats", desc: "Ragi and rolled oats soaked in almond milk, topped with banana and seeds.", c: 52, p: 14, f: 12, tags: ["Vegan"], ing: ["Ragi", "Rolled oats", "Almond milk", "Banana", "Chia", "Pumpkin seeds"], bg: "#ead9cf" },
  { id: "b4", type: "breakfast", name: "Protein Idli & Sambar", desc: "Soy-fortified mini idlis with drumstick sambar and coconut chutney.", c: 46, p: 20, f: 8, tags: ["Gluten free"], ing: ["Rice", "Urad dal", "Soy", "Toor dal", "Drumstick", "Coconut"], bg: "#f1ead4" },
  { id: "b5", type: "breakfast", name: "Greek Yogurt Parfait", desc: "Thick yogurt layered with millet granola, berries and a drizzle of honey.", c: 40, p: 24, f: 10, tags: ["High protein"], ing: ["Greek yogurt", "Millet granola", "Berries", "Honey"], bg: "#f2dede" },
  { id: "b6", type: "breakfast", name: "Tofu Poha Bowl", desc: "Light flattened-rice poha with crumbled tofu, peanuts and curry leaves.", c: 44, p: 18, f: 13, tags: ["Vegan", "Gluten free"], ing: ["Poha", "Tofu", "Peanuts", "Curry leaves", "Lemon"], bg: "#f6eabf" },
  { id: "b7", type: "breakfast", name: "Besan Veg Omelette", desc: "Chickpea-flour omelette with spinach and onions, sourdough toast on the side.", c: 36, p: 21, f: 12, tags: ["Vegan"], ing: ["Besan", "Spinach", "Onion", "Sourdough"], bg: "#efe6c8" },

  // ---- lunch ----
  { id: "l1", type: "lunch", name: "Chana Paneer Power Bowl", desc: "Roasted chickpeas, grilled paneer, brown rice, broccoli and sweet potato.", c: 45, p: 28, f: 12, tags: ["High protein", "Gluten free"], ing: ["Chickpeas", "Paneer", "Brown rice", "Broccoli", "Sweet potato", "Microgreens"], bg: "#e5ecd6", signature: true },
  { id: "l2", type: "lunch", name: "Rajma Quinoa Bowl", desc: "Slow-cooked Kashmiri rajma over tri-colour quinoa with pickled onions.", c: 58, p: 22, f: 11, tags: ["Vegan", "Gluten free"], ing: ["Rajma", "Quinoa", "Onion", "Tomato", "Cumin"], bg: "#efd9d0" },
  { id: "l3", type: "lunch", name: "Soya Keema & Millet Roti", desc: "Spiced soya-chunk keema with peas, two jowar rotis and kachumber.", c: 50, p: 34, f: 10, tags: ["High protein", "Vegan"], ing: ["Soya chunks", "Green peas", "Jowar", "Cucumber", "Tomato"], bg: "#ecdfca" },
  { id: "l4", type: "lunch", name: "Palak Tofu with Jeera Rice", desc: "Creamy spinach gravy with seared tofu cubes and cumin-scented rice.", c: 52, p: 26, f: 14, tags: ["Vegan", "Gluten free"], ing: ["Spinach", "Tofu", "Basmati", "Cumin", "Garlic"], bg: "#dbe7d2" },
  { id: "l5", type: "lunch", name: "Mediterranean Falafel Plate", desc: "Baked falafel, hummus, tabbouleh and whole-wheat pita.", c: 56, p: 20, f: 17, tags: ["Vegan"], ing: ["Chickpeas", "Tahini", "Parsley", "Bulgur", "Pita"], bg: "#efe3c6" },
  { id: "l6", type: "lunch", name: "Thai Green Curry Bowl", desc: "Coconut green curry with tempeh, vegetables and red rice.", c: 54, p: 24, f: 18, tags: ["Vegan", "Gluten free"], ing: ["Tempeh", "Coconut milk", "Red rice", "Thai basil", "Beans"], bg: "#dfead0" },
  { id: "l7", type: "lunch", name: "Bisi Bele Bath Light", desc: "Karnataka's rice-lentil one-pot, lighter on ghee, heavier on vegetables.", c: 60, p: 18, f: 12, tags: ["Gluten free"], ing: ["Rice", "Toor dal", "Carrot", "Beans", "Tamarind"], bg: "#f0dcc4" },
  { id: "l8", type: "lunch", name: "Paneer Tikka Salad", desc: "Tandoori paneer on greens with roasted corn, pomegranate and yogurt dressing.", c: 30, p: 30, f: 16, tags: ["High protein", "Low carb", "Gluten free"], ing: ["Paneer", "Lettuce", "Corn", "Pomegranate", "Yogurt"], bg: "#f3dfd6" },

  // ---- dinner ----
  { id: "d1", type: "dinner", name: "Dal Makhani & Cauli Rice", desc: "Our high-protein take on dal makhani over cauliflower rice.", c: 34, p: 24, f: 14, tags: ["Low carb", "Gluten free"], ing: ["Black urad", "Rajma", "Cauliflower", "Tomato", "Butter"], bg: "#ebdbd0" },
  { id: "d2", type: "dinner", name: "Mushroom Stroganoff", desc: "Creamy mushroom and edamame stroganoff over whole-wheat fusilli.", c: 52, p: 26, f: 13, tags: ["High protein"], ing: ["Mushroom", "Edamame", "Whole-wheat pasta", "Yogurt", "Paprika"], bg: "#e8e0d2" },
  { id: "d3", type: "dinner", name: "Tofu Teriyaki Stir-fry", desc: "Glazed tofu with bok choy, peppers and soba noodles.", c: 48, p: 27, f: 12, tags: ["Vegan"], ing: ["Tofu", "Soba", "Bok choy", "Bell pepper", "Sesame"], bg: "#f2e2c8" },
  { id: "d4", type: "dinner", name: "Methi Paneer & Phulka", desc: "Fenugreek paneer in a light onion-tomato gravy with two phulkas.", c: 40, p: 28, f: 15, tags: ["High protein"], ing: ["Paneer", "Methi", "Whole wheat", "Onion", "Tomato"], bg: "#e3ead4" },
  { id: "d5", type: "dinner", name: "Lentil Shepherd's Pie", desc: "Brown lentil and vegetable ragù under a sweet-potato mash crust.", c: 50, p: 22, f: 9, tags: ["Vegan", "Gluten free"], ing: ["Brown lentils", "Sweet potato", "Carrot", "Peas", "Thyme"], bg: "#f1dccb" },
  { id: "d6", type: "dinner", name: "Mexican Black Bean Burrito Bowl", desc: "Black beans, cilantro-lime rice, fajita veg, salsa and avocado.", c: 56, p: 21, f: 15, tags: ["Vegan", "Gluten free"], ing: ["Black beans", "Rice", "Peppers", "Avocado", "Salsa"], bg: "#efd7c9" },
  { id: "d7", type: "dinner", name: "Tempeh Satay & Greens", desc: "Peanut-satay tempeh skewers, garlicky greens and a small portion of brown rice.", c: 32, p: 30, f: 18, tags: ["High protein", "Low carb", "Vegan"], ing: ["Tempeh", "Peanut", "Spinach", "Brown rice", "Lime"], bg: "#f4e6c4" },

  // ---- snacks ----
  { id: "s1", type: "snack", name: "Roasted Masala Makhana", desc: "Crunchy fox nuts tossed with peri-peri and a little ghee.", c: 18, p: 5, f: 6, tags: ["Gluten free"], ing: ["Makhana", "Peri-peri", "Ghee"], bg: "#f5ebcc" },
  { id: "s2", type: "snack", name: "Whey-free Protein Laddoo", desc: "Dates, peanut and pea protein — two bites, 12 g protein.", c: 20, p: 12, f: 8, tags: ["Vegan", "High protein"], ing: ["Dates", "Peanut", "Pea protein", "Cocoa"], bg: "#ead8c8" },
  { id: "s3", type: "snack", name: "Hung Curd & Veg Sticks", desc: "Herbed hung curd dip with carrot, cucumber and bell pepper.", c: 12, p: 10, f: 5, tags: ["Low carb", "Gluten free"], ing: ["Hung curd", "Carrot", "Cucumber", "Dill"], bg: "#e1ead8" },
  { id: "s4", type: "snack", name: "Sprouts Chaat", desc: "Moong and chana sprouts with lemon, onion and chaat masala.", c: 22, p: 11, f: 3, tags: ["Vegan", "Gluten free"], ing: ["Moong sprouts", "Chana", "Onion", "Lemon"], bg: "#e7ecd0" },
  { id: "s5", type: "snack", name: "Chocolate Protein Shake", desc: "Cocoa, banana and soy milk blended thick.", c: 24, p: 20, f: 5, tags: ["High protein", "Vegan"], ing: ["Soy milk", "Cocoa", "Banana", "Pea protein"], bg: "#e6d6cd" },
];

// Which meals run on which weekday (0 = Monday). Rotation keeps every day different.
window.TRINUTE_ROTATION = [
  ["b1", "b3", "l1", "l2", "l4", "d1", "d3", "d6", "s1", "s2"],
  ["b2", "b5", "l3", "l5", "l8", "d2", "d4", "d5", "s3", "s5"],
  ["b4", "b6", "l1", "l6", "l7", "d3", "d7", "d1", "s4", "s2"],
  ["b7", "b1", "l2", "l3", "l8", "d4", "d5", "d6", "s1", "s3"],
  ["b3", "b5", "l4", "l6", "l1", "d2", "d7", "d3", "s5", "s4"],
  ["b6", "b2", "l5", "l7", "l3", "d5", "d1", "d4", "s2", "s1"],
  ["b4", "b7", "l8", "l1", "l6", "d6", "d2", "d7", "s3", "s5"],
];

window.TRINUTE_KCAL = (m, scale = 1) => Math.round((m.c * 4 + m.p * 4 + m.f * 9) * scale);
