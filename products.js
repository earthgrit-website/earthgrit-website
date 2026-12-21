const PRODUCTS = [

 {
    id: "energy-bites",
    imageBase: "images/energy-bites",
    emoji: "🌿",
    badge: "BESTSELLER",
    name: "Energy Bites",
    tagline: "Traditional flavour — made for busy days",
    priceNow: 5,
    priceWas: 6.99,
    priceNote: "4 bites per box · approx. 150g",
    unit: "box (4 bites)",
    description: "Inspired by traditional recipes and handmade in small batches with jaggery, ghee, nuts, oats and a blend of four seeds. A nutty snack made for busy days.",
    benefits: ["⚡ Traditional recipes", "🌱 Naturally sweetened with jaggery", "Handmade in UK", "✅ Kids & adults love them"],
   ingredients: '<span class="ingredients-inline">Palm Jaggery (22.94%), Ghee (<strong>MILK</strong>) (14.34%), Chickpea Flour (12.99%), Whole <strong>WHEAT</strong> Flour (12.99%), <strong>OATS</strong> (12.99%), <strong>ALMONDS</strong> (5.16%), <strong>CASHEWS</strong> (5.16%), Water, Flax Seeds (2.01%), Pumpkin Seeds (2.01%), Sunflower Seeds (2.01%), <strong>SESAME</strong> Seeds (2.01%), Cardamom (0.23%).</span>',
    nutrition: "Approx. nutritional values per 100g: Energy 2030 kJ / 485 kcal | Fat 29g (of which saturates 10g) | Carbohydrates 44g (of which sugars 18g) | Fibre 7g | Protein 11g | Salt 0.05g",
    extraNote:
    "<strong>Allergy advice:</strong> For allergens, see ingredients in <strong>bold</strong>."
  },

  {
    id: "nutty-balls",
    imageBase: "images/nutty-balls",
    emoji: "✨",
    badge: "POPULAR",
    name: "Nutty Balls",
    tagline: "Tasty indulgence — for your sweet tooth",
    priceNow: 8,
    priceWas: 10,
    priceNote: "Net weight: 200 g",
    unit: "pack",
    description: "Made with dates, figs, almonds, cashews and a blend of flax, pumpkin, sesame and sunflower seeds. Handmade in small batches for a rich, fruity and nutty taste.",
      benefits: [
    "🤲 Handmade in small batches",
    "✓ Made with dates & figs",
    "✓ Almonds & cashews",
    "✓ Four-seed blend"
  ],
ingredients: '<span class="ingredients-inline">Dates (47.85%), Partially Rehydrated Figs (Figs, Preservative: Potassium Sorbate) (9.57%), <strong>ALMONDS</strong> (7.66%), Flax Seeds (7.18%), Pumpkin Seeds (7.18%), <strong>SESAME</strong> Seeds (7.18%), Sunflower Seeds (7.18%), <strong>CASHEWS</strong> (5.74%), Cardamom (0.48%).</span>',

  nutrition: "Typical values per 100 g: Energy 1792 kJ / 429 kcal | Fat 21 g (of which saturates 3.0 g) | Carbohydrate 45.3 g (of which sugars 37.0 g) | Fibre 8.8 g | Protein 9.9 g | Salt 0.09 g",

    extraNote:
    "<strong>Allergy advice:</strong> For allergens, see ingredients in <strong>bold</strong>."
  },


  {
    id: "energy-mix",
    imageBase: "images/energy-mix",
    emoji: "🌸",
    name: "Energy Mix",
    tagline: "Traditional sweet wheat, nut & seed mix",
    priceNow: 7,
    priceWas: 9,
    priceNote: "Net weight: 250 g",
    unit: "pack",
    description: "A slow-roasted blend of wheat, ghee, nuts , seeds and warming spices — made the traditional way.",
benefits: [
  "🌿 Rooted in tradition",
  "🤲 Handmade in small batches",
  "🌰 Made with nuts & seeds",
  "✨ Rich, nutty & gently spiced"
],
   ingredients: '<span class="ingredients-inline">Whole <strong>WHEAT</strong> Flour (37.52%), Jaggery Powder (18.00%), Ghee (<strong>MILK</strong>) (16.88%), <strong>WHEAT</strong> Semolina (9.23%), <strong>ALMONDS</strong> (4.05%), <strong>CASHEWS</strong> (3.00%), Raisins (3.00%), Flax Seeds (1.83%), Pumpkin Seeds (1.83%), Sunflower Seeds (1.83%), <strong>SESAME</strong> Seeds (1.83%), Fox Nuts (0.45%), Cardamom (0.34%), Edible Gum (0.23%).</span>',

    nutrition: "Typical values per 100 g: Energy 2013 kJ / 482 kcal | Fat 25.0 g (of which saturates 11.1 g) | Carbohydrate 51.2 g (of which sugars 19.3 g) | Fibre 6.1 g | Protein 9.6 g | Salt 0.08 g",

    extraNote:
    "<strong>Allergy advice:</strong> For allergens, see ingredients in <strong>bold</strong>."
  },



  {
    id: "postpartum-delight",
    imageBase: "images/postpartum-delight",
    emoji: "🌸",
    name: "Postpartum Delight",
    tagline: "A spiced mix of nuts, seeds and raisins made with wheat flour",
    priceNow: 35,
    priceWas: 42,
    priceNote: "1kg per pack",
    unit: "kg",
    description: "Inspired by traditional panjiri recipes and handmade in small batches with wheat, ghee, jaggery, nuts, seeds, raisins, edible gum, ginger, fenugreek, cardamom and Kamar Kas.",

    ingredients: "Almonds, Cashews, Walnuts, Ghee (Milk), Flax Seeds, Sunflower Seeds, Pumpkin Seeds, Sesame Seeds, Raisins, Edible Gum (Gond), Dry Ginger, Kamar Kas, Fenugreek Powder, Cardamom Powder, Wheat Flour (Gluten), Semolina (Gluten), Jaggery, Makhana (Fox Nuts).",
    nutrition: null,
    extraNote: ""
  },

  
  {
    id: "golden-pinni",
    imageBase: "images/golden-pinni",
    emoji: "💪",
    badge: "NEW",
    name: "Golden Pinni",
    tagline: "Traditional Punjabi Sweet made with Wheat, Nuts & Jaggery",
    priceNow: 7,
    priceWas: 9,
    priceNote: "200g per pack",
    unit: "pack",
    description: "Traditional Wheat & Nut Sweet with Jaggery & Ghee",

ingredients: '<span class="ingredients-inline">Atta (<strong>WHEAT</strong> Flour) (36.06%), Jaggery (24.04%), Ghee (<strong>MILK</strong>) (15.02%), <strong>ALMONDS</strong> (9.01%), <strong>CASHEWS</strong> (6.01%), Green Raisins (6.01%), Melon Seeds (3.00%), Cardamom (0.60%), Edible Gum (Gond) (0.24%).</span>',

    nutrition: "Typical values per 100 g: Energy 1943 kJ / 463 kcal | Fat 24.3 g (of which saturates 10.7 g) | Carbohydrate 52.5 g (of which sugars 26.7 g) | Fibre 6.8 g | Protein 8.7 g | Salt 0.10 g",
    extraNote:
    "<strong>Allergy advice:</strong> For allergens, see ingredients in <strong>bold</strong>."
  }

];



/* Christmas hamper */

PRODUCTS.push({
  id: "christmas-hamper",
  imageBase: "images/christmas-hamper",
  badge: "CHRISTMAS",
  name: "Christmas Gift Hamper",
  tagline: "An EarthGrit gift for the festive season",

  priceWas: 35.99,
  priceNow: 30.99,

  priceNote: "Per hamper · delivery charged separately",
  unit: "hamper",

  description: `
    What’s Inside?<br>
    Christmas Gift<br>
    Christmas Greeting Card<br>
    Nutty Balls<br>
    Energy Bites<br>
    Golden Pinni<br>
    Roasted Nuts<br>
    Crunchy Munch Pops
  `,



  extraNote:
    "Delivery is charged separately, including Milton Keynes. Free-delivery thresholds do not apply to orders containing this hamper. Pickup is free."
});