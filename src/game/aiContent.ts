// AI-Generated Game Content for Spirit Detective RPG
// Yu Yu Hakusho themed content with balanced game mechanics

export interface Item {
  id: string;
  name: string;
  description: string;
  type: 'weapon' | 'armor' | 'consumable' | 'misc';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  quantity: number;
  stats?: { [key: string]: number };
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  damage: number;
  manaCost: number;
  type: 'attack' | 'heal' | 'buff' | 'debuff';
  cooldown: number;
}

export interface Boss {
  id: string;
  name: string;
  description: string;
  health: number;
  maxHealth: number;
  stats: {
    strength: number;
    agility: number;
    intelligence: number;
  };
  skills: Skill[];
  drops: Item[];
}

export interface Event {
  id: string;
  description: string;
  type: 'encounter' | 'loot' | 'quest' | 'combat';
  xpReward: number;
  karmaChange: number;
  itemReward?: Item;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  progress: number;
  required: number;
  completed: boolean;
  reward: { xp: number; items?: Item[] };
}

// Events
export const events: Event[] = [
  {
    id: '1',
    description: 'Você encontra um espírito perdido chorando por seu ramen favorito. Karma +1. "Ei, detetive, me ajuda a achar meu hashi?"',
    type: 'encounter',
    xpReward: 10,
    karmaChange: 1,
  },
  {
    id: '2',
    description: 'Um yokai mascarado como o Yusuke aparece! Ele te desafia para uma batalha espiritual. Karma -1.',
    type: 'combat',
    xpReward: 20,
    karmaChange: -1,
  },
  {
    id: '3',
    description: 'No meio da névoa, você tropeça em um item brilhante. Parece um artefato espiritual!',
    type: 'loot',
    xpReward: 5,
    karmaChange: 0,
  },
  {
    id: '4',
    description: 'Um fantasma de um velho sensei te ensina uma lição sobre honra. "Não coma o último onigiri sem dividir!"',
    type: 'quest',
    xpReward: 15,
    karmaChange: 0,
  },
  {
    id: '5',
    description: 'Você vê Kurama disfarçado como uma planta, mas ele só queria conversar sobre flores. Karma +2.',
    type: 'encounter',
    xpReward: 12,
    karmaChange: 2,
  },
  {
    id: '6',
    description: 'Hiei surge das sombras! "Humano fraco, prepare-se para o inferno!" Combate inevitável. Karma -2.',
    type: 'combat',
    xpReward: 25,
    karmaChange: -2,
  },
  {
    id: '7',
    description: 'Um yokai vendedor ambulante te oferece um item estranho. "É um amuleto contra mau olhado, ou só um chaveiro?"',
    type: 'loot',
    xpReward: 8,
    karmaChange: 0,
  },
  {
    id: '8',
    description: 'Você encontra Kuwabara treinando sozinho. Ele te desafia para uma luta amigável, mas acaba caindo no rio. Karma +1.',
    type: 'encounter',
    xpReward: 15,
    karmaChange: 1,
  },
];

// Items
export const items: Item[] = [
  { id: 'mana_potion', name: 'Poção de Mana', description: 'Restaura 20 pontos de mana', type: 'consumable', rarity: 'common', quantity: 1, stats: { mana: 20 } },
  { id: 'health_potion', name: 'Poção de Vida', description: 'Restaura 30 pontos de vida', type: 'consumable', rarity: 'common', quantity: 1, stats: { health: 30 } },
  { id: 'spirit_sword', name: 'Espada Espiritual', description: 'Uma espada infundida com energia espiritual', type: 'weapon', rarity: 'common', quantity: 1, stats: { strength: 5 } },
  { id: 'mystic_robe', name: 'Túnica Mística', description: 'Vestes que amplificam poder espiritual', type: 'armor', rarity: 'uncommon', quantity: 1, stats: { intelligence: 7 } },
  { id: 'shadow_dagger', name: 'Adaga das Sombras', description: 'Uma arma que move-se como sombra', type: 'weapon', rarity: 'rare', quantity: 1, stats: { agility: 10 } },
  { id: 'phoenix_feather', name: 'Pena de Fênix', description: 'Uma pena que traz sorte extrema', type: 'misc', rarity: 'epic', quantity: 1, stats: { luck: 5 } },
  { id: 'yokai_mask', name: 'Máscara Yokai', description: 'Máscara que confere poderes sobrenaturais', type: 'armor', rarity: 'rare', quantity: 1, stats: { strength: 8, agility: 8 } },
  { id: 'spirit_orb', name: 'Orbe Espiritual', description: 'Um orbe puro de energia espiritual', type: 'misc', rarity: 'legendary', quantity: 1, stats: { mana: 50, intelligence: 15 } },
  { id: 'cursed_ring', name: 'Anel Amaldiçoado', description: 'Aumenta força mas reduz sorte', type: 'misc', rarity: 'epic', quantity: 1, stats: { luck: -3, strength: 12 } },
  { id: 'healing_herb', name: 'Erva Curativa', description: 'Restaura 50 pontos de vida', type: 'consumable', rarity: 'uncommon', quantity: 1, stats: { health: 50 } },
];

