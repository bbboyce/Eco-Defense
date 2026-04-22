export type Category = 'recyclable' | 'hazardous' | 'kitchen' | 'other';
export type Tier = 1 | 2 | 3;

export interface TrashItemData {
  id: string; // Dynamic ID applied locally
  icon: string;
  name: string;
  category: Category;
  tip: string;
}

export interface MonsterData {
  id: string;
  name: string;
  icon: string;
  tier: Tier;
  description: string;
}

// Four standard garbage bins
export const BINS: { id: Category; name: string; color: string; icon: string }[] = [
  { id: 'recyclable', name: 'Recyclable', color: '#1a73e8', icon: '♻️' },
  { id: 'hazardous', name: 'Hazardous', color: '#e53935', icon: '☣️' },
  { id: 'kitchen', name: 'Organic', color: '#4caf50', icon: '🍎' },
  { id: 'other', name: 'Other', color: '#757575', icon: '🗑️' }
];

export const GUARDIAN_LEVELS = [
  { level: 1, minXp: 0, title: 'Civilian Guardian', imageUrl: '/assets/hero_lvl1.png', description: 'Only a broom, but a heart for the environment!' },
  { level: 2, minXp: 50, title: 'Junior Sweeper', imageUrl: '/assets/hero_lvl2.png', description: 'Got basic gear, cleaning is much easier!' },
  { level: 3, minXp: 150, title: 'Eco Guard', imageUrl: '/assets/hero_lvl3.png', description: 'Wearing a hard hat, equipped with a solid shield!' },
  { level: 4, minXp: 300, title: 'Advanced Cleanser', imageUrl: '/assets/hero_lvl4.png', description: 'Wearing a special combat suit, holding the sword of justice!' },
  { level: 5, minXp: 600, title: 'Nature Purifier', imageUrl: '/assets/hero_lvl5.png', description: 'Mastered nature magic, instantly purifies super pollution!' }
];

