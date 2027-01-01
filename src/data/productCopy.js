// Display copy for products, keyed by Shopify handle or a slugified/fuzzy title.
// Shopify remains the source of truth for variants, prices, inventory and images.

const sharedCacaoStory =
  "Every cup of our real cacao begins with people who grow cacao in Cameroon and Tanzania, tending trees that take years to bear fruit. We choose cacao grown with care for the land, and we're working towards buying directly from the farms themselves, so that one day every bag can tell you whose hands it came from. Here in Cape Town we blend in small batches, slowly and by hand, because good things shouldn't be rushed.";

const realCacaoWhy = {
  title: "Why choose real cacao?",
  intro:
    "Most hot chocolate on the shelf is alkalised cocoa mixed with sugar and milk powder. The processing that makes it cheap also strips out much of what makes cacao special. Real cacao keeps more of it.",
  points: [
    {
      heading: "A gentle, steady lift.",
      text: "Cacao contains theobromine, a natural compound that gives a softer lift than coffee, without the sharp spike and crash.",
    },
    {
      heading: "Plant goodness in every cup.",
      text: "Cacao naturally contains flavanols, magnesium and iron.",
    },
    {
      heading: "Whole-bean richness.",
      text: "Cacao paste keeps the bean's natural butter, so each cup is fuller and more satisfying, and you need less of it.",
    },
    {
      heading: "Nothing to hide.",
      text: "Short ingredient lists and no hidden extras. Turn the bag over and see for yourself.",
    },
  ],
};

const pureCacaoHowTo = [
  "Add 1½ to 2 tablespoons (about 15g) of Pure Cacao to a mug.",
  "Pour over 250ml of hot (not boiling) milk or water, and whisk or froth until smooth.",
  "Sweeten to taste with honey or dates, if you like. Sit down. Sip slowly.",
];

