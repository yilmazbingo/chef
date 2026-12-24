export type LabCategory =
  | "Chemistry"
  | "Temperature"
  | "Aroma"
  | "Texture"
  | "Ingredients"
  | "Technique";

export interface LabArticle {
  slug: string;
  title: string;
  category: LabCategory;
  categoryLabel: string;
  description: string;
  image: string;
  readTime: string;
  featured?: boolean;
  homepage?: boolean;
  featuredContent?: {
    number: string;
    headline: string;
    subtitle: string;
    description: string;
  };
}

export const labArticles: LabArticle[] = [
  {
    slug: "maillard-reaction",
    title: "The Maillard Reaction",
    category: "Chemistry",
    categoryLabel: "Culinary Chemistry",
    description:
      "Discover how browning transforms simple ingredients into complex flavors and aromas.",
    image: "/images/flavor-lab/maillard.jpg",
    readTime: "5 min read",
    homepage: false,
    featuredContent: {
      number: "001",
      headline: "The chemistry of",
      subtitle: "a perfect sear.",
      description:
        "Why does a beautifully browned steak develop such complex flavors? Explore the chemical reactions that transform heat into aroma, color and taste.",
    },
  },
  {
    slug: "science-of-herbs",
    title: "Timing Is Everything",
    category: "Aroma",
    categoryLabel: "Flavor & Aroma",
    description:
      "Discover how heat, timing and aromatic compounds influence the flavor of culinary herbs.",
    image: "/images/flavor-lab/herbs.jpg",
    readTime: "6 min read",
    homepage: true,
  },
  {
    slug: "art-of-emulsion",
    title: "The Art of Emulsion",
    category: "Texture",
    categoryLabel: "Texture & Structure",
    description:
      "Discover the science behind silky sauces, emulsifiers, and the delicate union of fat and water.",
    image: "/images/flavor-lab/emulsion.jpg",
    readTime: "7 min read",
    homepage: true,
  },
  {
    slug: "why-shrimp-turns-rubbery",
    title: "Why Shrimp Turns Rubbery",
    category: "Temperature",
    categoryLabel: "Heat & Temperature",
    description:
      "Explore how protein denaturation, muscle contraction and moisture loss determine the delicate texture of seafood.",
    image: "/images/flavor-lab/shrimp.jpg",
    readTime: "7 min read",
    homepage: false,
  },
  {
    slug: "science-of-tender-meat",
    title: "The Science of Tender Meat",
    category: "Texture",
    categoryLabel: "Texture & Structure",
    description:
      "Discover how collagen, gelatin, muscle proteins and controlled heat transform tough cuts into tender culinary experiences.",
    image: "/images/flavor-lab/collagen.jpg",
    readTime: "8 min read",
    homepage: false,
  },
  {
    slug: "beyond-the-leaves",
    title: "Beyond the Leaves",
    category: "Ingredients",
    categoryLabel: "Ingredient Science",
    description:
      "Discover what hides between leafy vegetables and explore the science of washing, cellular hydration and professional salad preparation.",
    image: "/images/flavor-lab/lettuce1.jpg",
    readTime: "6 min read",
    homepage: true,
  },
  {
    slug: "beyond-the-smoke-point",
    title: "Beyond the Smoke Point",
    category: "Temperature",
    categoryLabel: "Heat & Temperature",
    description:
      "Explore the thermodynamics of cooking, the role of evaporation, and why smoke point alone cannot determine the stability of olive oil.",
    image: "/images/flavor-lab/olive-oil.jpg",
    readTime: "10 min read",
    homepage: false,
  },
  {
    slug: "physics-of-viscosity",
    title: "The Physics of Viscosity",
    category: "Texture",
    categoryLabel: "Texture & Structure",
    description:
      "Discover how droplet size, oil concentration, temperature and rheology shape culinary texture.",
    image: "/images/flavor-lab/viscosity.jpg",
    readTime: "8 min read",
    homepage: false,
  },
  {
    slug: "architecture-of-marbling",
    title: "The Architecture of Marbling",
    category: "Ingredients",
    categoryLabel: "Ingredient Science",
    description:
      "Explore intramuscular fat, Wagyu, Kobe beef and the molecular architecture of tenderness and flavor.",
    image: "/images/flavor-lab/marbling.jpg",
    readTime: "8 min read",
    homepage: false,
  },
  {
    slug: "chemistry-of-cheese",
    title: "The Chemistry of Cheese",
    category: "Chemistry",
    categoryLabel: "Culinary Chemistry",
    description:
      "Discover how casein, rennet, acidity and fermentation transform milk into cheese.",
    image: "/images/flavor-lab/cheese.jpg",
    readTime: "8 min read",
    homepage: false,
  },
  {
    slug: "science-of-acidity",
    title: "The Science of Acidity",
    category: "Chemistry",
    categoryLabel: "Culinary Chemistry",
    description:
      "Explore pH, sourness, flavor balance and the chemical transformations behind culinary acidity.",
    image: "/images/flavor-lab/acidity.jpg",
    readTime: "9 min read",
    homepage: false,
  },
  {
    slug: "physics-of-heat-transfer",
    title: "The Physics of Heat Transfer",
    category: "Temperature",
    categoryLabel: "Heat & Temperature",
    description:
      "Explore conduction, convection, radiation and the physics behind professional cooking.",
    image: "/images/flavor-lab/heat-transfer.jpg",
    readTime: "9 min read",
    homepage: true,
  },
  {
    slug: "art-of-deglazing",
    title: "The Art of Deglazing",
    category: "Technique",
    categoryLabel: "The Chef's Technique",
    description:
      "Discover how fond, solubility and reduction transform browned residues into extraordinary sauces.",
    image: "/images/flavor-lab/deglazing.jpg",
    readTime: "8 min read",
    homepage: false,
  },
  {
    slug: "science-of-seasoning",
    title: "The Science of Seasoning",
    category: "Technique",
    categoryLabel: "The Chef's Technique",
    description:
      "Discover how salt, fat, heat and timing shape the flavor of every dish.",
    image: "/images/flavor-lab/seasoning.jpg",
    readTime: "12 min read",
    homepage: true,
  },
  {
    slug: "art-of-blanching-and-shocking",
    title: "The Art of Blanching and Shocking",
    category: "Technique",
    categoryLabel: "The Chef's Technique",
    description:
      "Discover how controlled heating and rapid cooling shape color, texture and quality.",
    image: "/images/flavor-lab/blanching.jpg",
    readTime: "10 min read",
    homepage: false,
  },
  {
    slug: "art-of-layering-flavor",
    title: "The Art of Layering Flavor",
    category: "Technique",
    categoryLabel: "The Chef's Technique",
    description:
      "Discover how sequencing, heat, fat and finishing transform ingredients into a cohesive dish.",
    image: "/images/flavor-lab/layering-flavor.jpg",
    readTime: "11 min read",
    homepage: false,
  },
  {
    slug: "science-of-sous-vide",
    title: "The Science of Sous Vide",
    category: "Technique",
    categoryLabel: "The Chef's Technique",
    description:
      "Discover how controlled temperature and time transform texture, moisture and flavor.",
    image: "/images/flavor-lab/sous-vide.jpg",
    readTime: "12 min read",
    homepage: false,
  },
  {
    slug: "chemistry-of-wasabi",
    title: "The Chemistry of Wasabi",
    category: "Ingredients",
    categoryLabel: "Ingredient Science",
    description:
      "Discover the truth behind imitation wasabi, enzymatic reactions, volatile compounds and the science of pungency.",
    image: "/images/flavor-lab/wasabi.jpg",
    readTime: "9 min read",
    homepage: true,
    featured: true,
    featuredContent: {
      number: "018",
      headline: "The chemistry behind",
      subtitle: "the green illusion.",
      description:
        "Have you ever tasted real wasabi? Discover how enzymatic reactions, volatile molecules and sensory receptors create one of the most fascinating sensations in gastronomy.",
    },
  },

  {
    slug: "science-of-knife-cuts",
    title: "The Science of Knife Cuts",
    category: "Technique",
    categoryLabel: "The Chef's Technique",
    description:
      "Explore how geometry influences heat transfer, browning, texture and flavor.",
    image: "/images/flavor-lab/knife-cuts.jpg",
    readTime: "10 min read",
    homepage: true,
    featured: false,

    featuredContent: {
      number: "019",
      headline: "The science of",
      subtitle: "cutting for flavor.",
      description:
        "Can the shape of a carrot change its flavor? Discover the physics and chemistry behind the chef's knife.",
    },
  },
  {
    slug: "science-of-salting-eggplant",
    title: "Do We Still Need to Salt Eggplant?",
    category: "Technique",
    categoryLabel: "The Chef's Technique",
    description:
      "Discover how osmosis, cellular structure, and moisture influence eggplant's bitterness, texture, oil absorption, and browning.",
    image: "/images/flavor-lab/salting-eggplant.jpg",
    readTime: "6 min read",
    homepage: true,
    featured: false,

    featuredContent: {
      number: "020",
      headline: "Beyond bitterness.",
      subtitle: "The science of salting eggplant.",
      description:
        "For generations, chefs have salted eggplant before cooking. Discover why this traditional technique is now more about controlling moisture and texture than removing bitterness.",
    },
  },

  {
    slug: "science-of-liaison",
    title: "The Science of Liaison",
    category: "Technique",
    categoryLabel: "The Chef's Technique",
    description:
      "Explore how proteins, starches, fats and temperature transform separate ingredients into cohesive, silky and structured culinary preparations.",
    image: "/images/flavor-lab/liaison.jpg",
    readTime: "12 min read",
    homepage: true,
    featured: false,

    featuredContent: {
      number: "021",
      headline: "The science of",
      subtitle: "binding ingredients.",
      description:
        "From classical French liaison to Turkish terbiye, discover how chefs manipulate proteins, starches and temperature to create structure, stability and texture.",
    },
  },
];

export const labCategories = [
  "All",
  "Chemistry",
  "Temperature",
  "Aroma",
  "Texture",
  "Ingredients",
  "Technique",
] as const;