// Generate exactly 50 common trash items
export const TRASH_ITEMS: Omit<TrashItemData, 'id'>[] = [
  // Recyclable (15 items)
  { icon: '📰', name: 'Old Newspaper', category: 'recyclable', tip: 'Waste paper makes new paper!' },
  { icon: '📦', name: 'Cardboard Box', category: 'recyclable', tip: 'Cardboard can be widely recycled.' },
  { icon: '📚', name: 'Old Books', category: 'recyclable', tip: 'Books with no reading value belong to recyclable paper waste.' },
  { icon: '✉️', name: 'Scrap Envelope', category: 'recyclable', tip: 'Paper envelopes are highly recyclable.' },
  { icon: '🛍️', name: 'Paper Bag', category: 'recyclable', tip: 'Paper shopping bags can be recycled.' },
  { icon: '🧃', name: 'Milk Carton', category: 'recyclable', tip: 'Clean cartons can be recycled to separate paper, plastic, and aluminum!' },
  { icon: '🧴', name: 'Shampoo Bottle', category: 'recyclable', tip: 'Clean plastic bottles have high recycling value.' },
  { icon: '🥤', name: 'Plastic Bottle', category: 'recyclable', tip: 'PET plastic can be turned into eco-friendly clothing.' },
  { icon: '🥫', name: 'Aluminum Can', category: 'recyclable', tip: 'Aluminum cans are infinitely recyclable.' },
  { icon: '🥄', name: 'Metal Spoon', category: 'recyclable', tip: 'Scrap metal cutlery can be remelted.' },
  { icon: '🫙', name: 'Glass Jar', category: 'recyclable', tip: 'Clean glass jars can be effectively recycled.' },
  { icon: '🍷', name: 'Broken Wine Glass', category: 'recyclable', tip: 'Even broken, glass is recyclable (wrap it up to prevent cuts).' },
  { icon: '👕', name: 'Old Clothes', category: 'recyclable', tip: 'Clean clothes can be donated or broken down.' },
  { icon: '👖', name: 'Torn Jeans', category: 'recyclable', tip: 'Cotton fibers can be extracted from scrap fabric.' },
  { icon: '🧸', name: 'Stuffed Toy', category: 'recyclable', tip: 'Outer fabric and inner stuffing can be recycled.' },

  // Hazardous (12 items)
  { icon: '🔋', name: 'Used Battery', category: 'hazardous', tip: 'Contains heavy metals that pollute soil and water.' },
  { icon: '📱', name: 'Phone Battery', category: 'hazardous', tip: 'Lithium batteries are toxic and a fire hazard.' },
  { icon: '💊', name: 'Expired Medicine', category: 'hazardous', tip: 'Pills thrown away carelessly pollute the environment.' },
  { icon: '🧴', name: 'Medicine Bottle', category: 'hazardous', tip: 'Containers tracing toxic drugs are hazardous.' },
  { icon: '🌡️', name: 'Mercury Thermometer', category: 'hazardous', tip: 'Mercury is extremely toxic!' },
  { icon: '💡', name: 'Fluorescent Lamp', category: 'hazardous', tip: 'Contains dangerous mercury vapor.' },
  { icon: '🎨', name: 'Paint Bucket', category: 'hazardous', tip: 'Leftover paint has many volatile toxins.' },
  { icon: '🦟', name: 'Bug Spray', category: 'hazardous', tip: 'Containers with toxic pesticide need special handling.' },
  { icon: '💅', name: 'Nail Polish', category: 'hazardous', tip: 'Contains volatile chemical carcinogens.' },
  { icon: '🎞️', name: 'X-Ray Film', category: 'hazardous', tip: 'Medical films contain heavy metals.' },
  { icon: '🧼', name: 'Hair Dye', category: 'hazardous', tip: 'Contains heavy metals and toxic dyes.' },
  { icon: '🖨️', name: 'Ink Cartridge', category: 'hazardous', tip: 'Waste ink contains dangerous heavy metals.' },

  // Organic (12 items)
  { icon: '🍎', name: 'Apple Core', category: 'kitchen', tip: 'Easy to biodegrade into excellent compost.' },
  { icon: '🍌', name: 'Banana Peel', category: 'kitchen', tip: 'Perfect organic compost material!' },
  { icon: '🍉', name: 'Watermelon Rind', category: 'kitchen', tip: 'Organic waste that ferments well.' },
  { icon: '🥬', name: 'Rotten Leaves', category: 'kitchen', tip: 'Rotting vegetables decompose easily.' },
  { icon: '🥚', name: 'Egg Shells', category: 'kitchen', tip: 'Adds calcium to the soil.' },
  { icon: '🍚', name: 'Leftover Rice', category: 'kitchen', tip: 'Starchy leftovers rot easily.' },
  { icon: '🍗', name: 'Chicken Bones', category: 'kitchen', tip: 'Soft/small bones go into organic waste.' },
  { icon: '🐟', name: 'Fish Bones', category: 'kitchen', tip: 'Easily decomposes in composting.' },
  { icon: '☕', name: 'Coffee Grounds', category: 'kitchen', tip: 'Deodorizes and acts as a great fertilizer.' },
  { icon: '🍵', name: 'Tea Leaves', category: 'kitchen', tip: 'Returns to the soil swiftly.' },
  { icon: '🥜', name: 'Peanut Shells', category: 'kitchen', tip: 'Hard but biodegradable organic waste.' },
  { icon: '🧀', name: 'Moldy Cheese', category: 'kitchen', tip: 'All spoiled food is organic waste.' },

  // Other (11 items)
  { icon: '🧻', name: 'Used Tissue', category: 'other', tip: 'Soiled and water-soluble, cannot be recycled.' },
  { icon: '🚽', name: 'Toilet Paper', category: 'other', tip: 'Carries waste and is totally non-recyclable.' },
  { icon: '🚬', name: 'Cigarette Butt', category: 'other', tip: 'Filters are non-biodegradable and toxic.' },
  { icon: '🦴', name: 'Large Pork Bone', category: 'other', tip: 'Too hard for compost grinders, must go to other waste.' },
  { icon: '🐚', name: 'Oyster Shell', category: 'other', tip: 'Too hard to decompose, strictly other waste.' },
  { icon: '🪴', name: 'Broken Ceramics', category: 'other', tip: 'Cannot be melted like glass.' },
  { icon: '🧱', name: 'Broken Brick', category: 'other', tip: 'Inert construction waste.' },
  { icon: '💄', name: 'Makeup Brush', category: 'other', tip: 'Mixed materials and contaminated.' },
  { icon: '🩹', name: 'Band-Aid', category: 'other', tip: 'Sticky and unhygienic.' },
  { icon: '🧹', name: 'Broken Mop', category: 'other', tip: 'Difficult to disassemble and dirty.' },
  { icon: '🎀', name: 'Scotch Tape', category: 'other', tip: 'Plastic adhesives are not recyclable.' }
];