export const productCopy = {
  "pure-cacao": {
    id: "pure-cacao",
    name: "Pure Cacao",
    subtitle: "Real Hot Chocolate, Nothing Added",
    seoTitle: "Pure Cacao | Real Hot Chocolate, Nothing Added",
    shortDescription:
      "A rich, comforting dark hot chocolate made from just cacao and a pinch of desert salt. Smooth, uplifting and deeply satisfying, it's a simple daily ritual for first-time cacao drinkers and devotees alike.",
    atAGlance: [
      "Made from cacao powder and cacao paste: the whole bean, nothing stripped out",
      "Naturally contains cocoa flavanols, magnesium and iron",
      "Ethically sourced cacao from Cameroon and Tanzania",
      "No added refined sugar, no milk powder, no fillers, no additives",
      "Vegan and dairy-free. Make it with any milk you love.",
    ],
    why: realCacaoWhy,
    storyTitle: "Our story",
    story:
      "Every cup of Pure Cacao begins with people who grow cacao in Cameroon and Tanzania, tending trees that take years to bear fruit. We choose cacao grown with care for the land, and we're working towards buying directly from the farms themselves, so that one day every bag can tell you whose hands it came from. Here in Cape Town we blend in small batches, slowly and by hand, because good things shouldn't be rushed. When you make Pure Cacao your daily ritual, you're choosing a gentler rhythm for yourself and a fairer one for the people who grow it.",
    howToTitle: "How to make it",
    howTo: pureCacaoHowTo,
    keywords: "Pure Cacao, real hot chocolate, real cacao, hot chocolate without added refined sugar, real cacao drink, Cape Town",
  },

  "mood-magick": {
    id: "mood-magick",
    name: "Mood Magick",
    subtitle: "Cacao Elixir for Bright, Steady Energy",
    seoTitle: "Mood Magick | Cacao Elixir for Bright, Steady Energy",
    shortDescription:
      "Real cacao blended with plant allies for mornings that feel clear and unhurried.",
    atAGlance: [
      "Real, minimally processed cacao blended with lion's mane, reishi and ashwagandha",
      "Naturally contains cocoa flavanols, magnesium and iron",
      "Ethically sourced cacao from Cameroon and Tanzania",
      "No added refined sugar and no milk powder",
      "Vegan and dairy-free. Make it with any milk you love.",
    ],
    why: realCacaoWhy,
    storyTitle: "Our story",
    story: sharedCacaoStory,
    howToTitle: "How to make it",
    howTo: [
      "Add 1½ to 2 tablespoons (about 15g) to 200–250ml of warm milk of choice or water. Do not boil.",
      "Allow time to melt and merge, then froth by blending, plunging in a French press or shaking in a jar.",
      "Add sweetener if you like. Sit down. Sip slowly.",
    ],
    keywords: "Mood Magick, cacao elixir, real cacao blend, cacao with lion's mane and reishi, morning cacao ritual, Cape Town",
  },

  "moon-mylk": {
    id: "moon-mylk",
    name: "Moon Mylk",
    subtitle: "Golden Turmeric Latte for Calm Evenings",
    seoTitle: "Moon Mylk | Golden Turmeric Latte for Calm Evenings",
    shortDescription:
      "A warming turmeric blend to help you soften into rest.",
    atAGlance: [
      "A warming golden blend of turmeric, Ceylon cinnamon and cacao butter",
      "Thoughtfully combined with GABA, L-theanine, magnesium, mucuna and long pepper",
      "Naturally caffeine-free",
      "No added refined sugar and no milk powder",
      "Vegan and dairy-free. Make it with any milk you love.",
    ],
    why: {
      title: "Why turmeric?",
      intro:
        "Turmeric has been used for centuries as a warming kitchen spice and a comforting evening tonic. We pair it with Ceylon cinnamon, long pepper and gentle plant allies to create a golden latte that feels like a slow exhale.",
      points: [
        {
          heading: "Golden and grounding.",
          text: "Turmeric brings its warm colour and earthy character, while Ceylon cinnamon adds a soft sweetness without any sugar.",
        },
        {
          heading: "Made for evenings.",
          text: "A naturally caffeine-free blend designed to sit comfortably in your wind-down ritual.",
        },
        {
          heading: "Thoughtfully combined.",
          text: "Creamy cacao butter meets GABA, L-theanine, magnesium, mucuna and long pepper in one balanced blend.",
        },
        {
          heading: "Nothing to hide.",
          text: "Simple, honest ingredients with no added refined sugar and no milk powder. Turn the bag over and see for yourself.",
        },
      ],
    },
    storyTitle: "Our story",
    story:
      "Moon Mylk was created for the moments when the day is winding down and you want something warm to hold. Here in Cape Town we blend in small batches, slowly and by hand, choosing ingredients with care and keeping the recipe simple. Making Moon Mylk part of your evening is a small invitation to slow down, soften and return to yourself.",
    howToTitle: "How to make it",
    howTo: [
      "Add 1 heaped tablespoon (12.5g) to 200–250ml of warm milk of choice. Do not boil.",
      "Allow time to melt and merge.",
      "Froth by blending, plunging in a French press or shaking in a jar. Sit down. Sip slowly.",
    ],
    keywords: "Moon Mylk, golden turmeric latte, turmeric latte blend, caffeine free evening drink, calm evening ritual, Cape Town",
  },

  "ritual-roots": {
    id: "ritual-roots",
    name: "Ritual Roots",
    subtitle: "A Grounding Coffee Alternative",
    seoTitle: "Ritual Roots | A Grounding Coffee Alternative",
    shortDescription:
      "Roasted roots and plant allies for the richness of coffee, without the jitters.",
    atAGlance: [
      "Roasted dandelion root, chicory and chaga for a rich, coffee-like cup",
      "Blended with Ceylon cinnamon, maca, reishi, cordyceps, brahmi and shatavari",
      "Naturally caffeine-free",
      "No added refined sugar and no milk powder",
      "Delicious hot or cold. One serving can be brewed up to three times.",
    ],
    why: {
      title: "Why a coffee alternative?",
      intro:
        "Coffee has its place, but the sharp spike and crash doesn't suit everyone. Ritual Roots brings the warmth, depth and ceremony of a morning brew without the caffeine.",
      points: [
        {
          heading: "Roasted roots, not coffee beans.",
          text: "Dandelion root and chicory give a deep, roasted flavour that stands up beautifully to milk.",
        },
        {
          heading: "A gentler morning ritual.",
          text: "Naturally caffeine-free, so you can enjoy a warming cup without the jitters.",
        },
        {
          heading: "Plant allies in every spoon.",
          text: "Chaga, maca, reishi, cordyceps, brahmi and shatavari round out the blend.",
        },
        {
          heading: "Nothing to hide.",
          text: "Short, honest ingredient lists with no added refined sugar and no milk powder.",
        },
      ],
    },
    storyTitle: "Our story",
    story:
      "Ritual Roots was made for slow mornings and afternoon pauses. We blend roasted roots and plant allies in small batches by hand in Cape Town, slowly and with care, so every cup carries the richness of coffee with a gentler rhythm. Enjoy it as part of a daily ritual that feels good from the first sip.",
    howToTitle: "How to make it",
    howTo: [
      "Add 1 heaped tablespoon (10g) to 250ml of freshly boiled water in a French press and brew for 5–10 minutes.",
      "Add milk of choice, straight or frothed, and sweeten if desired. Delicious served hot or cold.",
      "One serving can be brewed up to three times. Give the used grinds to your plants — they love it!",
    ],
    keywords: "Ritual Roots, grounding coffee alternative, caffeine free coffee substitute, roasted dandelion chicory blend, Cape Town",
  },

  "cacao-cleanse": {
    id: "cacao-cleanse",
    name: "Cacao Cleanse",
    subtitle: "A Gentle Seasonal Reset Ritual",
    seoTitle: "Cacao Cleanse | A Gentle Seasonal Reset Ritual",
    shortDescription:
      "A self-guided 2-week reset ritual delivered by email, with cacao at the centre. Rest, warm nourishment and a slower rhythm for the season.",
    atAGlance: [
      "Self-guided 14-day ritual delivered by email — start anytime",
      "A gentle, food-based approach with warm meals, broths, teas and daily cacao",
      "Includes a Cleanse Guide PDF plus daily emails with recipes, practices and reflections",
      "Built around Vee/Ra's Mood Magick, or the cacao you already love",
      "Flexible and intuitive — adapt it to your needs and energy levels",
    ],
    why: {
      title: "Why a seasonal reset?",
      intro:
        "As nature slows and turns inward, many of us naturally crave deeper nourishment, warmth and rest. Cacao Cleanse honours that rhythm — not through restriction, but through a gradual, supportive routine that works with the season rather than against it.",
      points: [
        {
          heading: "A gentler pace.",
          text: "This is not about deprivation or quick fixes. It is a self-paced invitation to slow down and pay attention to what truly nourishes you.",
        },
        {
          heading: "Cacao at the centre.",
          text: "Each day includes a simple cacao ritual using Mood Magick, or cacao of your choice, as a warm moment to pause and check in with yourself.",
        },
        {
          heading: "Made to fit real life.",
          text: "The structure is flexible and intuitive. You are encouraged to adapt it to your needs and energy levels, with no guilt and no pressure.",
        },
        {
          heading: "Nourishment, not extremes.",
          text: "Think warm soups, spiced elixirs, earthy root vegetables, herbal teas and slow mornings — supportive habits that can carry into the rest of the year.",
        },
      ],
    },
    storyTitle: "Our story",
    story:
      "Cacao Cleanse was created as a seasonal invitation to return to a slower rhythm. Rather than another strict plan, it is a self-guided journey built around warm nourishment, daily cacao and gentle reflection. Delivered by email, it meets you wherever you are and supports you in building habits that feel sustainable long after the two weeks are done.",
    howToTitle: "How it works",
    howTo: [
      "Choose your start date — Cacao Cleanse is self-guided and begins whenever you're ready.",
      "Week 1, Gentle Transition: one warm whole-food meal a day, nourishing liquids and a daily cacao elixir.",
      "Week 2, Slower Rhythm: simpler, lighter nourishment such as soups, broths, teas and cacao, with extra rest and reflection.",
      "You'll receive a Cleanse Guide PDF and daily emails with practices, recipes and reflections.",
    ],
    keywords: "Cacao Cleanse, seasonal reset ritual, guided cacao journey, self-guided cleanse, daily cacao ritual, Cape Town",
  },

  "classic-cacao": {
    id: "classic-cacao",
    name: "Classic Cacao",
    subtitle: "Everyday Hot Chocolate, Made Better",
    seoTitle: "Classic Cacao | Everyday Hot Chocolate, Made Better",
    shortDescription:
      "The chocolatey cup you grew up with, made with real cacao and nothing you don't need.",
    atAGlance: [
      "Made with real, minimally processed cacao",
      "Naturally contains cocoa flavanols, magnesium and iron",
      "Ethically sourced cacao from Cameroon and Tanzania",
      "No added refined sugar and no milk powder",
      "Vegan and dairy-free. Make it with any milk you love.",
    ],
    why: realCacaoWhy,
    storyTitle: "Our story",
    story: sharedCacaoStory,
    howToTitle: "How to make it",
    howTo: [
      "Add 1½ to 2 tablespoons (about 15g) to a mug.",
      "Pour over 250ml of hot (not boiling) milk or water and whisk or froth until smooth.",
      "Sweeten to taste if you like. Sit down. Sip slowly.",
    ],
    keywords: "Classic Cacao, everyday hot chocolate, real cacao drinking chocolate, hot chocolate made better, Cape Town",
  },
};

