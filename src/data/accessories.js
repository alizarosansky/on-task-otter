// The otter wears one hat, one pair of glasses, one outfit, and one held item
// at a time. Each accessory's name lives in the translations, under
// "accessory.<id>", and its drawing in src/components/Otter/AccessoryArt.jsx.
export const accessorySlots = ["hat", "glasses", "outfit", "held"];

export const accessories = [
  // Hats
  { id: "beanie", slot: "hat", cost: 35 },
  { id: "party-hat", slot: "hat", cost: 40 },
  { id: "rain-hat", slot: "hat", cost: 45 },
  { id: "chef-hat", slot: "hat", cost: 45 },
  { id: "flower-crown", slot: "hat", cost: 50 },
  { id: "ninja-headband", slot: "hat", cost: 50 },
  { id: "dino-hood", slot: "hat", cost: 55 },
  { id: "detective-hat", slot: "hat", cost: 55 },
  { id: "pirate-hat", slot: "hat", cost: 60 },
  { id: "headphones", slot: "hat", cost: 60 },
  { id: "wizard-hat", slot: "hat", cost: 65 },
  { id: "unicorn-horn", slot: "hat", cost: 75 },
  { id: "space-helmet", slot: "hat", cost: 80 },
  { id: "graduation-cap", slot: "hat", cost: 100 },
  { id: "crown", slot: "hat", cost: 150 },
  { id: "kippah", slot: "hat", cost: 25, season: "hanukkah" },

  // Glasses & Masks
  { id: "round-glasses", slot: "glasses", cost: 25 },
  { id: "pirate-patch", slot: "glasses", cost: 35 },
  { id: "lab-goggles", slot: "glasses", cost: 45 },
  { id: "hero-mask", slot: "glasses", cost: 45 },
  { id: "monocle", slot: "glasses", cost: 50 },
  { id: "heart-glasses", slot: "glasses", cost: 60 },
  { id: "pixel-shades", slot: "glasses", cost: 65 },
  { id: "star-glasses", slot: "glasses", cost: 90 },

  // Costumes / Outfits
  { id: "chef-apron", slot: "outfit", cost: 55 },
  { id: "raincoat", slot: "outfit", cost: 60 },
  { id: "sports-jersey", slot: "outfit", cost: 60 },
  { id: "bee-costume", slot: "outfit", cost: 65 },
  { id: "rainbow-sweater", slot: "outfit", cost: 70 },
  { id: "superhero-cape", slot: "outfit", cost: 75 },
  { id: "detective-coat", slot: "outfit", cost: 75 },
  { id: "dino-onesie", slot: "outfit", cost: 80 },
  { id: "varsity-jacket", slot: "outfit", cost: 80 },
  { id: "wizard-robe", slot: "outfit", cost: 85 },
  { id: "pirate-coat", slot: "outfit", cost: 85 },
  { id: "ninja-suit", slot: "outfit", cost: 85 },
  { id: "butterfly-wings", slot: "outfit", cost: 90 },
  { id: "astronaut-suit", slot: "outfit", cost: 95 },

  // Held Items
  { id: "rubber-duck-toy", slot: "held", cost: 35 },
  { id: "cupcake", slot: "held", cost: 40 },
  { id: "ice-cream", slot: "held", cost: 40 },
  { id: "dino-egg", slot: "held", cost: 45 },
  { id: "magnifying-glass", slot: "held", cost: 45 },
  { id: "soccer-ball", slot: "held", cost: 45 },
  { id: "magic-wand", slot: "held", cost: 50 },
  { id: "treasure-map", slot: "held", cost: 50 },
  { id: "paintbrush-palette", slot: "held", cost: 50 },
  { id: "umbrella", slot: "held", cost: 55 },
  { id: "plush-teddy", slot: "held", cost: 55 },
  { id: "star-shield", slot: "held", cost: 65 },
  { id: "mini-rocket", slot: "held", cost: 70 },
  { id: "electric-guitar", slot: "held", cost: 75 },
  { id: "dreidel", slot: "held", cost: 35, season: "hanukkah" },
  { id: "matzah", slot: "held", cost: 30, season: "passover" },
  { id: "lulav-etrog", slot: "held", cost: 40, season: "sukkot" },
  { id: "kiddush-cup", slot: "held", cost: 35, season: "shabbat" },
  { id: "grogger", slot: "held", cost: 30, season: "purim-rosh" },
  { id: "shofar", slot: "held", cost: 45, season: "purim-rosh" },
];

// Accessories the shop no longer sells, with what they cost. A class that
// bought one gets those stars back.
export const retiredAccessories = { "bow-tie": 50, "baseball-cap": 50, glasses: 30 };

export const slotOf = (id) => accessories.find((item) => item.id === id)?.slot;

/** Takes an accessory off, or puts it on in place of whatever was in its slot. */
export const toggleWorn = (equipped, id) =>
  equipped.includes(id)
    ? equipped.filter((worn) => worn !== id)
    : [...equipped.filter((worn) => slotOf(worn) !== slotOf(id)), id];
