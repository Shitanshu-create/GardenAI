const companionData = [
  {
    name: "Tomato",
    emoji: "🍅",
    image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=200&h=200&fit=crop",
    companions: [
      { name: "Basil", reason: "Repels aphids and whiteflies, improves flavor" },
      { name: "Marigold", reason: "Deters nematodes and whiteflies around roots" },
      { name: "Carrot", reason: "Loosens soil for tomato roots, share space well" },
      { name: "Garlic", reason: "Repels spider mites and aphids naturally" },
      { name: "Spinach", reason: "Lives in the shade of tomatoes, maximizes space" },
    ],
    enemies: [
      { name: "Cucumber", reason: "Both compete heavily for nutrients and water" },
      { name: "Bell Pepper", reason: "Same family — share diseases like blight" },
      { name: "Rosemary", reason: "Prefers dry soil, opposite water needs" },
    ],
  },
  {
    name: "Basil",
    emoji: "🌿",
    image: "https://images.unsplash.com/photo-1629157280126-c17ff42d45d8?w=200&h=200&fit=crop",
    companions: [
      { name: "Tomato", reason: "Classic companion — repels pests, boosts growth" },
      { name: "Bell Pepper", reason: "Repels aphids, thrips, and mosquitoes nearby" },
      { name: "Oregano", reason: "Both enjoy similar Mediterranean climate conditions" },
      { name: "Marigold", reason: "Together they form a powerful pest-repelling duo" },
    ],
    enemies: [
      { name: "Thyme", reason: "Thyme prefers dry soil; basil likes consistent moisture" },
      { name: "Rosemary", reason: "Rosemary prefers dry conditions, opposite of basil" },
    ],
  },
  {
    name: "Carrot",
    emoji: "🥕",
    image: "https://images.unsplash.com/photo-1447175008436-054170c2e979?w=200&h=200&fit=crop",
    companions: [
      { name: "Tomato", reason: "Tomato shade helps carrots in hot climates" },
      { name: "Rosemary", reason: "Rosemary repels carrot fly effectively" },
      { name: "Lettuce", reason: "Shallow lettuce doesn't compete with deep carrot roots" },
      { name: "Garlic", reason: "Strong scent confuses carrot fly pests" },
    ],
    enemies: [
      { name: "Dill", reason: "Cross-pollinates and stunts carrot growth" },
      { name: "Celery", reason: "Both compete for the same deep soil nutrients" },
    ],
  },
  {
    name: "Cucumber",
    emoji: "🥒",
    image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=200&h=200&fit=crop",
    companions: [
      { name: "Sunflower", reason: "Provides natural trellis and attracts pollinators" },
      { name: "Lettuce", reason: "Ground cover reduces moisture loss for cucumbers" },
      { name: "Marigold", reason: "Deters cucumber beetles and other pests" },
      { name: "Peas", reason: "Fixes nitrogen in the soil that cucumbers love" },
    ],
    enemies: [
      { name: "Tomato", reason: "Both are heavy feeders, compete for nutrients" },
      { name: "Garlic", reason: "Garlic can stunt cucumber growth" },
      { name: "Sage", reason: "Sage may inhibit cucumber vine growth" },
    ],
  },
  {
    name: "Rose",
    emoji: "🌹",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=200&h=200&fit=crop",
    companions: [
      { name: "Lavender", reason: "Repels deer and rabbits, attracts pollinators" },
      { name: "Marigold", reason: "Deters root-knot nematodes from rose beds" },
      { name: "Garlic", reason: "Repels black spot fungus and aphids" },
      { name: "Thyme", reason: "Ground cover keeps soil moist, deters blackfly" },
    ],
    enemies: [
      { name: "Other Roses", reason: "Same species crowd nutrients; space 60cm+ apart" },
    ],
  },
  {
    name: "Lettuce",
    emoji: "🥬",
    image: "https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?w=200&h=200&fit=crop",
    companions: [
      { name: "Carrot", reason: "Different root depths, share space perfectly" },
      { name: "Strawberry", reason: "Lettuce provides ground shade for strawberry roots" },
      { name: "Mint", reason: "Mint repels slugs that love eating lettuce leaves" },
      { name: "Cilantro", reason: "Both love cool weather, cilantro deters aphids" },
    ],
    enemies: [
      { name: "Celery", reason: "Both compete for the same nutrients" },
    ],
  },
  {
    name: "Strawberry",
    emoji: "🍓",
    image: "https://images.unsplash.com/photo-1543528176-61b239494933?w=200&h=200&fit=crop",
    companions: [
      { name: "Lettuce", reason: "Lettuce helps retain moisture around strawberry plants" },
      { name: "Spinach", reason: "Both enjoy cool seasons and similar care needs" },
      { name: "Thyme", reason: "Thyme deters worms and attracts beneficial hoverflies" },
      { name: "Marigold", reason: "Repels nematodes and adds colour to the patch" },
    ],
    enemies: [
      { name: "Tomato", reason: "Both are susceptible to verticillium wilt fungus" },
      { name: "Bell Pepper", reason: "Shares disease vulnerability with strawberries" },
    ],
  },
  {
    name: "Sunflower",
    emoji: "🌻",
    image: "https://images.unsplash.com/photo-1551731673-68e7e8fb0e0e?w=200&h=200&fit=crop",
    companions: [
      { name: "Cucumber", reason: "Sunflower stalks serve as natural cucumber trellises" },
      { name: "Zucchini", reason: "Attracts pollinators critical for zucchini fruiting" },
      { name: "Lettuce", reason: "Sunflower shade helps lettuce in hot summers" },
      { name: "Corn", reason: "Both are tall plants that don't shade each other" },
    ],
    enemies: [
      { name: "Garlic", reason: "Allelopathic chemicals in garlic can inhibit growth" },
      { name: "Potato", reason: "Sunflowers can inhibit potato tuber growth" },
    ],
  },
  {
    name: "Mint",
    emoji: "🌱",
    image: "https://images.unsplash.com/photo-1487700160041-babef9c3cb55?w=200&h=200&fit=crop",
    companions: [
      { name: "Tomato", reason: "Mint deters aphids and improves tomato health" },
      { name: "Lettuce", reason: "Repels slugs that target lettuce leaves" },
      { name: "Bell Pepper", reason: "Mint wards off common pepper pests" },
      { name: "Cabbage", reason: "Repels cabbage moth and flea beetles" },
    ],
    enemies: [
      { name: "Lavender", reason: "Opposite moisture needs — mint wet, lavender dry" },
      { name: "Rosemary", reason: "Rosemary prefers dry, mint needs constant moisture" },
    ],
  },
  {
    name: "Garlic",
    emoji: "🧄",
    image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2571?w=200&h=200&fit=crop",
    companions: [
      { name: "Rose", reason: "Garlic spray or proximity deters aphids and black spot" },
      { name: "Tomato", reason: "Repels spider mites that attack tomato foliage" },
      { name: "Carrot", reason: "Garlic scent masks carrot smell from carrot fly" },
      { name: "Spinach", reason: "Garlic deters whitefly without competing for space" },
    ],
    enemies: [
      { name: "Strawberry", reason: "Can stunt strawberry growth with root chemicals" },
      { name: "Cucumber", reason: "May inhibit cucumber development" },
    ],
  },
  {
    name: "Lavender",
    emoji: "💜",
    image: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=200&h=200&fit=crop",
    companions: [
      { name: "Rose", reason: "Repels rabbits and deer from rose gardens" },
      { name: "Rosemary", reason: "Both thrive in dry, Mediterranean-like conditions" },
      { name: "Thyme", reason: "Similar drought tolerance and care requirements" },
      { name: "Oregano", reason: "Mediterranean herbs grow perfectly together" },
    ],
    enemies: [
      { name: "Mint", reason: "Mint needs moisture; lavender needs dry soil" },
      { name: "Basil", reason: "Very different watering needs" },
    ],
  },
  {
    name: "Marigold",
    emoji: "🌼",
    image: "https://images.unsplash.com/photo-1598838363164-e506daa43acc?w=200&h=200&fit=crop",
    companions: [
      { name: "Tomato", reason: "Marigold roots release chemicals that kill root nematodes" },
      { name: "Cucumber", reason: "Deters cucumber beetles and whiteflies" },
      { name: "Strawberry", reason: "Keeps nematodes and soil pests away" },
      { name: "Rose", reason: "Marigolds planted nearby repel greenfly" },
      { name: "Zucchini", reason: "Attracts pollinators needed for squash fruiting" },
    ],
    enemies: [],
  },
  // ─── NEW ENTRIES ───
  {
    name: "Bell Pepper",
    emoji: "🫑",
    image: "https://images.unsplash.com/photo-1563565375-04db59801e70?w=200&h=200&fit=crop",
    companions: [
      { name: "Basil", reason: "Repels aphids, thrips, and spider mites around peppers" },
      { name: "Spinach", reason: "Provides ground cover and retains soil moisture" },
      { name: "Carrot", reason: "Root crops don't compete with pepper's shallow roots" },
      { name: "Onion", reason: "Onion scent masks peppers from aphids" },
    ],
    enemies: [
      { name: "Fennel", reason: "Fennel releases chemicals that inhibit pepper growth" },
      { name: "Kohlrabi", reason: "Stunts pepper growth through root competition" },
    ],
  },
  {
    name: "Corn",
    emoji: "🌽",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=200&h=200&fit=crop",
    companions: [
      { name: "Beans", reason: "Classic 'Three Sisters' — beans fix nitrogen for corn" },
      { name: "Squash", reason: "Three Sisters — squash shades soil, reducing weeds" },
      { name: "Cucumber", reason: "Corn stalks provide a natural trellis" },
      { name: "Sunflower", reason: "Both tall growers that attract pollinators together" },
    ],
    enemies: [
      { name: "Tomato", reason: "Both are heavy feeders competing for nitrogen" },
      { name: "Celery", reason: "Celery doesn't tolerate the shade corn produces" },
    ],
  },
  {
    name: "Beans",
    emoji: "🫘",
    image: "https://images.unsplash.com/photo-1567375698348-5d9d5ae10c7e?w=200&h=200&fit=crop",
    companions: [
      { name: "Corn", reason: "Beans climb corn stalks and fix nitrogen in soil" },
      { name: "Squash", reason: "Three Sisters — mutually beneficial companion trio" },
      { name: "Carrot", reason: "Beans add nitrogen that carrots use for leaf growth" },
      { name: "Cucumber", reason: "Nitrogen fixation benefits heavy-feeding cucumbers" },
    ],
    enemies: [
      { name: "Onion", reason: "Alliums stunt the growth of legumes" },
      { name: "Garlic", reason: "Garlic inhibits bean growth through root chemicals" },
    ],
  },
  {
    name: "Spinach",
    emoji: "🥬",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&h=200&fit=crop",
    companions: [
      { name: "Strawberry", reason: "Both enjoy cool weather and similar moisture needs" },
      { name: "Garlic", reason: "Garlic repels whitefly without competing for space" },
      { name: "Peas", reason: "Peas fix nitrogen that spinach uses for leaf growth" },
      { name: "Radish", reason: "Radish matures fast, harvested before spinach needs space" },
    ],
    enemies: [
      { name: "Fennel", reason: "Fennel inhibits growth of most nearby plants" },
    ],
  },
  {
    name: "Onion",
    emoji: "🧅",
    image: "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=200&h=200&fit=crop",
    companions: [
      { name: "Carrot", reason: "Onion scent repels carrot fly; carrot scent repels onion fly" },
      { name: "Lettuce", reason: "Lettuce provides ground shade without root competition" },
      { name: "Tomato", reason: "Onion deters many tomato pests with its strong scent" },
      { name: "Bell Pepper", reason: "Onion masks pepper scent from pests" },
    ],
    enemies: [
      { name: "Beans", reason: "Onions release chemicals that stunt bean growth" },
      { name: "Peas", reason: "Alliums and legumes are classic enemies" },
    ],
  },
  {
    name: "Rosemary",
    emoji: "🌿",
    image: "https://images.unsplash.com/photo-1515586838455-8f8f940d6853?w=200&h=200&fit=crop",
    companions: [
      { name: "Lavender", reason: "Both love dry, sunny Mediterranean conditions" },
      { name: "Thyme", reason: "Same watering needs and growing conditions" },
      { name: "Carrot", reason: "Rosemary repels carrot fly with its strong aroma" },
      { name: "Sage", reason: "Mediterranean herbs share identical care requirements" },
    ],
    enemies: [
      { name: "Basil", reason: "Basil needs moist soil, rosemary prefers dry" },
      { name: "Mint", reason: "Completely opposite moisture requirements" },
    ],
  },
  {
    name: "Peas",
    emoji: "🟢",
    image: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=200&h=200&fit=crop",
    companions: [
      { name: "Carrot", reason: "Peas fix nitrogen that helps carrot root development" },
      { name: "Corn", reason: "Peas climb corn stalks and enrich the soil" },
      { name: "Spinach", reason: "Nitrogen from peas feeds spinach leaf growth" },
      { name: "Radish", reason: "Quick-maturing radish marks rows and loosens soil" },
    ],
    enemies: [
      { name: "Onion", reason: "Alliums stunt legume growth and nitrogen fixation" },
      { name: "Garlic", reason: "Garlic inhibits pea development" },
    ],
  },
];

export default companionData;