// Generate exactly 20 Pollution Monsters
export const POLLUTION_MONSTERS: MonsterData[] = [
  // Low Tier
  { id: 'm1', name: 'Tumbling Plastic Bag', icon: '🛍️', tier: 1, description: 'Floats around blocking drains.' },
  { id: 'm2', name: 'Cigarette Imp', icon: '🚬', tier: 1, description: 'An annoying monster known for starting fires.' },
  { id: 'm3', name: 'Banana Peel Slider', icon: '🍌', tier: 1, description: 'A troublemaker focused on making people slip.' },
  { id: 'm4', name: 'Confetti Ghost', icon: '📄', tier: 1, description: 'Scatters everywhere, the bane of street cleaners.' },
  { id: 'm5', name: 'Straw Snake', icon: '🥤', tier: 1, description: 'A persistent danger to marine life.' },
  { id: 'm6', name: 'Sticky Gum Slime', icon: '🍬', tier: 1, description: 'Extremely stubborn grime.' },
  { id: 'm7', name: 'Dirty Tissue Phantom', icon: '🧻', tier: 1, description: 'Harbors germs in dark corners.' },
  
  // Mid Tier
  { id: 'm8', name: 'Takeout Box Slime', icon: '🥡', tier: 2, description: 'A greasy mess of unwashed plastics.' },
  { id: 'm9', name: 'Microplastic Shadow', icon: '🦠', tier: 2, description: 'An invisible killer in water streams.' },
  { id: 'm10', name: 'Leaking Battery', icon: '🔋', tier: 2, description: 'Corrodes the earth around it.' },
  { id: 'm11', name: 'Waste Oil Demon', icon: '🛢️', tier: 2, description: 'Toxic black sludge that ruins drinking water.' },
  { id: 'm12', name: 'Scrap Metal Golem', icon: '⚙️', tier: 2, description: 'Incredibly tough shell compiled from junkyards.' },
  { id: 'm13', name: 'Glass Shard Assassin', icon: '🍷', tier: 2, description: 'Hides and causes deep lacerations.' },
  { id: 'm14', name: 'Expired Pill Alchemist', icon: '💊', tier: 2, description: 'Releases hallucinogenic toxic gas.' },

  // High Tier
  { id: 'm15', name: 'Heavy Metal King', icon: '☢️', tier: 3, description: 'Destroys all flora in its path.' },
  { id: 'm16', name: 'White Pollution Dragon', icon: '🐉', tier: 3, description: 'Blocks out the sun with millions of plastic bags.' },
  { id: 'm17', name: 'Chemical Giant Crab', icon: '🦀', tier: 3, description: 'Mutated heavily by ocean toxins.' },
  { id: 'm18', name: 'E-Waste Overlord', icon: '🖥️', tier: 3, description: 'Controls a dense network of toxic circuit boards.' },
  { id: 'm19', name: 'Plague Bringer', icon: '🧫', tier: 3, description: 'Poisons river sources to spread despair globally.' },
  { id: 'm20', name: 'Smog Demon', icon: '🌫️', tier: 3, description: 'The ultimate suspended terror... you cannot breathe.' }
];

export const getRandomTrashArray = (count: number): TrashItemData[] => {
  const result: TrashItemData[] = [];
  for (let i = 0; i < count; i++) {
    const randomItem = TRASH_ITEMS[Math.floor(Math.random() * TRASH_ITEMS.length)];
    result.push({ ...randomItem, id: Math.random().toString(36).substr(2, 9) });
  }
  return result;
};