// Skills
export const skills: Skill[] = [
  {
    id: 'spirit_gun',
    name: 'Arma Espiritual',
    description: 'Dispara energia espiritual. Ataque de dano moderado.',
    damage: 15,
    manaCost: 10,
    type: 'attack',
    cooldown: 0,
  },
  {
    id: 'dark_flame',
    name: 'Chama Escura',
    description: 'Invoca chamas sobrenaturais. Ataque poderoso.',
    damage: 25,
    manaCost: 20,
    type: 'attack',
    cooldown: 1,
  },
  {
    id: 'plant_whip',
    name: 'Chicote de Plantas',
    description: 'Controla plantas para atacar. Ataque versátil.',
    damage: 20,
    manaCost: 15,
    type: 'attack',
    cooldown: 0,
  },
  {
    id: 'healing_wave',
    name: 'Onda de Cura',
    description: 'Cura aliados com energia espiritual.',
    damage: 0,
    manaCost: 15,
    type: 'heal',
    cooldown: 1,
  },
  {
    id: 'spiritual_shield',
    name: 'Escudo Espiritual',
    description: 'Cria uma barreira de proteção espiritual.',
    damage: 0,
    manaCost: 12,
    type: 'buff',
    cooldown: 1,
  },
  {
    id: 'shadow_clone',
    name: 'Clone de Sombra',
    description: 'Cria uma cópia de si mesmo para confundir o inimigo.',
    damage: 0,
    manaCost: 18,
    type: 'buff',
    cooldown: 2,
  },
];

// Bosses
export const bosses: Boss[] = [
  {
    id: 'young_hiei',
    name: 'Hiei Jovem',
    description: 'Um yokai da chama negra extremamente perigoso',
    health: 80,
    maxHealth: 80,
    stats: {
      strength: 16,
      agility: 14,
      intelligence: 10,
    },
    skills: [skills[1], skills[2]], // Dark Flame, Plant Whip
    drops: [
      items.find(i => i.id === 'shadow_dagger') || { id: 'shadow_dagger', name: 'Adaga das Sombras', description: '', type: 'weapon', rarity: 'rare', quantity: 1, stats: { agility: 10 } }
    ] as Item[],
  },
  {
    id: 'spirit_fox',
    name: 'Raposa Espiritual',
    description: 'Uma raposa yokai com inteligência sobre-humana',
    health: 60,
    maxHealth: 60,
    stats: {
      strength: 12,
      agility: 15,
      intelligence: 14,
    },
    skills: [skills[2], skills[4]], // Plant Whip, Spiritual Shield
    drops: [
      items.find(i => i.id === 'spirit_orb') || { id: 'spirit_orb', name: 'Orbe Espiritual', description: '', type: 'misc', rarity: 'legendary', quantity: 1, stats: { mana: 50, intelligence: 15 } }
    ] as Item[],
  },
  {
    id: 'ghost_master',
    name: 'Mestre Espectro',
    description: 'Um antigo espírito com séculos de poder acumulado',
    health: 100,
    maxHealth: 100,
    stats: {
      strength: 14,
      agility: 12,
      intelligence: 18,
    },
    skills: [skills[0], skills[1], skills[4]], // Spirit Gun, Dark Flame, Spiritual Shield
    drops: [
      items.find(i => i.id === 'phoenix_feather') || { id: 'phoenix_feather', name: 'Pena de Fênix', description: '', type: 'misc', rarity: 'epic', quantity: 1, stats: { luck: 5 } }
    ] as Item[],
  },
];

// Quests
export const quests: Quest[] = [
  {
    id: '1',
    title: 'Primeiros Passos',
    description: 'Explore e encontre 5 eventos.',
    progress: 0,
    required: 5,
    completed: false,
    reward: { xp: 50 },
  },
  {
    id: '2',
    title: 'Caçador de Yokai',
    description: 'Derrote 3 yokai malignos.',
    progress: 0,
    required: 3,
    completed: false,
    reward: { xp: 100, items: [items.find(i => i.id === 'spirit_sword') || { id: 'spirit_sword', name: 'Espada Espiritual', description: '', type: 'weapon', rarity: 'common', quantity: 1, stats: { strength: 5 } }] as Item[] },
  },
  {
    id: '3',
    title: 'Coletor de Itens',
    description: 'Colete 5 itens raros ou melhores.',
    progress: 0,
    required: 5,
    completed: false,
    reward: { xp: 150, items: [items.find(i => i.id === 'spirit_orb') || { id: 'spirit_orb', name: 'Orbe Espiritual', description: '', type: 'misc', rarity: 'legendary', quantity: 1, stats: { mana: 50, intelligence: 15 } }] as Item[] },
  },
  {
    id: '4',
    title: 'Mestre da Magia',
    description: 'Use 10 consumíveis.',
    progress: 0,
    required: 10,
    completed: false,
    reward: { xp: 200 },
  },
  {
    id: '5',
    title: 'Guardião do Karma',
    description: 'Alcance karma 20.',
    progress: 0,
    required: 20,
    completed: false,
    reward: { xp: 250, items: [items.find(i => i.id === 'yokai_mask') || { id: 'yokai_mask', name: 'Máscara Yokai', description: '', type: 'armor', rarity: 'rare', quantity: 1, stats: { strength: 8, agility: 8 } }] as Item[] },
  },
];