const normalizeKey = (value = "") =>
  value
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const getProductCopy = (identifier) => {
  if (!identifier) return null;
  const key = normalizeKey(identifier);
  if (productCopy[key]) return productCopy[key];

  // Match against known product names when Shopify titles include extra words
  if (key.includes("mood-magick")) return productCopy["mood-magick"];
  if (key.includes("moon-mylk")) return productCopy["moon-mylk"];
  if (key.includes("ritual-roots")) return productCopy["ritual-roots"];
  if (key.includes("cacao-cleanse")) return productCopy["cacao-cleanse"];
  if (key.includes("pure-cacao")) return productCopy["pure-cacao"];
  if (key.includes("classic-cacao")) return productCopy["classic-cacao"];
  return null;
};

export const splitProductTitle = (fullTitle = "") => {
  const parts = fullTitle.split(/\s[-–|]\s/).map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return { title: parts[0], subtitle: parts.slice(1).join(" - ") };
  }
  return { title: fullTitle, subtitle: "" };
};

export const getProductDisplay = (identifier, fallbackTitle = "") => {
  const copy = getProductCopy(identifier);
  if (copy) {
    return {
      name: copy.name,
      subtitle: copy.subtitle,
      description: copy.shortDescription,
      copy,
    };
  }
  const { title, subtitle } = splitProductTitle(fallbackTitle);
  return {
    name: title,
    subtitle,
    description: "",
    copy: null,
  };
};
